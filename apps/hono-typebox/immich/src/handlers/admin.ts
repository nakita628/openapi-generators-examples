import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .put('/admin/config', tbValidator('json', AdminConfigDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/config/defaults', (c) => { throw new Error('Not implemented') })
  .get('/admin/config/storage-template', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/storage-template/preview',
    tbValidator('json', StorageTemplatePreviewDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/database-backups', (c) => { throw new Error('Not implemented') })
  .delete('/admin/database-backups', tbValidator('json', DatabaseBackupDeleteDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/admin/database-backups/start-restore', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/database-backups/upload',
    tbValidator('form', DatabaseBackupUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/database-backups/:filename',
    tbValidator(
      'param',
      Type.Object({ filename: Type.String({ pattern: '^[a-zA-Z0-9_\\-.]+$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: IntegrityReportSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/integrity/report/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report/:id/file',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report/:type/csv',
    tbValidator('param', Type.Object({ type: IntegrityReportSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/integrity/summary', (c) => { throw new Error('Not implemented') })
  .post('/admin/maintenance', tbValidator('json', SetMaintenanceModeDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/maintenance/detect-install', (c) => { throw new Error('Not implemented') })
  .post('/admin/maintenance/login', tbValidator('json', MaintenanceLoginDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/maintenance/status', (c) => { throw new Error('Not implemented') })
  .post('/admin/notifications', tbValidator('json', NotificationCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/notifications/templates/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name/preview',
    tbValidator('param', Type.Object({ name: EmailTemplateSchema })),
    tbValidator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/notifications/test-email', tbValidator('json', AdminConfigSmtpDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        ),
        withDeleted: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/users', tbValidator('json', UserAdminCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', UserAdminUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', UserAdminDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/calendar-heatmap',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            format: 'date',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
            examples: ['2024-01-01'],
          }),
        ),
        to: Type.Optional(
          Type.String({
            format: 'date',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))$',
            examples: ['2024-01-01'],
          }),
        ),
        type: Type.Optional(Type.Intersect([CalendarHeatmapTypeSchema], { default: 'Upload' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/preferences',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/preferences',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', UserPreferencesUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/restore',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/sessions',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/statistics',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        isFavorite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        isTrashed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        visibility: Type.Optional(AssetVisibilitySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
