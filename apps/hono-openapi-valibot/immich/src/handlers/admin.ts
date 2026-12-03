import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AdminConfigDtoSchema,
  AdminConfigSmtpDtoSchema,
  AssetStatsResponseDtoSchema,
  AssetVisibilitySchema,
  CalendarHeatmapResponseDtoSchema,
  CalendarHeatmapTypeSchema,
  DatabaseBackupDeleteDtoSchema,
  DatabaseBackupListResponseDtoSchema,
  DatabaseBackupUploadDtoSchema,
  EmailTemplateSchema,
  IntegrityReportSchema,
  IntegrityReportResponseDtoSchema,
  IntegrityReportSummaryResponseDtoSchema,
  MaintenanceAuthDtoSchema,
  MaintenanceDetectInstallResponseDtoSchema,
  MaintenanceLoginDtoSchema,
  MaintenanceStatusResponseDtoSchema,
  NotificationCreateDtoSchema,
  NotificationDtoSchema,
  SessionResponseDtoSchema,
  SetMaintenanceModeDtoSchema,
  StorageTemplateOptionsResponseDtoSchema,
  StorageTemplatePreviewDtoSchema,
  StorageTemplatePreviewResponseDtoSchema,
  TemplateDtoSchema,
  TemplateResponseDtoSchema,
  TestEmailResponseDtoSchema,
  UserAdminCreateDtoSchema,
  UserAdminDeleteDtoSchema,
  UserAdminResponseDtoSchema,
  UserAdminUpdateDtoSchema,
  UserPreferencesResponseDtoSchema,
  UserPreferencesUpdateDtoSchema,
} from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/auth/unlink-all',
    describeRoute({
      description: 'Unlinks all OAuth accounts associated with user accounts in the system.',
      operationId: 'unlinkAllOAuthAccountsAdmin',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Unlink all OAuth accounts',
      tags: ['Authentication (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/config',
    describeRoute({
      description: 'Retrieve admin configuration.',
      operationId: 'getAdminConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminConfigDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get the admin configuration',
      tags: ['Config (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/config',
    describeRoute({
      description: 'Update the system configuration with a new system configuration.',
      operationId: 'updateAdminConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminConfigDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update the system configuration',
      tags: ['Config (admin)'],
    }),
    validator('json', AdminConfigDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/config/defaults',
    describeRoute({
      description: 'Retrieve the default value of every system configuration property.',
      operationId: 'getAdminConfigDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminConfigDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get the system configuration defaults',
      tags: ['Config (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/config/storage-template',
    describeRoute({
      description:
        'Retrieve the storage template variables and the preset templates, each with an example path.',
      operationId: 'getAdminStorageTemplateOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StorageTemplateOptionsResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get storage template options',
      tags: ['Config (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/config/storage-template/preview',
    describeRoute({
      description: 'Render an example path from the provided storage template.',
      operationId: 'previewStorageTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StorageTemplatePreviewResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Preview a storage template',
      tags: ['Config (admin)'],
    }),
    validator('json', StorageTemplatePreviewDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/database-backups',
    describeRoute({
      description: 'Get the list of the successful and failed backups',
      operationId: 'listDatabaseBackups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DatabaseBackupListResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List database backups',
      tags: ['Database Backups (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/database-backups',
    describeRoute({
      description: 'Delete a backup by its filename',
      operationId: 'deleteDatabaseBackup',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete database backup',
      tags: ['Database Backups (admin)'],
    }),
    validator('json', DatabaseBackupDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/database-backups/start-restore',
    describeRoute({
      description:
        'Put Immich into maintenance mode to restore a backup (Immich must not be configured)',
      operationId: 'startDatabaseRestoreFlow',
      responses: { '201': { description: '' } },
      summary: 'Start database backup restore flow',
      tags: ['Database Backups (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/database-backups/upload',
    describeRoute({
      description: 'Uploads .sql/.sql.gz file to restore backup from',
      operationId: 'uploadDatabaseBackup',
      responses: { '201': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Upload database backup',
      tags: ['Database Backups (admin)'],
    }),
    validator('form', DatabaseBackupUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/database-backups/:filename',
    describeRoute({
      description: 'Downloads the database backup file',
      operationId: 'downloadDatabaseBackup',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download database backup',
      tags: ['Database Backups (admin)'],
    }),
    validator('param', v.object({ filename: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-.]+$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report',
    describeRoute({
      description: 'Get all flagged items by integrity report type',
      operationId: 'getIntegrityReport',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IntegrityReportResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get integrity report by type',
      tags: ['Maintenance (admin)'],
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(9007199254740991),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        type: IntegrityReportSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/integrity/report/:id',
    describeRoute({
      description:
        'Delete a given report item and perform corresponding deletion (e.g. trash asset, delete file)',
      operationId: 'deleteIntegrityReport',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete integrity report item',
      tags: ['Maintenance (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report/:id/file',
    describeRoute({
      description: 'Download the untracked/broken file if one exists',
      operationId: 'getIntegrityReportFile',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download flagged file',
      tags: ['Maintenance (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report/:type/csv',
    describeRoute({
      description: 'Get all integrity report entries for a given type as a CSV',
      operationId: 'getIntegrityReportCsv',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Export integrity report by type as CSV',
      tags: ['Maintenance (admin)'],
    }),
    validator('param', v.object({ type: IntegrityReportSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/summary',
    describeRoute({
      description: 'Get a count of the items flagged in each integrity report',
      operationId: 'getIntegrityReportSummary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(IntegrityReportSummaryResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get integrity report summary',
      tags: ['Maintenance (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/maintenance',
    describeRoute({
      description: 'Put Immich into or take it out of maintenance mode',
      operationId: 'setMaintenanceMode',
      responses: { '201': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Set maintenance mode',
      tags: ['Maintenance (admin)'],
    }),
    validator('json', SetMaintenanceModeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/maintenance/detect-install',
    describeRoute({
      description: 'Collect integrity checks and other heuristics about local data.',
      operationId: 'detectPriorInstall',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MaintenanceDetectInstallResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Detect existing install',
      tags: ['Maintenance (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/maintenance/login',
    describeRoute({
      description:
        'Login with maintenance token or cookie to receive current information and perform further actions.',
      operationId: 'maintenanceLogin',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MaintenanceAuthDtoSchema) } },
          description: '',
        },
      },
      summary: 'Log into maintenance mode',
      tags: ['Maintenance (admin)'],
    }),
    validator('json', MaintenanceLoginDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/maintenance/status',
    describeRoute({
      description: 'Fetch information about the currently running maintenance action.',
      operationId: 'getMaintenanceStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MaintenanceStatusResponseDtoSchema) } },
          description: '',
        },
      },
      summary: 'Get maintenance mode status',
      tags: ['Maintenance (admin)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications',
    describeRoute({
      description: 'Create a new notification for a specific user.',
      operationId: 'createNotification',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NotificationDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a notification',
      tags: ['Notifications (admin)'],
    }),
    validator('json', NotificationCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name',
    describeRoute({
      deprecated: true,
      description: 'Retrieve a preview of the provided email template.',
      operationId: 'getNotificationTemplateAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TemplateResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Render email template',
      tags: ['Notifications (admin)', 'Deprecated'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name/preview',
    describeRoute({
      description: 'Render the provided email template as an HTML document.',
      operationId: 'previewNotificationTemplateAdmin',
      responses: {
        '200': { content: { 'text/html': { schema: resolver(v.string()) } }, description: '' },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Preview email template',
      tags: ['Notifications (admin)'],
    }),
    validator('param', v.object({ name: EmailTemplateSchema })),
    validator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/test-email',
    describeRoute({
      description: 'Send a test email using the provided SMTP configuration.',
      operationId: 'sendTestEmailAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestEmailResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Send test email',
      tags: ['Notifications (admin)'],
    }),
    validator('json', AdminConfigSmtpDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    describeRoute({
      description: 'Search for users.',
      operationId: 'searchUsersAdmin',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(UserAdminResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search users',
      tags: ['Users (admin)'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          withDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users',
    describeRoute({
      description: 'Create a new user.',
      operationId: 'createUserAdmin',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserAdminResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a user',
      tags: ['Users (admin)'],
    }),
    validator('json', UserAdminCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id',
    describeRoute({
      description: 'Retrieve  a specific user by their ID.',
      operationId: 'getUserAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserAdminResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id',
    describeRoute({
      description: 'Update an existing user.',
      operationId: 'updateUserAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserAdminResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', UserAdminUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id',
    describeRoute({
      description: 'Delete a user.',
      operationId: 'deleteUserAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserAdminResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', UserAdminDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/calendar-heatmap',
    describeRoute({
      description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
      operationId: 'getUserCalendarHeatmapAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarHeatmapResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve calendar heatmap activity',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2024-01-01'] }),
          ),
        ),
        type: v.optional(CalendarHeatmapTypeSchema, 'Upload'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/preferences',
    describeRoute({
      description: 'Retrieve the preferences of a specific user.',
      operationId: 'getUserPreferencesAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPreferencesResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user preferences',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/preferences',
    describeRoute({
      description: 'Update the preferences of a specific user.',
      operationId: 'updateUserPreferencesAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPreferencesResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update user preferences',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator('json', UserPreferencesUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/restore',
    describeRoute({
      description: 'Restore a previously deleted user.',
      operationId: 'restoreUserAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserAdminResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Restore a deleted user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/sessions',
    describeRoute({
      description: 'Retrieve all sessions for a specific user.',
      operationId: 'getUserSessionsAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SessionResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user sessions',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/statistics',
    describeRoute({
      description: 'Retrieve asset statistics for a specific user.',
      operationId: 'getUserStatisticsAdmin',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetStatsResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user statistics',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          isFavorite: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          isTrashed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          visibility: AssetVisibilitySchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
