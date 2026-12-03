import { t, type UnwrapSchema } from 'elysia'
import {
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  AvailableDomainsSchemaSchema,
  CanvasRestApiGetSchema,
  CanvasRestApiGetListSchema,
  ChartEntityResponseSchemaSchema,
  ChartGetResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DatabaseOAuth2TokensRestApiGetListSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTablesResponseSchema,
  DatasetDuplicateSchemaSchema,
  DatasetPurgeImpactSchemaSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  EmbeddedDashboardResponseSchemaSchema,
  GetFavStarIdsSchema2Schema,
  LogRestApiGetSchema,
  LogRestApiGetListSchema,
  LogRestApiPostSchema,
  PermissionApiGetSchema,
  PermissionApiGetListSchema,
  QueryRestApiGetSchema,
  QueryRestApiGetListSchema,
  RLSRestApiGetSchema,
  RLSRestApiGetListSchema,
  RLSRestApiPostSchema,
  RLSRestApiPutSchema,
  ReportConfigImpactedSchemaSchema,
  ReportConfigurationSchemaSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  RoleGroupPutSchemaSchema,
  RolePermissionListSchemaSchema,
  RolePermissionPostSchemaSchema,
  RoleUserPutSchemaSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  SemanticViewRestApiPutSchema,
  SubjectRestApiGetSchema,
  SubjectRestApiGetListSchema,
  SupersetGroupApiGetSchema,
  SupersetGroupApiGetListSchema,
  SupersetPermissionViewMenuApiGetSchema,
  SupersetPermissionViewMenuApiGetListSchema,
  SupersetPermissionViewMenuApiPostSchema,
  SupersetPermissionViewMenuApiPutSchema,
  SupersetRoleApiGetSchema,
  SupersetRoleApiGetListSchema,
  SupersetRoleApiPostSchema,
  SupersetRoleApiPutSchema,
  SupersetUserApiGetSchema,
  SupersetUserApiGetListSchema,
  TabsPayloadSchemaSchema,
  TagRestApiGetSchema,
  TagRestApiGetListSchema,
  TagRestApiPostSchema,
  TagRestApiPutSchema,
  TaggedObjectEntityResponseSchemaSchema,
  ThemeRestApiGetSchema,
  ThemeRestApiGetListSchema,
  ThemeRestApiPostSchema,
  ThemeRestApiPutSchema,
  UploadFileMetadataSchema,
  UserRegistrationsRestAPIGetSchema,
  UserRegistrationsRestAPIGetListSchema,
  UserResponseSchemaSchema,
  ValidateSQLResponseSchema,
  VersionListItemSchemaSchema,
  ViewMenuApiGetSchema,
  ViewMenuApiGetListSchema,
  ViewMenuApiPostSchema,
  ViewMenuApiPutSchema,
  WidgetRestApiGetSchema,
  WidgetRestApiGetListSchema,
  AdvancedDataTypeConvertSchemaSchema,
  ChartGetListSchemaSchema,
  DatabaseCatalogsQuerySchemaSchema,
  DatabaseSchemasQuerySchemaSchema,
  DatabaseTablesQuerySchemaSchema,
  DeleteTagsSchemaSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRecentActivitySchemaSchema,
  GetRelatedObjectsIdsSchemaSchema,
  GetRelatedSchemaSchema,
  GetSlackChannelsSchemaSchema,
  QueriesGetUpdatedSinceSchemaSchema,
  ScreenshotQuerySchemaSchema,
  SqlLabGetResultsSchemaSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiV1Advanced_data_typeConvertQuery: t.Object({
    q: t.Optional(AdvancedDataTypeConvertSchemaSchema),
  }),
  getApiV1Advanced_data_typeConvertResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeConvertResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeConvertResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeConvertResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeConvertResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeTypesResponse200: t.Object({ result: t.Optional(t.Array(t.String())) }),
  getApiV1Advanced_data_typeTypesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeTypesResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeTypesResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Advanced_data_typeTypesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1Annotation_layerResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(AnnotationLayerRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1Annotation_layerResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationLayerRestApiPostSchema),
  }),
  postApiV1Annotation_layerResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1Annotation_layerResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layer_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Annotation_layer_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Annotation_layer_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layer_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layer_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layer_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1Annotation_layerRelatedByColumn_nameQuery: t.Object({
    q: t.Optional(GetRelatedSchemaSchema),
  }),
  getApiV1Annotation_layerRelatedByColumn_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerRelatedByColumn_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerRelatedByColumn_nameResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerRelatedByColumn_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerRelatedByColumn_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1Annotation_layerByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1Annotation_layerByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(AnnotationLayerRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1Annotation_layerByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Annotation_layerByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1Annotation_layerByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationLayerRestApiPutSchema),
  }),
  putApiV1Annotation_layerByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Annotation_layerByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Annotation_layerByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Annotation_layerByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1Annotation_layerByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkAnnotationParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1Annotation_layerByPkAnnotationQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1Annotation_layerByPkAnnotationResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    ids: t.Optional(t.Array(t.String(), { description: 'A list of annotation ids' })),
    result: t.Optional(
      t.Array(AnnotationRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1Annotation_layerByPkAnnotationResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkAnnotationResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkAnnotationResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Annotation_layerByPkAnnotationResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerByPkAnnotationParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1Annotation_layerByPkAnnotationResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationRestApiPostSchema),
  }),
  postApiV1Annotation_layerByPkAnnotationResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerByPkAnnotationResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerByPkAnnotationResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Annotation_layerByPkAnnotationResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Annotation_layerByPkAnnotationParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1Annotation_layerByPkAnnotationQuery: t.Object({
    q: t.Optional(GetDeleteIdsSchemaSchema),
  }),
  deleteApiV1Annotation_layerByPkAnnotationResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    annotation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idQuery: t.Object({
    q: t.Optional(GetItemSchemaSchema),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The item id' })),
    result: t.Optional(AnnotationRestApiGetSchema),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1Annotation_layerByPkAnnotationByAnnotation_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    annotation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(AnnotationRestApiPutSchema),
  }),
  putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    annotation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1Annotation_layerByPkAnnotationByAnnotation_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1AssetsExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1AssetsExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1AssetsExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1AssetsImportBody: t.Form({
    bundle: t.Optional(t.File({ description: 'upload file (ZIP or JSON)' })),
    encrypted_extra_secrets: t.Optional(
      t.String({
        description:
          'JSON map of secret values for masked encrypted_extra fields. Each key is a database file path and the value is a map of JSONPath expressions to secret values. For example: `{"databases/db.yaml": {"$.credentials_info.secret": "foo"}}`.',
      }),
    ),
    overwrite: t.Optional(
      t.BooleanString({
        description:
          'overwrite existing assets? Defaults to ``true`` for backwards compatibility. When ``false``, the import fails if any of the assets already exist.',
      }),
    ),
    passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    sparse: t.Optional(t.BooleanString({ description: 'allow sparse update of resources' })),
    ssh_tunnel_passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_private_key_passwords: t.Optional(
      t.String({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      }),
    ),
    ssh_tunnel_private_keys: t.Optional(
      t.String({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      }),
    ),
  }),
  postApiV1AssetsImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1AssetsImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1AssetsImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1AssetsImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1AssetsImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Available_domainsResponse200: t.Object({
    result: t.Optional(AvailableDomainsSchemaSchema),
  }),
  getApiV1Available_domainsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Available_domainsResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CachekeyInvalidateResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CachekeyInvalidateResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1CanvasResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(CanvasRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1CanvasResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasResponse201: t.Object({
    id: t.Optional(t.Number()),
    uuid: t.Optional(t.String()),
  }),
  postApiV1CanvasResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1CanvasResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Canvas_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Canvas_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Canvas_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Canvas_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Canvas_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Canvas_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasDraftResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasDraftResponse404: t.Object({ message: t.Optional(t.String()) }),
  patchApiV1CanvasDraftResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasDraftCommitResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasDraftRedoBody: t.Object({ revision: t.Integer({ maximum: 9007199254740991 }) }),
  postApiV1CanvasDraftRedoResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasDraftRedoResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasDraftUndoBody: t.Object({ revision: t.Integer({ maximum: 9007199254740991 }) }),
  postApiV1CanvasDraftUndoResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasDraftUndoResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1CanvasRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1CanvasRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasSchemaResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidDefinitionParams: t.Object({
    id_or_uuid: t.String({ description: 'The canvas id or UUID' }),
  }),
  getApiV1CanvasById_or_uuidDefinitionResponse200: t.Object({
    result: t.Optional(
      t.Object({
        canEdit: t.Optional(
          t.Boolean({
            description: 'Whether the current user may apply operations to this canvas',
          }),
        ),
        childOrder: t.Optional(
          t.Object(
            {},
            {
              description:
                'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
            },
          ),
        ),
        chromeRows: t.Optional(
          t.Object(
            {},
            {
              description:
                'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
            },
          ),
        ),
        crossFilterScopes: t.Optional(
          t.Object(
            {},
            {
              description:
                'The node ids each cross-filter source drives; empty while cross-filters are turned off',
            },
          ),
        ),
        customizationScopes: t.Optional(
          t.Object({}, { description: 'The node ids each customization drives' }),
        ),
        definition: t.Optional(t.Object({})),
        eventScopes: t.Optional(
          t.Object(
            {},
            {
              description:
                "The node ids each node's events of any other kind reach: its auto scope",
            },
          ),
        ),
        filterScopes: t.Optional(
          t.Object(
            {},
            {
              description:
                "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
            },
          ),
        ),
        gridColumns: t.Optional(
          t.Object({}, { description: 'The column count of each grid container' }),
        ),
        layoutConstraints: t.Optional(
          t.Object(
            {},
            {
              description:
                "The span limits each node's widget declares, for a client that lets the user resize",
            },
          ),
        ),
        layouts: t.Optional(
          t.Object(
            {},
            {
              description:
                'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
            },
          ),
        ),
        placements: t.Optional(
          t.Object(
            {},
            {
              description:
                'Resolved grid position of every node on a grid, auto-placed nodes included',
            },
          ),
        ),
        revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        titles: t.Optional(
          t.Object(
            {},
            {
              description:
                'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
            },
          ),
        ),
        version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        widgetTypes: t.Optional(
          t.Object({}, { description: 'The widget type of each resolvable node' }),
        ),
        widgets: t.Optional(
          t.Object(
            {},
            {
              description:
                'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
            },
          ),
        ),
      }),
    ),
  }),
  getApiV1CanvasById_or_uuidDefinitionResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidDefinitionResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidDefinitionChangesParams: t.Object({
    id_or_uuid: t.String({ description: 'The canvas id or UUID' }),
  }),
  getApiV1CanvasById_or_uuidDefinitionChangesQuery: t.Object({
    since: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  }),
  getApiV1CanvasById_or_uuidDefinitionChangesResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1CanvasById_or_uuidDefinitionChangesResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1CanvasById_or_uuidDefinitionChangesResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidDraftParams: t.Object({ id_or_uuid: t.String() }),
  postApiV1CanvasById_or_uuidDraftResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasById_or_uuidDraftResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataParams: t.Object({
    id_or_uuid: t.String({ description: 'The canvas id or UUID' }),
    placement_id: t.String(),
  }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataBody: t.Object({
    runtime_filters: t.Optional(t.Array(t.Union([t.Unknown(), t.Unknown()]))),
  }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse200: t.Object({
    result: t.Optional(
      t.Object({
        datasets: t.Optional(
          t.Array(
            t.Object({
              inline_data: t.Optional(t.Array(t.Object({}))),
              language: t.Optional(t.String()),
              name: t.Optional(t.String()),
              query: t.Optional(t.String()),
              row_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        ),
      }),
    ),
  }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidPlacementByPlacement_idDataResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1CanvasById_or_uuidParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1CanvasById_or_uuidQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1CanvasById_or_uuidResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(CanvasRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1CanvasById_or_uuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1CanvasById_or_uuidParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1CanvasById_or_uuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1CanvasById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1CanvasById_or_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1CanvasById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1CanvasById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasById_or_uuidParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1CanvasById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasById_or_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1CanvasById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidVersionsParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  getApiV1CanvasById_or_uuidVersionsResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(t.Array(VersionListItemSchemaSchema)),
  }),
  getApiV1CanvasById_or_uuidVersionsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidVersionsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidVersionsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidVersionsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strParams: t.Object({
    id_or_uuid: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse200: t.Object({
    result: t.Optional(
      t.Object({
        _version: t.Optional(VersionListItemSchemaSchema),
        rendered: t.Optional(t.Object({})),
      }),
    ),
  }),
  getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1CanvasById_or_uuidVersionsByVersion_uuid_strResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreParams: t.Object({
    id_or_uuid: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse200: t.Object({
    result: t.Optional(
      t.Object({
        revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        skippedPlacements: t.Optional(t.Array(t.String())),
      }),
    ),
  }),
  postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1CanvasById_or_uuidVersionsByVersion_uuid_strRestoreResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartQuery: t.Object({ q: t.Optional(ChartGetListSchemaSchema) }),
  getApiV1ChartResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    result: t.Optional(
      t.Array(
        t.Intersect([
          ChartRestApiGetListSchema,
          t.Object({
            dashboards: t.Optional(
              t.Array(
                t.Object({
                  archived: t.Optional(
                    t.Boolean({
                      description:
                        'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                    }),
                  ),
                }),
              ),
            ),
          }),
        ]),
      ),
    ),
  }),
  getApiV1ChartResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ChartRestApiPostSchema),
  }),
  postApiV1ChartResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1ChartResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Chart_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Chart_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Chart_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Chart_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Chart_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Chart_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataStopResponse200: t.Object({
    result: t.Optional(
      t.Object({
        stopped: t.Optional(
          t.Boolean({
            description:
              'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
          }),
        ),
      }),
    ),
  }),
  postApiV1ChartDataStopResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataStopResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataStopResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartDataStopResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getApiV1ChartExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartFavorite_statusQuery: t.Object({ q: t.Optional(GetFavStarIdsSchema2Schema) }),
  getApiV1ChartFavorite_statusResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartFavorite_statusResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartFavorite_statusResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartFavorite_statusResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartImportBody: t.Form({
    encrypted_extra_secrets: t.Optional(
      t.String({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      }),
    ),
    formData: t.Optional(t.File({ description: 'upload file (ZIP)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing charts?' })),
    passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_private_key_passwords: t.Optional(
      t.String({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      }),
    ),
    ssh_tunnel_private_keys: t.Optional(
      t.String({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      }),
    ),
  }),
  postApiV1ChartImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1ChartRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1ChartRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartWarm_up_cacheResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartWarm_up_cacheResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartWarm_up_cacheResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidParams: t.Object({ id_or_uuid: t.String() }),
  getApiV1ChartById_or_uuidResponse200: t.Object({
    result: t.Optional(ChartGetResponseSchemaSchema),
  }),
  getApiV1ChartById_or_uuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartById_or_uuidParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1ChartById_or_uuidResponse200: t.Object({
    id: t.Optional(t.Number()),
    new_transaction_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        }),
        t.Null(),
      ]),
    ),
    new_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        }),
        t.Null(),
      ]),
    ),
    new_version_uuid: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        }),
        t.Null(),
      ]),
    ),
    old_transaction_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Continuum transaction_id of the live row before this update. Stable across pruning.',
        }),
        t.Null(),
      ]),
    ),
    old_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        }),
        t.Null(),
      ]),
    ),
    old_version_uuid: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        }),
        t.Null(),
      ]),
    ),
    result: t.Optional(ChartRestApiPutSchema),
  }),
  putApiV1ChartById_or_uuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartById_or_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ChartById_or_uuidResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1ChartById_or_uuidResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidCache_screenshotParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1ChartById_or_uuidCache_screenshotQuery: t.Object({
    q: t.Optional(ScreenshotQuerySchemaSchema),
  }),
  getApiV1ChartById_or_uuidCache_screenshotResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidCache_screenshotResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidCache_screenshotResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidCache_screenshotResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidDataParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1ChartById_or_uuidDataQuery: t.Object({
    format: t.Optional(t.String()),
    type: t.Optional(t.String()),
    force: t.Optional(t.Boolean()),
    filters_dashboard_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1ChartById_or_uuidDataResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDataResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDataResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDataResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDataResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDeck_layersParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1ChartById_or_uuidDeck_layersResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          datasource_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          datasource_type: t.Optional(t.String()),
          params: t.Optional(t.String()),
          slice_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          viz_type: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  getApiV1ChartById_or_uuidDeck_layersResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDeck_layersResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDeck_layersResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidDeck_layersResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidFavoritesParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1ChartById_or_uuidFavoritesResponse200: t.Object({ result: t.Optional(t.Object({})) }),
  postApiV1ChartById_or_uuidFavoritesResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidFavoritesResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidFavoritesResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidFavoritesParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1ChartById_or_uuidFavoritesResponse200: t.Object({ result: t.Optional(t.Object({})) }),
  deleteApiV1ChartById_or_uuidFavoritesResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidFavoritesResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ChartById_or_uuidFavoritesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidScreenshotByDigestParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
    digest: t.String(),
  }),
  getApiV1ChartById_or_uuidScreenshotByDigestResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidScreenshotByDigestResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidScreenshotByDigestResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidScreenshotByDigestResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidThumbnailByDigestParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
    digest: t.String(),
  }),
  getApiV1ChartById_or_uuidThumbnailByDigestResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidThumbnailByDigestResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidThumbnailByDigestResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidThumbnailByDigestResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidActivityParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  getApiV1ChartById_or_uuidActivityQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    include: t.Optional(t.UnionEnum(['self', 'related', 'all'], { default: 'all' })),
    q: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 25 })),
  }),
  getApiV1ChartById_or_uuidActivityResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidActivityResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidActivityResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidActivityResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidVersionsParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  getApiV1ChartById_or_uuidVersionsResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(t.Array(VersionListItemSchemaSchema)),
  }),
  getApiV1ChartById_or_uuidVersionsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidVersionsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidVersionsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidVersionsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ChartById_or_uuidVersionsByVersion_uuid_strParams: t.Object({
    id_or_uuid: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse200: t.Object({
    result: t.Optional(
      t.Object(
        { _version: t.Optional(VersionListItemSchemaSchema) },
        {
          description:
            "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        },
      ),
    ),
  }),
  getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1ChartById_or_uuidVersionsByVersion_uuid_strResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreParams: t.Object({
    id_or_uuid: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1ChartById_or_uuidVersionsByVersion_uuid_strRestoreResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1ChartById_or_uuidPurgeParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  postApiV1ChartById_or_uuidPurgeResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidPurgeResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidPurgeResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidPurgeResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidPurgeResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidPurgeResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidRestoreParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  postApiV1ChartById_or_uuidRestoreResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidRestoreResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidRestoreResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidRestoreResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidRestoreResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ChartById_or_uuidRestoreResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1Css_templateResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(CssTemplateRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1Css_templateResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Css_templateResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(CssTemplateRestApiPostSchema),
  }),
  postApiV1Css_templateResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Css_templateResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Css_templateResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Css_templateResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1Css_templateResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_template_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Css_template_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Css_template_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_template_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_template_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_template_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1Css_templateRelatedByColumn_nameQuery: t.Object({
    q: t.Optional(GetRelatedSchemaSchema),
  }),
  getApiV1Css_templateRelatedByColumn_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Css_templateRelatedByColumn_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Css_templateRelatedByColumn_nameResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Css_templateRelatedByColumn_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Css_templateRelatedByColumn_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Css_templateByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1Css_templateByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1Css_templateByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(CssTemplateRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1Css_templateByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Css_templateByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Css_templateByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1Css_templateByPkResponse200: t.Object({
    result: t.Optional(CssTemplateRestApiPutSchema),
  }),
  putApiV1Css_templateByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Css_templateByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Css_templateByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Css_templateByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Css_templateByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1Css_templateByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Css_templateByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1DashboardResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    result: t.Optional(t.Array(DashboardRestApiGetListSchema)),
  }),
  getApiV1DashboardResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DashboardRestApiPostSchema),
  }),
  postApiV1DashboardResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1DashboardResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dashboard_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Dashboard_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Dashboard_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dashboard_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dashboard_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dashboard_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getApiV1DashboardExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardExportResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardExportResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardExport_xlsxDownloadByJob_idParams: t.Object({
    job_id: t.String({ format: 'uuid' }),
  }),
  getApiV1DashboardExport_xlsxStatusByJob_idParams: t.Object({
    job_id: t.String({ format: 'uuid' }),
  }),
  getApiV1DashboardExport_xlsxStatusByJob_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardExport_xlsxStatusByJob_idResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardFavorite_statusQuery: t.Object({ q: t.Optional(GetFavStarIdsSchema2Schema) }),
  getApiV1DashboardFavorite_statusResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardFavorite_statusResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardFavorite_statusResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardFavorite_statusResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardImportBody: t.Form({
    encrypted_extra_secrets: t.Optional(
      t.String({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      }),
    ),
    formData: t.Optional(t.File({ description: 'upload file (ZIP or JSON)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing dashboards?' })),
    overwrite_all: t.Optional(
      t.BooleanString({ description: 'overwrite all existing assets within the dashboard?' }),
    ),
    passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_private_key_passwords: t.Optional(
      t.String({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      }),
    ),
    ssh_tunnel_private_keys: t.Optional(
      t.String({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      }),
    ),
  }),
  postApiV1DashboardImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardPermalinkByKeyParams: t.Object({ key: t.String() }),
  getApiV1DashboardPermalinkByKeyResponse200: t.Object({
    state: t.Optional(t.Object({}, { description: 'The stored state' })),
  }),
  getApiV1DashboardPermalinkByKeyResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardPermalinkByKeyResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardPermalinkByKeyResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardPermalinkByKeyResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardPermalinkByKeyResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1DashboardRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1DashboardRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugParams: t.Object({ id_or_slug: t.String() }),
  getApiV1DashboardById_or_slugQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1DashboardById_or_slugResponse200: t.Object({
    result: t.Optional(DashboardGetResponseSchemaSchema),
  }),
  getApiV1DashboardById_or_slugResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugChartsParams: t.Object({ id_or_slug: t.String() }),
  getApiV1DashboardById_or_slugChartsResponse200: t.Object({
    result: t.Optional(t.Array(ChartEntityResponseSchemaSchema)),
  }),
  getApiV1DashboardById_or_slugChartsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugChartsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugChartsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugChartsResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugCopyParams: t.Object({ id_or_slug: t.String() }),
  postApiV1DashboardById_or_slugCopyResponse200: t.Object({
    id: t.Optional(t.Number()),
    last_modified_time: t.Optional(t.Number()),
  }),
  postApiV1DashboardById_or_slugCopyResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugCopyResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugCopyResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugCopyResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugCopyResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugCopyResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugDatasetsParams: t.Object({ id_or_slug: t.String() }),
  getApiV1DashboardById_or_slugDatasetsResponse200: t.Object({
    result: t.Optional(t.Array(DashboardDatasetSchemaSchema)),
  }),
  getApiV1DashboardById_or_slugDatasetsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugDatasetsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugDatasetsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugDatasetsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugEmbeddedParams: t.Object({ id_or_slug: t.String() }),
  getApiV1DashboardById_or_slugEmbeddedResponse200: t.Object({
    result: t.Optional(EmbeddedDashboardResponseSchemaSchema),
  }),
  getApiV1DashboardById_or_slugEmbeddedResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugEmbeddedResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugEmbeddedParams: t.Object({ id_or_slug: t.String() }),
  putApiV1DashboardById_or_slugEmbeddedResponse200: t.Object({
    result: t.Optional(EmbeddedDashboardResponseSchemaSchema),
  }),
  putApiV1DashboardById_or_slugEmbeddedResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugEmbeddedResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugEmbeddedParams: t.Object({ id_or_slug: t.String() }),
  postApiV1DashboardById_or_slugEmbeddedResponse200: t.Object({
    result: t.Optional(EmbeddedDashboardResponseSchemaSchema),
  }),
  postApiV1DashboardById_or_slugEmbeddedResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugEmbeddedResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugEmbeddedParams: t.Object({ id_or_slug: t.String() }),
  deleteApiV1DashboardById_or_slugEmbeddedResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugEmbeddedResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugEmbeddedResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugTabsParams: t.Object({ id_or_slug: t.String() }),
  getApiV1DashboardById_or_slugTabsResponse200: t.Object({ result: t.Optional(t.Object({})) }),
  getApiV1DashboardById_or_slugTabsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugTabsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugTabsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugTabsResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1DashboardById_or_slugResponse200: t.Object({
    id: t.Optional(t.Number()),
    last_modified_time: t.Optional(t.Number()),
    new_transaction_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
        }),
        t.Null(),
      ]),
    ),
    new_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        }),
        t.Null(),
      ]),
    ),
    new_version_uuid: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        }),
        t.Null(),
      ]),
    ),
    old_transaction_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Continuum transaction_id of the live row before this update. Stable across pruning.',
        }),
        t.Null(),
      ]),
    ),
    old_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
        }),
        t.Null(),
      ]),
    ),
    old_version_uuid: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
        }),
        t.Null(),
      ]),
    ),
    result: t.Optional(DashboardRestApiPutSchema),
  }),
  putApiV1DashboardById_or_slugResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1DashboardById_or_slugResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugCache_dashboard_screenshotParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugCache_dashboard_screenshotResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugChart_customizationsParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1DashboardById_or_slugChart_customizationsResponse200: t.Object({
    result: t.Optional(t.Array(t.Unknown())),
  }),
  putApiV1DashboardById_or_slugChart_customizationsResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugChart_customizationsResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugChart_customizationsResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugChart_customizationsResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugChart_customizationsResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugChart_customizationsResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugColorsParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1DashboardById_or_slugColorsQuery: t.Object({
    mark_updated: t.Optional(
      t.Boolean({ description: 'Whether to update the dashboard changed_on field' }),
    ),
  }),
  putApiV1DashboardById_or_slugColorsResponse200: t.Object({
    result: t.Optional(t.Array(t.Unknown())),
  }),
  putApiV1DashboardById_or_slugColorsResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugColorsResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugColorsResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugColorsResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugColorsResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugColorsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugExport_as_exampleParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DashboardById_or_slugExport_as_exampleQuery: t.Object({
    export_data: t.Optional(t.Boolean({ default: true })),
    sample_rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1DashboardById_or_slugExport_as_exampleResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugExport_as_exampleResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugExport_as_exampleResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugExport_as_exampleResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugExport_xlsxParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DashboardById_or_slugExport_xlsxResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugExport_xlsxResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugExport_xlsxResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugExport_xlsxResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugExport_xlsxResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugFavoritesParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DashboardById_or_slugFavoritesResponse200: t.Object({
    result: t.Optional(t.Object({})),
  }),
  postApiV1DashboardById_or_slugFavoritesResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugFavoritesResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugFavoritesResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DashboardById_or_slugFavoritesParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1DashboardById_or_slugFavoritesResponse200: t.Object({
    result: t.Optional(t.Object({})),
  }),
  deleteApiV1DashboardById_or_slugFavoritesResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugFavoritesResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugFavoritesResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugFilter_stateParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DashboardById_or_slugFilter_stateQuery: t.Object({
    tab_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postApiV1DashboardById_or_slugFilter_stateResponse201: t.Object({
    key: t.Optional(t.String({ description: 'The key to retrieve the value.' })),
  }),
  postApiV1DashboardById_or_slugFilter_stateResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugFilter_stateResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugFilter_stateResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugFilter_stateResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugFilter_stateByKeyParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
    key: t.String(),
  }),
  getApiV1DashboardById_or_slugFilter_stateByKeyResponse200: t.Object({
    names: t.Optional(
      t.Object(
        {},
        {
          description:
            "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
        },
      ),
    ),
    value: t.Optional(t.String({ description: 'The stored value' })),
  }),
  getApiV1DashboardById_or_slugFilter_stateByKeyResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugFilter_stateByKeyResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugFilter_stateByKeyResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugFilter_stateByKeyResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugFilter_stateByKeyResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
    key: t.String(),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyQuery: t.Object({
    tab_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyResponse200: t.Object({
    key: t.Optional(t.String({ description: 'The key to retrieve the value.' })),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugFilter_stateByKeyResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
    key: t.String(),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyQuery: t.Object({
    tab_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse200: t.Object({
    message: t.Optional(t.String({ description: 'The result of the operation' })),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DashboardById_or_slugFilter_stateByKeyResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DashboardById_or_slugFiltersParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1DashboardById_or_slugFiltersResponse200: t.Object({
    result: t.Optional(t.Array(t.Unknown())),
  }),
  putApiV1DashboardById_or_slugFiltersResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugFiltersResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugFiltersResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugFiltersResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugFiltersResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DashboardById_or_slugFiltersResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPermalinkParams: t.Object({ id_or_slug: t.String() }),
  postApiV1DashboardById_or_slugPermalinkResponse201: t.Object({
    key: t.Optional(t.String({ description: 'The key to retrieve the permanent link data.' })),
    url: t.Optional(t.String({ description: 'permanent link.' })),
  }),
  postApiV1DashboardById_or_slugPermalinkResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPermalinkResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPermalinkResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPermalinkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugScreenshotByDigestParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
    digest: t.String(),
  }),
  getApiV1DashboardById_or_slugScreenshotByDigestQuery: t.Object({
    download_format: t.Optional(t.UnionEnum(['png', 'pdf'], { default: undefined })),
  }),
  getApiV1DashboardById_or_slugScreenshotByDigestResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugScreenshotByDigestResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugScreenshotByDigestResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugScreenshotByDigestResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugThumbnailByDigestParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
    digest: t.String(),
  }),
  getApiV1DashboardById_or_slugThumbnailByDigestResponse202: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugThumbnailByDigestResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugThumbnailByDigestResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugThumbnailByDigestResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugThumbnailByDigestResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugActivityParams: t.Object({
    id_or_slug: t.String({ format: 'uuid' }),
  }),
  getApiV1DashboardById_or_slugActivityQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    include: t.Optional(t.UnionEnum(['self', 'related', 'all'], { default: 'all' })),
    q: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 25 })),
  }),
  getApiV1DashboardById_or_slugActivityResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugActivityResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugActivityResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugActivityResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugVersionsParams: t.Object({
    id_or_slug: t.String({ format: 'uuid' }),
  }),
  getApiV1DashboardById_or_slugVersionsResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(t.Array(VersionListItemSchemaSchema)),
  }),
  getApiV1DashboardById_or_slugVersionsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugVersionsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugVersionsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugVersionsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DashboardById_or_slugVersionsByVersion_uuid_strParams: t.Object({
    id_or_slug: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  getApiV1DashboardById_or_slugVersionsByVersion_uuid_strQuery: t.Object({
    include_restore_impact: t.Optional(t.Boolean({ default: false })),
  }),
  getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse200: t.Object({
    result: t.Optional(
      t.Object(
        {
          _restore_impact: t.Optional(
            t.Object(
              {
                removed_chart_count: t.Optional(
                  t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                ),
              },
              { description: 'Current membership impact when requested' },
            ),
          ),
          _version: t.Optional(VersionListItemSchemaSchema),
        },
        {
          description:
            "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
        },
      ),
    ),
  }),
  getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DashboardById_or_slugVersionsByVersion_uuid_strResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreParams: t.Object({
    id_or_slug: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse409: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugVersionsByVersion_uuid_strRestoreResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DashboardById_or_slugPurgeParams: t.Object({ id_or_slug: t.String({ format: 'uuid' }) }),
  postApiV1DashboardById_or_slugPurgeResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPurgeResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPurgeResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPurgeResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPurgeResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugPurgeResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugRestoreParams: t.Object({
    id_or_slug: t.String({ format: 'uuid' }),
  }),
  postApiV1DashboardById_or_slugRestoreResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugRestoreResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugRestoreResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugRestoreResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugRestoreResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DashboardById_or_slugRestoreResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1DatabaseResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(DatabaseRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1DatabaseResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatabaseRestApiPostSchema),
  }),
  postApiV1DatabaseResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Database_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Database_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Database_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Database_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Database_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Database_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseAvailableResponse200: t.Array(
    t.Object({
      available_drivers: t.Optional(
        t.Array(t.String(), { description: 'Installed drivers for the engine' }),
      ),
      default_driver: t.Optional(t.String({ description: 'Default driver for the engine' })),
      engine: t.Optional(t.String({ description: 'Name of the SQLAlchemy engine' })),
      engine_information: t.Optional(
        t.Object(
          {
            disable_ssh_tunneling: t.Optional(
              t.Boolean({ description: 'Whether the engine supports SSH Tunnels' }),
            ),
            encrypted_extra_sensitive_fields: t.Optional(
              t.Record(t.String(), t.String(), {
                description: 'JSONPath of each sensitive encrypted_extra field and its label',
              }),
            ),
            supports_file_upload: t.Optional(
              t.Boolean({ description: 'Whether the engine supports file uploads' }),
            ),
          },
          { description: 'Dict with public properties form the DB Engine' },
        ),
      ),
      name: t.Optional(t.String({ description: 'Name of the database' })),
      parameters: t.Optional(
        t.Object({}, { description: 'JSON schema defining the needed parameters' }),
      ),
      preferred: t.Optional(t.Boolean({ description: 'Is the database preferred?' })),
      sqlalchemy_uri_placeholder: t.Optional(
        t.String({ description: 'Example placeholder for the SQLAlchemy URI' }),
      ),
    }),
  ),
  getApiV1DatabaseAvailableResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseAvailableResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getApiV1DatabaseExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseImportBody: t.Form({
    encrypted_extra_secrets: t.Optional(
      t.String({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets. (e.g., `{"databases/MyDatabase.yaml": {"$.credentials_info.private_key": "actual_key"}}`).',
      }),
    ),
    formData: t.Optional(t.File({ description: 'upload file (ZIP)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing databases?' })),
    passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_private_key_passwords: t.Optional(
      t.String({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      }),
    ),
    ssh_tunnel_private_keys: t.Optional(
      t.String({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      }),
    ),
  }),
  postApiV1DatabaseImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseOauth2Query: t.Object({
    state: t.Optional(t.String()),
    code: t.Optional(t.String()),
    scope: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  getApiV1DatabaseOauth2Response400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseOauth2Response404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseOauth2Response500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1DatabaseRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1DatabaseRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseTest_connectionResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseTest_connectionResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseTest_connectionResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseTest_connectionResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseUpload_metadataBody: t.Form({
    delimiter: t.Optional(
      t.String({
        description:
          'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      }),
    ),
    file: t.File({ description: 'The file to upload' }),
    header_row: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
      }),
    ),
    type: t.UnionEnum(['csv', 'excel', 'columnar'], {
      description: 'File type to upload',
      default: undefined,
    }),
  }),
  postApiV1DatabaseUpload_metadataResponse200: t.Object({
    result: t.Optional(UploadFileMetadataSchema),
  }),
  postApiV1DatabaseUpload_metadataResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseUpload_metadataResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseUpload_metadataResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseUpload_metadataResponse413: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseUpload_metadataResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseValidate_parametersResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseValidate_parametersResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseValidate_parametersResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseValidate_parametersResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1DatabaseByPkResponse200: t.Object({}),
  getApiV1DatabaseByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatabaseByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1DatabaseByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatabaseRestApiPutSchema),
  }),
  putApiV1DatabaseByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatabaseByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatabaseByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatabaseByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatabaseByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatabaseByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatabaseByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1DatabaseByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatabaseByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatabaseByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatabaseByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatabaseByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatabaseByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkCatalogsParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1DatabaseByPkCatalogsQuery: t.Object({ q: t.Optional(DatabaseCatalogsQuerySchemaSchema) }),
  getApiV1DatabaseByPkCatalogsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkCatalogsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkCatalogsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkCatalogsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkConnectionParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1DatabaseByPkConnectionResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkConnectionResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkConnectionResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkConnectionResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkEncrypted_extra_hintsParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatabaseByPkEncrypted_extra_hintsResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkEncrypted_extra_hintsResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkEncrypted_extra_hintsResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkEncrypted_extra_hintsResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkFunction_namesParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatabaseByPkFunction_namesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkFunction_namesResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkFunction_namesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkOauth2_tokensParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatabaseByPkOauth2_tokensQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1DatabaseByPkOauth2_tokensResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    result: t.Optional(t.Array(DatabaseOAuth2TokensRestApiGetListSchema)),
  }),
  getApiV1DatabaseByPkOauth2_tokensResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkOauth2_tokensResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkOauth2_tokensResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkOauth2_tokensResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkOauth2_tokensResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkOauth2_tokensResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkOauth2_tokensAllParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatabaseByPkOauth2_tokensAllResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkOauth2_tokensAllResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkOauth2_tokensAllResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkOauth2_tokensAllResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkOauth2_tokensDeleteParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatabaseByPkOauth2_tokensDeleteResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatabaseByPkOauth2_tokensDeleteResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatabaseByPkOauth2_tokensDeleteResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatabaseByPkOauth2_tokensDeleteResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkRelated_objectsParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatabaseByPkRelated_objectsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkRelated_objectsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkRelated_objectsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkSchemasParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1DatabaseByPkSchemasQuery: t.Object({ q: t.Optional(DatabaseSchemasQuerySchemaSchema) }),
  getApiV1DatabaseByPkSchemasResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkSchemasResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkSchemasResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkSchemasResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkSchemas_access_for_file_uploadParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatabaseByPkSchemas_access_for_file_uploadResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSchemas_access_for_file_uploadResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSchemas_access_for_file_uploadResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    table_name: t.String(),
    schema_name: t.String(),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    table_name: t.String(),
    schema_name: t.String(),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkSelect_starByTable_nameBySchema_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatabaseByPkSync_permissionsParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatabaseByPkSync_permissionsResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkSync_permissionsResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkSync_permissionsResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkSync_permissionsResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkSync_permissionsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTableByTable_nameBySchema_nameParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    table_name: t.String(),
    schema_name: t.String(),
  }),
  getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTableByTable_nameBySchema_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    table_name: t.String(),
    schema_name: t.String(),
  }),
  getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_extraByTable_nameBySchema_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_metadataParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatabaseByPkTable_metadataQuery: t.Object({
    name: t.String(),
    schema: t.Optional(t.String()),
    catalog: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_metadataResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTable_metadataResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTable_metadataResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTable_metadataResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTable_metadataExtraParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatabaseByPkTable_metadataExtraQuery: t.Object({
    name: t.String(),
    schema: t.Optional(t.String()),
    catalog: t.Optional(t.String()),
  }),
  getApiV1DatabaseByPkTable_metadataExtraResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTable_metadataExtraResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTable_metadataExtraResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTablesParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1DatabaseByPkTablesQuery: t.Object({ q: t.Optional(DatabaseTablesQuerySchemaSchema) }),
  getApiV1DatabaseByPkTablesResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(
      t.Array(DatabaseTablesResponseSchema, { description: 'A List of tables for given database' }),
    ),
  }),
  getApiV1DatabaseByPkTablesResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTablesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTablesResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTablesResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatabaseByPkTablesResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkUploadParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  postApiV1DatabaseByPkUploadBody: t.Form({
    already_exists: t.Optional(
      t.UnionEnum(['fail', 'replace', 'append'], {
        description: 'What to do if the table already exists accepts: fail, replace, append',
        default: 'fail',
      }),
    ),
    column_data_types: t.Optional(
      t.String({
        description:
          "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
      }),
    ),
    column_dates: t.Optional(
      t.ArrayQuery(t.String(), {
        description:
          '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
      }),
    ),
    columns_read: t.Optional(
      t.ArrayQuery(t.String(), { description: 'A List of the column names that should be read' }),
    ),
    dataframe_index: t.Optional(
      t.BooleanString({ description: 'Write dataframe index as a column.' }),
    ),
    day_first: t.Optional(
      t.BooleanString({
        description: '[CSV only] DD/MM format dates, international and European format',
      }),
    ),
    decimal_character: t.Optional(
      t.String({
        description: "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
      }),
    ),
    delimiter: t.Optional(
      t.String({
        description:
          '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
      }),
    ),
    file: t.String({ description: 'The file to upload' }),
    header_row: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
      }),
    ),
    index_column: t.Optional(
      t.String({
        description:
          '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
      }),
    ),
    index_label: t.Optional(t.String({ description: 'Index label for index column.' })),
    null_values: t.Optional(
      t.ArrayQuery(t.String(), {
        description:
          "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
      }),
    ),
    rows_to_read: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                description:
                  '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    schema: t.Optional(t.String({ description: 'The schema to upload the data file to.' })),
    sheet_name: t.Optional(
      t.String({
        description: '[Excel only]] Strings used for sheet names (default is the first sheet).',
      }),
    ),
    skip_blank_lines: t.Optional(
      t.BooleanString({ description: '[CSV only] Skip blank lines in the CSV file.' }),
    ),
    skip_initial_space: t.Optional(
      t.BooleanString({ description: '[CSV only] Skip spaces after delimiter.' }),
    ),
    skip_rows: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '[CSV and Excel only] Number of rows to skip at start of file.',
      }),
    ),
    table_name: t.String({
      minLength: 1,
      maxLength: 10000,
      description: 'The name of the table to be created/appended',
    }),
    type: t.UnionEnum(['csv', 'excel', 'columnar'], {
      description: 'File type to upload',
      default: undefined,
    }),
  }),
  postApiV1DatabaseByPkUploadResponse201: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkUploadResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkUploadResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkUploadResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkUploadResponse413: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkUploadResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkUploadResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkValidate_sqlParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatabaseByPkValidate_sqlResponse200: t.Object({
    result: t.Optional(
      t.Array(ValidateSQLResponseSchema, {
        description: 'A List of SQL errors found on the statement',
      }),
    ),
  }),
  postApiV1DatabaseByPkValidate_sqlResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkValidate_sqlResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkValidate_sqlResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatabaseByPkValidate_sqlResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1DatasetResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(DatasetRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1DatasetResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatasetRestApiPostSchema),
  }),
  postApiV1DatasetResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1DatasetResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetResponse400: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dataset_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Dataset_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Dataset_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dataset_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dataset_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Dataset_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetDistinctByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1DatasetDistinctByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1DatasetDistinctByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetDistinctByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetDistinctByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetDistinctByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetDuplicateResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatasetDuplicateSchemaSchema),
  }),
  postApiV1DatasetDuplicateResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetDuplicateResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetDuplicateResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetDuplicateResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetDuplicateResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetDuplicateResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getApiV1DatasetExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetGet_or_createResponse200: t.Object({
    result: t.Optional(
      t.Object({ table_id: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
  }),
  postApiV1DatasetGet_or_createResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetGet_or_createResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetGet_or_createResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetGet_or_createResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetImportBody: t.Form({
    encrypted_extra_secrets: t.Optional(
      t.String({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      }),
    ),
    formData: t.Optional(t.File({ description: 'upload file (ZIP or YAML)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing datasets?' })),
    passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_private_key_passwords: t.Optional(
      t.String({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      }),
    ),
    ssh_tunnel_private_keys: t.Optional(
      t.String({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      }),
    ),
    sync_columns: t.Optional(t.BooleanString({ description: 'sync columns?' })),
    sync_metrics: t.Optional(t.BooleanString({ description: 'sync metrics?' })),
  }),
  postApiV1DatasetImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1DatasetRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1DatasetRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelated_objectsQuery: t.Object({
    q: t.Optional(GetRelatedObjectsIdsSchemaSchema),
  }),
  getApiV1DatasetRelated_objectsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelated_objectsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelated_objectsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetRelated_objectsResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetWarm_up_cacheResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetWarm_up_cacheResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetWarm_up_cacheResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidParams: t.Object({ id_or_uuid: t.String() }),
  getApiV1DatasetById_or_uuidQuery: t.Object({
    q: t.Optional(GetItemSchemaSchema),
    include_rendered_sql: t.Optional(t.Boolean()),
  }),
  getApiV1DatasetById_or_uuidResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The item id' })),
    result: t.Optional(DatasetRestApiGetSchema),
  }),
  getApiV1DatasetById_or_uuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidRelated_objectsParams: t.Object({ id_or_uuid: t.String() }),
  getApiV1DatasetById_or_uuidRelated_objectsResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasetById_or_uuidRelated_objectsResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasetById_or_uuidRelated_objectsResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DatasetById_or_uuidParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1DatasetById_or_uuidQuery: t.Object({ override_columns: t.Optional(t.Boolean()) }),
  putApiV1DatasetById_or_uuidHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse200: t.Object({
    id: t.Optional(t.Number()),
    new_transaction_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
        }),
        t.Null(),
      ]),
    ),
    new_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
        }),
        t.Null(),
      ]),
    ),
    new_version_uuid: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
        }),
        t.Null(),
      ]),
    ),
    old_transaction_id: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
        }),
        t.Null(),
      ]),
    ),
    old_version: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
        }),
        t.Null(),
      ]),
    ),
    old_version_uuid: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
        }),
        t.Null(),
      ]),
    ),
    result: t.Optional(DatasetRestApiPutSchema),
  }),
  putApiV1DatasetById_or_uuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse409: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse412: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1DatasetById_or_uuidResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidColumnByColumn_idParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
    column_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidColumnByColumn_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasetById_or_uuidDrill_infoParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatasetById_or_uuidDrill_infoResponse200: t.Object({ result: t.Optional(t.Object({})) }),
  getApiV1DatasetById_or_uuidDrill_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidDrill_infoResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidDrill_infoResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidDrill_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidDrill_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1DatasetById_or_uuidMetricByMetric_idParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
    metric_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1DatasetById_or_uuidMetricByMetric_idResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse200: t.Object({
    result: t.Optional(
      t.Object({
        data_validation: t.Optional(
          t.Object({
            checked_rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            examples: t.Optional(
              t.Array(
                t.Object({
                  source_value: t.Optional(t.String()),
                  stored_key: t.Optional(t.String()),
                  transformed_value: t.Optional(t.Union([t.String(), t.Null()])),
                }),
              ),
            ),
            inconclusive_keys: t.Optional(
              t.Array(t.String(), {
                description:
                  'Partition keys whose rows could not be read, present when the status is inconclusive.',
              }),
            ),
            message: t.Optional(t.String()),
            mismatch_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            partitions_checked: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            partitions_requested: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            skipped_rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            status: t.Optional(
              t.UnionEnum(['not_checked', 'matched', 'mismatch', 'inconclusive', 'refused'], {
                default: undefined,
              }),
            ),
          }),
        ),
        emitted_predicate: t.Optional(t.String()),
        error: t.Optional(t.String()),
        reason: t.Optional(
          t.UnionEnum(
            [
              'unbucketed_epoch',
              'unconfigured',
              'validation',
              'parse',
              'operator',
              'resolution',
              'offset',
              'escaping',
              'transform_escaping',
              'engine',
              'type',
            ],
            {
              description:
                'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
              default: undefined,
            },
          ),
        ),
        sample_input: t.Optional(t.String()),
        valid: t.Optional(
          t.Boolean({
            description:
              'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
          }),
        ),
      }),
    ),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse429: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidPartition_mappingPreviewResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1DatasetById_or_uuidRefreshParams: t.Object({
    id_or_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1DatasetById_or_uuidRefreshResponse200: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidRefreshResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidRefreshResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidRefreshResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidRefreshResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1DatasetById_or_uuidRefreshResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidActivityParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  getApiV1DatasetById_or_uuidActivityQuery: t.Object({
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    include: t.Optional(t.UnionEnum(['self', 'related', 'all'], { default: 'all' })),
    q: t.Optional(t.String()),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 25 })),
  }),
  getApiV1DatasetById_or_uuidActivityResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidActivityResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidActivityResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidActivityResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidVersionsParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  getApiV1DatasetById_or_uuidVersionsResponse200: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(t.Array(VersionListItemSchemaSchema)),
  }),
  getApiV1DatasetById_or_uuidVersionsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidVersionsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidVersionsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidVersionsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strParams: t.Object({
    id_or_uuid: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse200: t.Object({
    result: t.Optional(
      t.Object(
        { _version: t.Optional(VersionListItemSchemaSchema) },
        {
          description:
            "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
        },
      ),
    ),
  }),
  getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasetById_or_uuidVersionsByVersion_uuid_strResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreParams: t.Object({
    id_or_uuid: t.String({ format: 'uuid' }),
    version_uuid_str: t.String({ format: 'uuid' }),
  }),
  postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidVersionsByVersion_uuid_strRestoreResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasetById_or_uuidPurgeParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  postApiV1DatasetById_or_uuidPurgeResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidPurgeResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidPurgeResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidPurgeResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidPurgeResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidPurgeResponse409: t.Object({
    impact: DatasetPurgeImpactSchemaSchema,
    message: t.String(),
    reason: t.Literal('purge_impact_changed'),
  }),
  postApiV1DatasetById_or_uuidPurgeResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidPurgeResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidPurgeImpactParams: t.Object({
    id_or_uuid: t.String({ format: 'uuid' }),
  }),
  getApiV1DatasetById_or_uuidPurgeImpactResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidPurgeImpactResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidPurgeImpactResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasetById_or_uuidPurgeImpactResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidRestoreParams: t.Object({ id_or_uuid: t.String({ format: 'uuid' }) }),
  postApiV1DatasetById_or_uuidRestoreResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidRestoreResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidRestoreResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidRestoreResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidRestoreResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1DatasetById_or_uuidRestoreResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasourceQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1DatasourceResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasourceResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasourceResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1DatasourceByDatasource_typeByDatasource_idParams: t.Object({
    datasource_type: t.String(),
    datasource_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idResponse200: t.Object({
    result: t.Optional(t.Object({})),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesParams: t.Object({
    datasource_type: t.String(),
    datasource_id: t.Integer({ maximum: 9007199254740991 }),
    column_name: t.String(),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesQuery: t.Object({
    q: t.Optional(t.String()),
    semantic_selection_version: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Union([
          t.String(),
          t.Integer({ maximum: 9007199254740991 }),
          t.Number(),
          t.Boolean(),
          t.Object({}),
        ]),
      ),
    ),
    suggestions_status: t.Optional(
      t.Literal('unavailable_versioned_view', {
        description:
          'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
      }),
    ),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1DatasourceByDatasource_typeByDatasource_idColumnByColumn_nameValuesResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({}))),
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleParams: t.Object({
    datasource_type: t.String(),
    datasource_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleBody: t.Object({
    selected_dimensions: t.Optional(t.Array(t.String())),
    selected_metrics: t.Optional(t.Array(t.String())),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse200: t.Object({
    result: t.Optional(
      t.Object({
        compatible_dimensions: t.Optional(t.Array(t.String())),
        compatible_metrics: t.Optional(t.Array(t.String())),
      }),
    ),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idCompatibleResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idQueryParams: t.Object({
    datasource_type: t.String(),
    datasource_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse200: t.Object({
    result: t.Optional(t.Array(t.Object({}))),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idQueryResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionParams: t.Object({
    datasource_type: t.String(),
    datasource_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionBody: t.Object({
    clause: t.Optional(
      t.UnionEnum(['WHERE', 'HAVING'], {
        description: 'SQL clause type for filter expressions',
        default: undefined,
      }),
    ),
    expression: t.String({ description: 'The SQL expression to validate' }),
    expression_type: t.Optional(
      t.UnionEnum(['column', 'metric', 'where', 'having'], {
        description: 'The type of SQL expression',
        default: 'where',
      }),
    ),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          end_column: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          line_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          message: t.Optional(t.String()),
          start_column: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        { description: 'Empty array for success, errors for failure' },
      ),
    ),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1DatasourceByDatasource_typeByDatasource_idValidate_expressionResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Embedded_dashboardByUuidParams: t.Object({ uuid: t.String() }),
  getApiV1Embedded_dashboardByUuidQuery: t.Object({
    uiConfig: t.Optional(t.Number()),
    show_filters: t.Optional(t.Boolean()),
    expand_filters: t.Optional(t.Boolean()),
    native_filters_key: t.Optional(t.String()),
    permalink_key: t.Optional(t.String()),
  }),
  getApiV1Embedded_dashboardByUuidResponse200: t.Object({
    result: t.Optional(EmbeddedDashboardResponseSchemaSchema),
  }),
  getApiV1Embedded_dashboardByUuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Embedded_dashboardByUuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Embedded_dashboardByUuidResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreQuery: t.Object({
    form_data_key: t.Optional(t.String()),
    permalink_key: t.Optional(t.String()),
    slice_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    datasource_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    datasource_type: t.Optional(t.String()),
  }),
  getApiV1ExploreResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExploreForm_dataQuery: t.Object({
    tab_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postApiV1ExploreForm_dataResponse201: t.Object({
    key: t.Optional(t.String({ description: 'The key to retrieve the form_data.' })),
  }),
  postApiV1ExploreForm_dataResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExploreForm_dataResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExploreForm_dataResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExploreForm_dataResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreForm_dataByKeyParams: t.Object({ key: t.String() }),
  getApiV1ExploreForm_dataByKeyResponse200: t.Object({
    form_data: t.Optional(t.String({ description: 'The stored form_data' })),
  }),
  getApiV1ExploreForm_dataByKeyResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreForm_dataByKeyResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreForm_dataByKeyResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreForm_dataByKeyResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExploreForm_dataByKeyResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ExploreForm_dataByKeyParams: t.Object({ key: t.String() }),
  putApiV1ExploreForm_dataByKeyQuery: t.Object({
    tab_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  putApiV1ExploreForm_dataByKeyResponse200: t.Object({
    key: t.Optional(t.String({ description: 'The key to retrieve the form_data.' })),
  }),
  putApiV1ExploreForm_dataByKeyResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ExploreForm_dataByKeyResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ExploreForm_dataByKeyResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ExploreForm_dataByKeyResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ExploreForm_dataByKeyResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ExploreForm_dataByKeyParams: t.Object({ key: t.String() }),
  deleteApiV1ExploreForm_dataByKeyQuery: t.Object({
    tab_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteApiV1ExploreForm_dataByKeyResponse200: t.Object({
    message: t.Optional(t.String({ description: 'The result of the operation' })),
  }),
  deleteApiV1ExploreForm_dataByKeyResponse400: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ExploreForm_dataByKeyResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ExploreForm_dataByKeyResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ExploreForm_dataByKeyResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ExploreForm_dataByKeyResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExplorePermalinkResponse201: t.Object({
    key: t.Optional(t.String({ description: 'The key to retrieve the permanent link data.' })),
    url: t.Optional(t.String({ description: 'permanent link.' })),
  }),
  postApiV1ExplorePermalinkResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExplorePermalinkResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExplorePermalinkResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExplorePermalinkResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ExplorePermalinkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExplorePermalinkByKeyParams: t.Object({ key: t.String() }),
  getApiV1ExplorePermalinkByKeyResponse200: t.Object({
    state: t.Optional(t.Object({}, { description: 'The stored state' })),
  }),
  getApiV1ExplorePermalinkByKeyResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExplorePermalinkByKeyResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExplorePermalinkByKeyResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExplorePermalinkByKeyResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExplorePermalinkByKeyResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ExplorePermalinkByKeyResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1LogResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(LogRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1LogResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1LogResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(LogRestApiPostSchema),
  }),
  postApiV1LogResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1LogResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1LogResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1LogResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogRecent_activityParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1LogRecent_activityQuery: t.Object({ q: t.Optional(GetRecentActivitySchemaSchema) }),
  getApiV1LogRecent_activityResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogRecent_activityResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogRecent_activityResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogRecent_activityResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1LogByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1LogByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(LogRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1LogByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1LogByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1MeResponse200: t.Object({ result: t.Optional(UserResponseSchemaSchema) }),
  getApiV1MeResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1MeResponse200: t.Object({ result: t.Optional(UserResponseSchemaSchema) }),
  putApiV1MeResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1MeResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1MeApi_key_scopesResponse200: t.Object({ result: t.Optional(t.Array(t.String())) }),
  getApiV1MeApi_key_scopesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1MeRolesResponse200: t.Object({ result: t.Optional(UserResponseSchemaSchema) }),
  getApiV1MeRolesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1MenuResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          childs: t.Optional(t.Array(t.Object({}))),
          icon: t.Optional(t.String({ description: 'Icon name to show for this menu item' })),
          label: t.Optional(t.String({ description: 'Pretty name for the menu item' })),
          name: t.Optional(
            t.String({ description: 'The internal menu item name, maps to permission_name' }),
          ),
          url: t.Optional(t.String({ description: 'The URL for the menu item' })),
        }),
        { description: 'Menu items in a forest like data structure' },
      ),
    ),
  }),
  getApiV1MenuResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1QueryResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(QueryRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1QueryResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryDistinctByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1QueryDistinctByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1QueryDistinctByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryDistinctByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryDistinctByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryDistinctByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1QueryRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1QueryRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1QueryStopResponse200: t.Object({ result: t.Optional(t.String()) }),
  postApiV1QueryStopResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1QueryStopResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1QueryStopResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1QueryStopResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryUpdated_sinceQuery: t.Object({ q: t.Optional(QueriesGetUpdatedSinceSchemaSchema) }),
  getApiV1QueryUpdated_sinceResponse200: t.Object({
    result: t.Optional(
      t.Array(QueryRestApiGetSchema, {
        description: 'A List of queries that changed after last_updated_ms',
      }),
    ),
  }),
  getApiV1QueryUpdated_sinceResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryUpdated_sinceResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryUpdated_sinceResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryUpdated_sinceResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1QueryByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1QueryByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(QueryRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1QueryByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1QueryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1ReportResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(ReportScheduleRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1ReportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ReportScheduleRestApiPostSchema),
  }),
  postApiV1ReportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1ReportResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Report_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Report_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Report_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Report_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Report_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Report_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportConfigurationResponse200: t.Object({
    default_executor: t.Optional(
      t.Union([
        t.String({ description: 'Fixed default execution account, visible only to admins.' }),
        t.Null(),
      ]),
    ),
    result: t.Optional(ReportConfigurationSchemaSchema),
  }),
  getApiV1ReportConfigurationResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportConfigurationResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportConfigurationResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportConfigurationResponse200: t.Object({
    result: t.Optional(ReportConfigurationSchemaSchema),
  }),
  putApiV1ReportConfigurationResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportConfigurationResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportConfigurationResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportConfigurationResponse422: t.Object({
    impacted_schedules: t.Optional(t.Array(ReportConfigImpactedSchemaSchema)),
    message: t.Optional(t.String()),
  }),
  putApiV1ReportConfigurationResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1ReportRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1ReportRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportSlack_channelsQuery: t.Object({ q: t.Optional(GetSlackChannelsSchemaSchema) }),
  getApiV1ReportSlack_channelsResponse200: t.Object({
    result: t.Optional(
      t.Array(t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })),
    ),
  }),
  getApiV1ReportSlack_channelsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportSlack_channelsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportSlack_channelsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportSlack_channelsResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportSlack_channelsResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportSubscribeResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ReportScheduleRestApiPostSchema),
  }),
  postApiV1ReportSubscribeResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportSubscribeResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportSubscribeResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportSubscribeResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportTeams_destinationsResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          available: t.Optional(t.Boolean()),
          key: t.Optional(t.String()),
          label: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  getApiV1ReportTeams_destinationsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportTeams_destinationsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1ReportByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1ReportByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(ReportScheduleRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1ReportByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1ReportByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ReportScheduleRestApiPutSchema),
  }),
  putApiV1ReportByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ReportByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1ReportByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ReportByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportByPkExecuteParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  postApiV1ReportByPkExecuteResponse200: t.Object({
    execution_id: t.Optional(t.String({ description: 'UUID to track the execution status' })),
    message: t.Optional(t.String({ description: 'Success message' })),
  }),
  postApiV1ReportByPkExecuteResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportByPkExecuteResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportByPkExecuteResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ReportByPkExecuteResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1ReportByPkLogQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1ReportByPkLogResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    ids: t.Optional(t.Array(t.String(), { description: 'A list of log ids' })),
    result: t.Optional(
      t.Array(ReportExecutionLogRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1ReportByPkLogResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogByLog_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    log_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1ReportByPkLogByLog_idQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1ReportByPkLogByLog_idResponse200: t.Object({
    id: t.Optional(t.String({ description: 'The log id' })),
    result: t.Optional(ReportExecutionLogRestApiGetSchema),
  }),
  getApiV1ReportByPkLogByLog_idResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogByLog_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogByLog_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogByLog_idResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ReportByPkLogByLog_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1RowlevelsecurityResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(RLSRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1RowlevelsecurityResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1RowlevelsecurityResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(RLSRestApiPostSchema),
  }),
  postApiV1RowlevelsecurityResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1RowlevelsecurityResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1RowlevelsecurityResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1RowlevelsecurityResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1RowlevelsecurityResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1RowlevelsecurityResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1RowlevelsecurityResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Rowlevelsecurity_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Rowlevelsecurity_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Rowlevelsecurity_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Rowlevelsecurity_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Rowlevelsecurity_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Rowlevelsecurity_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1RowlevelsecurityRelatedByColumn_nameQuery: t.Object({
    q: t.Optional(GetRelatedSchemaSchema),
  }),
  getApiV1RowlevelsecurityRelatedByColumn_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1RowlevelsecurityRelatedByColumn_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1RowlevelsecurityRelatedByColumn_nameResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1RowlevelsecurityRelatedByColumn_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1RowlevelsecurityRelatedByColumn_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1RowlevelsecurityByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1RowlevelsecurityByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1RowlevelsecurityByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(RLSRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1RowlevelsecurityByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1RowlevelsecurityByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1RowlevelsecurityByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1RowlevelsecurityByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(RLSRestApiPutSchema),
  }),
  putApiV1RowlevelsecurityByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1RowlevelsecurityByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1RowlevelsecurityByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1RowlevelsecurityByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1RowlevelsecurityByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1RowlevelsecurityByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1RowlevelsecurityByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1RowlevelsecurityByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1Saved_queryResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(SavedQueryRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1Saved_queryResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(SavedQueryRestApiPostSchema),
  }),
  postApiV1Saved_queryResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1Saved_queryResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_query_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Saved_query_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Saved_query_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_query_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_query_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_query_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryDistinctByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1Saved_queryDistinctByColumn_nameQuery: t.Object({
    q: t.Optional(GetRelatedSchemaSchema),
  }),
  getApiV1Saved_queryDistinctByColumn_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Saved_queryDistinctByColumn_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Saved_queryDistinctByColumn_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Saved_queryDistinctByColumn_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Saved_queryExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getApiV1Saved_queryExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryImportBody: t.Form({
    encrypted_extra_secrets: t.Optional(
      t.String({
        description:
          'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
      }),
    ),
    formData: t.Optional(t.File({ description: 'upload file (ZIP)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing saved queries?' })),
    passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_passwords: t.Optional(
      t.String({
        description:
          'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
      }),
    ),
    ssh_tunnel_private_key_passwords: t.Optional(
      t.String({
        description:
          'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
      }),
    ),
    ssh_tunnel_private_keys: t.Optional(
      t.String({
        description:
          'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
      }),
    ),
  }),
  postApiV1Saved_queryImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Saved_queryImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1Saved_queryRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1Saved_queryRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1Saved_queryByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1Saved_queryByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(SavedQueryRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1Saved_queryByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Saved_queryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Saved_queryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1Saved_queryByPkResponse200: t.Object({ result: t.Optional(SavedQueryRestApiPutSchema) }),
  putApiV1Saved_queryByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Saved_queryByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Saved_queryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Saved_queryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Saved_queryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1Saved_queryByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Saved_queryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityCsrf_tokenResponse200: t.Object({ result: t.Optional(t.String()) }),
  getApiV1SecurityCsrf_tokenResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityCsrf_tokenResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecurityGroupsResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(SupersetGroupApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1SecurityGroupsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroups_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecurityGroups_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecurityGroups_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroups_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroups_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroups_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1SecurityGroupsByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecurityGroupsByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(SupersetGroupApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecurityGroupsByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityGroupsByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityGroupsByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1SecurityGroupsByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1SecurityGroupsByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityGroupsByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityGroupsByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityGroupsByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityGuest_tokenResponse200: t.Object({ token: t.Optional(t.String()) }),
  postApiV1SecurityGuest_tokenResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityGuest_tokenResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityGuest_tokenResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityLoginBody: t.Object({
    password: t.Optional(
      t.String({ example: 'complex-password', description: 'The password for authentication' }),
    ),
    provider: t.Optional(
      t.UnionEnum(['db', 'ldap'], {
        example: 'db',
        description: 'Choose an authentication provider',
        default: undefined,
      }),
    ),
    refresh: t.Optional(
      t.Boolean({ example: true, description: 'If true a refresh token is provided also' }),
    ),
    username: t.Optional(
      t.String({ example: 'admin', description: 'The username for authentication' }),
    ),
  }),
  postApiV1SecurityLoginResponse200: t.Object({
    access_token: t.Optional(t.String()),
    refresh_token: t.Optional(t.String()),
  }),
  postApiV1SecurityLoginResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityLoginResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityLoginResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPassword_recoveryResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPassword_recoveryResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPassword_recoveryResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPassword_recoveryResetResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPassword_recoveryResetResponse400: t.Object({
    message: t.Optional(t.Object({})),
  }),
  postApiV1SecurityPassword_recoveryResetResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResourcesQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecurityPermissionsResourcesResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(SupersetPermissionViewMenuApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1SecurityPermissionsResourcesResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResourcesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResourcesResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResourcesResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPermissionsResourcesResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(SupersetPermissionViewMenuApiPostSchema),
  }),
  postApiV1SecurityPermissionsResourcesResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPermissionsResourcesResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPermissionsResourcesResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityPermissionsResourcesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResources_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecurityPermissionsResources_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecurityPermissionsResources_infoResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResources_infoResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResources_infoResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResources_infoResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResourcesByPkParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1SecurityPermissionsResourcesByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecurityPermissionsResourcesByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(SupersetPermissionViewMenuApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecurityPermissionsResourcesByPkResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResourcesByPkResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResourcesByPkResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResourcesByPkResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsResourcesByPkResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1SecurityPermissionsResourcesByPkParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1SecurityPermissionsResourcesByPkResponse200: t.Object({
    result: t.Optional(SupersetPermissionViewMenuApiPutSchema),
  }),
  putApiV1SecurityPermissionsResourcesByPkResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1SecurityPermissionsResourcesByPkResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1SecurityPermissionsResourcesByPkResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1SecurityPermissionsResourcesByPkResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1SecurityPermissionsResourcesByPkResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1SecurityPermissionsResourcesByPkParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1SecurityPermissionsResourcesByPkResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1SecurityPermissionsResourcesByPkResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1SecurityPermissionsResourcesByPkResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1SecurityPermissionsResourcesByPkResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityPermissionsQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecurityPermissionsResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(PermissionApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1SecurityPermissionsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissions_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecurityPermissions_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecurityPermissions_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissions_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissions_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissions_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1SecurityPermissionsByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecurityPermissionsByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(PermissionApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecurityPermissionsByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityPermissionsByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityRefreshResponse200: t.Object({
    access_token: t.Optional(t.String({ description: 'A new refreshed access token' })),
  }),
  postApiV1SecurityRefreshResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityRefreshResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecurityResourcesResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(ViewMenuApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1SecurityResourcesResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityResourcesResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(ViewMenuApiPostSchema),
  }),
  postApiV1SecurityResourcesResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityResourcesResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityResourcesResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityResourcesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResources_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecurityResources_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecurityResources_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResources_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResources_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResources_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1SecurityResourcesByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecurityResourcesByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(ViewMenuApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecurityResourcesByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityResourcesByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityResourcesByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1SecurityResourcesByPkResponse200: t.Object({ result: t.Optional(ViewMenuApiPutSchema) }),
  putApiV1SecurityResourcesByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityResourcesByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityResourcesByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityResourcesByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityResourcesByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityResourcesByPkParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1SecurityResourcesByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityResourcesByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityResourcesByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityResourcesByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecurityRolesResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(SupersetRoleApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1SecurityRolesResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityRolesResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(SupersetRoleApiPostSchema),
  }),
  postApiV1SecurityRolesResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityRolesResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityRolesResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityRolesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRoles_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecurityRoles_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecurityRoles_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRoles_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRoles_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRoles_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesSearchQuery: t.Object({
    q: t.Optional(
      t.ObjectString({
        filters: t.Optional(
          t.Array(
            t.Object({
              col: t.Optional(
                t.UnionEnum(['user_ids', 'permission_ids', 'name'], { default: undefined }),
              ),
              value: t.Optional(t.String()),
            }),
          ),
        ),
        order_column: t.Optional(t.UnionEnum(['id', 'name'], { default: 'id' })),
        order_direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
        page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
        page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
      }),
    ),
  }),
  getApiV1SecurityRolesSearchResponse400: t.Object({ error: t.Optional(t.String()) }),
  getApiV1SecurityRolesSearchResponse403: t.Object({ error: t.Optional(t.String()) }),
  getApiV1SecurityRolesByRole_idParams: t.Object({
    role_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1SecurityRolesByRole_idQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecurityRolesByRole_idResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(SupersetRoleApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecurityRolesByRole_idResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesByRole_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesByRole_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesByRole_idResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityRolesByRole_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idParams: t.Object({
    role_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1SecurityRolesByRole_idResponse200: t.Object({
    result: t.Optional(SupersetRoleApiPutSchema),
  }),
  putApiV1SecurityRolesByRole_idResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityRolesByRole_idParams: t.Object({
    role_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1SecurityRolesByRole_idResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityRolesByRole_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityRolesByRole_idResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityRolesByRole_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idGroupsParams: t.Object({
    role_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1SecurityRolesByRole_idGroupsResponse200: t.Object({
    result: t.Optional(RoleGroupPutSchemaSchema),
  }),
  putApiV1SecurityRolesByRole_idGroupsResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idGroupsResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idGroupsResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idGroupsResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idGroupsResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SecurityRolesByRole_idPermissionsParams: t.Object({
    role_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1SecurityRolesByRole_idPermissionsResponse200: t.Object({
    result: t.Optional(RolePermissionPostSchemaSchema),
  }),
  postApiV1SecurityRolesByRole_idPermissionsResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1SecurityRolesByRole_idPermissionsResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1SecurityRolesByRole_idPermissionsResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1SecurityRolesByRole_idPermissionsResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1SecurityRolesByRole_idPermissionsResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityRolesByRole_idPermissionsParams: t.Object({
    role_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1SecurityRolesByRole_idPermissionsResponse200: t.Object({
    result: t.Optional(t.Array(RolePermissionListSchemaSchema)),
  }),
  getApiV1SecurityRolesByRole_idPermissionsResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityRolesByRole_idPermissionsResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityRolesByRole_idPermissionsResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityRolesByRole_idPermissionsResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityRolesByRole_idPermissionsResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  putApiV1SecurityRolesByRole_idUsersParams: t.Object({
    role_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1SecurityRolesByRole_idUsersResponse200: t.Object({
    result: t.Optional(RoleUserPutSchemaSchema),
  }),
  putApiV1SecurityRolesByRole_idUsersResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idUsersResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idUsersResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idUsersResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityRolesByRole_idUsersResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecuritySubjectResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(SubjectRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1SecuritySubjectResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubject_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecuritySubject_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecuritySubject_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubject_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubject_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubject_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1SecuritySubjectByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecuritySubjectByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(SubjectRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecuritySubjectByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecuritySubjectByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecurityUser_registrationsResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(UserRegistrationsRestAPIGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getApiV1SecurityUser_registrationsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrations_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecurityUser_registrations_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecurityUser_registrations_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrations_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrations_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrations_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsByPkParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1SecurityUser_registrationsByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecurityUser_registrationsByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(UserRegistrationsRestAPIGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecurityUser_registrationsByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUser_registrationsByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityUser_registrationsByPkParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1SecurityUser_registrationsByPkResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1SecurityUser_registrationsByPkResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1SecurityUser_registrationsByPkResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1SecurityUser_registrationsByPkResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1SecurityUsersQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1SecurityUsersResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(SupersetUserApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1SecurityUsersResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsers_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1SecurityUsers_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1SecurityUsers_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsers_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsers_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsers_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1SecurityUsersByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1SecurityUsersByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(SupersetUserApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1SecurityUsersByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SecurityUsersByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1SecurityUsersByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1SecurityUsersByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1SecurityUsersByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityUsersByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityUsersByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityUsersByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityUsersByPkSessionsParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1SecurityUsersByPkSessionsResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1SecurityUsersByPkSessionsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_layerBody: t.Object({
    cache_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    configuration: t.Optional(t.Object({})),
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_layerResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_layerResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_layerConnectionsQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1Semantic_layerConnectionsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_layerConnectionsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_layerConnectionsResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_layerSchemaConfigurationBody: t.Object({
    configuration: t.Optional(t.Object({})),
    type: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerSchemaConfigurationResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerSchemaConfigurationResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1Semantic_layerTypesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_layerByUuidParams: t.Object({ uuid: t.String() }),
  getApiV1Semantic_layerByUuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_layerByUuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_layerByUuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_layerByUuidParams: t.Object({ uuid: t.String() }),
  putApiV1Semantic_layerByUuidBody: t.Object({
    cache_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    configuration: t.Optional(t.Object({})),
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  putApiV1Semantic_layerByUuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_layerByUuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_layerByUuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_layerByUuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_layerByUuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_layerByUuidParams: t.Object({ uuid: t.String() }),
  deleteApiV1Semantic_layerByUuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_layerByUuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_layerByUuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_layerByUuidResponse409: t.Object({
    archived_count: t.Integer({
      maximum: 9007199254740991,
      description:
        'Archived dependents are named only to users who could restore them from Recently Archived; the others are included in inaccessible_count. The counts overlap and must not be added together.',
    }),
    dependents: t.Array(
      t.Object({
        archived: t.Boolean(),
        id: t.Integer({ maximum: 9007199254740991 }),
        name: t.String(),
        type: t.UnionEnum(['chart', 'dashboard', 'alert', 'report'], { default: undefined }),
      }),
      { maxItems: 20 },
    ),
    inaccessible_count: t.Integer({ maximum: 9007199254740991 }),
    message: t.String(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1Semantic_layerByUuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_layerByUuidClear_cacheParams: t.Object({ uuid: t.String() }),
  postApiV1Semantic_layerByUuidClear_cacheBody: t.Object({}, { additionalProperties: false }),
  postApiV1Semantic_layerByUuidClear_cacheResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidClear_cacheResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidClear_cacheResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidClear_cacheResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidClear_cacheResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidSchemaRuntimeParams: t.Object({ uuid: t.String() }),
  postApiV1Semantic_layerByUuidSchemaRuntimeBody: t.Object({
    runtime_data: t.Optional(t.Object({})),
  }),
  postApiV1Semantic_layerByUuidSchemaRuntimeResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidSchemaRuntimeResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidSchemaRuntimeResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1Semantic_layerByUuidViewsParams: t.Object({ uuid: t.String() }),
  postApiV1Semantic_layerByUuidViewsBody: t.Object({ runtime_data: t.Optional(t.Object({})) }),
  postApiV1Semantic_layerByUuidViewsResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_layerByUuidViewsResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_layerByUuidViewsResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_viewBody: t.Object({
    views: t.Optional(
      t.Array(
        t.Object({
          cache_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          configuration: t.Optional(t.Object({})),
          description: t.Optional(t.String()),
          name: t.Optional(t.String()),
          semantic_layer_uuid: t.Optional(t.String()),
        }),
        {
          description:
            'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
        },
      ),
    ),
  }),
  postApiV1Semantic_viewResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_viewResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1Semantic_viewResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1Semantic_viewResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewResponse409: t.Object({
    archived_count: t.Integer({
      maximum: 9007199254740991,
      description:
        'Archived dependents are named only to users who could restore them from Recently Archived; the others are included in inaccessible_count. The counts overlap and must not be added together.',
    }),
    blocked_view_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'The selected views that have dependents. Nothing is deleted; the others can be deleted in a new request.',
      }),
    ),
    blocked_views: t.Optional(
      t.Array(
        t.Object({
          archived_count: t.Integer({ maximum: 9007199254740991 }),
          dependents: t.Array(
            t.Object({
              archived: t.Boolean(),
              id: t.Integer({ maximum: 9007199254740991 }),
              name: t.String(),
              type: t.UnionEnum(['chart', 'dashboard', 'alert', 'report'], { default: undefined }),
            }),
            { maxItems: 20 },
          ),
          id: t.Integer({ maximum: 9007199254740991 }),
          inaccessible_count: t.Integer({ maximum: 9007199254740991 }),
          total: t.Integer({ maximum: 9007199254740991 }),
        }),
        { description: 'Caller-visible dependency details for each blocked view.' },
      ),
    ),
    dependents: t.Array(
      t.Object({
        archived: t.Boolean(),
        id: t.Integer({ maximum: 9007199254740991 }),
        name: t.String(),
        type: t.UnionEnum(['chart', 'dashboard', 'alert', 'report'], { default: undefined }),
      }),
      { maxItems: 20 },
    ),
    inaccessible_count: t.Integer({ maximum: 9007199254740991 }),
    message: t.String(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1Semantic_viewResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_viewByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1Semantic_viewByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(SemanticViewRestApiPutSchema),
  }),
  putApiV1Semantic_viewByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_viewByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_viewByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_viewByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_viewByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1Semantic_viewByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1Semantic_viewByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1Semantic_viewByPkResponse409: t.Object({
    archived_count: t.Integer({
      maximum: 9007199254740991,
      description:
        'Archived dependents are named only to users who could restore them from Recently Archived; the others are included in inaccessible_count. The counts overlap and must not be added together.',
    }),
    dependents: t.Array(
      t.Object({
        archived: t.Boolean(),
        id: t.Integer({ maximum: 9007199254740991 }),
        name: t.String(),
        type: t.UnionEnum(['chart', 'dashboard', 'alert', 'report'], { default: undefined }),
      }),
      { maxItems: 20 },
    ),
    inaccessible_count: t.Integer({ maximum: 9007199254740991 }),
    message: t.String(),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1Semantic_viewByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_viewByPkStructureParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1Semantic_viewByPkStructureResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_viewByPkStructureResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_viewByPkStructureResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Semantic_viewByPkStructureResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabEstimateResponse200: t.Object({ result: t.Optional(t.Object({})) }),
  postApiV1SqllabEstimateResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabEstimateResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabEstimateResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabEstimateResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExecuteResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExecuteResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExecuteResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExecuteResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExecuteResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabExportByClient_idParams: t.Object({
    client_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1SqllabExportByClient_idResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabExportByClient_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabExportByClient_idResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabExportByClient_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabExportByClient_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExport_streamingBody: t.Object({
    client_id: t.Optional(t.String({ description: 'The SQL query result identifier' })),
    expected_rows: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Optional expected row count for progress tracking',
      }),
    ),
    filename: t.Optional(t.String({ description: 'Optional filename for the export' })),
  }),
  postApiV1SqllabExport_streamingResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExport_streamingResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExport_streamingResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExport_streamingResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabExport_streamingResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabFormat_sqlResponse200: t.Object({ result: t.Optional(t.String()) }),
  postApiV1SqllabFormat_sqlResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabFormat_sqlResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabFormat_sqlResponse403: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabFormat_sqlResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabPermalinkResponse201: t.Object({
    key: t.Optional(t.String({ description: 'The key to retrieve the permanent link data.' })),
    url: t.Optional(t.String({ description: 'permanent link.' })),
  }),
  postApiV1SqllabPermalinkResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabPermalinkResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabPermalinkResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1SqllabPermalinkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabPermalinkByKeyParams: t.Object({ key: t.String() }),
  getApiV1SqllabPermalinkByKeyResponse200: t.Object({
    state: t.Optional(t.Object({}, { description: 'The stored state' })),
  }),
  getApiV1SqllabPermalinkByKeyResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabPermalinkByKeyResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabPermalinkByKeyResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabPermalinkByKeyResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabPermalinkByKeyResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResultsQuery: t.Object({ q: t.Optional(SqlLabGetResultsSchemaSchema) }),
  getApiV1SqllabResultsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResultsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResultsResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResultsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1SqllabResultsResponse410: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          error_type: t.Optional(
            t.UnionEnum(
              [
                'FRONTEND_CSRF_ERROR',
                'FRONTEND_NETWORK_ERROR',
                'FRONTEND_TIMEOUT_ERROR',
                'GENERIC_DB_ENGINE_ERROR',
                'COLUMN_DOES_NOT_EXIST_ERROR',
                'TABLE_DOES_NOT_EXIST_ERROR',
                'SCHEMA_DOES_NOT_EXIST_ERROR',
                'CONNECTION_INVALID_USERNAME_ERROR',
                'CONNECTION_INVALID_PASSWORD_ERROR',
                'CONNECTION_INVALID_HOSTNAME_ERROR',
                'CONNECTION_PORT_CLOSED_ERROR',
                'CONNECTION_INVALID_PORT_ERROR',
                'CONNECTION_HOST_DOWN_ERROR',
                'CONNECTION_ACCESS_DENIED_ERROR',
                'CONNECTION_UNKNOWN_DATABASE_ERROR',
                'CONNECTION_DATABASE_PERMISSIONS_ERROR',
                'CONNECTION_MISSING_PARAMETERS_ERROR',
                'OBJECT_DOES_NOT_EXIST_ERROR',
                'SYNTAX_ERROR',
                'CONNECTION_DATABASE_TIMEOUT',
                'VIZ_GET_DF_ERROR',
                'UNKNOWN_DATASOURCE_TYPE_ERROR',
                'FAILED_FETCHING_DATASOURCE_INFO_ERROR',
                'TABLE_SECURITY_ACCESS_ERROR',
                'SEMANTIC_EXECUTION_REFUSED_ERROR',
                'DATASOURCE_SECURITY_ACCESS_ERROR',
                'DATABASE_SECURITY_ACCESS_ERROR',
                'QUERY_SECURITY_ACCESS_ERROR',
                'MISSING_OWNERSHIP_ERROR',
                'USER_ACTIVITY_SECURITY_ACCESS_ERROR',
                'DASHBOARD_SECURITY_ACCESS_ERROR',
                'CHART_SECURITY_ACCESS_ERROR',
                'OAUTH2_REDIRECT',
                'OAUTH2_REDIRECT_ERROR',
                'BACKEND_TIMEOUT_ERROR',
                'DATABASE_NOT_FOUND_ERROR',
                'TABLE_NOT_FOUND_ERROR',
                'MISSING_TEMPLATE_PARAMS_ERROR',
                'INVALID_TEMPLATE_PARAMS_ERROR',
                'RESULTS_BACKEND_NOT_CONFIGURED_ERROR',
                'DML_NOT_ALLOWED_ERROR',
                'INVALID_CTAS_QUERY_ERROR',
                'INVALID_CVAS_QUERY_ERROR',
                'SQLLAB_TIMEOUT_ERROR',
                'RESULTS_BACKEND_ERROR',
                'ASYNC_WORKERS_ERROR',
                'ADHOC_SUBQUERY_NOT_ALLOWED_ERROR',
                'INVALID_SQL_ERROR',
                'RESULT_TOO_LARGE_ERROR',
                'GENERIC_COMMAND_ERROR',
                'GENERIC_BACKEND_ERROR',
                'INVALID_PAYLOAD_FORMAT_ERROR',
                'INVALID_PAYLOAD_SCHEMA_ERROR',
                'MARSHMALLOW_ERROR',
                'CSRF_ERROR',
                'REPORT_NOTIFICATION_ERROR',
              ],
              { default: undefined },
            ),
          ),
          extra: t.Optional(t.Object({})),
          level: t.Optional(t.UnionEnum(['info', 'warning', 'error'], { default: undefined })),
          message: t.Optional(t.String()),
        }),
      ),
    ),
    message: t.Optional(t.String()),
  }),
  getApiV1SqllabResultsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1TagResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(TagRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1TagResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(TagRestApiPostSchema),
  }),
  postApiV1TagResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagQuery: t.Object({ q: t.Optional(DeleteTagsSchemaSchema) }),
  deleteApiV1TagResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Tag_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Tag_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Tag_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Tag_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Tag_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Tag_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagBulk_createResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagBulk_createResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagBulk_createResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagBulk_createResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagFavorite_statusQuery: t.Object({ q: t.Optional(GetFavStarIdsSchema2Schema) }),
  getApiV1TagFavorite_statusResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagFavorite_statusResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagFavorite_statusResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagFavorite_statusResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagGet_objectsQuery: t.Object({
    tagIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    tags: t.Optional(t.Array(t.String())),
    types: t.Optional(t.Array(t.String())),
  }),
  getApiV1TagGet_objectsResponse200: t.Object({
    result: t.Optional(t.Array(TaggedObjectEntityResponseSchemaSchema)),
  }),
  getApiV1TagGet_objectsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagGet_objectsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagGet_objectsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagGet_objectsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1TagRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1TagRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeByObject_idParams: t.Object({
    object_type: t.Integer({ maximum: 9007199254740991 }),
    object_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1TagByObject_typeByObject_idBody: t.Object({
    tags: t.Optional(t.Array(t.String(), { description: 'list of tag names to add to object' })),
  }),
  postApiV1TagByObject_typeByObject_idResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeByObject_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeByObject_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeByObject_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeByObject_idByTagParams: t.Object({
    tag: t.String(),
    object_type: t.Integer({ maximum: 9007199254740991 }),
    object_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1TagByObject_typeByObject_idByTagResponse200: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1TagByObject_typeByObject_idByTagResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1TagByObject_typeByObject_idByTagResponse403: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1TagByObject_typeByObject_idByTagResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1TagByObject_typeByObject_idByTagResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  deleteApiV1TagByObject_typeByObject_idByTagResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1TagByObject_typeParams: t.Object({
    object_type: t.Integer({ maximum: 9007199254740991 }),
  }),
  getApiV1TagByObject_typeQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1TagByObject_typeResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(TagRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1TagByObject_typeResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagByObject_typeResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagByObject_typeResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagByObject_typeResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1TagByObject_typeResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1TagByObject_typeParams: t.Object({
    object_type: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1TagByObject_typeResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(TagRestApiPutSchema),
  }),
  putApiV1TagByObject_typeResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1TagByObject_typeResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1TagByObject_typeResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1TagByObject_typeResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1TagByObject_typeResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1TagByObject_typeResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeParams: t.Object({
    object_type: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1TagByObject_typeResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeFavoritesParams: t.Object({
    object_type: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1TagByObject_typeFavoritesResponse200: t.Object({ result: t.Optional(t.Object({})) }),
  postApiV1TagByObject_typeFavoritesResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeFavoritesResponse404: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeFavoritesResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1TagByObject_typeFavoritesResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeFavoritesParams: t.Object({
    object_type: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteApiV1TagByObject_typeFavoritesResponse200: t.Object({ result: t.Optional(t.Object({})) }),
  deleteApiV1TagByObject_typeFavoritesResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeFavoritesResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeFavoritesResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1TagByObject_typeFavoritesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1ThemeResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(ThemeRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1ThemeResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ThemeRestApiPostSchema),
  }),
  postApiV1ThemeResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteApiV1ThemeResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Theme_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Theme_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Theme_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Theme_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Theme_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Theme_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getApiV1ThemeExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeExportResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeImportBody: t.Form({
    formData: t.Optional(t.File()),
    overwrite: t.Optional(t.String()),
  }),
  postApiV1ThemeImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postApiV1ThemeImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1ThemeRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1ThemeRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeSystemResponse200: t.Object({
    result: t.Optional(
      t.Object({
        dark: t.Optional(t.Object({})),
        default: t.Optional(t.Object({})),
        defaultMode: t.Optional(t.String()),
        enableUiThemeAdministration: t.Optional(t.Boolean()),
      }),
    ),
  }),
  getApiV1ThemeSystemResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeSystemResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeSystemResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_darkResponse200: t.Object({ result: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_darkResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_darkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_darkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_defaultResponse200: t.Object({ result: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_defaultResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_defaultResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeUnset_system_defaultResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getApiV1ThemeByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getApiV1ThemeByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(ThemeRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getApiV1ThemeByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1ThemeByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putApiV1ThemeByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ThemeRestApiPutSchema),
  }),
  putApiV1ThemeByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteApiV1ThemeByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1ThemeByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_darkParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1ThemeByPkSet_system_darkResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(t.String()),
  }),
  putApiV1ThemeByPkSet_system_darkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_darkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_darkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_darkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_darkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_darkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_defaultParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
  }),
  putApiV1ThemeByPkSet_system_defaultResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    result: t.Optional(t.String()),
  }),
  putApiV1ThemeByPkSet_system_defaultResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_defaultResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_defaultResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_defaultResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_defaultResponse422: t.Object({ message: t.Optional(t.String()) }),
  putApiV1ThemeByPkSet_system_defaultResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1UserByUserIdAvatarPngParams: t.Object({ user_id: t.String() }),
  getApiV1UserByUserIdAvatarPngResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1UserByUserIdAvatarPngResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getApiV1WidgetResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(WidgetRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getApiV1WidgetResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetResponse500: t.Object({ message: t.Optional(t.String()) }),
  postApiV1WidgetResponse201: t.Object({ result: t.Optional(WidgetRestApiGetSchema) }),
  postApiV1WidgetResponse400: t.Object({ message: t.Optional(t.String()) }),
  postApiV1WidgetResponse401: t.Object({ message: t.Optional(t.String()) }),
  postApiV1WidgetResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Widget_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getApiV1Widget_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getApiV1Widget_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Widget_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Widget_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1Widget_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getApiV1WidgetRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getApiV1WidgetRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetRelatedByColumn_nameResponse403: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetByWidget_uuidParams: t.Object({ widget_uuid: t.String({ format: 'uuid' }) }),
  getApiV1WidgetByWidget_uuidResponse200: t.Object({ result: t.Optional(WidgetRestApiGetSchema) }),
  getApiV1WidgetByWidget_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetByWidget_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1WidgetByWidget_uuidParams: t.Object({ widget_uuid: t.String({ format: 'uuid' }) }),
  putApiV1WidgetByWidget_uuidHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  putApiV1WidgetByWidget_uuidResponse200: t.Object({ result: t.Optional(WidgetRestApiGetSchema) }),
  putApiV1WidgetByWidget_uuidResponse400: t.Object({ message: t.Optional(t.String()) }),
  putApiV1WidgetByWidget_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  putApiV1WidgetByWidget_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  putApiV1WidgetByWidget_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  putApiV1WidgetByWidget_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1WidgetByWidget_uuidParams: t.Object({ widget_uuid: t.String({ format: 'uuid' }) }),
  deleteApiV1WidgetByWidget_uuidResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1WidgetByWidget_uuidResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1WidgetByWidget_uuidResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteApiV1WidgetByWidget_uuidResponse422: t.Object({ message: t.Optional(t.String()) }),
  getApiV1WidgetsTypeByWidget_typeControlSchemaParams: t.Object({ widget_type: t.String() }),
  getApiV1WidgetsTypeByWidget_typeControlSchemaResponse200: t.Object({
    result: t.Optional(t.Object({})),
  }),
  getApiV1WidgetsTypeByWidget_typeControlSchemaResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1WidgetsTypeByWidget_typeControlSchemaParams: t.Object({ widget_type: t.String() }),
  postApiV1WidgetsTypeByWidget_typeControlSchemaBody: t.Object({
    control_values: t.Optional(t.Object({})),
    paths: t.Optional(
      t.Array(t.String(), {
        description:
          'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
      }),
    ),
    series: t.Optional(t.Array(t.String())),
  }),
  postApiV1WidgetsTypeByWidget_typeControlSchemaResponse200: t.Object({
    result: t.Optional(t.Object({})),
    warning: t.Optional(t.String()),
  }),
  postApiV1WidgetsTypeByWidget_typeControlSchemaResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1WidgetsTypeByWidget_typeControlSchemaResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1WidgetsTypeByWidget_typeValidateParams: t.Object({ widget_type: t.String() }),
  postApiV1WidgetsTypeByWidget_typeValidateBody: t.Object({
    control_values: t.Optional(t.Object({})),
  }),
  postApiV1WidgetsTypeByWidget_typeValidateResponse200: t.Object({
    result: t.Optional(
      t.Object({
        errors: t.Optional(t.Array(t.Object({}))),
        values: t.Optional(t.Union([t.Object({}), t.Null()])),
      }),
    ),
  }),
  postApiV1WidgetsTypeByWidget_typeValidateResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  postApiV1WidgetsTypeByWidget_typeValidateResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getApiV1WidgetsTypesResponse200: t.Object({ result: t.Optional(t.Array(t.Object({}))) }),
  getApiV1WidgetsTypesResponse401: t.Object({ message: t.Optional(t.String()) }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
