import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  CacheInvalidationRequestSchemaSchema,
  CanvasRestApiPostSchema,
  CanvasRestApiPutSchema,
  ChartCacheWarmUpRequestSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataStopSchemaSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  CurrentUserPutSchemaSchema,
  DashboardChartCustomizationsConfigUpdateSchemaSchema,
  DashboardColorsConfigUpdateSchemaSchema,
  DashboardCopySchemaSchema,
  DashboardExportXlsxPostSchemaSchema,
  DashboardNativeFiltersConfigUpdateSchemaSchema,
  DashboardPermalinkStateSchemaSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DashboardScreenshotPostSchemaSchema,
  DatabaseOAuth2TokensDeleteSchemaSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  DatasetCacheWarmUpRequestSchemaSchema,
  DatasetDuplicateSchemaSchema,
  DatasetPurgeRequestSchemaSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DatasourceQuerySchemaSchema,
  EmbeddedDashboardConfigSchema,
  EstimateQueryCostSchemaSchema,
  ExecutePayloadSchemaSchema,
  ExplorePermalinkStateSchemaSchema,
  FormDataPostSchemaSchema,
  FormDataPutSchemaSchema,
  FormatQueryPayloadSchemaSchema,
  GetOrCreateDatasetSchemaSchema,
  GuestTokenCreateSchema,
  LogRestApiPostSchema,
  PartitionMappingPreviewSchemaSchema,
  PasswordRecoveryRequestSchemaSchema,
  PasswordRecoveryResetSchemaSchema,
  RLSRestApiPostSchema,
  RLSRestApiPutSchema,
  ReportConfigurationSchemaSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  RoleGroupPutSchemaSchema,
  RolePermissionPostSchemaSchema,
  RoleUserPutSchemaSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  SemanticViewRestApiPutSchema,
  StopQuerySchemaSchema,
  SupersetPermissionViewMenuApiPostSchema,
  SupersetPermissionViewMenuApiPutSchema,
  SupersetRoleApiPostSchema,
  SupersetRoleApiPutSchema,
  TagPostBulkSchemaSchema,
  TagRestApiPostSchema,
  TagRestApiPutSchema,
  TemporaryCachePostSchemaSchema,
  TemporaryCachePutSchemaSchema,
  ThemeRestApiPostSchema,
  ThemeRestApiPutSchema,
  ValidateSQLRequestSchema,
  ViewMenuApiPostSchema,
  ViewMenuApiPutSchema,
  WidgetRestApiPostSchema,
  WidgetRestApiPutSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/advanced_data_type/convert', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/advanced_data_type/types', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/annotation_layer/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/annotation_layer/',
    sValidator('json', AnnotationLayerRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/annotation_layer/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/annotation_layer/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/annotation_layer/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/annotation_layer/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AnnotationLayerRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/annotation_layer/:pk/annotation/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AnnotationRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AnnotationRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        annotation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/assets/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/assets/import/',
    sValidator(
      'form',
      z.object({
        bundle: z.file().meta({ description: 'upload file (ZIP or JSON)' }).exactOptional(),
        encrypted_extra_secrets: z
          .string()
          .meta({
            description:
              'JSON map of secret values for masked encrypted_extra fields. Each key is a database file path and the value is a map of JSONPath expressions to secret values. For example: `{"databases/db.yaml": {"$.credentials_info.secret": "foo"}}`.',
          })
          .exactOptional(),
        overwrite: z
          .stringbool()
          .meta({
            description:
              'overwrite existing assets? Defaults to ``true`` for backwards compatibility. When ``false``, the import fails if any of the assets already exist.',
          })
          .exactOptional(),
        passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        sparse: z
          .stringbool()
          .meta({ description: 'allow sparse update of resources' })
          .exactOptional(),
        ssh_tunnel_passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_key_passwords: z
          .string()
          .meta({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_keys: z
          .string()
          .meta({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/available_domains/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/cachekey/invalidate',
    sValidator('json', CacheInvalidationRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/canvas/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/canvas/', sValidator('json', CanvasRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/canvas/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/canvas/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/canvas/draft', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/canvas/draft', (c) => { throw new Error('Not implemented') })
  .patch('/api/v1/canvas/draft', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/canvas/draft/commit', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/canvas/draft/redo', sValidator('json', z.object({ revision: z.int() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/canvas/draft/undo', sValidator('json', z.object({ revision: z.int() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/canvas/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/canvas/schema', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/canvas/:id_or_uuid/definition',
    sValidator(
      'param',
      z.object({ id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:id_or_uuid/definition/changes',
    sValidator(
      'param',
      z.object({ id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }) }),
    ),
    sValidator(
      'query',
      z.object({
        since: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/draft',
    sValidator('param', z.object({ id_or_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/placement/:placement_id/data',
    sValidator(
      'param',
      z.object({
        id_or_uuid: z.string().meta({ description: 'The canvas id or UUID' }),
        placement_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({ runtime_filters: z.array(z.xor([z.any(), z.any()])).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/canvas/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CanvasRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canvas/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/',
    sValidator('param', z.object({ uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/restore',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/chart/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/chart/', sValidator('json', ChartRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/chart/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/chart/_info', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/chart/data', sValidator('json', ChartDataQueryContextSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/chart/data/stop', sValidator('json', ChartDataStopSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/chart/export/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/chart/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/chart/import/',
    sValidator(
      'form',
      z.object({
        encrypted_extra_secrets: z
          .string()
          .meta({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          })
          .exactOptional(),
        formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing charts?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_key_passwords: z
          .string()
          .meta({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_keys: z
          .string()
          .meta({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/chart/warm_up_cache',
    sValidator('json', ChartCacheWarmUpRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:id_or_uuid',
    sValidator('param', z.object({ id_or_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/chart/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ChartRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/chart/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/cache_screenshot/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/data/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        format: z.string().exactOptional(),
        type: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
        filters_dashboard_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/deck_layers/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:pk/favorites/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/chart/:pk/favorites/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/screenshot/:digest/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        digest: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/thumbnail/:digest/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        digest: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/activity/',
    sValidator('param', z.object({ uuid_str: z.uuid() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
        q: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/',
    sValidator('param', z.object({ uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/restore',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/chart/:uuid/purge', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/chart/:uuid/restore', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/css_template/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/css_template/', sValidator('json', CssTemplateRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/css_template/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/css_template/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/css_template/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/css_template/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/css_template/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CssTemplateRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/css_template/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dashboard/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/dashboard/', sValidator('json', DashboardRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/dashboard/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dashboard/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dashboard/export/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/dashboard/export_xlsx/download/:job_id/',
    sValidator('param', z.object({ job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/export_xlsx/status/:job_id/',
    sValidator('param', z.object({ job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dashboard/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/dashboard/import/',
    sValidator(
      'form',
      z.object({
        encrypted_extra_secrets: z
          .string()
          .meta({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          })
          .exactOptional(),
        formData: z.file().meta({ description: 'upload file (ZIP or JSON)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing dashboards?' })
          .exactOptional(),
        overwrite_all: z
          .stringbool()
          .meta({ description: 'overwrite all existing assets within the dashboard?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_key_passwords: z
          .string()
          .meta({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_keys: z
          .string()
          .meta({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/permalink/:key',
    sValidator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/charts',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/copy/',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    sValidator('json', DashboardCopySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/datasets',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/embedded',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:id_or_slug/embedded',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    sValidator('json', EmbeddedDashboardConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/embedded',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    sValidator('json', EmbeddedDashboardConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:id_or_slug/embedded',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/tabs',
    sValidator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DashboardRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/cache_dashboard_screenshot/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DashboardScreenshotPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/chart_customizations',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DashboardChartCustomizationsConfigUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/colors',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        mark_updated: z
          .stringbool()
          .meta({ description: 'Whether to update the dashboard changed_on field' })
          .exactOptional(),
      }),
    ),
    sValidator('json', DashboardColorsConfigUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/export_as_example/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        export_data: z.stringbool().default(true).exactOptional(),
        sample_rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/export_xlsx/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DashboardExportXlsxPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/favorites/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk/favorites/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/filter_state',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        tab_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TemporaryCachePostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/filter_state/:key',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/filter_state/:key',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        tab_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', TemporaryCachePutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk/filter_state/:key',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        key: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        tab_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/filters',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DashboardNativeFiltersConfigUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/permalink',
    sValidator('param', z.object({ pk: z.string() })),
    sValidator('json', DashboardPermalinkStateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/screenshot/:digest/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        digest: z.string(),
      }),
    ),
    sValidator('query', z.object({ download_format: z.enum(['png', 'pdf']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/thumbnail/:digest/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        digest: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/activity/',
    sValidator('param', z.object({ uuid_str: z.uuid() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
        q: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/',
    sValidator('param', z.object({ uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    sValidator(
      'query',
      z.object({ include_restore_impact: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/restore',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid/purge',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid/restore',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/database/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/database/', sValidator('json', DatabaseRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/database/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/database/available/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/database/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/database/import/',
    sValidator(
      'form',
      z.object({
        encrypted_extra_secrets: z
          .string()
          .meta({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets. (e.g., `{"databases/MyDatabase.yaml": {"$.credentials_info.private_key": "actual_key"}}`).',
          })
          .exactOptional(),
        formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing databases?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_key_passwords: z
          .string()
          .meta({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_keys: z
          .string()
          .meta({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/oauth2/',
    sValidator(
      'query',
      z.object({
        state: z.string().exactOptional(),
        code: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        error: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/test_connection/',
    sValidator('json', DatabaseTestConnectionSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/upload_metadata/',
    sValidator(
      'form',
      z.object({
        delimiter: z
          .string()
          .meta({
            description:
              'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
          })
          .exactOptional(),
        file: z.file().meta({ description: 'The file to upload' }),
        header_row: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
          })
          .exactOptional(),
        type: z.enum(['csv', 'excel', 'columnar']).meta({ description: 'File type to upload' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/validate_parameters/',
    sValidator('json', DatabaseValidateParametersSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/database/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DatabaseRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/database/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/catalogs/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/connection',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/encrypted_extra_hints/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/function_names/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/oauth2_tokens/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/all/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/delete/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DatabaseOAuth2TokensDeleteSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/related_objects/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/schemas/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/schemas_access_for_file_upload/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/:schema_name/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/sync_permissions/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table/:table_name/:schema_name/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_extra/:table_name/:schema_name/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        table_name: z.string(),
        schema_name: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_metadata/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        name: z.string(),
        schema: z.string().exactOptional(),
        catalog: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_metadata/extra/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        name: z.string(),
        schema: z.string().exactOptional(),
        catalog: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/tables/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/upload/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        already_exists: z
          .enum(['fail', 'replace', 'append'])
          .default('fail')
          .meta({
            description: 'What to do if the table already exists accepts: fail, replace, append',
          })
          .exactOptional(),
        column_data_types: z
          .string()
          .meta({
            description:
              "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
          })
          .exactOptional(),
        column_dates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
          })
          .exactOptional(),
        columns_read: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A List of the column names that should be read' })
          .exactOptional(),
        dataframe_index: z
          .stringbool()
          .meta({ description: 'Write dataframe index as a column.' })
          .exactOptional(),
        day_first: z
          .stringbool()
          .meta({ description: '[CSV only] DD/MM format dates, international and European format' })
          .exactOptional(),
        decimal_character: z
          .string()
          .meta({
            description:
              "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
          })
          .exactOptional(),
        delimiter: z
          .string()
          .meta({
            description:
              '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
          })
          .exactOptional(),
        file: z.string().meta({ description: 'The file to upload' }),
        header_row: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
          })
          .exactOptional(),
        index_column: z
          .string()
          .meta({
            description:
              '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
          })
          .exactOptional(),
        index_label: z
          .string()
          .meta({ description: 'Index label for index column.' })
          .exactOptional(),
        null_values: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
          })
          .exactOptional(),
        rows_to_read: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .nullable()
              .meta({
                description:
                  '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
              }),
          )
          .exactOptional(),
        schema: z
          .string()
          .meta({ description: 'The schema to upload the data file to.' })
          .exactOptional(),
        sheet_name: z
          .string()
          .meta({
            description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
          })
          .exactOptional(),
        skip_blank_lines: z
          .stringbool()
          .meta({ description: '[CSV only] Skip blank lines in the CSV file.' })
          .exactOptional(),
        skip_initial_space: z
          .stringbool()
          .meta({ description: '[CSV only] Skip spaces after delimiter.' })
          .exactOptional(),
        skip_rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: '[CSV and Excel only] Number of rows to skip at start of file.' })
          .exactOptional(),
        table_name: z
          .string()
          .min(1)
          .max(10000)
          .meta({ description: 'The name of the table to be created/appended' }),
        type: z.enum(['csv', 'excel', 'columnar']).meta({ description: 'File type to upload' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/validate_sql/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ValidateSQLRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dataset/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/dataset/', sValidator('json', DatasetRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/dataset/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dataset/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/dataset/distinct/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/dataset/duplicate', sValidator('json', DatasetDuplicateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dataset/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/dataset/get_or_create/',
    sValidator('json', GetOrCreateDatasetSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/import/',
    sValidator(
      'form',
      z.object({
        encrypted_extra_secrets: z
          .string()
          .meta({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          })
          .exactOptional(),
        formData: z.file().meta({ description: 'upload file (ZIP or YAML)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing datasets?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_key_passwords: z
          .string()
          .meta({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_keys: z
          .string()
          .meta({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          })
          .exactOptional(),
        sync_columns: z.stringbool().meta({ description: 'sync columns?' }).exactOptional(),
        sync_metrics: z.stringbool().meta({ description: 'sync metrics?' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dataset/related_objects/', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/dataset/warm_up_cache',
    sValidator('json', DatasetCacheWarmUpRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:id_or_uuid',
    sValidator('param', z.object({ id_or_uuid: z.string() })),
    sValidator('query', z.object({ include_rendered_sql: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:id_or_uuid/related_objects',
    sValidator('param', z.object({ id_or_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dataset/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ override_columns: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator('json', DatasetRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk/column/:column_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        column_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:pk/drill_info/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk/metric/:metric_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        metric_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:pk/partition_mapping/preview/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PartitionMappingPreviewSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dataset/:pk/refresh',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/activity/',
    sValidator('param', z.object({ uuid_str: z.uuid() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        include: z.enum(['self', 'related', 'all']).default('all').exactOptional(),
        q: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/',
    sValidator('param', z.object({ uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/restore',
    sValidator('param', z.object({ uuid_str: z.uuid(), version_uuid_str: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid/purge',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', DatasetPurgeRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid/purge-impact',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid/restore',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/datasource/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id',
    sValidator(
      'param',
      z.object({
        datasource_type: z.string(),
        datasource_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id/column/:column_name/values/',
    sValidator(
      'param',
      z.object({
        datasource_type: z.string(),
        datasource_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        column_name: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        semantic_selection_version: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/compatible',
    sValidator(
      'param',
      z.object({
        datasource_type: z.string(),
        datasource_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        selected_dimensions: z.array(z.string()).exactOptional(),
        selected_metrics: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/query',
    sValidator(
      'param',
      z.object({
        datasource_type: z.string(),
        datasource_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', DatasourceQuerySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/validate_expression/',
    sValidator(
      'param',
      z.object({
        datasource_type: z.string(),
        datasource_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clause: z
          .enum(['WHERE', 'HAVING'])
          .meta({ description: 'SQL clause type for filter expressions' })
          .exactOptional(),
        expression: z.string().meta({ description: 'The SQL expression to validate' }),
        expression_type: z
          .enum(['column', 'metric', 'where', 'having'])
          .default('where')
          .meta({ description: 'The type of SQL expression' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/embedded_dashboard/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator(
      'query',
      z.object({
        uiConfig: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        show_filters: z.stringbool().exactOptional(),
        expand_filters: z.stringbool().exactOptional(),
        native_filters_key: z.string().exactOptional(),
        permalink_key: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/',
    sValidator(
      'query',
      z.object({
        form_data_key: z.string().exactOptional(),
        permalink_key: z.string().exactOptional(),
        slice_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        datasource_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        datasource_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/explore/form_data',
    sValidator(
      'query',
      z.object({
        tab_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', FormDataPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/form_data/:key',
    sValidator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/explore/form_data/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        tab_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', FormDataPutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/explore/form_data/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        tab_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/explore/permalink',
    sValidator('json', ExplorePermalinkStateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/permalink/:key',
    sValidator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/log/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/log/', sValidator('json', LogRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/log/recent_activity/',
    sValidator(
      'param',
      z.object({
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/me/', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/me/', sValidator('json', CurrentUserPutSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/me/api_key_scopes/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/me/roles/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/menu/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/query/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/query/distinct/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/query/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/query/stop', sValidator('json', StopQuerySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/query/updated_since', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/query/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/report/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/report/', sValidator('json', ReportScheduleRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/report/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/report/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/report/configuration/', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/report/configuration/',
    sValidator('json', ReportConfigurationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/report/slack_channels/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/report/subscribe', sValidator('json', ReportScheduleRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/report/teams_destinations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/report/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/report/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ReportScheduleRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/report/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/report/:pk/execute',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/:pk/log/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/:pk/log/:log_id',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        log_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/rowlevelsecurity/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/rowlevelsecurity/', sValidator('json', RLSRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/rowlevelsecurity/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/rowlevelsecurity/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/rowlevelsecurity/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rowlevelsecurity/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/rowlevelsecurity/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', RLSRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/rowlevelsecurity/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/saved_query/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/saved_query/', sValidator('json', SavedQueryRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/saved_query/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/saved_query/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/saved_query/distinct/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/saved_query/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/saved_query/import/',
    sValidator(
      'form',
      z.object({
        encrypted_extra_secrets: z
          .string()
          .meta({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          })
          .exactOptional(),
        formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing saved queries?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_passwords: z
          .string()
          .meta({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_key_passwords: z
          .string()
          .meta({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          })
          .exactOptional(),
        ssh_tunnel_private_keys: z
          .string()
          .meta({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/saved_query/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', SavedQueryRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/saved_query/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/csrf_token/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/groups/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/security/groups/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/groups/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/groups/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/groups/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/groups/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/security/guest_token/', sValidator('json', GuestTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/security/login',
    sValidator(
      'json',
      z.object({
        password: z
          .string()
          .meta({ description: 'The password for authentication', examples: ['complex-password'] })
          .exactOptional(),
        provider: z
          .enum(['db', 'ldap'])
          .meta({ description: 'Choose an authentication provider', examples: ['db'] })
          .exactOptional(),
        refresh: z
          .boolean()
          .meta({ description: 'If true a refresh token is provided also', examples: [true] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'The username for authentication', examples: ['admin'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/password_recovery/',
    sValidator('json', PasswordRecoveryRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/password_recovery/reset/',
    sValidator('json', PasswordRecoveryResetSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/permissions-resources/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/security/permissions-resources/',
    sValidator('json', SupersetPermissionViewMenuApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/permissions-resources/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/permissions-resources/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/permissions-resources/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', SupersetPermissionViewMenuApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/permissions-resources/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/permissions/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/permissions/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/permissions/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/security/refresh', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/resources/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/security/resources/', sValidator('json', ViewMenuApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/resources/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/resources/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/resources/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ViewMenuApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/resources/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/roles/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/security/roles/', sValidator('json', SupersetRoleApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/roles/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/roles/search/',
    sValidator(
      'query',
      z.object({
        q: z
          .object({
            filters: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    col: z.enum(['user_ids', 'permission_ids', 'name']).exactOptional(),
                    value: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            order_column: z.enum(['id', 'name']).default('id').exactOptional(),
            order_direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
            page: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .default(0)
              .exactOptional(),
            page_size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .default(10)
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', SupersetRoleApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/roles/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:role_id/groups',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', RoleGroupPutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/roles/:role_id/permissions',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', RolePermissionPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/:role_id/permissions/',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:role_id/users',
    sValidator(
      'param',
      z.object({
        role_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', RoleUserPutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/subject/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/subject/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/subject/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/user_registrations/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/user_registrations/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/user_registrations/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/user_registrations/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/users/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/security/users/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/users/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/users/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/users/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/users/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/users/:pk/sessions',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/semantic_layer/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/semantic_layer/',
    sValidator(
      'json',
      z.object({
        cache_timeout: z.int().exactOptional(),
        configuration: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/semantic_layer/connections/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/semantic_layer/schema/configuration',
    sValidator(
      'json',
      z.object({ configuration: z.object({}).exactOptional(), type: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/semantic_layer/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/semantic_layer/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/semantic_layer/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator(
      'json',
      z.object({
        cache_timeout: z.int().exactOptional(),
        configuration: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/semantic_layer/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/clear_cache',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('json', z.strictObject({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/schema/runtime',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('json', z.object({ runtime_data: z.object({}).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/views',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('json', z.object({ runtime_data: z.object({}).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_view/',
    sValidator(
      'json',
      z.object({
        views: z
          .array(
            z.object({
              cache_timeout: z.int().exactOptional(),
              configuration: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              name: z.string().exactOptional(),
              semantic_layer_uuid: z.string().exactOptional(),
            }),
          )
          .meta({
            description:
              'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/semantic_view/', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/semantic_view/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', SemanticViewRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/semantic_view/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/semantic_view/:pk/structure',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/sqllab/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/sqllab/estimate/', sValidator('json', EstimateQueryCostSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/sqllab/execute/', sValidator('json', ExecutePayloadSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/sqllab/export/:client_id/',
    sValidator(
      'param',
      z.object({
        client_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/export_streaming/',
    sValidator(
      'form',
      z.object({
        client_id: z
          .string()
          .meta({ description: 'The SQL query result identifier' })
          .exactOptional(),
        expected_rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Optional expected row count for progress tracking' })
          .exactOptional(),
        filename: z
          .string()
          .meta({ description: 'Optional filename for the export' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/sqllab/format_sql/', sValidator('json', FormatQueryPayloadSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/sqllab/permalink',
    sValidator('json', ExplorePermalinkStateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sqllab/permalink/:key',
    sValidator('param', z.object({ key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/sqllab/results/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/tag/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/tag/', sValidator('json', TagRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/tag/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/tag/_info', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/tag/bulk_create', sValidator('json', TagPostBulkSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/tag/favorite_status/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tag/get_objects/',
    sValidator(
      'query',
      z.object({
        tagIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/:object_type/:object_id/',
    sValidator(
      'param',
      z.object({
        object_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        object_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tags: z
          .array(z.string())
          .meta({ description: 'list of tag names to add to object' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:object_type/:object_id/:tag/',
    sValidator(
      'param',
      z.object({
        tag: z.string(),
        object_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        object_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tag/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', TagRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/:pk/favorites/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:pk/favorites/',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/theme/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/theme/', sValidator('json', ThemeRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/theme/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/theme/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/theme/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/theme/import/',
    sValidator(
      'form',
      z.object({ formData: z.file().exactOptional(), overwrite: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/theme/system', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/theme/unset_system_dark', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/theme/unset_system_default', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/theme/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ThemeRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/theme/:pk',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk/set_system_dark',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk/set_system_default',
    sValidator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/user/:user_id/avatar.png',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/widget/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/widget/', sValidator('json', WidgetRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/widget/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/widget/related/:column_name',
    sValidator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widget/:widget_uuid',
    sValidator('param', z.object({ widget_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/widget/:widget_uuid',
    sValidator('param', z.object({ widget_uuid: z.uuid() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    sValidator('json', WidgetRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/widget/:widget_uuid',
    sValidator('param', z.object({ widget_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widgets/type/:widget_type/control-schema',
    sValidator('param', z.object({ widget_type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/widgets/type/:widget_type/control-schema',
    sValidator('param', z.object({ widget_type: z.string() })),
    sValidator(
      'json',
      z.object({
        control_values: z.object({}).exactOptional(),
        paths: z
          .array(z.string())
          .meta({
            description:
              'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
          })
          .exactOptional(),
        series: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/widgets/type/:widget_type/validate',
    sValidator('param', z.object({ widget_type: z.string() })),
    sValidator('json', z.object({ control_values: z.object({}).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/widgets/types', (c) => { throw new Error('Not implemented') })
