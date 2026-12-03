import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityResponseSchema,
  AdvancedDataTypeSchemaSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  AvailableDomainsSchemaSchema,
  CacheInvalidationRequestSchemaSchema,
  CanvasRestApiGetListSchema,
  CanvasRestApiGetSchema,
  CanvasRestApiPostSchema,
  CatalogsResponseSchemaSchema,
  ChartCacheScreenshotResponseSchemaSchema,
  ChartCacheWarmUpRequestSchemaSchema,
  ChartCacheWarmUpResponseSchemaSchema,
  ChartDataFilterSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartDataStopSchemaSchema,
  ChartEntityResponseSchemaSchema,
  ChartGetResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  CurrentUserPutSchemaSchema,
  DashboardCacheScreenshotResponseSchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardExportXlsxResponseSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DatabaseConnectionSchemaSchema,
  DatabaseFunctionNamesResponseSchema,
  DatabaseOAuth2TokensRestApiGetListSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseSSHTunnelSchema,
  DatabaseSchemaAccessForFileUploadResponseSchema,
  DatabaseTablesResponseSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  DatasetCacheWarmUpRequestSchemaSchema,
  DatasetCacheWarmUpResponseSchemaSchema,
  DatasetColumnsPutSchema,
  DatasetDuplicateSchemaSchema,
  DatasetMetricsPutSchema,
  DatasetPurgeImpactSchemaSchema,
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DatasourceQueryOrderSchema,
  DistincResponseSchemaSchema,
  EmbeddedDashboardResponseSchemaSchema,
  EncryptedExtraHintsResponseSchemaSchema,
  EstimateQueryCostSchemaSchema,
  ExecutePayloadSchemaSchema,
  ExploreContextSchemaSchema,
  ExplorePermalinkStateSchemaSchema,
  FolderSchema,
  FormatQueryPayloadSchemaSchema,
  GetFavStarIdsSchemaSchema,
  GetOrCreateDatasetSchemaSchema,
  GuestTokenCreateSchema,
  LogRestApiGetListSchema,
  LogRestApiGetSchema,
  LogRestApiPostSchema,
  PasswordRecoveryRequestSchemaSchema,
  PasswordRecoveryResetSchemaSchema,
  PermissionApiGetListSchema,
  PermissionApiGetSchema,
  QueryExecutionResponseSchemaSchema,
  QueryRestApiGetListSchema,
  QueryRestApiGetSchema,
  RLSRestApiGetListSchema,
  RLSRestApiGetSchema,
  RLSRestApiPostSchema,
  RLSRestApiPutSchema,
  RecentActivityResponseSchemaSchema,
  RelatedResponseSchemaSchema,
  ReportConfigurationSchemaSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportRecipientSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  RoleGroupPutSchemaSchema,
  RolePermissionListSchemaSchema,
  RolePermissionPostSchemaSchema,
  RoleUserPutSchemaSchema,
  RolesResponseSchemaSchema,
  SQLLabBootstrapSchemaSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  SchemasResponseSchemaSchema,
  SelectStarResponseSchemaSchema,
  SemanticViewRestApiPutSchema,
  StopQuerySchemaSchema,
  SubjectRestApiGetListSchema,
  SubjectRestApiGetSchema,
  SupersetGroupApiGetListSchema,
  SupersetGroupApiGetSchema,
  SupersetPermissionViewMenuApiGetListSchema,
  SupersetPermissionViewMenuApiGetSchema,
  SupersetPermissionViewMenuApiPostSchema,
  SupersetPermissionViewMenuApiPutSchema,
  SupersetRoleApiGetListSchema,
  SupersetRoleApiGetSchema,
  SupersetRoleApiPostSchema,
  SupersetRoleApiPutSchema,
  SupersetUserApiGetListSchema,
  SupersetUserApiGetSchema,
  TableExtraMetadataResponseSchemaSchema,
  TableMetadataResponseSchemaSchema,
  TagPostBulkResponseSchemaSchema,
  TagPostBulkSchemaSchema,
  TagRestApiGetListSchema,
  TagRestApiGetSchema,
  TagRestApiPostSchema,
  TagRestApiPutSchema,
  TaggedObjectEntityResponseSchemaSchema,
  ThemeRestApiGetListSchema,
  ThemeRestApiGetSchema,
  ThemeRestApiPostSchema,
  ThemeRestApiPutSchema,
  UploadFileMetadataSchema,
  UserRegistrationsRestAPIGetListSchema,
  UserRegistrationsRestAPIGetSchema,
  UserResponseSchemaSchema,
  ValidateSQLResponseSchema,
  ValidatorConfigJSONSchema,
  VersionListItemSchemaSchema,
  ViewMenuApiGetListSchema,
  ViewMenuApiGetSchema,
  ViewMenuApiPostSchema,
  ViewMenuApiPutSchema,
  WidgetRestApiGetListSchema,
  WidgetRestApiGetSchema,
  WidgetRestApiPostSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1AdvancedDataTypeConvert: t.procedure.output(AdvancedDataTypeSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AdvancedDataTypeTypes: t.procedure.output(type({ 'result?': 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AnnotationLayer: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(AnnotationLayerRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayer: t.procedure
    .input(AnnotationLayerRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': AnnotationLayerRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayer: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AnnotationLayerInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': AnnotationLayerRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'descr?': type('string').describe('Give a description for this annotation layer'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The annotation layer name'),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': AnnotationLayerRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'ids?': type('string[]').describe('A list of annotation ids'),
        'result?': type(AnnotationRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(
      type({
        pk: 'number.integer',
        end_dttm: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The annotation end date time'),
        'json_metadata?': type('string | null').describe('JSON metadata'),
        'long_descr?': type('string | null').describe('A long description'),
        short_descr: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('A short description'),
        start_dttm: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The annotation start date time'),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': AnnotationRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotation: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(type({ pk: 'number.integer', annotation_id: 'number.integer' }))
    .output(
      type({
        'id?': type('string').describe('The item id'),
        'result?': AnnotationRestApiGetSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      type({
        pk: 'number.integer',
        annotation_id: 'number.integer',
        'end_dttm?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The annotation end date time'),
        'json_metadata?': type('string | null').describe('JSON metadata'),
        'long_descr?': type('string | null').describe('A long description'),
        'short_descr?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('A short description'),
        'start_dttm?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The annotation start date time'),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': AnnotationRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(type({ pk: 'number.integer', annotation_id: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AssetsExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AssetsImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AvailableDomains: t.procedure
    .output(type({ 'result?': AvailableDomainsSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CachekeyInvalidate: t.procedure
    .input(CacheInvalidationRequestSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Canvas: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(CanvasRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Canvas: t.procedure
    .input(CanvasRestApiPostSchema)
    .output(type({ 'id?': 'number', 'uuid?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Canvas: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasDraft: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1CanvasDraft: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CanvasDraft: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CanvasDraftCommit: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CanvasDraftRedo: t.procedure.input(type({ revision: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CanvasDraftUndo: t.procedure.input(type({ revision: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasIdOrUuidDefinition: t.procedure
    .input(type({ id_or_uuid: type('string').describe('The canvas id or UUID') }))
    .output(
      type({
        'result?': type({
          'canEdit?': type('boolean').describe(
            'Whether the current user may apply operations to this canvas',
          ),
          'childOrder?': type({}).describe(
            'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
          ),
          'chromeRows?': type({}).describe(
            'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
          ),
          'crossFilterScopes?': type({}).describe(
            'The node ids each cross-filter source drives; empty while cross-filters are turned off',
          ),
          'customizationScopes?': type({}).describe('The node ids each customization drives'),
          'definition?': type({}),
          'eventScopes?': type({}).describe(
            "The node ids each node's events of any other kind reach: its auto scope",
          ),
          'filterScopes?': type({}).describe(
            "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
          ),
          'gridColumns?': type({}).describe('The column count of each grid container'),
          'layoutConstraints?': type({}).describe(
            "The span limits each node's widget declares, for a client that lets the user resize",
          ),
          'layouts?': type({}).describe(
            'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
          ),
          'placements?': type({}).describe(
            'Resolved grid position of every node on a grid, auto-placed nodes included',
          ),
          'revision?': 'number.integer',
          'titles?': type({}).describe(
            'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
          ),
          'version?': 'number.integer',
          'widgetTypes?': type({}).describe('The widget type of each resolvable node'),
          'widgets?': type({}).describe(
            'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasIdOrUuidDefinitionChanges: t.procedure
    .input(
      type({
        id_or_uuid: type('string').describe('The canvas id or UUID'),
        since: 'number.integer >= 0',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasIdOrUuidDraft: t.procedure.input(type({ id_or_uuid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1CanvasIdOrUuidPlacementPlacementIdData: t.procedure
    .input(
      type({
        id_or_uuid: type('string').describe('The canvas id or UUID'),
        placement_id: 'string',
        'runtime_filters?': type('unknown | unknown').array(),
      }),
    )
    .output(
      type({
        'result?': type({
          'datasets?': type(
            type({
              'inline_data?': type(type({})).array(),
              'language?': 'string',
              'name?': 'string',
              'query?': 'string',
              'row_count?': 'number.integer',
            }),
          ).array(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': CanvasRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CanvasPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'certification_details?': type('string | null').describe('Details of the certification.'),
        'certified_by?': type('string | null').describe(
          'Person or group that has certified this canvas.',
        ),
        'css?': type('string | null').describe('Custom CSS applied to the canvas page.'),
        'description?': type('string | null').describe(
          'What the canvas shows, for readers and agents.',
        ),
        'editors?': type(
          type('number.integer').describe(
            'Subject ids (users, roles or groups) that can edit the canvas. Defaults to the creating user.',
          ),
        ).array(),
        'external_url?': type('string | null').describe(
          'Where the canvas is managed when managed externally.',
        ),
        'is_managed_externally?': 'boolean | null',
        'slug?': type(
          type('string')
            .and(/^(?!\d+$)(?!list$)[\w-]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            "Readable key for the canvas URL, e.g. /canvas/sales-overview/. Unique, not all digits, and not 'list'.",
          ),
        'theme_id?': type('number.integer | null').describe(
          'Theme applied to the canvas; the default theme when unset.',
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe("The canvas' title."),
        'viewers?': type(
          type('number.integer').describe(
            'Subject ids (users, roles or groups) that can view the canvas.',
          ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CanvasPk: t.procedure.input(type({ pk: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CanvasUuidStrVersions: t.procedure
    .input(type({ uuid_str: 'string.uuid' }))
    .output(
      type({ 'count?': 'number.integer', 'result?': type(VersionListItemSchemaSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CanvasUuidStrVersionsVersionUuidStr: t.procedure
    .input(type({ uuid_str: 'string.uuid', version_uuid_str: 'string.uuid' }))
    .output(
      type({
        'result?': type({ '_version?': VersionListItemSchemaSchema, 'rendered?': type({}) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CanvasUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(type({ uuid_str: 'string.uuid', version_uuid_str: 'string.uuid' }))
    .output(
      type({
        'result?': type({ 'revision?': 'number.integer', 'skippedPlacements?': 'string[]' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Chart: t.procedure
    .output(
      type({
        'count?': 'number.integer',
        'ids?': 'number.integer[]',
        'result?': type(
          type(ChartRestApiGetListSchema).and(
            type({
              'dashboards?': type(
                type({
                  'archived?': type('boolean').describe(
                    'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                  ),
                }),
              ).array(),
            }),
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Chart: t.procedure
    .input(ChartRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': ChartRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Chart: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ChartInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartData: t.procedure
    .input(ChartDataQueryContextSchemaSchema)
    .output(ChartDataResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartDataStop: t.procedure
    .input(ChartDataStopSchemaSchema)
    .output(
      type({
        'result?': type({
          'stopped?': type('boolean').describe(
            'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ChartFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ChartImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ChartRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ChartWarmUpCache: t.procedure
    .input(ChartCacheWarmUpRequestSchemaSchema)
    .output(ChartCacheWarmUpResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartIdOrUuid: t.procedure
    .input(type({ id_or_uuid: 'string' }))
    .output(type({ 'result?': ChartGetResponseSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ChartPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'cache_timeout?': type('number.integer | null').describe(
          'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
        ),
        'certification_details?': type('string | null').describe('Details of the certification'),
        'certified_by?': type('string | null').describe(
          'Person or group that has certified this chart',
        ),
        'dashboards?': type(
          type('number.integer').describe('A list of dashboards to include this new chart to.'),
        ).array(),
        'datasource_id?': type('number.integer | null').describe(
          'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasource_id` and `datasource_type`.',
        ),
        'datasource_type?': type(
          "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view' | null",
        ).describe('The type of dataset/datasource identified on `datasource_id`.'),
        'description?': type('string | null').describe('A description of the chart propose.'),
        'editors?': type(
          type(type('number.integer').describe('Subject ID, not a user ID.'))
            .or(
              type({
                id: 'number.integer >= 1',
                type: "'user' | 'role' | 'group' | 'subject'",
                '+': 'reject',
              }),
            )
            .describe('Subject IDs or explicit principal references that can alter the chart.'),
        ).array(),
        'external_url?': 'string | null',
        'is_managed_externally?': 'boolean | null',
        'normalization_changes?': type(
          type(
            type(
              type({
                control: type('string').narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
                from_present: 'boolean',
                'from_value?': 'unknown',
                to_present: 'boolean',
                'to_value?': 'unknown',
              }),
            ).array(),
          ).and(type('unknown[] <= 256')),
        )
          .or('null')
          .describe(
            'Optional advisory Explore hydration transitions used only to remove exact automatic normalization changes from human-readable version history. Invalid metadata is ignored.',
          ),
        'params?': type('string | null').describe(
          'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
        ),
        'query_context?': type('string | null').describe(
          'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
        ),
        'query_context_generation?': type('boolean | null').describe(
          'The query context generation represents whether the query_contextis user generated or not so that it does not update user modifiedstate.',
        ),
        'slice_name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('The name of the chart.'),
        'tags?': type(
          type('number.integer').describe('Tags to be associated with the chart'),
        ).array(),
        'uuid?': 'string.uuid | null',
        'viewers?': type(
          type(type('number.integer').describe('Subject ID, not a user ID.'))
            .or(
              type({
                id: 'number.integer >= 1',
                type: "'user' | 'role' | 'group' | 'subject'",
                '+': 'reject',
              }),
            )
            .describe('Subject IDs or explicit principal references that can view the chart.'),
        ).array(),
        'viz_type?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('The type of chart visualization used.'),
      }),
    )
    .output(
      type({
        'id?': 'number',
        'new_transaction_id?': type('number.integer | null').describe(
          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        ),
        'new_version?': type('number.integer | null').describe(
          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        ),
        'new_version_uuid?': type('string.uuid | null').describe(
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        ),
        'old_transaction_id?': type('number.integer | null').describe(
          'Continuum transaction_id of the live row before this update. Stable across pruning.',
        ),
        'old_version?': type('number.integer | null').describe(
          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        ),
        'old_version_uuid?': type('string.uuid | null').describe(
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        ),
        'result?': ChartRestApiPutSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkCacheScreenshot: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(ChartCacheScreenshotResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkData: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'format?': 'string',
        'type?': 'string',
        'force?': 'boolean',
        'filters_dashboard_id?': 'number.integer',
      }),
    )
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkDeckLayers: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'result?': type(
          type({
            'datasource_id?': 'number.integer',
            'datasource_type?': 'string',
            'params?': 'string',
            'slice_id?': 'number.integer',
            'viz_type?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartPkFavorites: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ChartPkFavorites: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkScreenshotDigest: t.procedure
    .input(type({ pk: 'number.integer', digest: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartPkThumbnailDigest: t.procedure
    .input(type({ pk: 'number.integer', digest: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrActivity: t.procedure
    .input(
      type({
        uuid_str: 'string.uuid',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include?': "'self' | 'related' | 'all'",
        'q?': 'string',
        'page?': 'number.integer >= 0',
        'page_size?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersions: t.procedure
    .input(type({ uuid_str: 'string.uuid' }))
    .output(
      type({ 'count?': 'number.integer', 'result?': type(VersionListItemSchemaSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChartUuidStrVersionsVersionUuidStr: t.procedure
    .input(type({ uuid_str: 'string.uuid', version_uuid_str: 'string.uuid' }))
    .output(
      type({
        'result?': type({ '_version?': VersionListItemSchemaSchema }).describe(
          "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(type({ uuid_str: 'string.uuid', version_uuid_str: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidPurge: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChartUuidRestore: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplate: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(CssTemplateRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CssTemplate: t.procedure
    .input(CssTemplateRestApiPostSchema)
    .output(type({ 'id?': 'string', 'result?': CssTemplateRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplate: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CssTemplateInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplateRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CssTemplatePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': CssTemplateRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CssTemplatePk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'css?': 'string | null',
        'template_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(type({ 'result?': CssTemplateRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CssTemplatePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dashboard: t.procedure
    .output(
      type({
        'count?': 'number.integer',
        'ids?': 'number.integer[]',
        'result?': type(DashboardRestApiGetListSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dashboard: t.procedure
    .input(DashboardRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': DashboardRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dashboard: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DashboardInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DashboardExportXlsxDownloadJobId: t.procedure
    .input(type({ job_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardExportXlsxStatusJobId: t.procedure
    .input(type({ job_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DashboardImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DashboardPermalinkKey: t.procedure
    .input(type({ key: 'string' }))
    .output(type({ 'state?': type({}).describe('The stored state') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlug: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(type({ 'result?': DashboardGetResponseSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugCharts: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(type({ 'result?': type(ChartEntityResponseSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugCopy: t.procedure
    .input(
      type({
        id_or_slug: 'string',
        'css?': type('string').describe('Override CSS for the dashboard.'),
        'dashboard_title?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        )
          .or('null')
          .describe('A title for the dashboard.'),
        'duplicate_slices?': type('boolean').describe(
          'Whether or not to also copy all charts on the dashboard',
        ),
        json_metadata: type('string').describe(
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
        ),
        'replace_metadata?': type('boolean').describe(
          "Use json_metadata as the complete copy settings instead of merging with the source dashboard's settings. Defaults to false. Chart-specific settings are pruned and remapped in both modes.",
        ),
      }),
    )
    .output(type({ 'id?': 'number', 'last_modified_time?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugDatasets: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(type({ 'result?': type(DashboardDatasetSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(type({ 'result?': EmbeddedDashboardResponseSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(type({ id_or_slug: 'string', allowed_domains: 'string[]' }))
    .output(type({ 'result?': EmbeddedDashboardResponseSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(type({ id_or_slug: 'string', allowed_domains: 'string[]' }))
    .output(type({ 'result?': EmbeddedDashboardResponseSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardIdOrSlugEmbedded: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardIdOrSlugTabs: t.procedure
    .input(type({ id_or_slug: 'string' }))
    .output(type({ 'result?': type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'certification_details?': type('string | null').describe('Details of the certification'),
        'certified_by?': type('string | null').describe(
          'Person or group that has certified this dashboard',
        ),
        'css?': type('string | null').describe('Override CSS for the dashboard.'),
        'dashboard_title?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        )
          .or('null')
          .describe('A title for the dashboard.'),
        'description?': type('string | null').describe('A description for the dashboard.'),
        'editors?': type(
          type(
            type(type('number.integer').describe('Subject ID, not a user ID.')).or(
              type({
                id: 'number.integer >= 1',
                type: "'user' | 'role' | 'group' | 'subject'",
                '+': 'reject',
              }),
            ),
          )
            .or('null')
            .describe('Subject IDs or explicit principal references that can alter the dashboard.'),
        ).array(),
        'external_url?': 'string | null',
        'is_managed_externally?': 'boolean | null',
        'json_metadata?': type('string | null').describe(
          'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
        ),
        'position_json?': type('string | null').describe(
          'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
        ),
        'published?': type('boolean | null').describe(
          'Determines whether or not this dashboard is visible in the list of all dashboards.',
        ),
        'slug?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('Unique identifying part for the web address of the dashboard.'),
        'tags?': type(
          type('number.integer | null').describe('Tags to be associated with the dashboard'),
        ).array(),
        'theme_id?': type('number.integer | null').describe('Theme ID for the dashboard'),
        'uuid?': 'string.uuid | null',
        'viewers?': type(
          type(
            type(type('number.integer').describe('Subject ID, not a user ID.')).or(
              type({
                id: 'number.integer >= 1',
                type: "'user' | 'role' | 'group' | 'subject'",
                '+': 'reject',
              }),
            ),
          )
            .or('null')
            .describe('Subject IDs or explicit principal references that can view the dashboard.'),
        ).array(),
      }),
    )
    .output(
      type({
        'id?': 'number',
        'last_modified_time?': 'number',
        'new_transaction_id?': type('number.integer | null').describe(
          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        ),
        'new_version?': type('number.integer | null').describe(
          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        ),
        'new_version_uuid?': type('string.uuid | null').describe(
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        ),
        'old_transaction_id?': type('number.integer | null').describe(
          'Continuum transaction_id of the live row before this update. Stable across pruning.',
        ),
        'old_version?': type('number.integer | null').describe(
          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        ),
        'old_version_uuid?': type('string.uuid | null').describe(
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        ),
        'result?': DashboardRestApiPutSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkCacheDashboardScreenshot: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'activeTabs?': type('string[]').describe('A list representing active tabs.'),
        'anchor?': type('string').describe('A string representing the anchor.'),
        'dataMask?': type({ '[string]': 'unknown' }).describe(
          'An object representing the data mask.',
        ),
        'urlParams?': type('unknown[]').describe('A list of tuples, each containing two strings.'),
      }),
    )
    .output(DashboardCacheScreenshotResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkChartCustomizations: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'deleted?': 'string[]',
        'modified?': 'unknown[]',
        'reordered?': 'string[]',
      }),
    )
    .output(type({ 'result?': 'unknown[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkColors: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'mark_updated?': type('boolean').describe(
          'Whether to update the dashboard changed_on field',
        ),
        'color_namespace?': 'string | null',
        'color_scheme?': 'string | null',
        'color_scheme_domain?': 'string[]',
        'label_colors?': type({}),
        'map_label_colors?': type({}),
        'shared_label_colors?': 'string[]',
      }),
    )
    .output(type({ 'result?': 'unknown[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkExportAsExample: t.procedure
    .input(
      type({ pk: 'number.integer', 'export_data?': 'boolean', 'sample_rows?': 'number.integer' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkExportXlsx: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'active_data_mask?': type({ '[string]': type({}) }).describe(
          'Live dashboard filter state keyed by native filter id, each carrying an extraFormData object.',
        ),
        'mode?': type("'data' | 'images'").describe(
          "Export mode: 'data' streams each chart's tabular result (default); 'images' embeds non-table charts as rendered images and keeps table charts tabular.",
        ),
      }),
    )
    .output(DashboardExportXlsxResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFavorites: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFavorites: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkFilterState: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'tab_id?': 'number.integer',
        value: type('string').describe('Any type of JSON supported text.'),
      }),
    )
    .output(type({ 'key?': type('string').describe('The key to retrieve the value.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkFilterStateKey: t.procedure
    .input(type({ pk: 'number.integer', key: 'string' }))
    .output(
      type({
        'names?': type({}).describe(
          "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
        ),
        'value?': type('string').describe('The stored value'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilterStateKey: t.procedure
    .input(
      type({
        pk: 'number.integer',
        key: 'string',
        'tab_id?': 'number.integer',
        value: type('string').describe('Any type of JSON supported text.'),
      }),
    )
    .output(type({ 'key?': type('string').describe('The key to retrieve the value.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DashboardPkFilterStateKey: t.procedure
    .input(type({ pk: 'number.integer', key: 'string', 'tab_id?': 'number.integer' }))
    .output(type({ 'message?': type('string').describe('The result of the operation') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DashboardPkFilters: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'deleted?': 'string[]',
        'modified?': 'unknown[]',
        'reordered?': 'string[]',
      }),
    )
    .output(type({ 'result?': 'unknown[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardPkPermalink: t.procedure
    .input(
      type({
        pk: 'string',
        'activeTabs?': type(type('string | null').array())
          .or('null')
          .describe('Current active dashboard tabs'),
        'anchor?': type('string | null').describe('Optional anchor link added to url hash'),
        'chartStates?': type(type({}))
          .or('null')
          .describe('Chart-level state for stateful tables (column order, sorting, filtering)'),
        'dataMask?': type(type({})).or('null').describe('Data mask used for native filter state'),
        'urlParams?': type(
          type(type('unknown | null').describe('URL Parameter key-value pair')).array(),
        )
          .or('null')
          .describe('URL Parameters'),
      }),
    )
    .output(
      type({
        'key?': type('string').describe('The key to retrieve the permanent link data.'),
        'url?': type('string').describe('permanent link.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkScreenshotDigest: t.procedure
    .input(type({ pk: 'number.integer', digest: 'string', 'download_format?': "'png' | 'pdf'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardPkThumbnailDigest: t.procedure
    .input(type({ pk: 'number.integer', digest: 'string' }))
    .output(type({ 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrActivity: t.procedure
    .input(
      type({
        uuid_str: 'string.uuid',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include?': "'self' | 'related' | 'all'",
        'q?': 'string',
        'page?': 'number.integer >= 0',
        'page_size?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersions: t.procedure
    .input(type({ uuid_str: 'string.uuid' }))
    .output(
      type({ 'count?': 'number.integer', 'result?': type(VersionListItemSchemaSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DashboardUuidStrVersionsVersionUuidStr: t.procedure
    .input(
      type({
        uuid_str: 'string.uuid',
        version_uuid_str: 'string.uuid',
        'include_restore_impact?': 'boolean',
      }),
    )
    .output(
      type({
        'result?': type({
          '_restore_impact?': type({ 'removed_chart_count?': 'number.integer >= 0' }).describe(
            'Current membership impact when requested',
          ),
          '_version?': VersionListItemSchemaSchema,
        }).describe(
          "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(type({ uuid_str: 'string.uuid', version_uuid_str: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidPurge: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DashboardUuidRestore: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Database: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(DatabaseRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Database: t.procedure
    .input(DatabaseRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': DatabaseRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseAvailable: t.procedure
    .output(
      type(
        type({
          'available_drivers?': type('string[]').describe('Installed drivers for the engine'),
          'default_driver?': type('string').describe('Default driver for the engine'),
          'engine?': type('string').describe('Name of the SQLAlchemy engine'),
          'engine_information?': type({
            'disable_ssh_tunneling?': type('boolean').describe(
              'Whether the engine supports SSH Tunnels',
            ),
            'encrypted_extra_sensitive_fields?': type({ '[string]': 'string' }).describe(
              'JSONPath of each sensitive encrypted_extra field and its label',
            ),
            'supports_file_upload?': type('boolean').describe(
              'Whether the engine supports file uploads',
            ),
          }).describe('Dict with public properties form the DB Engine'),
          'name?': type('string').describe('Name of the database'),
          'parameters?': type({}).describe('JSON schema defining the needed parameters'),
          'preferred?': type('boolean').describe('Is the database preferred?'),
          'sqlalchemy_uri_placeholder?': type('string').describe(
            'Example placeholder for the SQLAlchemy URI',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatabaseImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DatabaseOauth2: t.procedure
    .input(type({ 'state?': 'string', 'code?': 'string', 'scope?': 'string', 'error?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabaseRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseTestConnection: t.procedure
    .input(DatabaseTestConnectionSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseUploadMetadata: t.procedure
    .output(type({ 'result?': UploadFileMetadataSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabaseValidateParameters: t.procedure
    .input(DatabaseValidateParametersSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatabasePk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'allow_ctas?': type('boolean').describe('Allow CREATE TABLE AS option in SQL Lab'),
        'allow_cvas?': type('boolean').describe('Allow CREATE VIEW AS option in SQL Lab'),
        'allow_dml?': type('boolean').describe(
          'Allow users to run non-SELECT statements (UPDATE, DELETE, CREATE, ...) in SQL Lab',
        ),
        'allow_file_upload?': type('boolean').describe(
          'Allow to upload CSV file data into this databaseIf selected, please set the schemas allowed for csv upload in Extra.',
        ),
        'allow_run_async?': type('boolean').describe(
          'Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.',
        ),
        'cache_timeout?': type('number.integer >= -1 | null').describe(
          'Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.',
        ),
        'configuration_method?': type("'sqlalchemy_form' | 'dynamic_form'").describe(
          'Configuration_method is used on the frontend to inform the backend whether to explode parameters or to provide only a sqlalchemy_uri.',
        ),
        'database_name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe('A database name to identify this connection.'),
        'driver?': type('string | null').describe('SQLAlchemy driver to use'),
        'engine?': type('string | null').describe('SQLAlchemy engine to use'),
        'expose_in_sqllab?': type('boolean').describe('Expose this database to SQLLab'),
        'external_url?': 'string | null',
        'extra?': type('string').describe(
          '<p>JSON string containing extra configuration elements.<br>1. The <code>engine_params</code> object gets unpacked into the <a href="https://docs.sqlalchemy.org/en/latest/core/engines.html#sqlalchemy.create_engine" rel="noopener noreferrer">sqlalchemy.create_engine</a> call, while the <code>metadata_params</code> gets unpacked into the <a href="https://docs.sqlalchemy.org/en/rel_1_0/core/metadata.html#sqlalchemy.schema.MetaData" rel="noopener noreferrer">sqlalchemy.MetaData</a> call.<br>2. The <code>metadata_cache_timeout</code> is a cache timeout setting in seconds for metadata fetch of this database. Specify it as <strong>"metadata_cache_timeout": {"schema_cache_timeout": 600, "table_cache_timeout": 600}</strong>. If unset, cache will not be enabled for the functionality. A timeout of 0 indicates that the cache never expires.<br>3. The <code>schemas_allowed_for_file_upload</code> is a comma separated list of schemas that CSVs are allowed to upload to. Specify it as <strong>"schemas_allowed_for_file_upload": ["public", "csv_upload"]</strong>. If database flavor does not support schema or any schema is allowed to be accessed, just leave the list empty<br>4. The <code>version</code> field is a string specifying the this db\'s version. This should be used with Presto DBs so that the syntax is correct<br>5. The <code>allows_virtual_table_explore</code> field is a boolean specifying whether or not the Explore button in SQL Lab results is shown.<br>6. The <code>disable_data_preview</code> field is a boolean specifying whether or not data preview queries will be run when fetching table metadata in SQL Lab.<br>7. The <code>disable_drill_to_detail</code> field is a boolean specifying whether or not drill to detail is disabled for the database.<br>8. The <code>allow_multi_catalog</code> indicates if the database allows changing the default catalog when running queries and creating datasets.<br>9. The <code>disable_sampling_read_limit_override</code> field is a boolean specifying whether system-generated sampling queries (filter values, samples/preview, datetime format detection) that an engine rejects with a read-limit error should fail outright instead of being retried once with the engine\'s bounded-read override. Only affects engines that implement such an override.</p>',
        ),
        'force_ctas_schema?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe(
            'When allowing CREATE TABLE AS option in SQL Lab, this option forces the table to be created in this schema',
          ),
        'impersonate_user?': type('boolean').describe(
          'If Presto, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them.<br/>If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.',
        ),
        'is_managed_externally?': 'boolean | null',
        'masked_encrypted_extra?': type('string | null').describe(
          '<p>JSON string containing additional connection configuration.<br>This is used to provide connection information for systems like Hive, Presto, and BigQuery, which do not conform to the username:password syntax normally used by SQLAlchemy.</p>',
        ),
        'parameters?': type({ '[string]': 'unknown' }).describe(
          'DB-specific parameters for configuration',
        ),
        'server_cert?': type('string | null').describe(
          '<p>Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.</p>',
        ),
        'sqlalchemy_uri?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            '<p>Refer to the <a href="https://docs.sqlalchemy.org/en/rel_1_2/core/engines.html#database-urls" rel="noopener noreferrer">SqlAlchemy docs</a> for more information on how to structure your URI.</p>',
          ),
        'ssh_tunnel?': type(DatabaseSSHTunnelSchema).or('null'),
        'uuid?': 'string',
      }),
    )
    .output(type({ 'id?': 'number', 'result?': DatabaseRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatabasePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkCatalogs: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(CatalogsResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkConnection: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(DatabaseConnectionSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkEncryptedExtraHints: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(EncryptedExtraHintsResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkFunctionNames: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(DatabaseFunctionNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkOauth2Tokens: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'count?': 'number.integer',
        'ids?': 'number.integer[]',
        'result?': type(DatabaseOAuth2TokensRestApiGetListSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkOauth2TokensAll: t.procedure
    .input(type({ pk: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkOauth2TokensDelete: t.procedure
    .input(
      type({
        pk: 'number.integer',
        token_ids: type('number.integer >= 1[]').and(type('1 <= unknown[] <= 100')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkRelatedObjects: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(DatabaseRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemas: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(SchemasResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSchemasAccessForFileUpload: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(DatabaseSchemaAccessForFileUploadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableName: t.procedure
    .input(type({ pk: 'number.integer', table_name: 'string', schema_name: 'string' }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkSelectStarTableNameSchemaName: t.procedure
    .input(type({ pk: 'number.integer', table_name: 'string', schema_name: 'string' }))
    .output(SelectStarResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkSyncPermissions: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableTableNameSchemaName: t.procedure
    .input(type({ pk: 'number.integer', table_name: 'string', schema_name: 'string' }))
    .output(TableMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableExtraTableNameSchemaName: t.procedure
    .input(type({ pk: 'number.integer', table_name: 'string', schema_name: 'string' }))
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadata: t.procedure
    .input(
      type({ pk: 'number.integer', name: 'string', 'schema?': 'string', 'catalog?': 'string' }),
    )
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTableMetadataExtra: t.procedure
    .input(
      type({ pk: 'number.integer', name: 'string', 'schema?': 'string', 'catalog?': 'string' }),
    )
    .output(TableExtraMetadataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatabasePkTables: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'count?': 'number.integer',
        'result?': type(DatabaseTablesResponseSchema)
          .array()
          .describe('A List of tables for given database'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkUpload: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatabasePkValidateSql: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'catalog?': 'string | null',
        'schema?': 'string | null',
        sql: type('string').describe('SQL statement to validate'),
        'template_params?': type(type({})).or('null'),
      }),
    )
    .output(
      type({
        'result?': type(ValidateSQLResponseSchema)
          .array()
          .describe('A List of SQL errors found on the statement'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Dataset: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(DatasetRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Dataset: t.procedure
    .input(DatasetRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': DatasetRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Dataset: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DatasetInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetDistinctColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetDuplicate: t.procedure
    .input(DatasetDuplicateSchemaSchema)
    .output(type({ 'id?': 'number', 'result?': DatasetDuplicateSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DatasetGetOrCreate: t.procedure
    .input(GetOrCreateDatasetSchemaSchema)
    .output(type({ 'result?': type({ 'table_id?': 'number.integer' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DatasetRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetRelatedObjects: t.procedure
    .output(DatasetRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetWarmUpCache: t.procedure
    .input(DatasetCacheWarmUpRequestSchemaSchema)
    .output(DatasetCacheWarmUpResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetIdOrUuid: t.procedure
    .input(type({ id_or_uuid: 'string', 'include_rendered_sql?': 'boolean' }))
    .output(
      type({ 'id?': type('string').describe('The item id'), 'result?': DatasetRestApiGetSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetIdOrUuidRelatedObjects: t.procedure
    .input(type({ id_or_uuid: 'string' }))
    .output(DatasetRelatedObjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'override_columns?': 'boolean',
        'always_filter_main_dttm?': 'boolean',
        'cache_timeout?': 'number.integer | null',
        'catalog?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        ).or('null'),
        'columns?': type(DatasetColumnsPutSchema).array(),
        'currency_code_column?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        ).or('null'),
        'database_id?': 'number.integer',
        'default_endpoint?': 'string | null',
        'description?': 'string | null',
        'editors?': type(
          type(type('number.integer').describe('Subject ID, not a user ID.')).or(
            type({
              id: 'number.integer >= 1',
              type: "'user' | 'role' | 'group' | 'subject'",
              '+': 'reject',
            }),
          ),
        ).array(),
        'external_url?': 'string | null',
        'extra?': 'string | null',
        'fetch_values_predicate?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        ).or('null'),
        'filter_select_enabled?': 'boolean | null',
        'folders?': type(FolderSchema).array(),
        'is_managed_externally?': 'boolean | null',
        'is_sqllab_view?': 'boolean | null',
        'main_dttm_col?': 'string | null',
        'metrics?': type(DatasetMetricsPutSchema).array(),
        'normalize_columns?': 'boolean | null',
        'offset?': 'number.integer | null',
        'partition_column?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        ).or('null'),
        'partition_mapped_column?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        ).or('null'),
        'schema?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).or('null'),
        'sql?': 'string | null',
        'table_name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        ).or('null'),
        'template_params?': 'string | null',
        'uuid?': 'string.uuid | null',
      }),
    )
    .output(
      type({
        'id?': 'number',
        'new_transaction_id?': type('number.integer | null').describe(
          'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
        ),
        'new_version?': type('number.integer | null').describe(
          '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        ),
        'new_version_uuid?': type('string.uuid | null').describe(
          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        ),
        'old_transaction_id?': type('number.integer | null').describe(
          'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
        ),
        'old_version?': type('number.integer | null').describe(
          '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
        ),
        'old_version_uuid?': type('string.uuid | null').describe(
          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
        ),
        'result?': DatasetRestApiPutSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkColumnColumnId: t.procedure
    .input(type({ pk: 'number.integer', column_id: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetPkDrillInfo: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DatasetPkMetricMetricId: t.procedure
    .input(type({ pk: 'number.integer', metric_id: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetPkPartitionMappingPreview: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'is_monotonic?': type('boolean').describe(
          'Whether the owner has declared the transform order-preserving. Range operators only mirror when they have.',
        ),
        mapped_column: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Column whose filters would be mirrored'),
        'operator?': type("'<' | '<=' | '==' | '>' | '>=' | 'IN'").describe(
          'Filter operator being mirrored. Only operators the preview can construct are accepted: TEMPORAL_RANGE is mirrored by the query path as two bounds decomposed from a since/until pair, which this request has no way to express.',
        ),
        'partition_column?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        )
          .or('null')
          .describe(
            'Candidate partition column. The editor previews a mapping before it is saved, so this overrides the stored value; omitted, the stored one is used.',
          ),
        sample_values: type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'Values to evaluate the transform at. A comparison operator takes one; IN takes the whole list.',
          ),
        'validation_partition_values?': type(
          type(type(type('string').and(/^-?[0-9]{1,19}$/)).array()).and(
            type('1 <= unknown[] <= 3'),
          ),
        )
          .or('null')
          .describe('One to three existing integer partition keys for explicit data validation'),
        value_transform: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('SQL expression containing a :value placeholder'),
      }),
    )
    .output(
      type({
        'result?': type({
          'data_validation?': type({
            'checked_rows?': 'number.integer',
            'examples?': type(
              type({
                'source_value?': 'string',
                'stored_key?': 'string',
                'transformed_value?': 'string | null',
              }),
            ).array(),
            'inconclusive_keys?': type('string[]').describe(
              'Partition keys whose rows could not be read, present when the status is inconclusive.',
            ),
            'message?': 'string',
            'mismatch_count?': 'number.integer',
            'partitions_checked?': 'number.integer',
            'partitions_requested?': 'number.integer',
            'skipped_rows?': 'number.integer',
            'status?': "'not_checked' | 'matched' | 'mismatch' | 'inconclusive' | 'refused'",
          }),
          'emitted_predicate?': 'string',
          'error?': 'string',
          'reason?': type(
            "'unbucketed_epoch' | 'unconfigured' | 'validation' | 'parse' | 'operator' | 'resolution' | 'offset' | 'escaping' | 'transform_escaping' | 'engine' | 'type'",
          ).describe(
            'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
          ),
          'sample_input?': 'string',
          'valid?': type('boolean').describe(
            'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DatasetPkRefresh: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrActivity: t.procedure
    .input(
      type({
        uuid_str: 'string.uuid',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include?': "'self' | 'related' | 'all'",
        'q?': 'string',
        'page?': 'number.integer >= 0',
        'page_size?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersions: t.procedure
    .input(type({ uuid_str: 'string.uuid' }))
    .output(
      type({ 'count?': 'number.integer', 'result?': type(VersionListItemSchemaSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidStrVersionsVersionUuidStr: t.procedure
    .input(type({ uuid_str: 'string.uuid', version_uuid_str: 'string.uuid' }))
    .output(
      type({
        'result?': type({ '_version?': VersionListItemSchemaSchema }).describe(
          "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidStrVersionsVersionUuidStrRestore: t.procedure
    .input(type({ uuid_str: 'string.uuid', version_uuid_str: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidPurge: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        confirmed_impact_token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasetUuidPurgeImpact: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(DatasetPurgeImpactSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasetUuidRestore: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Datasource: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DatasourceDatasourceTypeDatasourceId: t.procedure
    .input(type({ datasource_type: 'string', datasource_id: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValues: t.procedure
    .input(
      type({
        datasource_type: 'string',
        datasource_id: 'number.integer',
        column_name: 'string',
        'q?': 'string',
        'semantic_selection_version?': 'string',
      }),
    )
    .output(
      type({
        'result?': type(
          type(type(type(type('string').or('number.integer')).or('number')).or('boolean')).or(
            type({}),
          ),
        ).array(),
        'suggestions_status?': type("'unavailable_versioned_view'").describe(
          'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdCompatible: t.procedure
    .input(
      type({
        datasource_type: 'string',
        datasource_id: 'number.integer',
        'selected_dimensions?': 'string[]',
        'selected_metrics?': 'string[]',
      }),
    )
    .output(
      type({
        'result?': type({
          'compatible_dimensions?': 'string[]',
          'compatible_metrics?': 'string[]',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdQuery: t.procedure
    .input(
      type({
        datasource_type: 'string',
        datasource_id: 'number.integer',
        'cache_timeout?': type('number.integer >= -1 | null').describe(
          'Seconds to cache for; -1 disables caching.',
        ),
        'dimensions?': type('unknown[]').describe('Dimension/column names to group by.'),
        'filters?': type(ChartDataFilterSchema)
          .array()
          .describe('Filters to apply, AND-ed together.'),
        'force?': 'boolean',
        'limit?': type('number.integer >= 1 & number.integer <= 50000 | null').describe(
          'Rows to return. Also clamped server-side by ROW_LIMIT.',
        ),
        'metrics?': type('unknown[]').describe(
          'Saved metric names, or ad-hoc metric objects (datasets only). See ChartDataAdhocMetricSchema.',
        ),
        'offset?': type('number.integer >= 0').describe('Rows to skip, for pagination.'),
        'order?': type(DatasourceQueryOrderSchema)
          .array()
          .describe('Ordering terms, applied in sequence. Each carries its own direction.'),
        'result_format?': type("'csv' | 'json' | 'xlsx' | 'arrow'").describe(
          "'json' (default) or 'arrow' for an Arrow IPC stream.",
        ),
        'semantic_selection_version?': type('string | null').describe(
          'Identity version from datasource metadata, after selecting its current metric and dimension IDs. Never infer legacy IDs.',
        ),
        'time_column?': type('string | null').describe(
          'Temporal column the time range applies to. Inferred from the datasource when omitted.',
        ),
        'time_grain?': type('string | null').describe("ISO 8601 duration, e.g. 'P1D' or 'PT1H'."),
        'time_range?': type('string | null').describe(
          "e.g. 'Last 30 days' or '2024-01-01 : 2024-12-31'.",
        ),
        'use_cache?': 'boolean',
      }),
    )
    .output(type({ 'result?': type(type({})).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DatasourceDatasourceTypeDatasourceIdValidateExpression: t.procedure
    .input(
      type({
        datasource_type: 'string',
        datasource_id: 'number.integer',
        'clause?': type("'WHERE' | 'HAVING'").describe('SQL clause type for filter expressions'),
        expression: type('string').describe('The SQL expression to validate'),
        'expression_type?': type("'column' | 'metric' | 'where' | 'having'").describe(
          'The type of SQL expression',
        ),
      }),
    )
    .output(
      type({
        'result?': type(
          type({
            'end_column?': 'number.integer',
            'line_number?': 'number.integer',
            'message?': 'string',
            'start_column?': 'number.integer',
          }),
        )
          .array()
          .describe('Empty array for success, errors for failure'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmbeddedDashboardUuid: t.procedure
    .input(
      type({
        uuid: 'string',
        'uiConfig?': 'number',
        'show_filters?': 'boolean',
        'expand_filters?': 'boolean',
        'native_filters_key?': 'string',
        'permalink_key?': 'string',
      }),
    )
    .output(type({ 'result?': EmbeddedDashboardResponseSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Explore: t.procedure
    .input(
      type({
        'form_data_key?': 'string',
        'permalink_key?': 'string',
        'slice_id?': 'number.integer',
        'datasource_id?': 'number.integer',
        'datasource_type?': 'string',
      }),
    )
    .output(ExploreContextSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExploreFormData: t.procedure
    .input(
      type({
        'tab_id?': 'number.integer',
        'chart_id?': type('number.integer').describe('The chart ID'),
        datasource_id: type('number.integer').describe('The datasource ID'),
        datasource_type: type(
          "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
        ).describe('The datasource type'),
        form_data: type('string').describe('Any type of JSON supported text.'),
      }),
    )
    .output(type({ 'key?': type('string').describe('The key to retrieve the form_data.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExploreFormDataKey: t.procedure
    .input(type({ key: 'string' }))
    .output(type({ 'form_data?': type('string').describe('The stored form_data') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ExploreFormDataKey: t.procedure
    .input(
      type({
        key: 'string',
        'tab_id?': 'number.integer',
        'chart_id?': type('number.integer').describe('The chart ID'),
        datasource_id: type('number.integer').describe('The datasource ID'),
        datasource_type: type(
          "'table' | 'dataset' | 'query' | 'saved_query' | 'view' | 'semantic_view'",
        ).describe('The datasource type'),
        form_data: type('string').describe('Any type of JSON supported text.'),
      }),
    )
    .output(type({ 'key?': type('string').describe('The key to retrieve the form_data.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ExploreFormDataKey: t.procedure
    .input(type({ key: 'string', 'tab_id?': 'number.integer' }))
    .output(type({ 'message?': type('string').describe('The result of the operation') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExplorePermalink: t.procedure
    .input(ExplorePermalinkStateSchemaSchema)
    .output(
      type({
        'key?': type('string').describe('The key to retrieve the permanent link data.'),
        'url?': type('string').describe('permanent link.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ExplorePermalinkKey: t.procedure
    .input(type({ key: 'string' }))
    .output(type({ 'state?': type({}).describe('The stored state') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Log: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(LogRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Log: t.procedure
    .input(LogRestApiPostSchema)
    .output(type({ 'id?': 'string', 'result?': LogRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogRecentActivity: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(RecentActivityResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LogPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': LogRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Me: t.procedure.output(type({ 'result?': UserResponseSchemaSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Me: t.procedure
    .input(CurrentUserPutSchemaSchema)
    .output(type({ 'result?': UserResponseSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeApiKeyScopes: t.procedure.output(type({ 'result?': 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MeRoles: t.procedure.output(type({ 'result?': UserResponseSchemaSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Menu: t.procedure
    .output(
      type({
        'result?': type(
          type({
            'childs?': type(type({})).array(),
            'icon?': type('string').describe('Icon name to show for this menu item'),
            'label?': type('string').describe('Pretty name for the menu item'),
            'name?': type('string').describe(
              'The internal menu item name, maps to permission_name',
            ),
            'url?': type('string').describe('The URL for the menu item'),
          }),
        )
          .array()
          .describe('Menu items in a forest like data structure'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Query: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(QueryRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryDistinctColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueryStop: t.procedure
    .input(StopQuerySchemaSchema)
    .output(type({ 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryUpdatedSince: t.procedure
    .output(
      type({
        'result?': type(QueryRestApiGetSchema)
          .array()
          .describe('A List of queries that changed after last_updated_ms'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueryPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': QueryRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Report: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(ReportScheduleRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Report: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': ReportScheduleRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Report: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ReportInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportConfiguration: t.procedure
    .output(
      type({
        'default_executor?': type('string | null').describe(
          'Fixed default execution account, visible only to admins.',
        ),
        'result?': ReportConfigurationSchemaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportConfiguration: t.procedure
    .input(ReportConfigurationSchemaSchema)
    .output(type({ 'result?': ReportConfigurationSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportSlackChannels: t.procedure
    .output(type({ 'result?': type(type({ 'id?': 'string', 'name?': 'string' })).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportSubscribe: t.procedure
    .input(ReportScheduleRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': ReportScheduleRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportTeamsDestinations: t.procedure
    .output(
      type({
        'result?': type(
          type({ 'available?': 'boolean', 'key?': 'string', 'label?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': ReportScheduleRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReportPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'active?': 'boolean',
        'chart?': 'number.integer | null',
        'context_markdown?': type('string | null').describe('Markdown description'),
        'creation_method?': type("'charts' | 'dashboards' | 'alerts_reports' | null").describe(
          'Creation method is used to inform the frontend whether the report/alert was created in the dashboard, chart, or alerts and reports UI.',
        ),
        'crontab?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'A CRON expression.[Crontab Guru](https://crontab.guru/) is a helpful resource that can help you craft a CRON expression.',
          ),
        'custom_width?': type('number.integer | null').describe(
          'Custom width of the screenshot in pixels',
        ),
        'dashboard?': 'number.integer | null',
        'database?': 'number.integer | null',
        'description?': type('string | null').describe(
          'Use a nice description to give context to this Alert/Report',
        ),
        'editors?': type(
          type(type('number.integer').describe('Subject ID, not a user ID.'))
            .or(
              type({
                id: 'number.integer >= 1',
                type: "'user' | 'role' | 'group' | 'subject'",
                '+': 'reject',
              }),
            )
            .describe('Subject IDs or explicit principal references that can alter the report.'),
        ).array(),
        'email_subject?': type('string | null').describe('The report schedule subject line'),
        'extra?': type({}),
        'force_screenshot?': 'boolean',
        'grace_period?': type('number.integer >= 1').describe(
          'Once an alert is triggered, how long, in seconds, before Superset nags you again. (in seconds)',
        ),
        'include_cta?': type('boolean | null').describe(
          "Whether to include the call-to-action link back to Superset (e.g. 'Explore in Superset') in the delivered notifications",
        ),
        'log_retention?': type('number.integer >= 0').describe(
          'How long to keep the logs around for this report (in days)',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('The report schedule name.'),
        'recipients?': type(ReportRecipientSchema).array(),
        'report_format?': type("'PDF' | 'PNG' | 'CSV' | 'XLSX' | 'TEXT' | 'NONE'").describe(
          'Attachment format. NONE disables attachments for alerts and makes chart/dashboard optional. Omitted attachment settings are preserved on update.',
        ),
        'retry_max_attempts?': type('number.integer >= 1 & number.integer <= 10').describe(
          'Maximum number of retry attempts (1–10)',
        ),
        'retry_notify_owners?': type('boolean').describe(
          'Notify report owners on each retry attempt',
        ),
        'retry_notify_recipients?': type('boolean').describe(
          'Notify report recipients on each retry attempt',
        ),
        'retry_on_failure?': type('boolean').describe('Enable automatic retries on report failure'),
        'run_alert_query_as?': type('number.integer | null').describe(
          'ID of the user whose credentials are used when running the alert condition SQL query, useful when the audience of the alert does not have access to the database. Null inherits the content executor at execution time.',
        ),
        'run_alert_query_as_type?': type("'fixed_user' | null").describe(
          'Alert query executor type; null inherits run_as.',
        ),
        'run_as?': type('number.integer | null').describe(
          'ID of the user whose credentials (RBAC permissions, database OAuth2 tokens) are used when rendering the content (screenshot, PDF, CSV, XLSX or text). Admins can set any active user; non-admins can only set themselves. Onlyhonored when the ALERT_REPORT_DYNAMIC_EXECUTOR feature flag is enabled. Admins can set this and run_as_type to null to use ALERT_REPORTS_EXECUTORS.',
        ),
        'run_as_type?': type("'fixed_user' | null").describe(
          'Explicit executor type; fixed_user requires run_as.',
        ),
        'send_failed_reports?': type('boolean').describe(
          'Send the failed report to all recipients after retries are exhausted',
        ),
        'sql?': type('string | null').describe(
          'A SQL statement that defines whether the alert should get triggered or not. The query is expected to return either NULL or a number value.',
        ),
        'timezone?': type
          .enumerated(
            'Africa/Abidjan',
            'Africa/Accra',
            'Africa/Addis_Ababa',
            'Africa/Algiers',
            'Africa/Asmara',
            'Africa/Asmera',
            'Africa/Bamako',
            'Africa/Bangui',
            'Africa/Banjul',
            'Africa/Bissau',
            'Africa/Blantyre',
            'Africa/Brazzaville',
            'Africa/Bujumbura',
            'Africa/Cairo',
            'Africa/Casablanca',
            'Africa/Ceuta',
            'Africa/Conakry',
            'Africa/Dakar',
            'Africa/Dar_es_Salaam',
            'Africa/Djibouti',
            'Africa/Douala',
            'Africa/El_Aaiun',
            'Africa/Freetown',
            'Africa/Gaborone',
            'Africa/Harare',
            'Africa/Johannesburg',
            'Africa/Juba',
            'Africa/Kampala',
            'Africa/Khartoum',
            'Africa/Kigali',
            'Africa/Kinshasa',
            'Africa/Lagos',
            'Africa/Libreville',
            'Africa/Lome',
            'Africa/Luanda',
            'Africa/Lubumbashi',
            'Africa/Lusaka',
            'Africa/Malabo',
            'Africa/Maputo',
            'Africa/Maseru',
            'Africa/Mbabane',
            'Africa/Mogadishu',
            'Africa/Monrovia',
            'Africa/Nairobi',
            'Africa/Ndjamena',
            'Africa/Niamey',
            'Africa/Nouakchott',
            'Africa/Ouagadougou',
            'Africa/Porto-Novo',
            'Africa/Sao_Tome',
            'Africa/Timbuktu',
            'Africa/Tripoli',
            'Africa/Tunis',
            'Africa/Windhoek',
            'America/Adak',
            'America/Anchorage',
            'America/Anguilla',
            'America/Antigua',
            'America/Araguaina',
            'America/Argentina/Buenos_Aires',
            'America/Argentina/Catamarca',
            'America/Argentina/ComodRivadavia',
            'America/Argentina/Cordoba',
            'America/Argentina/Jujuy',
            'America/Argentina/La_Rioja',
            'America/Argentina/Mendoza',
            'America/Argentina/Rio_Gallegos',
            'America/Argentina/Salta',
            'America/Argentina/San_Juan',
            'America/Argentina/San_Luis',
            'America/Argentina/Tucuman',
            'America/Argentina/Ushuaia',
            'America/Aruba',
            'America/Asuncion',
            'America/Atikokan',
            'America/Atka',
            'America/Bahia',
            'America/Bahia_Banderas',
            'America/Barbados',
            'America/Belem',
            'America/Belize',
            'America/Blanc-Sablon',
            'America/Boa_Vista',
            'America/Bogota',
            'America/Boise',
            'America/Buenos_Aires',
            'America/Cambridge_Bay',
            'America/Campo_Grande',
            'America/Cancun',
            'America/Caracas',
            'America/Catamarca',
            'America/Cayenne',
            'America/Cayman',
            'America/Chicago',
            'America/Chihuahua',
            'America/Ciudad_Juarez',
            'America/Coral_Harbour',
            'America/Cordoba',
            'America/Costa_Rica',
            'America/Coyhaique',
            'America/Creston',
            'America/Cuiaba',
            'America/Curacao',
            'America/Danmarkshavn',
            'America/Dawson',
            'America/Dawson_Creek',
            'America/Denver',
            'America/Detroit',
            'America/Dominica',
            'America/Edmonton',
            'America/Eirunepe',
            'America/El_Salvador',
            'America/Ensenada',
            'America/Fort_Nelson',
            'America/Fort_Wayne',
            'America/Fortaleza',
            'America/Glace_Bay',
            'America/Godthab',
            'America/Goose_Bay',
            'America/Grand_Turk',
            'America/Grenada',
            'America/Guadeloupe',
            'America/Guatemala',
            'America/Guayaquil',
            'America/Guyana',
            'America/Halifax',
            'America/Havana',
            'America/Hermosillo',
            'America/Indiana/Indianapolis',
            'America/Indiana/Knox',
            'America/Indiana/Marengo',
            'America/Indiana/Petersburg',
            'America/Indiana/Tell_City',
            'America/Indiana/Vevay',
            'America/Indiana/Vincennes',
            'America/Indiana/Winamac',
            'America/Indianapolis',
            'America/Inuvik',
            'America/Iqaluit',
            'America/Jamaica',
            'America/Jujuy',
            'America/Juneau',
            'America/Kentucky/Louisville',
            'America/Kentucky/Monticello',
            'America/Knox_IN',
            'America/Kralendijk',
            'America/La_Paz',
            'America/Lima',
            'America/Los_Angeles',
            'America/Louisville',
            'America/Lower_Princes',
            'America/Maceio',
            'America/Managua',
            'America/Manaus',
            'America/Marigot',
            'America/Martinique',
            'America/Matamoros',
            'America/Mazatlan',
            'America/Mendoza',
            'America/Menominee',
            'America/Merida',
            'America/Metlakatla',
            'America/Mexico_City',
            'America/Miquelon',
            'America/Moncton',
            'America/Monterrey',
            'America/Montevideo',
            'America/Montreal',
            'America/Montserrat',
            'America/Nassau',
            'America/New_York',
            'America/Nipigon',
            'America/Nome',
            'America/Noronha',
            'America/North_Dakota/Beulah',
            'America/North_Dakota/Center',
            'America/North_Dakota/New_Salem',
            'America/Nuuk',
            'America/Ojinaga',
            'America/Panama',
            'America/Pangnirtung',
            'America/Paramaribo',
            'America/Phoenix',
            'America/Port-au-Prince',
            'America/Port_of_Spain',
            'America/Porto_Acre',
            'America/Porto_Velho',
            'America/Puerto_Rico',
            'America/Punta_Arenas',
            'America/Rainy_River',
            'America/Rankin_Inlet',
            'America/Recife',
            'America/Regina',
            'America/Resolute',
            'America/Rio_Branco',
            'America/Rosario',
            'America/Santa_Isabel',
            'America/Santarem',
            'America/Santiago',
            'America/Santo_Domingo',
            'America/Sao_Paulo',
            'America/Scoresbysund',
            'America/Shiprock',
            'America/Sitka',
            'America/St_Barthelemy',
            'America/St_Johns',
            'America/St_Kitts',
            'America/St_Lucia',
            'America/St_Thomas',
            'America/St_Vincent',
            'America/Swift_Current',
            'America/Tegucigalpa',
            'America/Thule',
            'America/Thunder_Bay',
            'America/Tijuana',
            'America/Toronto',
            'America/Tortola',
            'America/Vancouver',
            'America/Virgin',
            'America/Whitehorse',
            'America/Winnipeg',
            'America/Yakutat',
            'America/Yellowknife',
            'Antarctica/Casey',
            'Antarctica/Davis',
            'Antarctica/DumontDUrville',
            'Antarctica/Macquarie',
            'Antarctica/Mawson',
            'Antarctica/McMurdo',
            'Antarctica/Palmer',
            'Antarctica/Rothera',
            'Antarctica/South_Pole',
            'Antarctica/Syowa',
            'Antarctica/Troll',
            'Antarctica/Vostok',
            'Arctic/Longyearbyen',
            'Asia/Aden',
            'Asia/Almaty',
            'Asia/Amman',
            'Asia/Anadyr',
            'Asia/Aqtau',
            'Asia/Aqtobe',
            'Asia/Ashgabat',
            'Asia/Ashkhabad',
            'Asia/Atyrau',
            'Asia/Baghdad',
            'Asia/Bahrain',
            'Asia/Baku',
            'Asia/Bangkok',
            'Asia/Barnaul',
            'Asia/Beirut',
            'Asia/Bishkek',
            'Asia/Brunei',
            'Asia/Calcutta',
            'Asia/Chita',
            'Asia/Choibalsan',
            'Asia/Chongqing',
            'Asia/Chungking',
            'Asia/Colombo',
            'Asia/Dacca',
            'Asia/Damascus',
            'Asia/Dhaka',
            'Asia/Dili',
            'Asia/Dubai',
            'Asia/Dushanbe',
            'Asia/Famagusta',
            'Asia/Gaza',
            'Asia/Harbin',
            'Asia/Hebron',
            'Asia/Ho_Chi_Minh',
            'Asia/Hong_Kong',
            'Asia/Hovd',
            'Asia/Irkutsk',
            'Asia/Istanbul',
            'Asia/Jakarta',
            'Asia/Jayapura',
            'Asia/Jerusalem',
            'Asia/Kabul',
            'Asia/Kamchatka',
            'Asia/Karachi',
            'Asia/Kashgar',
            'Asia/Kathmandu',
            'Asia/Katmandu',
            'Asia/Khandyga',
            'Asia/Kolkata',
            'Asia/Krasnoyarsk',
            'Asia/Kuala_Lumpur',
            'Asia/Kuching',
            'Asia/Kuwait',
            'Asia/Macao',
            'Asia/Macau',
            'Asia/Magadan',
            'Asia/Makassar',
            'Asia/Manila',
            'Asia/Muscat',
            'Asia/Nicosia',
            'Asia/Novokuznetsk',
            'Asia/Novosibirsk',
            'Asia/Omsk',
            'Asia/Oral',
            'Asia/Phnom_Penh',
            'Asia/Pontianak',
            'Asia/Pyongyang',
            'Asia/Qatar',
            'Asia/Qostanay',
            'Asia/Qyzylorda',
            'Asia/Rangoon',
            'Asia/Riyadh',
            'Asia/Saigon',
            'Asia/Sakhalin',
            'Asia/Samarkand',
            'Asia/Seoul',
            'Asia/Shanghai',
            'Asia/Singapore',
            'Asia/Srednekolymsk',
            'Asia/Taipei',
            'Asia/Tashkent',
            'Asia/Tbilisi',
            'Asia/Tehran',
            'Asia/Tel_Aviv',
            'Asia/Thimbu',
            'Asia/Thimphu',
            'Asia/Tokyo',
            'Asia/Tomsk',
            'Asia/Ujung_Pandang',
            'Asia/Ulaanbaatar',
            'Asia/Ulan_Bator',
            'Asia/Urumqi',
            'Asia/Ust-Nera',
            'Asia/Vientiane',
            'Asia/Vladivostok',
            'Asia/Yakutsk',
            'Asia/Yangon',
            'Asia/Yekaterinburg',
            'Asia/Yerevan',
            'Atlantic/Azores',
            'Atlantic/Bermuda',
            'Atlantic/Canary',
            'Atlantic/Cape_Verde',
            'Atlantic/Faeroe',
            'Atlantic/Faroe',
            'Atlantic/Jan_Mayen',
            'Atlantic/Madeira',
            'Atlantic/Reykjavik',
            'Atlantic/South_Georgia',
            'Atlantic/St_Helena',
            'Atlantic/Stanley',
            'Australia/ACT',
            'Australia/Adelaide',
            'Australia/Brisbane',
            'Australia/Broken_Hill',
            'Australia/Canberra',
            'Australia/Currie',
            'Australia/Darwin',
            'Australia/Eucla',
            'Australia/Hobart',
            'Australia/LHI',
            'Australia/Lindeman',
            'Australia/Lord_Howe',
            'Australia/Melbourne',
            'Australia/NSW',
            'Australia/North',
            'Australia/Perth',
            'Australia/Queensland',
            'Australia/South',
            'Australia/Sydney',
            'Australia/Tasmania',
            'Australia/Victoria',
            'Australia/West',
            'Australia/Yancowinna',
            'Brazil/Acre',
            'Brazil/DeNoronha',
            'Brazil/East',
            'Brazil/West',
            'CET',
            'CST6CDT',
            'Canada/Atlantic',
            'Canada/Central',
            'Canada/Eastern',
            'Canada/Mountain',
            'Canada/Newfoundland',
            'Canada/Pacific',
            'Canada/Saskatchewan',
            'Canada/Yukon',
            'Chile/Continental',
            'Chile/EasterIsland',
            'Cuba',
            'EET',
            'EST',
            'EST5EDT',
            'Egypt',
            'Eire',
            'Etc/GMT',
            'Etc/GMT+0',
            'Etc/GMT+1',
            'Etc/GMT+10',
            'Etc/GMT+11',
            'Etc/GMT+12',
            'Etc/GMT+2',
            'Etc/GMT+3',
            'Etc/GMT+4',
            'Etc/GMT+5',
            'Etc/GMT+6',
            'Etc/GMT+7',
            'Etc/GMT+8',
            'Etc/GMT+9',
            'Etc/GMT-0',
            'Etc/GMT-1',
            'Etc/GMT-10',
            'Etc/GMT-11',
            'Etc/GMT-12',
            'Etc/GMT-13',
            'Etc/GMT-14',
            'Etc/GMT-2',
            'Etc/GMT-3',
            'Etc/GMT-4',
            'Etc/GMT-5',
            'Etc/GMT-6',
            'Etc/GMT-7',
            'Etc/GMT-8',
            'Etc/GMT-9',
            'Etc/GMT0',
            'Etc/Greenwich',
            'Etc/UCT',
            'Etc/UTC',
            'Etc/Universal',
            'Etc/Zulu',
            'Europe/Amsterdam',
            'Europe/Andorra',
            'Europe/Astrakhan',
            'Europe/Athens',
            'Europe/Belfast',
            'Europe/Belgrade',
            'Europe/Berlin',
            'Europe/Bratislava',
            'Europe/Brussels',
            'Europe/Bucharest',
            'Europe/Budapest',
            'Europe/Busingen',
            'Europe/Chisinau',
            'Europe/Copenhagen',
            'Europe/Dublin',
            'Europe/Gibraltar',
            'Europe/Guernsey',
            'Europe/Helsinki',
            'Europe/Isle_of_Man',
            'Europe/Istanbul',
            'Europe/Jersey',
            'Europe/Kaliningrad',
            'Europe/Kiev',
            'Europe/Kirov',
            'Europe/Kyiv',
            'Europe/Lisbon',
            'Europe/Ljubljana',
            'Europe/London',
            'Europe/Luxembourg',
            'Europe/Madrid',
            'Europe/Malta',
            'Europe/Mariehamn',
            'Europe/Minsk',
            'Europe/Monaco',
            'Europe/Moscow',
            'Europe/Nicosia',
            'Europe/Oslo',
            'Europe/Paris',
            'Europe/Podgorica',
            'Europe/Prague',
            'Europe/Riga',
            'Europe/Rome',
            'Europe/Samara',
            'Europe/San_Marino',
            'Europe/Sarajevo',
            'Europe/Saratov',
            'Europe/Simferopol',
            'Europe/Skopje',
            'Europe/Sofia',
            'Europe/Stockholm',
            'Europe/Tallinn',
            'Europe/Tirane',
            'Europe/Tiraspol',
            'Europe/Ulyanovsk',
            'Europe/Uzhgorod',
            'Europe/Vaduz',
            'Europe/Vatican',
            'Europe/Vienna',
            'Europe/Vilnius',
            'Europe/Volgograd',
            'Europe/Warsaw',
            'Europe/Zagreb',
            'Europe/Zaporozhye',
            'Europe/Zurich',
            'GB',
            'GB-Eire',
            'GMT',
            'GMT+0',
            'GMT-0',
            'GMT0',
            'Greenwich',
            'HST',
            'Hongkong',
            'Iceland',
            'Indian/Antananarivo',
            'Indian/Chagos',
            'Indian/Christmas',
            'Indian/Cocos',
            'Indian/Comoro',
            'Indian/Kerguelen',
            'Indian/Mahe',
            'Indian/Maldives',
            'Indian/Mauritius',
            'Indian/Mayotte',
            'Indian/Reunion',
            'Iran',
            'Israel',
            'Jamaica',
            'Japan',
            'Kwajalein',
            'Libya',
            'MET',
            'MST',
            'MST7MDT',
            'Mexico/BajaNorte',
            'Mexico/BajaSur',
            'Mexico/General',
            'NZ',
            'NZ-CHAT',
            'Navajo',
            'PRC',
            'PST8PDT',
            'Pacific/Apia',
            'Pacific/Auckland',
            'Pacific/Bougainville',
            'Pacific/Chatham',
            'Pacific/Chuuk',
            'Pacific/Easter',
            'Pacific/Efate',
            'Pacific/Enderbury',
            'Pacific/Fakaofo',
            'Pacific/Fiji',
            'Pacific/Funafuti',
            'Pacific/Galapagos',
            'Pacific/Gambier',
            'Pacific/Guadalcanal',
            'Pacific/Guam',
            'Pacific/Honolulu',
            'Pacific/Johnston',
            'Pacific/Kanton',
            'Pacific/Kiritimati',
            'Pacific/Kosrae',
            'Pacific/Kwajalein',
            'Pacific/Majuro',
            'Pacific/Marquesas',
            'Pacific/Midway',
            'Pacific/Nauru',
            'Pacific/Niue',
            'Pacific/Norfolk',
            'Pacific/Noumea',
            'Pacific/Pago_Pago',
            'Pacific/Palau',
            'Pacific/Pitcairn',
            'Pacific/Pohnpei',
            'Pacific/Ponape',
            'Pacific/Port_Moresby',
            'Pacific/Rarotonga',
            'Pacific/Saipan',
            'Pacific/Samoa',
            'Pacific/Tahiti',
            'Pacific/Tarawa',
            'Pacific/Tongatapu',
            'Pacific/Truk',
            'Pacific/Wake',
            'Pacific/Wallis',
            'Pacific/Yap',
            'Poland',
            'Portugal',
            'ROC',
            'ROK',
            'Singapore',
            'Turkey',
            'UCT',
            'US/Alaska',
            'US/Aleutian',
            'US/Arizona',
            'US/Central',
            'US/East-Indiana',
            'US/Eastern',
            'US/Hawaii',
            'US/Indiana-Starke',
            'US/Michigan',
            'US/Mountain',
            'US/Pacific',
            'US/Samoa',
            'UTC',
            'Universal',
            'W-SU',
            'WET',
            'Zulu',
          )
          .describe('A timezone string that represents the location of the timezone.'),
        'type?': type("'Alert' | 'Report'").describe('The report schedule type'),
        'validator_config_json?': ValidatorConfigJSONSchema,
        'validator_type?': type("'not null' | 'operator' | null").describe(
          'Determines when to trigger alert based off value from alert query. Alerts will be triggered with these validator types:\n- Not Null - When the return value is Not NULL, Empty, or 0\n- Operator - When `sql_return_value comparison_operator threshold` is True e.g. `50 <= 75`<br>Supports the comparison operators <, <=, >, >=, ==, and !=',
        ),
        'working_timeout?': type('number.integer >= 1 | null').describe(
          "If an alert is staled at a working state, how long until it's state is reset to error",
        ),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': ReportScheduleRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ReportPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReportPkExecute: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'execution_id?': type('string').describe('UUID to track the execution status'),
        'message?': type('string').describe('Success message'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLog: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'ids?': type('string[]').describe('A list of log ids'),
        'result?': type(ReportExecutionLogRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReportPkLogLogId: t.procedure
    .input(type({ pk: 'number.integer', log_id: 'number.integer' }))
    .output(
      type({
        'id?': type('string').describe('The log id'),
        'result?': ReportExecutionLogRestApiGetSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rowlevelsecurity: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(RLSRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Rowlevelsecurity: t.procedure
    .input(RLSRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': RLSRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Rowlevelsecurity: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1RowlevelsecurityInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RowlevelsecurityPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': RLSRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RowlevelsecurityPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'clause?': type('string').describe('clause_description'),
        'description?': type('string | null').describe('description_description'),
        'filter_type?': type("'Regular' | 'Base'").describe('filter_type_description'),
        'group_key?': type('string | null').describe('group_key_description'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('name_description'),
        'subjects?': type('number.integer[]').describe(
          'Subjects (users, roles, groups) associated with this RLS rule. For regular filters, the rule applies to these subjects. For base filters, these subjects are excluded from the filter.',
        ),
        'tables?': type('number.integer[]')
          .and(type('unknown[] >= 1'))
          .describe('tables_description'),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': RLSRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RowlevelsecurityPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQuery: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(SavedQueryRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SavedQuery: t.procedure
    .input(SavedQueryRestApiPostSchema)
    .output(type({ 'id?': 'string', 'result?': SavedQueryRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQuery: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SavedQueryInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryDistinctColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(DistincResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SavedQueryImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SavedQueryRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SavedQueryPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': SavedQueryRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SavedQueryPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'catalog?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'db_id?': 'unknown | null',
        'description?': 'string | null',
        'extra_json?': 'string | null',
        'label?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'schema?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).or('null'),
        'sql?': 'string | null',
        'template_parameters?': 'string | null',
      }),
    )
    .output(type({ 'result?': SavedQueryRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SavedQueryPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityCsrfToken: t.procedure.output(type({ 'result?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SecurityGroups: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(SupersetGroupApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SecurityGroupsInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityGroupsPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': SupersetGroupApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityGroupsPk: t.procedure.input(type({ pk: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SecurityGroupsPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityGuestToken: t.procedure
    .input(GuestTokenCreateSchema)
    .output(type({ 'token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityLogin: t.procedure
    .input(
      type({
        'password?': type('string').describe('The password for authentication'),
        'provider?': type("'db' | 'ldap'").describe('Choose an authentication provider'),
        'refresh?': type('boolean').describe('If true a refresh token is provided also'),
        'username?': type('string').describe('The username for authentication'),
      }),
    )
    .output(type({ 'access_token?': 'string', 'refresh_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecovery: t.procedure
    .input(PasswordRecoveryRequestSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPasswordRecoveryReset: t.procedure
    .input(PasswordRecoveryResetSchemaSchema)
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResources: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(SupersetPermissionViewMenuApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityPermissionsResources: t.procedure
    .input(SupersetPermissionViewMenuApiPostSchema)
    .output(type({ 'id?': 'string', 'result?': SupersetPermissionViewMenuApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': SupersetPermissionViewMenuApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'permission_id?': 'unknown | null',
        'view_menu_id?': 'unknown | null',
      }),
    )
    .output(type({ 'result?': SupersetPermissionViewMenuApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityPermissionsResourcesPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissions: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(PermissionApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityPermissionsPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': PermissionApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRefresh: t.procedure
    .output(type({ 'access_token?': type('string').describe('A new refreshed access token') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResources: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(ViewMenuApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityResources: t.procedure
    .input(ViewMenuApiPostSchema)
    .output(type({ 'id?': 'string', 'result?': ViewMenuApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityResourcesPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': ViewMenuApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityResourcesPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      }),
    )
    .output(type({ 'result?': ViewMenuApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityResourcesPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRoles: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(SupersetRoleApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRoles: t.procedure
    .input(SupersetRoleApiPostSchema)
    .output(type({ 'id?': 'string', 'result?': SupersetRoleApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesSearch: t.procedure
    .input(
      type({
        'q?': type({
          'filters?': type(
            type({ 'col?': "'user_ids' | 'permission_ids' | 'name'", 'value?': 'string' }),
          ).array(),
          'order_column?': "'id' | 'name'",
          'order_direction?': "'asc' | 'desc'",
          'page?': 'number.integer',
          'page_size?': 'number.integer',
        }),
      }),
    )
    .output(RolesResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': SupersetRoleApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    )
    .output(type({ 'result?': SupersetRoleApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityRolesPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdGroups: t.procedure
    .input(
      type({
        role_id: 'number.integer',
        group_ids: type('number.integer[]').describe('List of group ids'),
      }),
    )
    .output(type({ 'result?': RoleGroupPutSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(
      type({
        role_id: 'number.integer',
        permission_view_menu_ids: type('number.integer[]').describe(
          'List of permission view menu id',
        ),
      }),
    )
    .output(type({ 'result?': RolePermissionPostSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityRolesRoleIdPermissions: t.procedure
    .input(type({ role_id: 'number.integer' }))
    .output(type({ 'result?': type(RolePermissionListSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityRolesRoleIdUsers: t.procedure
    .input(
      type({
        role_id: 'number.integer',
        user_ids: type('number.integer[]').describe('List of user ids'),
      }),
    )
    .output(type({ 'result?': RoleUserPutSchemaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubject: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(SubjectRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecuritySubjectPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': SubjectRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrations: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(UserRegistrationsRestAPIGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUserRegistrationsPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': UserRegistrationsRestAPIGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUserRegistrationsPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsers: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(SupersetUserApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SecurityUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SecurityUsersInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SecurityUsersPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': SupersetUserApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecurityUsersPk: t.procedure.input(type({ pk: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SecurityUsersPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecurityUsersPkSessions: t.procedure
    .input(type({ pk: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayer: t.procedure
    .input(
      type({
        'cache_timeout?': 'number.integer',
        'configuration?': type({}),
        'description?': 'string',
        'name?': 'string',
        'type?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayerConnections: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayerSchemaConfiguration: t.procedure
    .input(type({ 'configuration?': type({}), 'type?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SemanticLayerTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SemanticLayerUuid: t.procedure.input(type({ uuid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1SemanticLayerUuid: t.procedure
    .input(
      type({
        uuid: 'string',
        'cache_timeout?': 'number.integer',
        'configuration?': type({}),
        'description?': 'string',
        'name?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticLayerUuid: t.procedure.input(type({ uuid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SemanticLayerUuidClearCache: t.procedure
    .input(type({ uuid: 'string', body: type({ '+': 'reject' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidSchemaRuntime: t.procedure
    .input(type({ uuid: 'string', 'runtime_data?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticLayerUuidViews: t.procedure
    .input(type({ uuid: 'string', 'runtime_data?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SemanticView: t.procedure
    .input(
      type({
        'views?': type(
          type({
            'cache_timeout?': 'number.integer',
            'configuration?': type({}),
            'description?': 'string',
            'name?': 'string',
            'semantic_layer_uuid?': 'string',
          }),
        )
          .array()
          .describe(
            'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticView: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1SemanticViewPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'cache_timeout?': 'number.integer | null',
        'description?': 'string | null',
      }),
    )
    .output(type({ 'id?': 'number', 'result?': SemanticViewRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SemanticViewPk: t.procedure.input(type({ pk: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SemanticViewPkStructure: t.procedure.input(type({ pk: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Sqllab: t.procedure.output(SQLLabBootstrapSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabEstimate: t.procedure
    .input(EstimateQueryCostSchemaSchema)
    .output(type({ 'result?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabExecute: t.procedure
    .input(ExecutePayloadSchemaSchema)
    .output(QueryExecutionResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabExportClientId: t.procedure
    .input(type({ client_id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabExportStreaming: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SqllabFormatSql: t.procedure
    .input(FormatQueryPayloadSchemaSchema)
    .output(type({ 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SqllabPermalink: t.procedure
    .input(ExplorePermalinkStateSchemaSchema)
    .output(
      type({
        'key?': type('string').describe('The key to retrieve the permanent link data.'),
        'url?': type('string').describe('permanent link.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabPermalinkKey: t.procedure
    .input(type({ key: 'string' }))
    .output(type({ 'state?': type({}).describe('The stored state') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SqllabResults: t.procedure.output(QueryExecutionResponseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tag: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(TagRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Tag: t.procedure
    .input(TagRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': TagRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Tag: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagBulkCreate: t.procedure
    .input(TagPostBulkSchemaSchema)
    .output(TagPostBulkResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagGetObjects: t.procedure
    .input(type({ 'tagIds?': 'number.integer[]', 'tags?': 'string[]', 'types?': 'string[]' }))
    .output(type({ 'result?': type(TaggedObjectEntityResponseSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagObjectTypeObjectId: t.procedure
    .input(
      type({
        object_type: 'number.integer',
        object_id: 'number.integer',
        'tags?': type('string[]').describe('list of tag names to add to object'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagObjectTypeObjectIdTag: t.procedure
    .input(type({ tag: 'string', object_type: 'number.integer', object_id: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': TagRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagPk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'description?': 'string | null',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'objects_to_tag?': type('unknown[]').describe('Objects to tag'),
      }),
    )
    .output(type({ 'id?': 'number', 'result?': TagRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TagPkFavorites: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagPkFavorites: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'result?': type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Theme: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(ThemeRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Theme: t.procedure
    .input(ThemeRestApiPostSchema)
    .output(type({ 'id?': 'number', 'result?': ThemeRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Theme: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ThemeInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ThemeImport: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ThemeRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemeSystem: t.procedure
    .output(
      type({
        'result?': type({
          'dark?': type({}),
          'default?': type({}),
          'defaultMode?': 'string',
          'enableUiThemeAdministration?': 'boolean',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDark: t.procedure
    .output(type({ 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemeUnsetSystemDefault: t.procedure
    .output(type({ 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ThemePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': ThemeRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'editors?': type(
          type('number.integer').describe(
            'A list of subject IDs (users, roles, or groups) that are allowed to edit this theme.',
          ),
        ).array(),
        json_data: 'string',
        theme_name: 'string',
      }),
    )
    .output(type({ 'id?': 'number', 'result?': ThemeRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ThemePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDark: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'id?': 'number.integer', 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ThemePkSetSystemDefault: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'id?': 'number.integer', 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserUserIdAvatarPng: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Widget: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(WidgetRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Widget: t.procedure
    .input(WidgetRestApiPostSchema)
    .output(type({ 'result?': WidgetRestApiGetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetWidgetUuid: t.procedure
    .input(type({ widget_uuid: 'string.uuid' }))
    .output(type({ 'result?': WidgetRestApiGetSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WidgetWidgetUuid: t.procedure
    .input(
      type({
        widget_uuid: 'string.uuid',
        'description?': type('string | null').describe(
          'What the widget shows, its business meaning and any caveats. Agents read it to understand the widget without loading its full configuration.',
        ),
        'editors?': type('number.integer[]').describe(
          'A list of subject IDs (users, roles, or groups) that can alter the widget.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The display name of the widget.'),
        'props?': type({}).describe("The widget's type-specific values, as a JSON object."),
        'schema_version?': type('number.integer >= 1').describe(
          "The version of the widget's schema that the props conform to.",
        ),
        'viewers?': type('number.integer[]').describe(
          'A list of subject IDs (users, roles, or groups) that can view the widget.',
        ),
      }),
    )
    .output(type({ 'result?': WidgetRestApiGetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WidgetWidgetUuid: t.procedure
    .input(type({ widget_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
    .input(type({ widget_type: 'string' }))
    .output(type({ 'result?': type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeControlSchema: t.procedure
    .input(
      type({
        widget_type: 'string',
        'control_values?': type({}),
        'paths?': type('string[]').describe(
          'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
        ),
        'series?': 'string[]',
      }),
    )
    .output(type({ 'result?': type({}), 'warning?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WidgetsTypeWidgetTypeValidate: t.procedure
    .input(type({ widget_type: 'string', 'control_values?': type({}) }))
    .output(
      type({
        'result?': type({
          'errors?': type(type({})).array(),
          'values?': type(type({})).or('null'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WidgetsTypes: t.procedure
    .output(type({ 'result?': type(type({})).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
