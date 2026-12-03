import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .output(
      type(
        type({
          filename: type('string').describe('Backup archive filename'),
          created: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('File modification time (when the backup was created)'),
          size: type('number.integer').describe('File size in bytes'),
          sizeFormatted: type('string').describe('Human-readable file size'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackups: t.procedure
    .output(
      type({
        jobId: type('number.integer').describe(
          'Job queue ID. Poll GET /api/v1/jobs/{jobId} for status.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsFilename: t.procedure.input(type({ filename: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBackupsFilename: t.procedure
    .input(type({ filename: 'string' }))
    .output(type({ success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupsUpload: t.procedure
    .output(
      type({
        filename: type('string').describe('Stored filename (may differ from upload name)'),
        size: type('number.integer').describe('File size in bytes'),
        sizeFormatted: type('string').describe('Human-readable file size'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsSettings: t.procedure
    .output(
      type({
        schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
          'How often automatic backups run',
        ),
        retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
          'Days to keep backups before cleanup deletes them',
        ),
        enabled: type('boolean').describe('Whether automatic backups are enabled'),
        includeDatabase: type('boolean').describe('Whether to include the database in backups'),
        compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBackupsSettings: t.procedure
    .input(
      type({
        'schedule?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
        'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
        'enabled?': 'boolean',
      }).describe('All fields are optional. Only provided fields are updated.'),
    )
    .output(
      type({
        schedule: type("'hourly' | 'daily' | 'weekly' | 'monthly'").describe(
          'How often automatic backups run',
        ),
        retentionDays: type('number.integer >= 1 & number.integer <= 365').describe(
          'Days to keep backups before cleanup deletes them',
        ),
        enabled: type('boolean').describe('Whether automatic backups are enabled'),
        includeDatabase: type('boolean').describe('Whether to include the database in backups'),
        compressionEnabled: type('boolean').describe('Whether backup compression is enabled'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
