import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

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

export const processesHandler = new Hono()
  .get(
    '/processes',
    describeRoute({
      operationId: 'getProcesses',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                processes_response: {
                  summary: 'List of background processes with various statuses',
                  value: {
                    count: 198,
                    processes: [
                      {
                        id: 217,
                        name: 'IMPORTUSER',
                        status: 'completed',
                        info: {
                          import: {
                            invalid_emails: null,
                            duplicate_contact_id: null,
                            duplicate_ext_id: null,
                            duplicate_email_id: null,
                            duplicate_phone_id: null,
                            duplicate_whatsapp_id: null,
                            duplicate_landline_number_id: null,
                          },
                        },
                      },
                      {
                        id: 213,
                        name: 'SEARCH_EXPORT_USERS',
                        status: 'completed',
                        export_url:
                          'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                      },
                      { id: 212, name: 'IMPORTUSER', status: 'queued' },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer({
                      description: 'Total number of processes available on your account',
                      examples: [198],
                    }),
                    processes: Type.Array(
                      Type.Object({
                        id: Type.Integer({
                          description: 'Unique identifier of the process',
                          examples: [217],
                        }),
                        name: Type.Union(
                          [
                            Type.Literal('IMPORTUSER'),
                            Type.Literal('SEARCH_EXPORT_USERS'),
                            Type.Literal('TRANS-CALC'),
                            Type.Literal('TRANS-GLOBAL-CALC'),
                            Type.Literal('CAMPAIGN_PROCESSING'),
                            Type.Literal('LIST_EXPORT'),
                            Type.Literal('CONTACT_EXPORT'),
                          ],
                          { description: 'Name/type of the process', examples: ['IMPORTUSER'] },
                        ),
                        status: Type.Union(
                          [
                            Type.Literal('queued'),
                            Type.Literal('processing'),
                            Type.Literal('completed'),
                            Type.Literal('failed'),
                            Type.Literal('cancelled'),
                          ],
                          { description: 'Current status of the process', examples: ['completed'] },
                        ),
                        info: Type.Optional(
                          Type.Object(
                            {
                              import: Type.Optional(
                                Type.Object(
                                  {
                                    invalid_emails: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'URL to CSV file containing invalid email addresses, or null if none',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    duplicate_contact_id: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'URL to CSV file containing duplicate contact IDs, or null if none',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    duplicate_ext_id: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'URL to CSV file containing duplicate external IDs, or null if none',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    duplicate_email_id: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'URL to CSV file containing duplicate email IDs, or null if none',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    duplicate_phone_id: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'URL to CSV file containing duplicate phone numbers, or null if none',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    duplicate_whatsapp_id: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    duplicate_landline_number_id: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          description:
                                            'URL to CSV file containing duplicate landline numbers, or null if none',
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  {
                                    description: 'Import process details with URLs to CSV reports',
                                  },
                                ),
                              ),
                            },
                            {
                              description:
                                'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                            },
                          ),
                        ),
                        export_url: Type.Optional(
                          Type.String({
                            description:
                              'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                            examples: [
                              'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                            ],
                          }),
                        ),
                      }),
                      { description: 'List of background processes on your account' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Background processes retrieved successfully',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get background processes',
      description:
        'Retrieves a list of background processes from your Brevo account with filtering and pagination.\n\n**Use this to:**\n- Monitor background process activity and status\n- Track long-running operations and tasks\n- Find process IDs for detailed status checking\n- Review process history and performance\n- Identify failed or stuck processes for troubleshooting\n\n**Key information returned:**\n- Process details (ID, name, status)\n- Export download URLs for completed export processes\n- Import details with CSV report URLs for completed import processes\n- Total count of processes for pagination\n\n**Important considerations:**\n- Background processes handle long-running operations like imports and exports\n- Process status indicates current state (queued, processing, completed)\n- Export processes provide download URLs when completed\n- Import processes provide CSV report URLs with details about problematic records\n- Use pagination for accounts with many historical processes\n- Sort options available for creation order (ascending or descending)\n- Default limit is 10 results per page, maximum is 50\n',
      tags: ['Process'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/processes/:processId',
    describeRoute({
      operationId: 'getProcess',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                queued_process: {
                  summary: 'Process currently in queue',
                  value: { id: 217, name: 'IMPORTUSER', status: 'queued' },
                },
                completed_import_process: {
                  summary: 'Completed import process with details',
                  value: {
                    id: 217,
                    name: 'IMPORTUSER',
                    status: 'completed',
                    info: {
                      import: {
                        invalid_emails: null,
                        duplicate_contact_id: null,
                        duplicate_ext_id: null,
                        duplicate_email_id: null,
                        duplicate_phone_id: null,
                        duplicate_whatsapp_id: null,
                        duplicate_landline_number_id: null,
                      },
                    },
                  },
                },
                completed_export_process: {
                  summary: 'Completed export process with download URL',
                  value: {
                    id: 213,
                    name: 'SEARCH_EXPORT_USERS',
                    status: 'completed',
                    export_url:
                      'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({
                      description: 'Unique identifier of the process',
                      examples: [217],
                    }),
                    name: Type.Union(
                      [
                        Type.Literal('IMPORTUSER'),
                        Type.Literal('SEARCH_EXPORT_USERS'),
                        Type.Literal('TRANS-CALC'),
                        Type.Literal('TRANS-GLOBAL-CALC'),
                        Type.Literal('CAMPAIGN_PROCESSING'),
                        Type.Literal('LIST_EXPORT'),
                        Type.Literal('CONTACT_EXPORT'),
                      ],
                      { description: 'Name/type of the process', examples: ['IMPORTUSER'] },
                    ),
                    status: Type.Union(
                      [
                        Type.Literal('queued'),
                        Type.Literal('processing'),
                        Type.Literal('completed'),
                        Type.Literal('failed'),
                        Type.Literal('cancelled'),
                      ],
                      { description: 'Current status of the process', examples: ['completed'] },
                    ),
                    info: Type.Optional(
                      Type.Object(
                        {
                          import: Type.Optional(
                            Type.Object(
                              {
                                invalid_emails: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL to CSV file containing invalid email addresses, or null if none',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                duplicate_contact_id: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL to CSV file containing duplicate contact IDs, or null if none',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                duplicate_ext_id: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL to CSV file containing duplicate external IDs, or null if none',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                duplicate_email_id: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL to CSV file containing duplicate email IDs, or null if none',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                duplicate_phone_id: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL to CSV file containing duplicate phone numbers, or null if none',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                duplicate_whatsapp_id: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                duplicate_landline_number_id: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'URL to CSV file containing duplicate landline numbers, or null if none',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'Import process details with URLs to CSV reports' },
                            ),
                          ),
                        },
                        {
                          description:
                            'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                        },
                      ),
                    ),
                    export_url: Type.Optional(
                      Type.String({
                        description:
                          'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                        examples: [
                          'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Process information retrieved successfully',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': {
              examples: {
                process_not_found: {
                  summary: 'Process ID not found',
                  value: { code: 'document_not_found', message: 'processId not found' },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorModelSchema)),
            },
          },
          description: 'Process ID not found',
        },
      },
      summary: 'Get process details',
      description:
        'Retrieves detailed information about a specific background process.\n\n**Use this to:**\n- Get detailed status of a specific process\n- Monitor process progress and completion\n- Download results from completed export processes\n- Check error details for failed processes\n- Track process execution times\n\n**Key information returned:**\n- Complete process details (ID, name, status)\n- Download URLs for completed export processes\n- Import details with CSV report URLs for completed import processes\n\n**Important considerations:**\n- Process ID must exist in your account and not be deleted\n- Completed export processes include download URLs\n- Completed import processes include CSV report URLs with details about problematic records\n- Different process types return different result structures\n',
      tags: ['Process'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          processId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
