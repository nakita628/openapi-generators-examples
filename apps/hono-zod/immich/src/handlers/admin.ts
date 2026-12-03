import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ filename: z.string().regex(/^[a-zA-Z0-9_\-.]+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(9007199254740991),
          )
          .default(500)
          .exactOptional(),
        type: IntegrityReportSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/integrity/report/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/integrity/report/:type/csv',
    sValidator('param', z.object({ type: IntegrityReportSchema })),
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
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/notifications/templates/:name/preview',
    sValidator('param', z.object({ name: EmailTemplateSchema })),
    sValidator('json', TemplateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/notifications/test-email', sValidator('json', AdminConfigSmtpDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users',
    sValidator(
      'query',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        withDeleted: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/users', sValidator('json', UserAdminCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        from: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        to: z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          )
          .meta({ examples: ['2024-01-01'] })
          .exactOptional(),
        type: CalendarHeatmapTypeSchema.default('Upload').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id/preferences',
    sValidator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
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
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        isFavorite: z.stringbool().exactOptional(),
        isTrashed: z.stringbool().exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
