import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  count: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Total number of processes available on your account'),
                  processes: type(
                    type({
                      id: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Unique identifier of the process'),
                      name: type(
                        "'IMPORTUSER' | 'SEARCH_EXPORT_USERS' | 'TRANS-CALC' | 'TRANS-GLOBAL-CALC' | 'CAMPAIGN_PROCESSING' | 'LIST_EXPORT' | 'CONTACT_EXPORT'",
                      ).describe('Name/type of the process'),
                      status: type(
                        "'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'",
                      ).describe('Current status of the process'),
                      'info?': type({
                        'import?': type({
                          'invalid_emails?': type('string | null').describe(
                            'URL to CSV file containing invalid email addresses, or null if none',
                          ),
                          'duplicate_contact_id?': type('string | null').describe(
                            'URL to CSV file containing duplicate contact IDs, or null if none',
                          ),
                          'duplicate_ext_id?': type('string | null').describe(
                            'URL to CSV file containing duplicate external IDs, or null if none',
                          ),
                          'duplicate_email_id?': type('string | null').describe(
                            'URL to CSV file containing duplicate email IDs, or null if none',
                          ),
                          'duplicate_phone_id?': type('string | null').describe(
                            'URL to CSV file containing duplicate phone numbers, or null if none',
                          ),
                          'duplicate_whatsapp_id?': type('string | null').describe(
                            'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                          ),
                          'duplicate_landline_number_id?': type('string | null').describe(
                            'URL to CSV file containing duplicate landline numbers, or null if none',
                          ),
                        }).describe('Import process details with URLs to CSV reports'),
                      }).describe(
                        'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                      ),
                      'export_url?': type('string.url').describe(
                        'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                      ),
                    }),
                  )
                    .array()
                    .describe('List of background processes on your account'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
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
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Unique identifier of the process'),
                  name: type(
                    "'IMPORTUSER' | 'SEARCH_EXPORT_USERS' | 'TRANS-CALC' | 'TRANS-GLOBAL-CALC' | 'CAMPAIGN_PROCESSING' | 'LIST_EXPORT' | 'CONTACT_EXPORT'",
                  ).describe('Name/type of the process'),
                  status: type(
                    "'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'",
                  ).describe('Current status of the process'),
                  'info?': type({
                    'import?': type({
                      'invalid_emails?': type('string | null').describe(
                        'URL to CSV file containing invalid email addresses, or null if none',
                      ),
                      'duplicate_contact_id?': type('string | null').describe(
                        'URL to CSV file containing duplicate contact IDs, or null if none',
                      ),
                      'duplicate_ext_id?': type('string | null').describe(
                        'URL to CSV file containing duplicate external IDs, or null if none',
                      ),
                      'duplicate_email_id?': type('string | null').describe(
                        'URL to CSV file containing duplicate email IDs, or null if none',
                      ),
                      'duplicate_phone_id?': type('string | null').describe(
                        'URL to CSV file containing duplicate phone numbers, or null if none',
                      ),
                      'duplicate_whatsapp_id?': type('string | null').describe(
                        'URL to CSV file containing duplicate WhatsApp numbers, or null if none',
                      ),
                      'duplicate_landline_number_id?': type('string | null').describe(
                        'URL to CSV file containing duplicate landline numbers, or null if none',
                      ),
                    }).describe('Import process details with URLs to CSV reports'),
                  }).describe(
                    'Additional process information, only returned for completed IMPORTUSER processes. Contains URLs to CSV files with details about problematic records.',
                  ),
                  'export_url?': type('string.url').describe(
                    'Download URL for completed export processes (returned for SEARCH_EXPORT_USERS, SEARCH_EXPORT_USERS_API, CAMPAIGN_USER_DETAILS, and EXPORT_WEBHOOK process types)',
                  ),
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
    validator(
      'param',
      type({
        processId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
