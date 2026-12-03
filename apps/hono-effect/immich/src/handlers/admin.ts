import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AdminConfigDtoSchema,
  AdminConfigSmtpDtoSchema,
  AssetVisibilitySchema,
  CalendarHeatmapTypeSchema,
  DatabaseBackupDeleteDtoSchema,
  DatabaseBackupUploadDtoSchema,
  EmailTemplateSchema,
  IntegrityReportSchema,
  MaintenanceLoginDtoSchema,
  NotificationCreateDtoSchema,
  SetMaintenanceModeDtoSchema,
  StorageTemplatePreviewDtoSchema,
  TemplateDtoSchema,
  UserAdminCreateDtoSchema,
  UserAdminDeleteDtoSchema,
  UserAdminUpdateDtoSchema,
  UserPreferencesUpdateDtoSchema,
} from '../components'

export const adminHandler = new Hono()
  .post('/admin/auth/unlink-all', (c) => { throw new Error('Not implemented') })
  .get('/admin/config', (c) => { throw new Error('Not implemented') })
  .put(
    '/admin/config',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/config/defaults', (c) => { throw new Error('Not implemented') })
  .get('/admin/config/storage-template', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/storage-template/preview',
    sValidator('json', Schema.toStandardSchemaV1(StorageTemplatePreviewDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/database-backups', (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/database-backups',
    sValidator('json', Schema.toStandardSchemaV1(DatabaseBackupDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/database-backups/start-restore', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/database-backups/upload',
    sValidator('form', Schema.toStandardSchemaV1(DatabaseBackupUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/database-backups/:filename',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_\-.]+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: IntegrityReportSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/integrity/summary', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/maintenance',
    sValidator('json', Schema.toStandardSchemaV1(SetMaintenanceModeDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/maintenance/detect-install', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/maintenance/login',
    sValidator('json', Schema.toStandardSchemaV1(MaintenanceLoginDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/maintenance/status', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/notifications',
    sValidator('json', Schema.toStandardSchemaV1(NotificationCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TemplateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name/preview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: EmailTemplateSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(TemplateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/test-email',
    sValidator('json', Schema.toStandardSchemaV1(AdminConfigSmtpDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(UserAdminCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id',
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(UserAdminUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(UserAdminDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/calendar-heatmap',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(UserPreferencesUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/restore',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
