import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MetadataSchema,
  AllSegmentsResponseSchema,
  AutomationsLinkStatsResponseSchema,
  AutomationsResponseSchema,
  ContactDetails2Schema,
  ContactDetails3Schema,
  ContactExportSchema,
  ContactImportSchema,
  ContactRequestSchema,
  CustomFieldDefinitionsResponseSchema,
  ErrorSchema,
  ErrorsSegV2Schema,
  FullSegmentSchema,
  GlobalErrorResponseSchemaSchema,
  ListSchema,
  ReservedFieldDefinitionsResponseSchema,
  SegmentResponseSchema,
  SegmentSummarySchema,
  SegmentUpdateSchema,
  SegmentWriteV2Schema,
  SelfmetadataSchema,
  SenderIDSchema,
  SinglesendRequestSchema,
  SinglesendResponseSchema,
  SinglesendResponseShortSchema,
  SinglesendScheduleSchema,
  SinglesendSearchSchema,
  SinglesendsLinkStatsResponseSchema,
  SinglesendsResponseSchema,
  TraitErrorResponse400Response,
  TraitGlobalErrors401Response,
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const marketingHandler = new Hono()
  .get(
    '/marketing/contacts',
    describeRoute({
      description:
        '**This endpoint will return up to 50 of the most recent contacts uploaded or attached to a list**. \n\nThis list will then be sorted by email address.\n\nThe full contact count is also returned.\n\nPlease note that pagination of the contacts has been deprecated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: Type.Optional(SelfmetadataSchema),
                    contact_count: Type.Optional(Type.Integer()),
                    result: Type.Optional(Type.Array(ContactDetails3Schema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Get Sample Contacts',
      tags: ['Contacts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/contacts',
    describeRoute({
      description:
        '**This endpoint allows the [upsert](https://en.wiktionary.org/wiki/upsert) (insert or update) of up to 30,000 contacts, or 6MB of data, whichever is lower**. \n\nBecause the creation and update of contacts is an asynchronous process, the response will not contain immediate feedback on the processing of your upserted contacts. Rather, it will contain an HTTP 202 response indicating the contacts are queued for processing or an HTTP 4XX error containing validation errors. Should you wish to get the resulting contact\'s ID or confirm your contacts have been updated or added, you can use the "Get Contacts by Emails" endpoint. \n\nPlease note that custom fields need to have been already created if you wish to set their values for the contacts being upserted. To do this, please use the "Create Custom Field Definition" endpoint.\n\nYou will see a `job_id` in the response to your request. This can be used to check the status of your upsert job. To do so, please use the "Import Contacts Status" endpoint.\n\nIf the contact already exists in the system, any entries submitted via this endpoint will update the existing contact. The contact to update will be determined only by the `email` field and any fields omitted from the request will remain as they were. A contact\'s ID cannot be used to update the contact.\n\nThe email field will be changed to all lower-case. If a contact is added with an email that exists but contains capital letters, the existing contact with the all lower-case email will be updated.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'PUT_mc-contacts',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    job_id: Type.Optional(
                      Type.String({
                        description:
                          'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Add or Update a Contact',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          contacts: Type.Array(ContactRequestSchema, {
            minItems: 1,
            maxItems: 30000,
            description:
              'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
          }),
          list_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description: 'An array of List ID strings that this contact will be added to.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/contacts',
    describeRoute({
      description:
        '**This endpoint can be used to delete one or more contacts**.\n\nThe query parameter `ids` must set to a comma-separated list of contact IDs for bulk contact deletion.\n\nThe query parameter `delete_all_contacts` must be set to `"true"` to delete **all** contacts. \n\nYou must set either `ids` or `delete_all_contacts`.\n\nDeletion jobs are processed asynchronously.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'DELETE_mc-contacts',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { job_id: Type.Object({}, { description: 'The deletion job ID.' }) },
                    { description: 'The deletion job has been accepted and is being processed.' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Array(Type.Object({})) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Contacts',
      tags: ['Contacts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delete_all_contacts: Type.Optional(Type.String()),
          ids: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/batch',
    describeRoute({
      description:
        '**This endpoint is used to retrieve a set of contacts identified by their IDs.**\n\nThis can be more efficient endpoint to get contacts than making a series of individual `GET` requests to the "Get a Contact by ID" endpoint.\n\nYou can supply up to 100 IDs. Pass them into the `ids` field in your request body as an array or one or more strings.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'POST_marketing-contacts-batch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ result: Type.Optional(Type.Array(ContactDetails3Schema)) }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '500': TraitGlobalErrors500Response,
      },
      summary: 'Get Batched Contacts by IDs',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { ids: Type.Array(Type.String(), { maxItems: 100 }) },
          { description: 'Array of IDs', examples: [{ ids: ['1234', '1235'] }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/count',
    describeRoute({
      description:
        '**This endpoint returns the total number of contacts you have stored.**\n\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contacts-count',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    billable_breakdown: Type.Optional(
                      Type.Object(
                        {
                          breakdown: Type.Optional(
                            Type.Object(
                              {},
                              {
                                minProperties: 0,
                                description:
                                  "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
                              },
                            ),
                          ),
                          total: Type.Optional(
                            Type.Integer({
                              description: "The sum of all the subuser's billable contacts",
                            }),
                          ),
                        },
                        {
                          description:
                            '`billable_breakdown` will only appear to the parent user in an account with subusers.',
                        },
                      ),
                    ),
                    billable_count: Type.Optional(
                      Type.Integer({
                        minimum: 0,
                        description: 'The count of contacts this month for billing purposes.',
                        default: 0,
                      }),
                    ),
                    contact_count: Type.Integer({ description: 'The total number of contacts.' }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Get Total Contact Count',
      tags: ['Contacts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/exports',
    describeRoute({
      description:
        '**Use this endpoint to retrieve details of all current exported jobs**.\n\nIt will return an array of objects, each of which records an export job in flight or recently completed. \n\nEach object\'s `export_type` field will tell you which kind of export it is and its `status` field will indicate what stage of processing it has reached. Exports which are `ready` will be accompanied by a `urls` field which lists the URLs of the export\'s downloadable files — there will be more than one if you specified a maximum file size in your initial export request.\n\nUse this endpoint if you have exports in flight but do not know their IDs, which are required for the "Export Contacts Status" endpoint.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_marketing-contacts-exports',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: Type.Optional(
                      Type.Object({
                        next: Type.Optional(Type.String({ description: 'Link to next page.' })),
                        prev: Type.Optional(Type.String()),
                        self: Type.Optional(Type.String({ description: 'Link to this page.' })),
                      }),
                    ),
                    result: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _metadata: Type.Optional(
                            Type.Object({
                              next: Type.Optional(Type.String()),
                              prev: Type.Optional(Type.String()),
                              self: Type.Optional(Type.String()),
                            }),
                          ),
                          completed_at: Type.Optional(
                            Type.String({
                              description: 'This ISO8601 timestamp when the export was completed.',
                            }),
                          ),
                          created_at: Type.Optional(
                            Type.String({
                              description: 'This ISO8601 timestamp when the export was created.',
                            }),
                          ),
                          expires_at: Type.Optional(
                            Type.String({
                              description: 'This ISO8601 timestamp when the export expires.',
                            }),
                          ),
                          export_type: Type.Optional(
                            Type.String({
                              description:
                                'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
                            }),
                          ),
                          id: Type.Optional(Type.String({ description: 'Export jobs ID.' })),
                          lists: Type.Optional(
                            Type.Array(
                              Type.Object({
                                ID: Type.Optional(Type.String()),
                                Name: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          segments: Type.Optional(
                            Type.Array(
                              Type.Object({
                                ID: Type.Optional(Type.String()),
                                Name: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          status: Type.Optional(
                            Type.String({
                              description: 'Allowed values: `pending`, `ready`, or `failure`.',
                            }),
                          ),
                          urls: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'One or more download URLs for the contact file(s) if the status is `ready`.',
                            }),
                          ),
                          user_id: Type.Optional(Type.String({ description: 'User ID.' })),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          '': Type.Optional(Type.String()),
                          error_id: Type.Optional(Type.String()),
                          message: Type.String(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Existing Exports',
      tags: ['Contacts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/exports',
    describeRoute({
      description:
        '**Use this endpoint to export lists or segments of contacts**.\n\nIf you would just like to have a link to the exported list sent to your email set the `notifications.email` option to `true` in the `POST` payload.\n\nIf you would like to download the list, take the `id` that is returned and use the "Export Contacts Status" endpoint to get the `urls`. Once you have the list of URLs, make a `GET` request to each URL provided to download your CSV file(s).\n\nYou specify the segements and or/contact lists you wish to export by providing the relevant IDs in, respectively, the `segment_ids` and `list_ids` fields in the request body.\n\nThe lists will be provided in either JSON or CSV files. To specify which of these you would required, set the request body `file_type` field to `json` or `csv`.\n\nYou can also specify a maximum file size (in MB). If the export file is larger than this, it will be split into multiple files.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'POST_mc-contacts-exports',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: MetadataSchema,
                    id: Type.Optional(Type.String({ description: 'The ID of the export job.' })),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Export Contacts',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          file_type: Type.Optional(
            Type.Union([Type.Literal('csv'), Type.Literal('json')], {
              description: 'File type for export file. Choose from `json` or `csv`.',
              default: 'csv',
            }),
          ),
          list_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description: 'IDs of the contact lists you want to export.',
            }),
          ),
          max_file_size: Type.Optional(
            Type.Integer({
              description:
                'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
              default: 5000,
            }),
          ),
          notifications: Type.Optional(Type.Object({ email: Type.Optional(Type.Boolean()) })),
          segment_ids: Type.Optional(
            Type.Array(Type.String(), {
              description: 'IDs of the contact segments you want to export.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/exports/:id',
    describeRoute({
      description:
        '**This endpoint can be used to check the status of a contact export job**. \n\nTo use this call, you will need the `id` from the "Export Contacts" call.\n\nIf you would like to download a list, take the `id` that is returned from the "Export Contacts" endpoint and make an API request here to get the `urls`. Once you have the list of URLs, make a `GET` request on each URL to download your CSV file(s).\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contacts-exports-id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactExportSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Export Contacts Status',
      tags: ['Contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/contacts/imports',
    describeRoute({
      description:
        '**This endpoint allows a CSV upload containing up to one million contacts or 5GB of data, whichever is smaller.**\n\nImports take place asynchronously: the endpoint returns a URL (`upload_uri`) and HTTP headers (`upload_headers`) which can subsequently be used to `PUT` a file of contacts to be  imported into our system.\n\nUploaded CSV files may also be [gzip-compressed](https://en.wikipedia.org/wiki/Gzip).\n\nIn either case, you must include the field `file_type` with the value `csv` in your request body.\n\nThe `field_mappings` paramter is a respective list of field definition IDs to map the uploaded CSV columns to. It allows you to use CSVs where one or more columns are skipped (`null`) or remapped to the contact field. \n\nFor example, if `field_mappings` is set to `[null, "w1", "_rf1"]`, this means skip column 0, map column 1 to the custom field with the ID `w1`, and map column 2 to the reserved field with the ID `_rf1`. See the "Get All Field Definitions" endpoint to fetch your custom and reserved field IDs to use with `field_mappings`.\n\nOnce you recieve the response body you can then initiate a **second** API call where you use the supplied URL and HTTP header to upload your file. For example:\n\n`curl --upload-file "file/path.csv" "URL_GIVEN" -H \'HEADER_GIVEN\'`\n\nIf you\'d like to monitor the status of your import job, use the `job_id` and the "Import Contacts Status" endpoint.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'PUT_mc-contacts-imports',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    job_id: Type.Optional(
                      Type.String({ description: 'The ID of the import job.' }),
                    ),
                    upload_headers: Type.Optional(
                      Type.Array(Type.Object({ header: Type.String(), value: Type.String() }), {
                        description: 'A list of headers that must be included in PUT request.',
                      }),
                    ),
                    upload_uri: Type.Optional(
                      Type.String({ description: 'The URI to PUT the upload file to.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(ErrorSchema, { uniqueItems: true }) }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { errors: Type.Array(ErrorSchema, { uniqueItems: true }) },
                    { description: 'If any of the specified lists do not exist.' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Import Contacts',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          field_mappings: Type.Array(
            Type.Union([Type.String(), Type.Union([Type.Any(), Type.Null()])]),
            { minItems: 1, description: 'Import file header to reserved/custom field mapping.' },
          ),
          file_type: Type.Literal('csv', { description: 'Upload file type.' }),
          list_ids: Type.Optional(
            Type.Array(Type.String(), {
              description: 'All contacts will be added to each of the specified lists.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/imports/:id',
    describeRoute({
      description:
        '**This endpoint can be used to check the status of a contact import job**. \n\nUse the `job_id` from the "Import Contacts," "Add or Update a Contact," or "Delete Contacts" endpoints as the `id` in the path parameter.\n\nIf there is an error with your `PUT` request, download the `errors_url` file and open it to view more details.\n\nThe job `status` field indicates whether the job is `pending`, `completed`, `errored`, or `failed`. \n\nPending means not started. Completed means finished without any errors. Errored means finished with some errors. Failed means finshed with all errors, or the job was entirely unprocessable: for example, if you attempt to import file format we do not support.\n\nThe `results` object will have fields depending on the job type.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_marketing-contacts-imports-id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactImportSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(ErrorSchema) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Import Contacts Status',
      tags: ['Contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search',
    describeRoute({
      description:
        "**Use this endpoint to locate contacts**.\n\nThe request body's `query` field accepts valid [SGQL](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) for searching for a contact.\n\nBecause contact emails are stored in lower case, using SGQL to search by email address requires the provided email address to be in lower case. The SGQL `lower()` function can be used for this.\n\nOnly the first 50 contacts that meet the search criteria will be returned.\n\nIf the query takes longer than 20 seconds, a `408 Request Timeout` status will be returned.\n\nFormatting the `created_at` and `updated_at` values as Unix timestamps is deprecated. Instead they are returned as ISO format as string.\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.",
      operationId: 'POST_mc-contacts-search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: Type.Optional(SelfmetadataSchema),
                    contact_count: Type.Number({
                      description: 'The total number of contacts matched.',
                    }),
                    result: Type.Optional(Type.Array(ContactDetails3Schema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '408': { description: '' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(Type.Object({ message: Type.Optional(Type.String()) })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Search Contacts',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { query: Type.String() },
          {
            examples: [
              {
                query:
                  "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/contacts/search/emails',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve up to 100 contacts matching the searched `email` address(es), including any `alternate_emails`.** \n\nEmail addresses are unique to a contact, meaning this endpoint can treat an email address as a primary key to search by. The contact object associated with the address, whether it is their `email` or one of their `alternate_emails` will be returned if matched.\n\nEmail addresses in the search request do not need to match the case in which they\'re stored, but the email addresses in the result will be all lower case. Empty strings are excluded from the search and will not be returned.\n\nThis endpoint should be used in place of the "Search Contacts" endpoint when you can provide exact email addresses and do not need to include other [Segmentation Query Language (SGQL)](https://sendgrid.com/docs/for-developers/sending-email/segmentation-query-language/) filters when searching.\n\nIf you need to access a large percentage of your contacts, we recommend exporting your contacts with the "Export Contacts" endpoint and filtering the results client side.\n\nThis endpoint returns a `200` status code when any contacts match the address(es) you supplied. When searching multiple addresses in a single request, it is possible that some addresses will match a contact while others will not. When a partially successful search like this is made, the matching contacts are returned in an object and an error message is returned for the email address(es) that are not found. \n\nThis endpoint returns a `404` status code when no contacts are found for the provided email address(es).\n\nA `400` status code is returned if any searched addresses are invalid.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'POST_marketing-contacts-search-emails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: {
                      'jane_doe@example.com': {
                        contact: {
                          _metadata: { self: '<metadata_url>' },
                          address_line_1: '',
                          address_line_2: '',
                          alternate_emails: ['janedoe@example1.com'],
                          city: '',
                          country: '',
                          created_at: '2021-03-02T15:25:47Z',
                          custom_fields: {},
                          email: 'jane_doe@example.com',
                          facebook: '',
                          first_name: 'Jane',
                          id: 'asdf-Jkl-zxCvBNm',
                          last_name: 'Doe',
                          line: '',
                          list_ids: [],
                          phone_number: '',
                          postal_code: '',
                          segment_ids: [],
                          state_province_region: '',
                          unique_name: '',
                          updated_at: '2021-03-30T15:26:16Z',
                          whatsapp: '',
                        },
                      },
                      'joann_doe@example.com': { error: 'contact not found' },
                      'john_doe@example.com': {
                        contact: {
                          _metadata: { self: '<metadata_url>' },
                          address_line_1: '',
                          address_line_2: '',
                          alternate_emails: [],
                          city: '',
                          country: '',
                          created_at: '2020-01-02T15:25:47Z',
                          custom_fields: {},
                          email: 'john_doe@example.com',
                          facebook: '',
                          first_name: 'Jane',
                          id: 'asdf-Jkl-qWeRTy',
                          last_name: 'Doe',
                          line: '',
                          list_ids: [],
                          phone_number: '',
                          postal_code: '',
                          segment_ids: [],
                          state_province_region: '',
                          unique_name: '',
                          updated_at: '2020-12-20T15:26:16Z',
                          whatsapp: '',
                        },
                      },
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(Type.Object({}, { additionalProperties: false })),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(Type.Object({ message: Type.Optional(Type.String()) })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Contacts by Emails',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            emails: Type.Array(Type.String({ maxLength: 100 }), {
              description:
                'One or more primary emails and/or alternate emails to search through your contacts for.',
            }),
          },
          {
            description: '',
            examples: [
              { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/contacts/:id',
    describeRoute({
      description:
        '**This endpoint returns the full details and all fields for the specified contact**.\n\nThe "Get Contacts by Emails" endpoint can be used to get the ID of a contact.\n\nTwilio SendGrid recommends exporting your contacts regularly as a backup to avoid issues or lost data.',
      operationId: 'GET_mc-contacts-id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactDetails3Schema)) },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': { description: '' },
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Get a Contact by ID',
      tags: ['Contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/field_definitions',
    describeRoute({
      description: '**This endpoint retrieves all defined Custom Fields and Reserved Fields.**',
      operationId: 'GET_mc-field_definitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: { self: 'https://example.com/marketing/field_definitions' },
                    custom_fields: [
                      { field_type: 'Number', id: 'w1', name: 'num_orders' },
                      { field_type: 'Date', id: 'w2', name: 'dob' },
                    ],
                    reserved_fields: [
                      { field_type: 'Text', id: '_rf0_T', name: 'first_name' },
                      { field_type: 'Text', id: '_rf1_T', name: 'last_name' },
                      { field_type: 'Text', id: '_rf2_T', name: 'email' },
                      { field_type: 'Text', id: '_rf3_T', name: 'alternate_emails' },
                      { field_type: 'Text', id: '_rf4_T', name: 'address_line_1' },
                      { field_type: 'Text', id: '_rf5_T', name: 'address_line_2' },
                      { field_type: 'Text', id: '_rf6_T', name: 'city' },
                      { field_type: 'Text', id: '_rf7_T', name: 'state_province_region' },
                      { field_type: 'Text', id: '_rf8_T', name: 'postal_code' },
                      { field_type: 'Text', id: '_rf9_T', name: 'country' },
                      { field_type: 'Text', id: '_rf10_T', name: 'phone_number' },
                      { field_type: 'Text', id: '_rf11_T', name: 'whatsapp' },
                      { field_type: 'Text', id: '_rf12_T', name: 'line' },
                      { field_type: 'Text', id: '_rf13_T', name: 'facebook' },
                      { field_type: 'Text', id: '_rf14_T', name: 'unique_name' },
                      { field_type: 'Text', id: '_rf15_T', name: 'email_domains', read_only: true },
                      { field_type: 'Date', id: '_rf16_D', name: 'last_clicked', read_only: true },
                      { field_type: 'Date', id: '_rf17_D', name: 'last_opened', read_only: true },
                      { field_type: 'Date', id: '_rf18_D', name: 'last_emailed', read_only: true },
                      { field_type: 'Text', id: '_rf19_T', name: 'singlesend_id', read_only: true },
                      { field_type: 'Text', id: '_rf20_T', name: 'automation_id', read_only: true },
                      { field_type: 'Date', id: '_rf21_D', name: 'created_at', read_only: true },
                      { field_type: 'Date', id: '_rf22_D', name: 'updated_at', read_only: true },
                      { field_type: 'Text', id: '_rf23_T', name: 'contact_id', read_only: true },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      _metadata: Type.Optional(MetadataSchema),
                      custom_fields: Type.Array(CustomFieldDefinitionsResponseSchema),
                      reserved_fields: ReservedFieldDefinitionsResponseSchema,
                    },
                    { minProperties: 0, maxProperties: 120 },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Field Definitions',
      tags: ['Custom Fields'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/field_definitions',
    describeRoute({
      description:
        '**This endpoint creates a new custom field definition.**\n\nCustom field definitions are created with the given `name` and `field_type`. Although field names are stored in a case-sensitive manner, all field names must be case-insensitively unique. This means you may create a field named `CamelCase` or `camelcase`, but not both. Additionally, a Custom Field name cannot collide with any Reserved Field names. You should save the returned `id` value in order to update or delete the field at a later date. You can have up to 120 custom fields.\n\nThe custom field name should be created using only alphanumeric characters (A-Z and 0-9) and underscores (\\_). Custom fields can only begin with letters  A-Z or underscores (_). The field type can be date, text, or number fields. The field type is important for creating segments from your contact database.\n\n**Note: Creating a custom field that begins with a number will cause issues with sending in Marketing Campaigns.**',
      operationId: 'POST_mc-field_definitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: {
                      self: 'https://api.sendgrid.com/v3/marketing/field_definitions/a1_B',
                    },
                    field_type: 'Text',
                    id: 'a1_T',
                    name: 'custom_field_name',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CustomFieldDefinitionsResponseSchema,
                    Type.Object({ _metadata: Type.Optional(MetadataSchema) }),
                  ]),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(ErrorSchema, { uniqueItems: true }) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create Custom Field Definition',
      tags: ['Custom Fields'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            field_type: Type.Union([
              Type.Literal('Text'),
              Type.Literal('Number'),
              Type.Literal('Date'),
            ]),
            name: Type.String({ minLength: 1, maxLength: 100 }),
          },
          { examples: [{ field_type: 'Text', name: 'custom_field_name' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/field_definitions/:custom_field_id',
    describeRoute({
      description:
        '**This endpoint deletes a defined Custom Field.**\n\nYou cand delete only Custom Fields; Reserved Fields cannot be deleted.',
      operationId: 'DELETE_mc-field_definitions-custom_field_id',
      responses: {
        '204': { description: '' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(ErrorSchema, { uniqueItems: true }) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Custom Field Definition',
      tags: ['Custom Fields'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ custom_field_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/field_definitions/:custom_field_id',
    describeRoute({
      description:
        '**This endopoint allows you to update a defined Custom Field.**\n\nOnly your Custom fields can be modified; Reserved Fields cannot be updated.',
      operationId: 'PATCH_mc-field_definitions-custom_field_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: {
                      self: 'https://api.sendgrid.com/v3/marketing/field_definitions/a1_B',
                    },
                    field_type: 'Text',
                    id: 'a1_T',
                    name: 'custom_field_name',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CustomFieldDefinitionsResponseSchema,
                    Type.Object({ _metadata: Type.Optional(MetadataSchema) }),
                  ]),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(ErrorSchema, { uniqueItems: true }) }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(ErrorSchema, { uniqueItems: true }) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Custom Field Definition',
      tags: ['Custom Fields'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ custom_field_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { name: Type.String({ minLength: 1, maxLength: 100 }) },
          { examples: [{ name: 'new_custom_field_name' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists',
    describeRoute({
      description: '**This endpoint returns an array of all of your contact lists.**',
      operationId: 'GET_mc-lists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: {
                      self: 'https://api.sendgrid.com/v3/marketing/lists?page_size=100&page_token=',
                    },
                    result: [
                      {
                        _metadata: {
                          self: 'https://api.sendgrid.com/v3/marketing/lists/abc12312-x3y4-1234-abcd-123qwe456rty',
                        },
                        contact_count: 0,
                        id: 'abc12312-x3y4-1234-abcd-123qwe456rty',
                        name: 'list-name',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: Type.Optional(MetadataSchema),
                    result: Type.Optional(Type.Array(ListSchema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Lists',
      tags: ['Lists'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '100',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/lists',
    describeRoute({
      description:
        '**This endpoint creates a new contacts list.**\n\nOnce you create a list, you can use the UI to [trigger an automation](https://sendgrid.com/docs/ui/sending-email/getting-started-with-automation/#create-an-automation) every time you add a new contact to the list.\n\nA link to the newly created object is in `_metadata`.',
      operationId: 'POST_mc-lists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: {
                      self: 'https://api.sendgrid.com/v3/marketing/lists/ca7a3796-e8a8-4029-9ccb-df8937940562',
                    },
                    contact_count: 0,
                    id: 'ca7a3796-e8a8-4029-9ccb-df8937940562',
                    name: 'list-name',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ListSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create List',
      tags: ['Lists'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              minLength: 1,
              maxLength: 100,
              description: 'Your name for your list',
            }),
          },
          { examples: [{ name: 'list-name' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id',
    describeRoute({
      description:
        '**This endpoint returns data about a specific list.**\n\nSetting the optional parameter `contact_sample=true` returns the `contact_sample` in the response body. Up to fifty of the most recent contacts uploaded or attached to a list will be returned, sorted alphabetically, by email address.\n\nThe full contact count is also returned.',
      operationId: 'GET_mc-lists-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: {
                      self: 'https://api.sendgrid.com/v3/marketing/lists/199abb98-0af3-4a8d-b371-6811ff85d062',
                    },
                    contact_count: 2,
                    contact_sample: {
                      created_at: '2620-06-16T17:03:54.867Z',
                      id: 'c3445f88-5c69-4237-86e6-9ec9de958050',
                      list_ids: ['199abb98-0af3-4a8d-b371-6811ff85d062'],
                      updated_at: '4780-12-06T06:51:30.024Z',
                    },
                    id: '199abb98-0af3-4a8d-b371-6811ff85d062',
                    name: 'list-name',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ListSchema,
                    Type.Object({ contact_sample: Type.Optional(ContactDetails2Schema) }),
                  ]),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ErrorSchema))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get a List by ID',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          contact_sample: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id',
    describeRoute({
      description:
        '**This endpoint allows you to deletes a specific list.**\n\nOptionally, you can also delete contacts associated to the list. The query parameter, `delete_contacts=true`, will delete the list and start an asynchronous job to delete associated contacts.',
      operationId: 'DELETE_lists-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { job_id: 'abc12312-x3y4-1234-abcd-123qwe456rty' } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      job_id: Type.Optional(
                        Type.String({ description: 'job_id of the async job' }),
                      ),
                    },
                    { description: 'The delete has been accepted and is processing.' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
        '204': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ description: 'The delete has been processed. ' })),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Array(Type.Object({})) })),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a list',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delete_contacts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/lists/:id',
    describeRoute({
      description: '**This endpoint updates the name of a list.**',
      operationId: 'PATCH_mc-lists-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: {
                      self: 'https://api.sendgrid.com/v3/marketing/lists/abc12312-x3y4-1234-abcd-123qwe456rty',
                    },
                    contact_count: 0,
                    id: 'abc12312-x3y4-1234-abcd-123qwe456rty',
                    name: 'updated-list-name',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ListSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ errors: Type.Optional(Type.Array(ErrorSchema)) })),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update List',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { name: Type.Optional(Type.String({ description: 'Your name for your list.' })) },
          { examples: [{ name: 'updated-list-name' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/lists/:id/contacts',
    describeRoute({
      description:
        '**This endpoint allows you to remove contacts from a given list.**\n\nThe contacts will not be deleted. Only their list membership will be changed.',
      operationId: 'DELETE_mc-lists-id-contacts',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      job_id: Type.Optional(
                        Type.String({ description: 'job_id of the async job' }),
                      ),
                    },
                    { description: 'The removal is accepted and processing.' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: {
                description:
                  'If the specified list id does not exist. If the specified contact does not exist.',
              },
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Remove Contacts from a List',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ contact_ids: Type.String({ minLength: 1 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/lists/:id/contacts/count',
    describeRoute({
      description: '**This endpoint returns the number of contacts on a specific list.**',
      operationId: 'GET_mc-lists-id-contacts-count',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { 'billable_count:': 0, contact_count: 0 } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    billable_count: Type.Optional(Type.Integer()),
                    contact_count: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get List Contact Count',
      tags: ['Lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of segments.**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids',
      operationId: 'GET_marketing-segments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        contacts_count: 78434802,
                        created_at: '2921-01-27T19:33:36.479Z',
                        id: '12099613-91e5-4d09-a900-df7626325288',
                        sample_updated_at: '4685-11-26T07:05:04.660Z',
                        updated_at: '2883-07-10T13:13:37.697Z',
                      },
                      {
                        contacts_count: 34177253,
                        created_at: '2575-07-26T23:17:20.984Z',
                        id: '60c37015-3734-4c8e-b293-68cfa2ae4fa5',
                        name: 'amet',
                        parent_list_id: 'fd38af3d-3f69-4947-8dca-5fa967e7be82',
                        sample_updated_at: '3074-09-04T09:49:58.127Z',
                        updated_at: '5116-10-15T07:37:40.838Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(SegmentSummarySchema, { minItems: 0, uniqueItems: true }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(Type.Object({ message: Type.String() })) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get List of Segments',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_list_ids: Type.Optional(Type.String()),
          no_parent_list_id: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments',
    describeRoute({
      description: '**This endpoint allows you to create a segment.**',
      operationId: 'POST_marketing-segments',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contact_summary: {
                      address_line_1: 'ut sunt Duis eu',
                      address_line_2: 'in culpa esse non',
                      city: 'ÔXƫɋƄř',
                      contact_id: '1a541ca7-9fef-42c8-8947-f3f8a3b33ffe',
                      country: 'eiusmod',
                      custom_fields: {
                        custom_field_name1: 'est mollit officia adipisicing dolo',
                        custom_field_name2: 'dolore cillum',
                      },
                      first_name: 'exercitation Duis nisi',
                      last_name: 'aut',
                      list_ids: [
                        'c856a255-12f1-4b55-8564-218fd7eb34a7',
                        '130c8813-0d6f-4b9e-b154-736bb9db2ff8',
                        'c245021d-4444-4086-a498-3ffee7fa8cdf',
                      ],
                      postal_code: -88086402,
                      primary_email: 'D8OsYF5ok@YtX.kcg',
                      state_province_region: 'consequat culpa in',
                    },
                    contacts_count: 0,
                    created_at: 'mollit labore aute deserunt ad',
                    id: '864feb2e-5e93-47bf-b63e-21746c988105',
                    name: 'aute amet deserunt adipisicing',
                    next_sample_update: 'culpa sit occaecat fugiat quis',
                    query_dsl: 'email LIKE %twilio.com',
                    sample_updated_at: 'enim culpa in',
                    updated_at: 'minim',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(FullSegmentSchema)),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(Type.Object({ message: Type.String() })) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create Segment',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          SegmentWriteV2Schema,
          Type.Object({
            parent_list_id: Type.Optional(
              Type.String({
                format: 'uuid',
                minLength: 36,
                maxLength: 36,
                description:
                  'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/2.0',
    describeRoute({
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nThe query param `parent_list_ids` is treated as a filter.  Any match will be returned.  0 matches will return a response code of 200 with an empty `results` array.\n\n`parent_list_ids` | `no_parent_list_id` | `result`\n-----------------:|:--------------------:|:-------------\nempty | false | all segments\nvalues | false | segments filtered by list_ids\nvalues | true | segments filtered by list_ids and segments with no parent list_ids\nempty | true | segments with no parent list_ids",
      operationId: 'GET_segments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AllSegmentsResponseSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
        '404': { description: '' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get List of Segments',
      tags: ['Segmenting Contacts V2 - Beta'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_list_ids: Type.Optional(Type.String()),
          no_parent_list_id: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments/2.0',
    describeRoute({
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
      operationId: 'POST_segments',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SegmentResponseSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
        '404': { description: '' },
        '429': { description: '' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create Segment',
      tags: ['Segmenting Contacts V2 - Beta'],
    }),
    validator('json', toStandardSchemaV1(SegmentWriteV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/2.0/:segment_id',
    describeRoute({
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
      operationId: 'GET_segments-segment_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SegmentResponseSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Segment by ID',
      tags: ['Segmenting Contacts V2 - Beta'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ segment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          contacts_sample: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/2.0/:segment_id',
    describeRoute({
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**",
      operationId: 'DELETE_segments-segment_id',
      responses: {
        '202': { description: '' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
        '404': { description: '' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete segment',
      tags: ['Segmenting Contacts V2 - Beta'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ segment_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/2.0/:segment_id',
    describeRoute({
      description:
        "**The Segmentation V2 API is currently in private beta. If you'd like to be added to the beta, please fill out this [form]({https://docs.google.com/forms/d/e/1FAIpQLSd5zwC9dRk8lAp1oTWjdGc-aSY69flW_7wnutvKBhpUluSnfQ/viewform)**\n\nSegment `name` has to be unique. A user can not create a new segment with an existing segment name.",
      operationId: 'PATCH_segments-segment_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SegmentResponseSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
        '429': { description: '' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSegV2Schema)) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Segment',
      tags: ['Segmenting Contacts V2 - Beta'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ segment_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SegmentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/segments/delete',
    describeRoute({
      description:
        'This endpoint allows you to delete segments in bulk.\n\nIf the segments are used by automations or the segments do not exist in the database, the segment IDs that could not be deleted along with automation IDs that are associated to those segments will be returned.',
      operationId: 'POST_marketing-segments-delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error: Type.Optional(
                            Type.String({
                              description:
                                'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
                            }),
                          ),
                          id: Type.Optional(Type.String({ description: 'Segment ID' })),
                          resources: Type.Optional(
                            Type.Object(
                              {
                                ids: Type.Optional(
                                  Type.Array(Type.String(), { description: 'the resource ids' }),
                                ),
                                type: Type.Optional(
                                  Type.String({
                                    description: 'the type of resource in use (e.g., "automation")',
                                  }),
                                ),
                              },
                              { description: 'resources in which segment is being used' },
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Bulk Delete Segments',
      tags: ['Segmenting Contacts'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))) },
          {
            examples: [
              {
                ids: [
                  'a14dcc63-d651-4c57-9826-4a3705f5c78d',
                  'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
                  '1b8107b5-adf4-401c-8865-fa84ba178fb9',
                  'd7900715-c904-4728-acff-9ab79627579e',
                  '16641f5b-cfa3-41b9-9626-244488ee85b1',
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/segments/:segment_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a single segment by ID.**',
      operationId: 'GET_marketing-segments-segment_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contacts_count: -83213117,
                    contacts_sample: [
                      {
                        address_line_1: 'in occaecat labore est tempor',
                        address_line_2: 'magna adipisicing',
                        alternate_emails: ['dTeJZgU5uN9UYSo@nfIB.ijxg'],
                        city: 'ƞó',
                        contact_id: 'e70eac25-1431-4231-bccd-1cfab432301e',
                        country: 'voluptate in in reprehenderit aliquip',
                        custom_fields: {
                          custom_field_name1: 'amet deserunt mollit',
                          custom_field_name2: 'minim consequat id',
                        },
                        first_name: 'ullamco esse culpa do',
                        last_name: 'officia laboris veniam consequat',
                        postal_code: -75218567,
                        primary_email: 'KLTF@SurgGzlAxCPOqhOUHYNBLsfpfE.trh',
                        state_province_region: 'culpa ut',
                      },
                      {
                        address_line_1: 'labore',
                        address_line_2: 'non',
                        alternate_emails: [
                          'gQol@Xcfilli.hc',
                          'n4K7OdaVQh@YfsnF.ie',
                          'TdnvS3nMStREn@miFjGzNDCPZWhiswJNxrFnOYdUAZEpesQ.yxpu',
                          'xRzGDTTzzbYK@eJ.wpgb',
                          'iI1rOpx2ct@aZhuYGZBxJLZ.phr',
                        ],
                        city: 'ĔȸąÂ¸ȠɏbɄ',
                        contact_id: 'db637d33-bce1-462c-ae9c-91ec4f761de6',
                        country: 'do',
                        first_name: 'ea et eu',
                        last_name: 'velit Ut laborum ipsu',
                        list_ids: [
                          'c712288b-2300-4069-bef4-2e05b5948ec3',
                          '9003ef29-5eb7-4951-898b-1b102e490d6e',
                        ],
                        postal_code: -95171713,
                        primary_email: 't7N5TjDmKhC0@gfdifW.ua',
                        state_province_region: 'deserunt dolore',
                      },
                    ],
                    created_at: 'voluptate sunt non fugiat',
                    id: '3b049926-0a54-4a91-83f0-086ace63c530',
                    name: 'enim et anim',
                    query_dsl: 'nostrud',
                    sample_updated_at: 'labore occaecat sunt enim',
                    updated_at: 'sunt aliqui',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(FullSegmentSchema)),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({ field: Type.String(), message: Type.String() }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(Type.Object({ message: Type.String() })) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Segment by ID',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ segment_id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query_json: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/segments/:segment_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a segment by `segment_id`.**\n\nNote that deleting a segment does not delete the contacts associated with the segment by default. Contacts associated with a deleted segment will remain in your list of all contacts and any other segments they belong to.',
      operationId: 'DELETE_marketing-segments-segment_id',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({ field: Type.String(), message: Type.String() }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(Type.Object({ message: Type.String() })) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Segment',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ segment_id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/segments/:segment_id',
    describeRoute({
      description:
        '**This endpoint allows you to update a segment.**\n\nSegment `name` needs to be unique. A user can not update a segment name to an existing one.',
      operationId: 'PATCH_marketing-segments-segment_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contacts_count: -35493018,
                    contacts_sample: [
                      {
                        address_line_1: 'deserunt cillum aliqua nostrud ullamco',
                        address_line_2: 'sint',
                        alternate_emails: [
                          'qXP-RD97fLl@oEDaUynqnNRHJHdoJAWVGXwvI.qlv',
                          'W0ngFWmR@WcQuSbPFVPZvLrjCFadfimFi.eqf',
                          'mYBC0ea5UxFI@qwO.jh',
                          'Nhf1OmY@KCSjTQsXYpbKrBUsQFHrnLuY.oef',
                        ],
                        city: 'ŷ(ç',
                        contact_id: '4cff9fdf-1bee-44f7-95dc-a101f9ed3cfe',
                        country: 'consectetur quis voluptate',
                        first_name: 'consequat nulla in',
                        last_name: 'irure nostrud elit eu',
                        list_ids: [
                          'f9d5987d-7a01-4a66-b77e-1f08a392304b',
                          'b4e3b028-01d4-428b-9ef5-24bcd90fa02c',
                          'fedab84f-9aa5-449d-99e2-7b1361f8ee61',
                        ],
                        postal_code: 62721676,
                        primary_email: 'exmS@KIzibBSmaUUHQa.uvv',
                        state_province_region: 'minim',
                      },
                      {
                        address_line_1: 'culpa eu eiusmod sint',
                        address_line_2: 'sed velit sint',
                        alternate_emails: [
                          'Zs6vnQbMU@XTamDsXEGJWBMMEacOc.hitv',
                          'Epl@ySBrQCFJZnjggkAYLu.ppta',
                        ],
                        city: 'BĊJ',
                        contact_id: '093a66b8-bca8-4d8a-b32a-091d939c1928',
                        country: 'in laboris Excepteur consequat',
                        custom_fields: {
                          custom_field_name1: 'esse magna Ut',
                          custom_field_name2: 'culpa Excepteur',
                        },
                        first_name: 'est',
                        last_name: 'in',
                        postal_code: 33736880,
                        primary_email: 'atNeYGC4nbF42@VOCUWuGaYr.ystm',
                        state_province_region: 'Lorem Ut aliqua elit',
                      },
                      {
                        address_line_1: 'occaecat aute enim',
                        address_line_2: 'ipsum quis in',
                        alternate_emails: [
                          'S8u@ZVGjHsXdSWtlhhad.ximc',
                          'GA1MN72v3uA@MPDvMUmTYjwFCsEaGnFnvVzJVqUTl.ehws',
                        ],
                        city: 'ɌſĕĝȤ¶Ǖ',
                        contact_id: '08939f9c-2c87-4639-bd07-16d41f90a5eb',
                        country: 'occaecat veniam',
                        first_name: 'sed eu veli',
                        last_name: 'aliqua sit culpa',
                        postal_code: -66445052,
                        primary_email: 'Jx660QHClqRrC@SavQvcdRpJlLqepwoEUCm.ar',
                        state_province_region: 'ut nisi sed esse',
                      },
                      {
                        address_line_1: 'et incididunt',
                        address_line_2: 'veniam quis non exercitation Duis',
                        alternate_emails: ['F5WhHCA3oL6Ix@wOKzwIsvHbFi.mrlc'],
                        city: 'ǲƐȹŲǆ',
                        contact_id: '0667ed97-7b7b-44aa-a115-0301067660d7',
                        country: 'reprehenderit',
                        custom_fields: { custom_field_name1: 'dolor aute irure Excepteur' },
                        first_name: 'do mollit velit',
                        last_name: 'voluptate dolor',
                        list_ids: ['ffd225a8-2008-4457-87af-1cffff5b1ccb'],
                        postal_code: -19694583,
                        primary_email: 'AnoFtJq@IolRDmfj.njt',
                        state_province_region: 'occaecat',
                      },
                      {
                        address_line_1: 'dolor',
                        address_line_2: 'elit ex labore sunt aliquip',
                        alternate_emails: [
                          'ksqbx6BInlB@ouWBjjxwFBwVQjdnEKXy.xi',
                          'TAe7F2m8dFlF@SirYykzbe.aj',
                          'T9c2Y@HjVQY.zz',
                          'p7ShfET@vMMnTUqoqngPSEqbpyoeWN.jlqn',
                          '0VJSIhIUT2k@mJXVtdZVKKswW.xoca',
                        ],
                        city: 'ÝǘźƝǝƉƝ',
                        contact_id: '449767ca-d446-45f1-aa9b-432f441b5ca1',
                        country: 'id sunt nisi',
                        custom_fields: {
                          custom_field_name1: 'amet',
                          custom_field_name2: 'enim quis',
                        },
                        first_name: 'irure laboris minim',
                        last_name: 'id nostrud aliqua sit',
                        list_ids: [
                          '2870627c-b9ea-4dcf-bde0-36c3e0e3eca9',
                          '575d86aa-4dcc-4b7d-b7de-ded856913198',
                          'fb82a17f-5777-439d-9b8c-2c565c8ddf20',
                        ],
                        postal_code: 60466925,
                        primary_email: 'kF4@gYYdAxzetJrWszLAHuBUTu.rzq',
                        state_province_region: 'nostrud Duis non nulla laborum',
                      },
                    ],
                    created_at: '2014-12-23T17:18:52.907Z',
                    id: '5fff6250-b766-4959-a183-2e1fa565c4ce',
                    name: 'List Name',
                    query_dsl: 'Email LIKE %twilio.com',
                    sample_updated_at: '2146-04-13T16:46:32.328Z',
                    updated_at: '4389-06-21T16:59:51.403Z',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(FullSegmentSchema)),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({ field: Type.String(), message: Type.String() }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Array(Type.Object({ message: Type.String() })) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Segment',
      tags: ['segmenting contacts', 'Segmenting Contacts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ segment_id: Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(SegmentWriteV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/senders',
    describeRoute({
      description:
        '**This endpoint allows you to create a new sender identity.**\n\n*You may create up to 100 unique sender identities.*\n\nSender identities are required to be verified before use. If your domain has been authenticated, a new sender identity will auto verify on creation. Otherwise an email will be sent to the `from.email`.',
      operationId: 'POST_marketing-senders',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SenderIDSchema)) } },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Create a Sender Identity',
      tags: ['Senders'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            address: Type.String({ description: 'The physical address of the sender identity.' }),
            address_2: Type.Optional(
              Type.String({ description: 'Additional sender identity address information.' }),
            ),
            city: Type.String({ description: 'The city of the sender identity.' }),
            country: Type.String({ description: 'The country of the sender identity.' }),
            from: Type.Object({
              email: Type.String({
                description:
                  'This is where the email will appear to originate from for your recipient',
              }),
              name: Type.String({
                description:
                  'This is the name appended to the from email field. IE - Your name or company name.',
              }),
            }),
            nickname: Type.String({
              description: 'A nickname for the sender identity. Not used for sending.',
            }),
            reply_to: Type.Optional(
              Type.Object({
                email: Type.String({
                  description: 'This is the email that your recipient will reply to.',
                }),
                name: Type.Optional(
                  Type.String({
                    description:
                      'This is the name appended to the reply to email field. IE - Your name or company name.',
                  }),
                ),
              }),
            ),
            state: Type.Optional(Type.String({ description: 'The state of the sender identity.' })),
            zip: Type.Optional(Type.String({ description: 'The zipcode of the sender identity.' })),
          },
          {
            examples: [
              {
                address: '1234 Fake St.',
                address_2: '',
                city: 'San Francisco',
                country: 'United States',
                from: { email: 'orders@example.com', name: 'Example Orders' },
                nickname: 'Example Orders',
                reply_to: { email: 'support@example.com', name: 'Example Support' },
                state: 'CA',
                zip: '94105',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve all your Single Sends.**\n\nReturns all of your Single Sends with condensed details about each, including the Single Sends' IDs. For more details about an individual Single Send, pass the Single Send's ID to the `/marketing/singlesends/{id}` endpoint.",
      operationId: 'GET_marketing-singlesends',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: Type.Optional(MetadataSchema),
                    result: Type.Optional(Type.Array(SinglesendResponseShortSchema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Single Sends',
      tags: ['Single Sends'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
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
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/singlesends',
    describeRoute({
      description:
        '**This endpoint allows you to create a new Single Send.**\n\nPlease note that if you are migrating from the previous version of Single Sends, you no longer need to pass a template ID with your request to this endpoint. Instead, you will pass all template data in the `email_config` object.',
      operationId: 'POST_marketing-singlesends',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    categories: ['unique opens'],
                    created_at: '2020-05-18T17:28:27.272Z',
                    email_config: {
                      custom_unsubscribe_url: null,
                      editor: 'code',
                      generate_plain_content: true,
                      html_content: '',
                      ip_pool: null,
                      plain_content: '',
                      sender_id: null,
                      subject: '',
                      suppression_group_id: null,
                    },
                    id: '27c21bbf-a12c-440b-b8bf-c526975328ca',
                    name: 'Example API Created Single Send',
                    send_at: '2020-06-16T00:19:55.106Z',
                    send_to: { list_ids: ['f2fe66a1-43f3-4e3a-87b1-c6a600d805f0'] },
                    status: 'scheduled',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SinglesendResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create Single Send',
      tags: ['Single Sends'],
    }),
    validator('json', toStandardSchemaV1(SinglesendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends',
    describeRoute({
      description:
        "**This endpoint allows you to delete multiple Single Sends using an array of Single Sends IDs.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a DELETE request is permanent, and your Single Sends will not be recoverable after deletion.",
      operationId: 'DELETE_marketing-singlesends',
      responses: {
        '204': { description: '' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Bulk Delete Single Sends',
      tags: ['Single Sends'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 50 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends/categories',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all the categories associated with your Single Sends.**\n\nThis endpoint will return your latest 1,000 categories.',
      operationId: 'GET_marketing-singlesends-categories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { categories: ['equipment', 'shoes', 'sports'] } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    categories: Type.Optional(
                      Type.Array(Type.String(), {
                        maxItems: 1000,
                        uniqueItems: true,
                        description:
                          'list of latest one thousand unique categories associated with all Single Sends in ascending order',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Categories',
      tags: ['Single Sends'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/singlesends/search',
    describeRoute({
      description:
        '**This endpoint allows you to search for Single Sends based on specified criteria.**\n\nYou can search for Single Sends by passing a combination of values using the `name`, `status`, and `categories` request body fields.\n\nFor example, if you want to search for all Single Sends that are "drafts" or "scheduled" and also associated with the category "shoes," your request body may look like the example below.\n\n```javascript\n{\n  "status": [\n    "draft",\n    "scheduled"\n  ],\n  "categories": [\n    "shoes"\n  ],\n}\n```',
      operationId: 'POST_marketing-singlesends-search',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    _metadata: {
                      count: 1,
                      next: 'DYEsTUDww9-',
                      prev: 'P0Enoayd',
                      self: 'nwNSrPSWt7d',
                    },
                    result: [
                      {
                        categories: ['shoes'],
                        created_at: '4739-10-29T07:11:32.476Z',
                        id: 'df25ffdf-6a96-458a-9419-6d87d3094c6b',
                        is_abtest: true,
                        name: 'single-send-1',
                        send_at: '2471-05-31T15:46:18.797Z',
                        status: 'triggered',
                        updated_at: '3263-04-09T09:05:08.193Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _metadata: Type.Optional(MetadataSchema),
                    result: Type.Optional(Type.Array(SinglesendResponseShortSchema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Single Sends Search',
      tags: ['Single Sends'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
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
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SinglesendSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/singlesends/:id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve details about one Single Send using a Single Send ID.**\n\nYou can retrieve all of your Single Sends by making a GET request to the `/marketing/singlesends` endpoint.',
      operationId: 'GET_marketing-singlesends-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: '2020-12-13T16:24:42.013Z',
                    id: '2f6dec81-43b9-4c67-a890-3a38cb63b54a',
                    name: 'single-send-1',
                    send_to: {
                      all: true,
                      segment_ids: [
                        'dad84de3-bec4-4e04-b132-2cbfd4bb3789',
                        '7dce758d-1155-4102-88d2-ca65565ac98b',
                      ],
                    },
                    status: 'scheduled',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SinglesendResponseSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Single Send by ID',
      tags: ['Single Sends'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/singlesends/:id',
    describeRoute({
      description:
        "**This endpoint allows you to duplicate an existing Single Send using its Single Send ID.**\n\nDuplicating a Single Send is useful when you want to create a Single Send but don't want to start from scratch. Once duplicated, you can update or edit the Single Send by making a PATCH request to the `/marketing/singlesends/{id}` endpoint.\n \nIf you leave the `name` field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text “Copy of ” prepended to it. The `name` field length is limited to 100 characters, so the end of the new Single Send name, including “Copy of ”, will be trimmed if the name exceeds this limit.",
      operationId: 'POST_marketing-singlesends-id',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SinglesendResponseSchema)) },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Duplicate Single Send',
      tags: ['Single Sends'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 100,
              description:
                "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id',
    describeRoute({
      description:
        "**This endpoint allows you to delete one Single Send using a Single Send ID.**\n\nTo first retrieve all your Single Sends' IDs, you can make a GET request to the `/marketing/singlensends` endpoint.\n\nPlease note that a `DELETE` request is permanent, and your Single Send will not be recoverable after deletion.",
      operationId: 'DELETE_marketing-singlesends-id',
      responses: {
        '204': { description: '' },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Single Send by ID',
      tags: ['Single Sends'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/singlesends/:id',
    describeRoute({
      description:
        '**This endpoint allows you to update a Single Send using a Single Send ID.**\n\nYou only need to pass the fields you want to update. Any blank/missing fields will remain unaltered.',
      operationId: 'PATCH_marketing-singlesends-id',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SinglesendResponseSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Single Send',
      tags: ['Single Sends'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SinglesendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/singlesends/:id/schedule',
    describeRoute({
      description:
        '**This endpoint allows you to schedule a Single Send for future delivery using a Single Send ID.**\n\nTo schedule a Single Send, you must pass a date string in ISO 8601 time format (yyyy-MM-ddTHH:mm:ssZ)  using the required `send_at` field. For example, the ISO 8601 format for 9:00 AM UTC on May 6, 2020 would be `2020-05-06T09:00:00Z`. You may also pass the string `"now"` to send the Single Send immediately.',
      operationId: 'PUT_marketing-singlesends-id-schedule',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: { value: { send_at: '3752-01-28T23:21:52.575Z', status: 'scheduled' } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    send_at: Type.Optional(Type.String({ format: 'date-time', description: '' })),
                    status: Type.Optional(Type.Literal('scheduled')),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Schedule Single Send',
      tags: ['Single Sends'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            send_at: Type.Literal('now', {
              description:
                'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
            }),
          },
          { examples: [{ send_at: '3752-01-28T23:21:52.575Z' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/singlesends/:id/schedule',
    describeRoute({
      description:
        '**This endpoint allows you to cancel a scheduled Single Send using a Single Send ID.**\n\nMaking a DELETE request to this endpoint will cancel the scheduled sending of a Single Send. The request will not delete the Single Send itself. Deleting a Single Send can be done by passing a DELETE request to `/marketing/singlesends/{id}`.',
      operationId: 'DELETE_marketing-singlesends-id-schedule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SinglesendScheduleSchema)) },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          error_id: Type.Optional(Type.String()),
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Single Send Schedule',
      tags: ['Single Sends'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve stats for all your Automations.**\n\nBy default, all of your Automations will be returned, but you can specify a selection by passing in a comma-separated list of Automation IDs as the value of the query string parameter `automation_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'getall-automation-stats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationsResponseSchema)) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Automation Stats',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          automation_ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 25 })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/export',
    describeRoute({
      description:
        '**This endpoint allows you to export Automation stats as CSV data**.\n\nYou can specify one Automation or many: include as many Automation IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a `.csv` file.',
      operationId: 'get-automations-stats-export',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ description: 'CSV data' }))),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Export Automation Stats',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 50 })),
          timezone: Type.Optional(Type.String({ default: 'UTC' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve stats for a single Automation using its ID.**\n\nMultiple Automation IDs can be retrieved using the "Get All Automation Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the single automation specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
      operationId: 'get-automation-stat',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AutomationsResponseSchema)) },
          },
          description: '',
        },
        '400': TraitErrorResponse400Response,
        '404': { description: '' },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Automation Stats by ID',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_by: Type.Optional(Type.Array(Type.Literal('step_id'))),
          step_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }),
          ),
          aggregated_by: Type.Optional(
            Type.Union([Type.Literal('day'), Type.Literal('total')], { default: 'total' }),
          ),
          start_date: Type.Optional(Type.String({ format: 'date', default: '' })),
          end_date: Type.Optional(Type.String({ format: 'date', default: '' })),
          timezone: Type.Optional(Type.String({ default: 'UTC' })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/automations/:id/links',
    describeRoute({
      description:
        '**This endpoint lets you retrieve click-tracking stats for a single Automation**.\n\nThe stats returned list the URLs embedded in your Automation and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'get-automation-link-stat',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AutomationsLinkStatsResponseSchema)),
            },
          },
          description: '',
        },
        '400': TraitErrorResponse400Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Automation Click Tracking Stats by ID',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_by: Type.Optional(Type.Array(Type.Literal('step_id'))),
          step_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), { uniqueItems: true }),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve stats for all your Single Sends.**\n\nBy default, all of your Single Sends will be returned, but you can specify a selection by passing in a comma-separated list of Single Send IDs as the value of the query string parameter `singlesend_ids`.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'getall-singlesend-stats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SinglesendsResponseSchema)) },
          },
          description: '',
        },
        '400': TraitErrorResponse400Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Single Sends Stats',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          singlesend_ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 25 })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/export',
    describeRoute({
      description:
        '**This endpoint allows you to export Single Send stats as .CSV data**.\n\nYou can specify one Single Send or many: include as many Single Send IDs as you need, separating them with commas, as the value of the `ids` query string paramter.\n\nThe data is returned as plain text response but in .CSV format, so your application making the call can present the information in whatever way is most appropriate, or just save the data as a .csv file.',
      operationId: 'get-singlesend-stats-export',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ description: 'CSV data' }))),
            },
          },
          description: '',
        },
        '400': { description: '' },
      },
      security: [{ Authorization: [] }],
      summary: 'Export Single Send Stats',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(Type.Array(Type.String(), { minItems: 1, maxItems: 50 })),
          timezone: Type.Optional(Type.String({ default: 'UTC' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve stats for an individual Single Send using a Single Send ID.**\n\nMultiple Single Send IDs can be retrieved using the "Get All Single Sends Stats" endpoint. Once you have an ID, this endpoint will return detailed stats for the Single Send specified.\n\nYou may constrain the stats returned using the `start_date` and `end_date` query string parameters. You can also use the `group_by` and `aggregated_by` query string parameters to further refine the stats returned.',
      operationId: 'get-singlesend-stat',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SinglesendsResponseSchema)) },
          },
          description: '',
        },
        '400': TraitErrorResponse400Response,
        '404': { description: '' },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Single Send Stats by ID',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          aggregated_by: Type.Optional(
            Type.Union([Type.Literal('day'), Type.Literal('total')], { default: 'total' }),
          ),
          start_date: Type.Optional(Type.String({ format: 'date', default: '' })),
          end_date: Type.Optional(Type.String({ format: 'date', default: '' })),
          timezone: Type.Optional(Type.String({ default: 'UTC' })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          group_by: Type.Optional(
            Type.Array(Type.Union([Type.Literal('ab_variation'), Type.Literal('ab_phase')])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/stats/singlesends/:id/links',
    describeRoute({
      description:
        '**This endpoint lets you retrieve click-tracking stats for one Single Send**.\n\nThe stats returned list the URLs embedded in the specified Single Send and the number of clicks each one received.\n\nResponses are paginated. You can limit the number of responses returned per batch using the `page_size` query string parameter. The default is 50, but you specify a value between 1 and 100.\n\nYou can retrieve a specific page of responses with the `page_token` query string parameter.',
      operationId: 'get-singlesend-link-stat',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SinglesendsLinkStatsResponseSchema)),
            },
          },
          description: '',
        },
        '400': TraitErrorResponse400Response,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Single Send Click Tracking Stats by ID',
      tags: ['Marketing Campaigns Stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          group_by: Type.Optional(
            Type.Array(Type.Union([Type.Literal('ab_variation'), Type.Literal('ab_phase')])),
          ),
          ab_variation_id: Type.Optional(Type.String({ format: 'uuid' })),
          ab_phase_id: Type.Optional(Type.Union([Type.Literal('test'), Type.Literal('send')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/test/send_email',
    describeRoute({
      description:
        '**This endpoint allows you to send a test marketing email to a list of email addresses**.\n\nBefore sending a marketing message, you can test it using this endpoint. You may specify up to **10 contacts** in the `emails` request body field. You must also specify a `template_id` and include either a `from_address` or `sender_id`. You can manage your templates with the [Twilio SendGrid App](https://mc.sendgrid.com/dynamic-templates) or the [Transactional Templates API](https://sendgrid.api-docs.io/v3.0/transactional-templates).\n\n> Please note that this endpoint works with Dynamic Transactional Templates only. Legacy Transactional Templates will not be delivered.\n\nFor more information about managing Dynamic Transactional Templates, see [How to Send Email with Dynamic Transactional Templates](https://sendgrid.com/docs/ui/sending-email/how-to-send-an-email-with-dynamic-transactional-templates/).\n\nYou can also test your Single Sends in the [Twilio SendGrid Marketing Campaigns UI](https://mc.sendgrid.com/single-sends).',
      operationId: 'POST_marketing-test-send_email',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '400': TraitErrorResponse400Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Send a Test Marketing Email',
      tags: ['Send Test Email'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            custom_unsubscribe_url: Type.Optional(
              Type.String({ description: 'A custom unsubscribe URL.' }),
            ),
            emails: Type.Array(Type.String({ format: 'email' }), {
              minItems: 1,
              maxItems: 10,
              uniqueItems: true,
              description: 'An array of email addresses you want to send the test message to.',
            }),
            from_address: Type.Optional(
              Type.String({
                format: 'email',
                description: 'You can either specify this address or specify a verified sender ID.',
              }),
            ),
            sender_id: Type.Optional(
              Type.Integer({
                description:
                  'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
              }),
            ),
            suppression_group_id: Type.Optional(Type.Integer()),
            template_id: Type.String({
              format: 'uuid',
              description:
                'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
            }),
            version_id_override: Type.Optional(
              Type.String({
                format: 'uuid',
                description:
                  ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
              }),
            ),
          },
          {
            examples: [
              {
                custom_unsubscribe_url: 'https://example.com/unsubscribe',
                emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
                sender_id: 6060664,
                suppression_group_id: 21865513,
                template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
                version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
