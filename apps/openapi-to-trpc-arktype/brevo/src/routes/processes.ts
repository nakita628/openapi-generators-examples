import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const processesRouter = t.router({
  getProcesses: t.procedure
    .input(
      type({
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    )
    .output(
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
            status: type("'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'").describe(
              'Current status of the process',
            ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProcessesProcessId: t.procedure
    .input(
      type({
        processId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
        status: type("'queued' | 'processing' | 'completed' | 'failed' | 'cancelled'").describe(
          'Current status of the process',
        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
