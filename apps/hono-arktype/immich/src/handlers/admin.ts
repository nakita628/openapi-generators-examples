import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .put('/admin/config', sValidator('json', AdminConfigDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/config/defaults', (c) => { throw new Error('Not implemented') })
  .get('/admin/config/storage-template', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/config/storage-template/preview',
    sValidator('json', StorageTemplatePreviewDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/database-backups', (c) => { throw new Error('Not implemented') })
  .delete('/admin/database-backups', sValidator('json', DatabaseBackupDeleteDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/admin/database-backups/start-restore', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/database-backups/upload',
    sValidator('form', DatabaseBackupUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/database-backups/:filename',
    sValidator('param', type({ filename: type('string').and(/^[a-zA-Z0-9_\-.]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 9007199254740991'),
        type: IntegrityReportSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/integrity/report/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report/:id/file',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report/:type/csv',
    sValidator('param', type({ type: IntegrityReportSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/integrity/summary', (c) => { throw new Error('Not implemented') })
  .post('/admin/maintenance', sValidator('json', SetMaintenanceModeDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/maintenance/detect-install', (c) => { throw new Error('Not implemented') })
  .post('/admin/maintenance/login', sValidator('json', MaintenanceLoginDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/maintenance/status', (c) => { throw new Error('Not implemented') })
  .post('/admin/notifications', sValidator('json', NotificationCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/notifications/templates/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name/preview',
    sValidator('param', type({ name: EmailTemplateSchema })),
    sValidator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/notifications/test-email', sValidator('json', AdminConfigSmtpDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users',
    sValidator(
      'query',
      type({
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'withDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/users', sValidator('json', UserAdminCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', UserAdminUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', UserAdminDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/calendar-heatmap',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': CalendarHeatmapTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/preferences',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/preferences',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator('json', UserPreferencesUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/restore',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/sessions',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/statistics',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'visibility?': AssetVisibilitySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
