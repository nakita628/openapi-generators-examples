import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('json', AnnotationLayerRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/annotation_layer/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/annotation_layer/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/annotation_layer/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/annotation_layer/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AnnotationLayerRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/annotation_layer/:pk/annotation/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AnnotationRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        annotation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        annotation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', AnnotationRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        annotation_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/assets/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/assets/import/',
    tbValidator(
      'form',
      Type.Object({
        bundle: Type.Optional(Type.String({ description: 'upload file (ZIP or JSON)' })),
        encrypted_extra_secrets: Type.Optional(
          Type.String({
            description:
              'JSON map of secret values for masked encrypted_extra fields. Each key is a database file path and the value is a map of JSONPath expressions to secret values. For example: `{"databases/db.yaml": {"$.credentials_info.secret": "foo"}}`.',
          }),
        ),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        sparse: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ssh_tunnel_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_private_key_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          }),
        ),
        ssh_tunnel_private_keys: Type.Optional(
          Type.String({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/available_domains/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/cachekey/invalidate',
    tbValidator('json', CacheInvalidationRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/canvas/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/canvas/', tbValidator('json', CanvasRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/canvas/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/canvas/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/canvas/draft', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/canvas/draft', (c) => { throw new Error('Not implemented') })
  .patch('/api/v1/canvas/draft', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/canvas/draft/commit', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/canvas/draft/redo',
    tbValidator('json', Type.Object({ revision: Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/draft/undo',
    tbValidator('json', Type.Object({ revision: Type.Integer() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/canvas/schema', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/canvas/:id_or_uuid/definition',
    tbValidator(
      'param',
      Type.Object({ id_or_uuid: Type.String({ description: 'The canvas id or UUID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:id_or_uuid/definition/changes',
    tbValidator(
      'param',
      Type.Object({ id_or_uuid: Type.String({ description: 'The canvas id or UUID' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        since: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/draft',
    tbValidator('param', Type.Object({ id_or_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/placement/:placement_id/data',
    tbValidator(
      'param',
      Type.Object({
        id_or_uuid: Type.String({ description: 'The canvas id or UUID' }),
        placement_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        runtime_filters: Type.Optional(Type.Array(Type.Union([Type.Any(), Type.Any()]))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/canvas/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CanvasRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canvas/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/',
    tbValidator('param', Type.Object({ uuid_str: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/restore',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/chart/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/chart/', tbValidator('json', ChartRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/chart/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/chart/_info', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/chart/data', tbValidator('json', ChartDataQueryContextSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/chart/data/stop', tbValidator('json', ChartDataStopSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/chart/export/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/chart/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/chart/import/',
    tbValidator(
      'form',
      Type.Object({
        encrypted_extra_secrets: Type.Optional(
          Type.String({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          }),
        ),
        formData: Type.Optional(Type.String({ description: 'upload file (ZIP)' })),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_private_key_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          }),
        ),
        ssh_tunnel_private_keys: Type.Optional(
          Type.String({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/chart/warm_up_cache',
    tbValidator('json', ChartCacheWarmUpRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:id_or_uuid',
    tbValidator('param', Type.Object({ id_or_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/chart/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ChartRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/chart/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/cache_screenshot/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/data/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        filters_dashboard_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/deck_layers/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:pk/favorites/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/chart/:pk/favorites/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/screenshot/:digest/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        digest: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/thumbnail/:digest/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        digest: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/activity/',
    tbValidator('param', Type.Object({ uuid_str: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        include: Type.Optional(
          Type.Union([Type.Literal('self'), Type.Literal('related'), Type.Literal('all')], {
            default: 'all',
          }),
        ),
        q: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/',
    tbValidator('param', Type.Object({ uuid_str: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/restore',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:uuid/purge',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:uuid/restore',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/css_template/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/css_template/', tbValidator('json', CssTemplateRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/css_template/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/css_template/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/css_template/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/css_template/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/css_template/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CssTemplateRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/css_template/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dashboard/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/dashboard/', tbValidator('json', DashboardRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/dashboard/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dashboard/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dashboard/export/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/dashboard/export_xlsx/download/:job_id/',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/export_xlsx/status/:job_id/',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dashboard/favorite_status/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/dashboard/import/',
    tbValidator(
      'form',
      Type.Object({
        encrypted_extra_secrets: Type.Optional(
          Type.String({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          }),
        ),
        formData: Type.Optional(Type.String({ description: 'upload file (ZIP or JSON)' })),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        overwrite_all: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_private_key_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          }),
        ),
        ssh_tunnel_private_keys: Type.Optional(
          Type.String({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/permalink/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/charts',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/copy/',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    tbValidator('json', DashboardCopySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/datasets',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/embedded',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:id_or_slug/embedded',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    tbValidator('json', EmbeddedDashboardConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/embedded',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    tbValidator('json', EmbeddedDashboardConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:id_or_slug/embedded',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/tabs',
    tbValidator('param', Type.Object({ id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/cache_dashboard_screenshot/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardScreenshotPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/chart_customizations',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardChartCustomizationsConfigUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/colors',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mark_updated: Type.Optional(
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
    tbValidator('json', DashboardColorsConfigUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/export_as_example/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        export_data: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sample_rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/export_xlsx/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardExportXlsxPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/favorites/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk/favorites/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/filter_state',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tab_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', TemporaryCachePostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/filter_state/:key',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/filter_state/:key',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        key: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tab_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', TemporaryCachePutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk/filter_state/:key',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        key: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        tab_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/filters',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DashboardNativeFiltersConfigUpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/permalink',
    tbValidator('param', Type.Object({ pk: Type.String() })),
    tbValidator('json', DashboardPermalinkStateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/screenshot/:digest/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        digest: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        download_format: Type.Optional(Type.Union([Type.Literal('png'), Type.Literal('pdf')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/thumbnail/:digest/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        digest: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/activity/',
    tbValidator('param', Type.Object({ uuid_str: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        include: Type.Optional(
          Type.Union([Type.Literal('self'), Type.Literal('related'), Type.Literal('all')], {
            default: 'all',
          }),
        ),
        q: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/',
    tbValidator('param', Type.Object({ uuid_str: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_restore_impact: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/restore',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid/purge',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid/restore',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/database/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/database/', tbValidator('json', DatabaseRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/database/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/database/available/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/database/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/database/import/',
    tbValidator(
      'form',
      Type.Object({
        encrypted_extra_secrets: Type.Optional(
          Type.String({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets. (e.g., `{"databases/MyDatabase.yaml": {"$.credentials_info.private_key": "actual_key"}}`).',
          }),
        ),
        formData: Type.Optional(Type.String({ description: 'upload file (ZIP)' })),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_private_key_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          }),
        ),
        ssh_tunnel_private_keys: Type.Optional(
          Type.String({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/oauth2/',
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
        error: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/test_connection/',
    tbValidator('json', DatabaseTestConnectionSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/upload_metadata/',
    tbValidator(
      'form',
      Type.Object({
        delimiter: Type.Optional(
          Type.String({
            description:
              'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
          }),
        ),
        file: Type.String({ description: 'The file to upload' }),
        header_row: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Union([Type.Literal('csv'), Type.Literal('excel'), Type.Literal('columnar')], {
          description: 'File type to upload',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/validate_parameters/',
    tbValidator('json', DatabaseValidateParametersSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/database/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DatabaseRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/database/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/catalogs/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/connection',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/encrypted_extra_hints/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/function_names/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/oauth2_tokens/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/all/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/delete/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DatabaseOAuth2TokensDeleteSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/related_objects/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/schemas/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/schemas_access_for_file_upload/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        table_name: Type.String(),
        schema_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/:schema_name/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        table_name: Type.String(),
        schema_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/sync_permissions/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table/:table_name/:schema_name/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        table_name: Type.String(),
        schema_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_extra/:table_name/:schema_name/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        table_name: Type.String(),
        schema_name: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_metadata/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        schema: Type.Optional(Type.String()),
        catalog: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_metadata/extra/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        schema: Type.Optional(Type.String()),
        catalog: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/tables/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/upload/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        already_exists: Type.Optional(
          Type.Union([Type.Literal('fail'), Type.Literal('replace'), Type.Literal('append')], {
            description: 'What to do if the table already exists accepts: fail, replace, append',
            default: 'fail',
          }),
        ),
        column_data_types: Type.Optional(
          Type.String({
            description:
              "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
          }),
        ),
        column_dates: Type.Optional(
          Type.Array(Type.String(), {
            description:
              '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
          }),
        ),
        columns_read: Type.Optional(
          Type.Array(Type.String(), {
            description: 'A List of the column names that should be read',
          }),
        ),
        dataframe_index: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        day_first: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        decimal_character: Type.Optional(
          Type.String({
            description:
              "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
          }),
        ),
        delimiter: Type.Optional(
          Type.String({
            description:
              '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
          }),
        ),
        file: Type.String({ description: 'The file to upload' }),
        header_row: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        index_column: Type.Optional(
          Type.String({
            description:
              '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
          }),
        ),
        index_label: Type.Optional(Type.String({ description: 'Index label for index column.' })),
        null_values: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
          }),
        ),
        rows_to_read: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        schema: Type.Optional(
          Type.String({ description: 'The schema to upload the data file to.' }),
        ),
        sheet_name: Type.Optional(
          Type.String({
            description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
          }),
        ),
        skip_blank_lines: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        skip_initial_space: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        skip_rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        table_name: Type.String({
          minLength: 1,
          maxLength: 10000,
          description: 'The name of the table to be created/appended',
        }),
        type: Type.Union([Type.Literal('csv'), Type.Literal('excel'), Type.Literal('columnar')], {
          description: 'File type to upload',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/validate_sql/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ValidateSQLRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dataset/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/dataset/', tbValidator('json', DatasetRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/dataset/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dataset/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/dataset/distinct/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/dataset/duplicate', tbValidator('json', DatasetDuplicateSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/dataset/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/dataset/get_or_create/',
    tbValidator('json', GetOrCreateDatasetSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/import/',
    tbValidator(
      'form',
      Type.Object({
        encrypted_extra_secrets: Type.Optional(
          Type.String({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          }),
        ),
        formData: Type.Optional(Type.String({ description: 'upload file (ZIP or YAML)' })),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_private_key_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          }),
        ),
        ssh_tunnel_private_keys: Type.Optional(
          Type.String({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          }),
        ),
        sync_columns: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sync_metrics: Type.Optional(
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
  .get(
    '/api/v1/dataset/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/dataset/related_objects/', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/dataset/warm_up_cache',
    tbValidator('json', DatasetCacheWarmUpRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:id_or_uuid',
    tbValidator('param', Type.Object({ id_or_uuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_rendered_sql: Type.Optional(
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
  .get(
    '/api/v1/dataset/:id_or_uuid/related_objects',
    tbValidator('param', Type.Object({ id_or_uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dataset/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        override_columns: Type.Optional(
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
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator('json', DatasetRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk/column/:column_id',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:pk/drill_info/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk/metric/:metric_id',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        metric_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:pk/partition_mapping/preview/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PartitionMappingPreviewSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dataset/:pk/refresh',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/activity/',
    tbValidator('param', Type.Object({ uuid_str: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        include: Type.Optional(
          Type.Union([Type.Literal('self'), Type.Literal('related'), Type.Literal('all')], {
            default: 'all',
          }),
        ),
        q: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/',
    tbValidator('param', Type.Object({ uuid_str: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/restore',
    tbValidator(
      'param',
      Type.Object({
        uuid_str: Type.String({ format: 'uuid' }),
        version_uuid_str: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid/purge',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', DatasetPurgeRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid/purge-impact',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid/restore',
    tbValidator('param', Type.Object({ uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/datasource/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id',
    tbValidator(
      'param',
      Type.Object({
        datasource_type: Type.String(),
        datasource_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id/column/:column_name/values/',
    tbValidator(
      'param',
      Type.Object({
        datasource_type: Type.String(),
        datasource_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        column_name: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        semantic_selection_version: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/compatible',
    tbValidator(
      'param',
      Type.Object({
        datasource_type: Type.String(),
        datasource_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        selected_dimensions: Type.Optional(Type.Array(Type.String())),
        selected_metrics: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/query',
    tbValidator(
      'param',
      Type.Object({
        datasource_type: Type.String(),
        datasource_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', DatasourceQuerySchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/validate_expression/',
    tbValidator(
      'param',
      Type.Object({
        datasource_type: Type.String(),
        datasource_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clause: Type.Optional(
          Type.Union([Type.Literal('WHERE'), Type.Literal('HAVING')], {
            description: 'SQL clause type for filter expressions',
          }),
        ),
        expression: Type.String({ description: 'The SQL expression to validate' }),
        expression_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('column'),
              Type.Literal('metric'),
              Type.Literal('where'),
              Type.Literal('having'),
            ],
            { description: 'The type of SQL expression', default: 'where' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/embedded_dashboard/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        uiConfig: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        show_filters: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand_filters: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        native_filters_key: Type.Optional(Type.String()),
        permalink_key: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/',
    tbValidator(
      'query',
      Type.Object({
        form_data_key: Type.Optional(Type.String()),
        permalink_key: Type.Optional(Type.String()),
        slice_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        datasource_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        datasource_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/explore/form_data',
    tbValidator(
      'query',
      Type.Object({
        tab_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', FormDataPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/form_data/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/explore/form_data/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        tab_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', FormDataPutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/explore/form_data/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        tab_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/explore/permalink',
    tbValidator('json', ExplorePermalinkStateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/permalink/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/log/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/log/', tbValidator('json', LogRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/log/recent_activity/',
    tbValidator(
      'param',
      Type.Object({
        user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/me/', (c) => { throw new Error('Not implemented') })
  .put('/api/v1/me/', tbValidator('json', CurrentUserPutSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/me/api_key_scopes/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/me/roles/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/menu/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/query/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/query/distinct/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/query/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/query/stop', tbValidator('json', StopQuerySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/query/updated_since', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/query/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/report/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/report/', tbValidator('json', ReportScheduleRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/report/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/report/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/report/configuration/', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/report/configuration/',
    tbValidator('json', ReportConfigurationSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/report/slack_channels/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/report/subscribe', tbValidator('json', ReportScheduleRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/report/teams_destinations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/report/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/report/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ReportScheduleRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/report/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/report/:pk/execute',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/:pk/log/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/:pk/log/:log_id',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        log_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/rowlevelsecurity/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/rowlevelsecurity/', tbValidator('json', RLSRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/rowlevelsecurity/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/rowlevelsecurity/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/rowlevelsecurity/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rowlevelsecurity/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/rowlevelsecurity/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RLSRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/rowlevelsecurity/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/saved_query/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/saved_query/', tbValidator('json', SavedQueryRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/saved_query/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/saved_query/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/saved_query/distinct/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/saved_query/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/saved_query/import/',
    tbValidator(
      'form',
      Type.Object({
        encrypted_extra_secrets: Type.Optional(
          Type.String({
            description:
              'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
          }),
        ),
        formData: Type.Optional(Type.String({ description: 'upload file (ZIP)' })),
        overwrite: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
          }),
        ),
        ssh_tunnel_private_key_passwords: Type.Optional(
          Type.String({
            description:
              'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
          }),
        ),
        ssh_tunnel_private_keys: Type.Optional(
          Type.String({
            description:
              'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/saved_query/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SavedQueryRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/saved_query/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/groups/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/groups/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/security/guest_token/', tbValidator('json', GuestTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/security/login',
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(
          Type.String({
            description: 'The password for authentication',
            examples: ['complex-password'],
          }),
        ),
        provider: Type.Optional(
          Type.Union([Type.Literal('db'), Type.Literal('ldap')], {
            description: 'Choose an authentication provider',
            examples: ['db'],
          }),
        ),
        refresh: Type.Optional(
          Type.Boolean({
            description: 'If true a refresh token is provided also',
            examples: [true],
          }),
        ),
        username: Type.Optional(
          Type.String({ description: 'The username for authentication', examples: ['admin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/password_recovery/',
    tbValidator('json', PasswordRecoveryRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/password_recovery/reset/',
    tbValidator('json', PasswordRecoveryResetSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/permissions-resources/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/security/permissions-resources/',
    tbValidator('json', SupersetPermissionViewMenuApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/permissions-resources/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/permissions-resources/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/permissions-resources/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SupersetPermissionViewMenuApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/permissions-resources/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/permissions/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/permissions/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/permissions/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/security/refresh', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/resources/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/security/resources/', tbValidator('json', ViewMenuApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/resources/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/resources/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/resources/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ViewMenuApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/resources/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/roles/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/security/roles/', tbValidator('json', SupersetRoleApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/roles/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/roles/search/',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(
          Type.Object({
            filters: Type.Optional(
              Type.Array(
                Type.Object({
                  col: Type.Optional(
                    Type.Union([
                      Type.Literal('user_ids'),
                      Type.Literal('permission_ids'),
                      Type.Literal('name'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            order_column: Type.Optional(
              Type.Union([Type.Literal('id'), Type.Literal('name')], { default: 'id' }),
            ),
            order_direction: Type.Optional(
              Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
            ),
            page: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            page_size: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SupersetRoleApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/roles/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:role_id/groups',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RoleGroupPutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/roles/:role_id/permissions',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RolePermissionPostSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/:role_id/permissions/',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:role_id/users',
    tbValidator(
      'param',
      Type.Object({
        role_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', RoleUserPutSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/subject/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/subject/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/subject/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/user_registrations/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/user_registrations/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/user_registrations/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/user_registrations/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/security/users/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/security/users/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/security/users/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/security/users/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/users/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/users/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/users/:pk/sessions',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/semantic_layer/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/semantic_layer/',
    tbValidator(
      'json',
      Type.Object({
        cache_timeout: Type.Optional(Type.Integer()),
        configuration: Type.Optional(Type.Object({})),
        description: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/semantic_layer/connections/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/semantic_layer/schema/configuration',
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Optional(Type.Object({})),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/semantic_layer/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/semantic_layer/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/semantic_layer/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        cache_timeout: Type.Optional(Type.Integer()),
        configuration: Type.Optional(Type.Object({})),
        description: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/semantic_layer/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/clear_cache',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator('json', Type.Object({}, { additionalProperties: false })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/schema/runtime',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator('json', Type.Object({ runtime_data: Type.Optional(Type.Object({})) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/views',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    tbValidator('json', Type.Object({ runtime_data: Type.Optional(Type.Object({})) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_view/',
    tbValidator(
      'json',
      Type.Object({
        views: Type.Optional(
          Type.Array(
            Type.Object({
              cache_timeout: Type.Optional(Type.Integer()),
              configuration: Type.Optional(Type.Object({})),
              description: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              semantic_layer_uuid: Type.Optional(Type.String()),
            }),
            {
              description:
                'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/semantic_view/', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/semantic_view/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SemanticViewRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/semantic_view/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/semantic_view/:pk/structure',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/sqllab/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/sqllab/estimate/', tbValidator('json', EstimateQueryCostSchemaSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/sqllab/execute/', tbValidator('json', ExecutePayloadSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/sqllab/export/:client_id/',
    tbValidator(
      'param',
      Type.Object({
        client_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/export_streaming/',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.Optional(Type.String({ description: 'The SQL query result identifier' })),
        expected_rows: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filename: Type.Optional(Type.String({ description: 'Optional filename for the export' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/format_sql/',
    tbValidator('json', FormatQueryPayloadSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/permalink',
    tbValidator('json', ExplorePermalinkStateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sqllab/permalink/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/sqllab/results/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/tag/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/tag/', tbValidator('json', TagRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/tag/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/tag/_info', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/tag/bulk_create', tbValidator('json', TagPostBulkSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/tag/favorite_status/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tag/get_objects/',
    tbValidator(
      'query',
      Type.Object({
        tagIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        types: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/:object_type/:object_id/',
    tbValidator(
      'param',
      Type.Object({
        object_type: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        object_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Optional(
          Type.Array(Type.String(), { description: 'list of tag names to add to object' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:object_type/:object_id/:tag/',
    tbValidator(
      'param',
      Type.Object({
        tag: Type.String(),
        object_type: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        object_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tag/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/:pk/favorites/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:pk/favorites/',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/theme/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/theme/', tbValidator('json', ThemeRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/theme/', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/theme/_info', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/theme/export/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/theme/import/',
    tbValidator(
      'form',
      Type.Object({
        formData: Type.Optional(Type.String()),
        overwrite: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/theme/system', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/theme/unset_system_dark', (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/theme/unset_system_default', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/theme/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ThemeRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/theme/:pk',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk/set_system_dark',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk/set_system_default',
    tbValidator(
      'param',
      Type.Object({
        pk: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/user/:user_id/avatar.png',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/widget/', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/widget/', tbValidator('json', WidgetRestApiPostSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/widget/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/widget/related/:column_name',
    tbValidator('param', Type.Object({ column_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widget/:widget_uuid',
    tbValidator('param', Type.Object({ widget_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/widget/:widget_uuid',
    tbValidator('param', Type.Object({ widget_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    tbValidator('json', WidgetRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/widget/:widget_uuid',
    tbValidator('param', Type.Object({ widget_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widgets/type/:widget_type/control-schema',
    tbValidator('param', Type.Object({ widget_type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/widgets/type/:widget_type/control-schema',
    tbValidator('param', Type.Object({ widget_type: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        control_values: Type.Optional(Type.Object({})),
        paths: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
          }),
        ),
        series: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/widgets/type/:widget_type/validate',
    tbValidator('param', Type.Object({ widget_type: Type.String() })),
    tbValidator('json', Type.Object({ control_values: Type.Optional(Type.Object({})) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/widgets/types', (c) => { throw new Error('Not implemented') })
