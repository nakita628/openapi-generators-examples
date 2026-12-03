import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update the system configuration',
      tags: ['Config (admin)'],
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/config/defaults',
    describeRoute({
      description: 'Retrieve the default value of every system configuration property.',
      operationId: 'getAdminConfigDefaults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
            },
          },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorageTemplateOptionsResponseDtoSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorageTemplatePreviewResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Preview a storage template',
      tags: ['Config (admin)'],
    }),
    validator('json', Schema.toStandardSchemaV1(StorageTemplatePreviewDtoSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseBackupListResponseDtoSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(DatabaseBackupDeleteDtoSchema)),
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
    validator('form', Schema.toStandardSchemaV1(DatabaseBackupUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/database-backups/:filename',
    describeRoute({
      description: 'Downloads the database backup file',
      operationId: 'downloadDatabaseBackup',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download database backup',
      tags: ['Database Backups (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_\-.]+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report',
    describeRoute({
      description: 'Get all flagged items by integrity report type',
      operationId: 'getIntegrityReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrityReportResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get integrity report by type',
      tags: ['Maintenance (admin)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThan(0),
              Schema.isLessThanOrEqualTo(9007199254740991),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          type: IntegrityReportSchema,
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download flagged file',
      tags: ['Maintenance (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Export integrity report by type as CSV',
      tags: ['Maintenance (admin)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: IntegrityReportSchema }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrityReportSummaryResponseDtoSchema)),
            },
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
    validator('json', Schema.toStandardSchemaV1(SetMaintenanceModeDtoSchema)),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MaintenanceDetectInstallResponseDtoSchema),
              ),
            },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MaintenanceAuthDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Log into maintenance mode',
      tags: ['Maintenance (admin)'],
    }),
    validator('json', Schema.toStandardSchemaV1(MaintenanceLoginDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/maintenance/status',
    describeRoute({
      description: 'Fetch information about the currently running maintenance action.',
      operationId: 'getMaintenanceStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MaintenanceStatusResponseDtoSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a notification',
      tags: ['Notifications (admin)'],
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationCreateDtoSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Render email template',
      tags: ['Notifications (admin)', 'Deprecated'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TemplateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name/preview',
    describeRoute({
      description: 'Render the provided email template as an HTML document.',
      operationId: 'previewNotificationTemplateAdmin',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Preview email template',
      tags: ['Notifications (admin)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: EmailTemplateSchema }))),
    validator('json', Schema.toStandardSchemaV1(TemplateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/test-email',
    describeRoute({
      description: 'Send a test email using the provided SMTP configuration.',
      operationId: 'sendTestEmailAdmin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TestEmailResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Send test email',
      tags: ['Notifications (admin)'],
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigSmtpDtoSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserAdminResponseDtoSchema))),
            },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
          withDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a user',
      tags: ['Users (admin)'],
    }),
    validator('json', Schema.toStandardSchemaV1(UserAdminCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id',
    describeRoute({
      description: 'Retrieve  a specific user by their ID.',
      operationId: 'getUserAdmin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserAdminUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id',
    describeRoute({
      description: 'Delete a user.',
      operationId: 'deleteUserAdmin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserAdminDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/calendar-heatmap',
    describeRoute({
      description: 'Retrieve activity counts for a specified period, in a calendar heatmap format.',
      operationId: 'getUserCalendarHeatmapAdmin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CalendarHeatmapResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve calendar heatmap activity',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          ),
          type: CalendarHeatmapTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Upload')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserPreferencesResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user preferences',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserPreferencesResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update user preferences',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserPreferencesUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/restore',
    describeRoute({
      description: 'Restore a previously deleted user.',
      operationId: 'restoreUserAdmin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Restore a deleted user',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user sessions',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetStatsResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve user statistics',
      tags: ['Users (admin)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isFavorite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          isTrashed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          visibility: Schema.optionalKey(AssetVisibilitySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
