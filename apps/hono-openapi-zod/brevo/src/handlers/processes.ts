import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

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
                z.object({
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Total number of processes available on your account',
                      examples: [198],
                    }),
                  processes: z
                    .array(
                      z.object({
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Unique identifier of the process',
                            examples: [217],
                          }),
                        name: z
                          .enum([
                            'IMPORTUSER',
                            'SEARCH_EXPORT_USERS',
                            'TRANS-CALC',
                            'TRANS-GLOBAL-CALC',
                            'CAMPAIGN_PROCESSING',
                            'LIST_EXPORT',
                            'CONTACT_EXPORT',
                          ])
                          .meta({
                            description: 'Name/type of the process',
                            examples: ['IMPORTUSER'],
                          }),
                        status: z
                          .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
                          .meta({
                            description: 'Current status of the process',
                            examples: ['completed'],
                          }),
                        info: z
                          .object({
                            import: z
                              .object({
                                invalid_emails: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'URL to CSV file containing invalid email addresses, or null if none',
                                  })
                                  .exactOptional(),
                                duplicate_contact_id: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'URL to CSV file containing duplicate contact IDs, or null if none',
                                  })
                                  .exactOptional(),
                                duplicate_ext_id: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'URL to CSV file containing duplicate external IDs, or null if none',
                                  })
                                  .exactOptional(),
                                duplicate_email_id: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'URL to CSV file containing duplicate email IDs, or null if none',
                                  })
                                  .exactOptional(),
                                duplicate_phone_id: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'URL to CSV file containing duplicate phone numbers, or null if none',
                                  })
                                  .exactOptional(),
                                duplicate_whatsapp_id: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                                  })
                                  .exactOptional(),
                                duplicate_landline_number_id: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'URL to CSV file containing duplicate landline numbers, or null if none',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Import process details with URLs to CSV reports',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                          })
                          .exactOptional(),
                        export_url: z
                          .url()
                          .meta({
                            description:
                              'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                            examples: [
                              'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                            ],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of background processes on your account' }),
                }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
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
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Unique identifier of the process', examples: [217] }),
                  name: z
                    .enum([
                      'IMPORTUSER',
                      'SEARCH_EXPORT_USERS',
                      'TRANS-CALC',
                      'TRANS-GLOBAL-CALC',
                      'CAMPAIGN_PROCESSING',
                      'LIST_EXPORT',
                      'CONTACT_EXPORT',
                    ])
                    .meta({ description: 'Name/type of the process', examples: ['IMPORTUSER'] }),
                  status: z
                    .enum(['queued', 'processing', 'completed', 'failed', 'cancelled'])
                    .meta({
                      description: 'Current status of the process',
                      examples: ['completed'],
                    }),
                  info: z
                    .object({
                      import: z
                        .object({
                          invalid_emails: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'URL to CSV file containing invalid email addresses, or null if none',
                            })
                            .exactOptional(),
                          duplicate_contact_id: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'URL to CSV file containing duplicate contact IDs, or null if none',
                            })
                            .exactOptional(),
                          duplicate_ext_id: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'URL to CSV file containing duplicate external IDs, or null if none',
                            })
                            .exactOptional(),
                          duplicate_email_id: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'URL to CSV file containing duplicate email IDs, or null if none',
                            })
                            .exactOptional(),
                          duplicate_phone_id: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'URL to CSV file containing duplicate phone numbers, or null if none',
                            })
                            .exactOptional(),
                          duplicate_whatsapp_id: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                            })
                            .exactOptional(),
                          duplicate_landline_number_id: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'URL to CSV file containing duplicate landline numbers, or null if none',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Import process details with URLs to CSV reports' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                    })
                    .exactOptional(),
                  export_url: z
                    .url()
                    .meta({
                      description:
                        'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                      examples: [
                        'https://s3.eu-west-1.amazonaws.com/api-export.example.com/upload/contacts_export.csv',
                      ],
                    })
                    .exactOptional(),
                }),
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
              schema: resolver(ErrorModelSchema),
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
    validator('param', z.object({ processId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
