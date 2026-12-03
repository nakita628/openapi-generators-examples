import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActivityResponseSchema,
  AdvancedDataTypeSchemaSchema,
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  AvailableDomainsSchemaSchema,
  CacheInvalidationRequestSchemaSchema,
  CanvasRestApiGetSchema,
  CanvasRestApiGetListSchema,
  CanvasRestApiPostSchema,
  CanvasRestApiPutSchema,
  CatalogsResponseSchemaSchema,
  ChartCacheScreenshotResponseSchemaSchema,
  ChartCacheWarmUpRequestSchemaSchema,
  ChartCacheWarmUpResponseSchemaSchema,
  ChartDataAsyncResponseSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartDataStopSchemaSchema,
  ChartEntityResponseSchemaSchema,
  ChartGetResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  CurrentUserPutSchemaSchema,
  DashboardCacheScreenshotResponseSchemaSchema,
  DashboardChartCustomizationsConfigUpdateSchemaSchema,
  DashboardColorsConfigUpdateSchemaSchema,
  DashboardCopySchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardExportXlsxPostSchemaSchema,
  DashboardExportXlsxResponseSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardNativeFiltersConfigUpdateSchemaSchema,
  DashboardPermalinkStateSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DashboardScreenshotPostSchemaSchema,
  DatabaseConnectionSchemaSchema,
  DatabaseFunctionNamesResponseSchema,
  DatabaseOAuth2TokensDeleteSchemaSchema,
  DatabaseOAuth2TokensRestApiGetListSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseSchemaAccessForFileUploadResponseSchema,
  DatabaseTablesResponseSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  DatasetCacheWarmUpRequestSchemaSchema,
  DatasetCacheWarmUpResponseSchemaSchema,
  DatasetDuplicateSchemaSchema,
  DatasetPurgeImpactSchemaSchema,
  DatasetPurgeRequestSchemaSchema,
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DatasourceQuerySchemaSchema,
  DistincResponseSchemaSchema,
  EmbeddedDashboardConfigSchema,
  EmbeddedDashboardResponseSchemaSchema,
  EncryptedExtraHintsResponseSchemaSchema,
  EstimateQueryCostSchemaSchema,
  ExecutePayloadSchemaSchema,
  ExploreContextSchemaSchema,
  ExplorePermalinkStateSchemaSchema,
  FormDataPostSchemaSchema,
  FormDataPutSchemaSchema,
  FormatQueryPayloadSchemaSchema,
  GetFavStarIdsSchemaSchema,
  GetOrCreateDatasetSchemaSchema,
  GuestTokenCreateSchema,
  LogRestApiGetSchema,
  LogRestApiGetListSchema,
  LogRestApiPostSchema,
  PartitionMappingPreviewSchemaSchema,
  PasswordRecoveryRequestSchemaSchema,
  PasswordRecoveryResetSchemaSchema,
  PermissionApiGetSchema,
  PermissionApiGetListSchema,
  QueryExecutionResponseSchemaSchema,
  QueryRestApiGetSchema,
  QueryRestApiGetListSchema,
  RLSRestApiGetSchema,
  RLSRestApiGetListSchema,
  RLSRestApiPostSchema,
  RLSRestApiPutSchema,
  RecentActivityResponseSchemaSchema,
  RelatedResponseSchemaSchema,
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
  RolesResponseSchemaSchema,
  SQLLabBootstrapSchemaSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  SchemasResponseSchemaSchema,
  SelectStarResponseSchemaSchema,
  SemanticViewRestApiPutSchema,
  StopQuerySchemaSchema,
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
  TableExtraMetadataResponseSchemaSchema,
  TableMetadataResponseSchemaSchema,
  TagPostBulkResponseSchemaSchema,
  TagPostBulkSchemaSchema,
  TagRestApiGetSchema,
  TagRestApiGetListSchema,
  TagRestApiPostSchema,
  TagRestApiPutSchema,
  TaggedObjectEntityResponseSchemaSchema,
  TemporaryCachePostSchemaSchema,
  TemporaryCachePutSchemaSchema,
  ThemeRestApiGetSchema,
  ThemeRestApiGetListSchema,
  ThemeRestApiPostSchema,
  ThemeRestApiPutSchema,
  UploadFileMetadataSchema,
  UserRegistrationsRestAPIGetSchema,
  UserRegistrationsRestAPIGetListSchema,
  UserResponseSchemaSchema,
  ValidateSQLRequestSchema,
  ValidateSQLResponseSchema,
  VersionListItemSchemaSchema,
  ViewMenuApiGetSchema,
  ViewMenuApiGetListSchema,
  ViewMenuApiPostSchema,
  ViewMenuApiPutSchema,
  WidgetRestApiGetSchema,
  WidgetRestApiGetListSchema,
  WidgetRestApiPostSchema,
  WidgetRestApiPutSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _410Response,
  _422Response,
  _500Response,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/advanced_data_type/convert',
    describeRoute({
      description: 'Returns an AdvancedDataTypeResponse object populated with the passed in args.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdvancedDataTypeSchemaSchema)),
            },
          },
          description: 'AdvancedDataTypeResponse object has been returned.',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Return an AdvancedDataTypeResponse',
      tags: ['Advanced Data Type'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/advanced_data_type/types',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
            },
          },
          description: 'a successful return of the available advanced data types has taken place.',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Return a list of available advanced data types',
      tags: ['Advanced Data Type'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/',
    describeRoute({
      description:
        'Gets a list of annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(AnnotationLayerRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of annotation layers',
      tags: ['Annotation Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/annotation_layer/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(AnnotationLayerRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Annotation added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create an annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator('json', Schema.toStandardSchemaV1(AnnotationLayerRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'CSS templates bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete multiple annotation layers in a bulk operation',
      tags: ['Annotation Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Annotation Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Annotation Layers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(AnnotationLayerRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get an annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/annotation_layer/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(AnnotationLayerRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Annotation changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update an annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnnotationLayerRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/',
    describeRoute({
      description:
        'Gets a list of annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of annotation ids',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(AnnotationRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Annotations',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of annotation layers',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/annotation_layer/:pk/annotation/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(AnnotationRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Annotation added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create an annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnnotationRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Annotations bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete annotation layers',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    result: Schema.optionalKey(AnnotationRestApiGetSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get an annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          annotation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(AnnotationRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Annotation changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update an annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          annotation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AnnotationRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/annotation_layer/:pk/annotation/:annotation_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete annotation layer',
      tags: ['Annotation Layers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          annotation_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/assets/export/',
    describeRoute({
      description:
        'Gets a ZIP file with all the Superset assets (databases, datasets, charts, dashboards, saved queries) as YAML files.',
      responses: {
        '200': {
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'ZIP file',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Export all assets',
      tags: ['Import/export'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/assets/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Assets import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Import multiple assets',
      tags: ['Import/export'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bundle: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP or JSON)' }),
          ),
          encrypted_extra_secrets: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of secret values for masked encrypted_extra fields. Each key is a database file path and the value is a map of JSONPath expressions to secret values. For example: `{"databases/db.yaml": {"$.credentials_info.secret": "foo"}}`.',
            }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'overwrite existing assets? Defaults to ``true`` for backwards compatibility. When ``false``, the import fails if any of the assets already exist.',
              }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          sparse: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'allow sparse update of resources' }),
          ),
          ssh_tunnel_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_private_key_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
            }),
          ),
          ssh_tunnel_private_keys: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/available_domains/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(AvailableDomainsSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'a list of available domains',
        },
        '401': _401Response,
        '403': _403Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get all available domains',
      tags: ['Available Domains'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/cachekey/invalidate',
    describeRoute({
      description:
        'Takes a list of datasources, finds and invalidates the associated cache records and removes the database records.',
      responses: {
        '201': { description: 'cache was successfully invalidated' },
        '400': _400Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Invalidate cache records and remove the database records',
      tags: ['CacheRestApi'],
    }),
    validator('json', Schema.toStandardSchemaV1(CacheInvalidationRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(CanvasRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    uuid: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Canvas created',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a canvas',
      tags: ['Canvases'],
    }),
    validator('json', Schema.toStandardSchemaV1(CanvasRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canvas/',
    describeRoute({
      responses: {
        '200': { description: 'Canvases deleted' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete canvases',
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/draft',
    describeRoute({
      responses: {
        '200': { description: "The draft's definition, revisions and resolved layout" },
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a canvas draft',
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canvas/draft',
    describeRoute({
      responses: { '200': { description: 'Deleted' }, '404': _404Response },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a canvas draft',
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/canvas/draft',
    describeRoute({
      description:
        "Operations on the canvas definition, validated in full and applied to the draft only; the canvas changes when the draft is committed. `revision` must be the draft's current revision.",
      responses: {
        '200': { description: 'The draft after the write' },
        '404': _404Response,
        '409': { description: 'The draft changed since `revision`' },
        '422': { description: 'An operation failed or produced an invalid definition' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Apply operations to a canvas draft',
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/draft/commit',
    describeRoute({
      description:
        "Replays the draft's operations on the canvas and deletes the draft. Rejected with 409 for a stale draft revision, or if the canvas or a widget the draft changed was saved since the draft started. An empty draft closes without a write and returns the published revision observed by the command.",
      responses: {
        '200': { description: 'The canvas revision after the commit' },
        '404': _404Response,
        '409': { description: 'The draft, canvas, or a changed widget conflicts' },
        '422': { description: 'An operation no longer applies' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Commit a canvas draft',
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/draft/redo',
    describeRoute({
      description:
        'Reapplies the request undo last removed. Any new change to the draft discards what was undone, so this does nothing once the draft has moved on in another direction.',
      responses: {
        '200': { description: 'The draft after the step, as the definition response' },
        '400': _400Response,
        '404': _404Response,
        '409': { description: 'The draft or the canvas changed' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Redo the last undone change to a canvas draft',
      tags: ['Canvases'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ revision: Schema.Number.check(Schema.isInt()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/draft/undo',
    describeRoute({
      description:
        "Takes the operations of the most recent request off the draft and rebuilds it from the rest, one request at a time. A request that changed only a widget's props is a step like any other. Does nothing when there is nothing to undo. Rejected with 409 if the draft moved on, or if the canvas has changed since the draft started, which a rebuild cannot replay against.",
      responses: {
        '200': { description: 'The draft after the step, as the definition response' },
        '400': _400Response,
        '404': _404Response,
        '409': { description: 'The draft or the canvas changed' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Undo the last change to a canvas draft',
      tags: ['Canvases'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ revision: Schema.Number.check(Schema.isInt()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Canvases'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/schema',
    describeRoute({
      description:
        "JSON Schemas for the definition, its operations and grid placement, plus how each registered widget takes part in a canvas: nesting, child layout and filter roles. A widget's props schema is served by the widget API.",
      responses: { '200': { description: 'The canvas contract' }, '401': _401Response },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the canvas definition schema and widget behavior',
      tags: ['Canvases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:id_or_uuid/definition',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        canEdit: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the current user may apply operations to this canvas',
                          }),
                        ),
                        childOrder: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The children of each grid in reading order, keyed by the container node id, with the root grid under the key root. Reading order decides which widget yields to which, and placing a widget rewrites it',
                          }),
                        ),
                        chromeRows: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The rows each container keeps above its grid for its own chrome, for a client that previews a drop and has to grow the container the way the write will',
                          }),
                        ),
                        crossFilterScopes: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The node ids each cross-filter source drives; empty while cross-filters are turned off',
                          }),
                        ),
                        customizationScopes: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'The node ids each customization drives',
                          }),
                        ),
                        definition: Schema.optionalKey(Schema.Struct({})),
                        eventScopes: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              "The node ids each node's events of any other kind reach: its auto scope",
                          }),
                        ),
                        filterScopes: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              "The node ids each filter drives, resolved from the tree and the definition's scope overrides",
                          }),
                        ),
                        gridColumns: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'The column count of each grid container',
                          }),
                        ),
                        layoutConstraints: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              "The span limits each node's widget declares, for a client that lets the user resize",
                          }),
                        ),
                        layouts: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The stored layout of every node on a grid, which placement is resolved from, for a client that previews a drag before writing it',
                          }),
                        ),
                        placements: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Resolved grid position of every node on a grid, auto-placed nodes included',
                          }),
                        ),
                        revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        titles: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The title shown above each placement of a widget entity: its name, unless the widget labels itself',
                          }),
                        ),
                        version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        widgetTypes: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description: 'The widget type of each resolvable node',
                          }),
                        ),
                        widgets: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The widgets placements hold by UUID, with their widgetType, schemaVersion, name and props',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The definition, its revision and resolved filter scopes',
        },
        '401': _401Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get a canvas' definition",
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_uuid: Schema.String.annotate({ description: 'The canvas id or UUID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:id_or_uuid/definition/changes',
    describeRoute({
      description:
        'Returns every operation applied after `since`, grouped by revision. Responds 409 with `stale` when `since` predates the retained operation log; the client should reload the whole definition.',
      responses: {
        '200': { description: 'Operations applied since the given revision' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': { description: 'The operation log no longer covers `since`' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get a canvas' definition changes since a revision",
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_uuid: Schema.String.annotate({ description: 'The canvas id or UUID' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/draft',
    describeRoute({
      description:
        "Copies the canvas's current definition into a draft only the caller can see. Send the returned token in the `X-Canvas-Draft` header to read, change, commit or delete the draft; it never goes in a URL.",
      responses: {
        '201': { description: "The draft's token and revisions" },
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Start a private draft of a canvas',
      tags: ['Canvases'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:id_or_uuid/placement/:placement_id/data',
    describeRoute({
      description:
        "Runs the query the placement's stored `dataBinding` describes, as the caller, narrowed by `runtime_filters` on the binding's dataset. With the `X-Canvas-Draft` header, reads the placement from the caller's draft of this canvas; with `X-Canvas-Version`, from that version of it, which only its editors can read. Each dataset includes the query that ran when the caller can view queries.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        datasets: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              inline_data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                              language: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              query: Schema.optionalKey(Schema.String),
                              row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: "The placement's datasets",
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get a placement's data",
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_or_uuid: Schema.String.annotate({ description: 'The canvas id or UUID' }),
          placement_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runtime_filters: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Unknown, Schema.Unknown])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(CanvasRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/canvas/:pk',
    describeRoute({
      responses: {
        '200': { description: 'Canvas updated' },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Update a canvas' title, description and sharing",
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CanvasRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/canvas/:pk',
    describeRoute({
      description:
        'Deletes the canvas and its operation log. The widgets it placed are separate entities and are not deleted.',
      responses: {
        '200': { description: 'Canvas deleted' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a canvas',
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/',
    describeRoute({
      description:
        "Every save of the canvas (a draft commit, a metadata update or a restore) is a version. Only the canvas' editors can read them.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Version history ordered by oldest first',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List the saved versions of a canvas',
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        _version: Schema.optionalKey(VersionListItemSchemaSchema),
                        rendered: Schema.optionalKey(Schema.Struct({})),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            "The canvas' fields at the version, its definition rendered like the definition route's response under `rendered`, and a `_version` block with the version's metadata. Widgets placed by UUID are rendered with their current content; placements of widgets deleted since, or that the canvas no longer places and the caller may not place, are left out and listed in `skippedPlacements`.",
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Read-only snapshot of a canvas at a given version',
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/canvas/:uuid_str/versions/:version_uuid_str/restore',
    describeRoute({
      description:
        'The restore is a new save, so no history is lost. Placements of widgets deleted since the version, or that the caller may not place, are left out and listed in `skippedPlacements`. Open drafts of the canvas can no longer be committed.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        skippedPlacements: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: "The canvas' revision after the restore",
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Make an earlier version the canvas' latest one",
      tags: ['Canvases'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/',
    describeRoute({
      description:
        'Gets a list of charts, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
                    result: Schema.optionalKey(
                      Schema.Array(
                        (() => {
                          const M0 = ChartRestApiGetListSchema
                          const M1 = Schema.Struct({
                            dashboards: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  archived: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Present when archived dashboard expansion is enabled for the request. True for archived dashboards; false for live ones.',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })(),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Charts',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of charts',
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ChartRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Chart added',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new chart',
      tags: ['Charts'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChartRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/chart/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Charts bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Bulk delete charts (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/data',
    describeRoute({
      description:
        'Takes a query context constructed in the client and returns payload data response for the given query.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChartDataResponseSchemaSchema)),
            },
          },
          description: 'Query result',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChartDataAsyncResponseSchemaSchema)),
            },
          },
          description: 'Async job details',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Return payload data response for the given query',
      tags: ['Charts'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChartDataQueryContextSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/data/stop',
    describeRoute({
      description:
        "Cancels the warehouse query started by a chart-data request that carried the given `client_id`, for databases whose engine supports query cancellation. The `client_id` is resolved only within the requesting user's own in-flight queries, so it cannot be used to reach another user's query.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        stopped: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the engine reported the query cancelled. False when there was no such in-flight query for this user, or the engine could not cancel it.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Cancellation outcome',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Cancel a running chart-data query',
      tags: ['Charts'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChartDataStopSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/export/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A zip file with chart(s), dataset(s) and database(s) as YAML',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Download multiple charts as YAML files',
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/favorite_status/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema)),
            },
          },
          description: 'None',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Check favorited charts for current user',
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Chart import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Import chart(s) with associated datasets and databases',
      tags: ['Charts'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encrypted_extra_secrets: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
            }),
          ),
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'overwrite existing charts?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_private_key_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
            }),
          ),
          ssh_tunnel_private_keys: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/related/:column_name',
    describeRoute({
      description:
        'Get a list of all possible related entities for a chart. Use `editors` as the `column_name` parameter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Charts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/chart/warm_up_cache',
    describeRoute({
      description:
        'Warms up the cache for the chart. Note for slices a force refresh occurs. In terms of the `extra_filters` these can be obtained from records in the JSON encoded `logs.json` column associated with the `explore` action.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChartCacheWarmUpResponseSchemaSchema)),
            },
          },
          description: "Each chart's warmup status",
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Warm up the cache for the chart',
      tags: ['Charts'],
    }),
    validator('json', Schema.toStandardSchemaV1(ChartCacheWarmUpRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:id_or_uuid',
    describeRoute({
      description: 'Get a chart',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(ChartGetResponseSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'Chart',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a chart detail information',
      tags: ['Charts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/chart/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    new_transaction_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
                      }),
                    ),
                    new_version: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
                      }),
                    ),
                    new_version_uuid: Schema.optionalKey(
                      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                        description:
                          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
                      }),
                    ),
                    old_transaction_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Continuum transaction_id of the live row before this update. Stable across pruning.',
                      }),
                    ),
                    old_version: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
                      }),
                    ),
                    old_version_uuid: Schema.optionalKey(
                      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                        description:
                          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
                      }),
                    ),
                    result: Schema.optionalKey(ChartRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Chart changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a chart',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChartRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/chart/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Chart delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Delete a chart (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/cache_screenshot/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChartCacheScreenshotResponseSchemaSchema)),
            },
          },
          description: 'Chart async result',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChartCacheScreenshotResponseSchemaSchema)),
            },
          },
          description: 'Chart screenshot task created',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Compute and cache a screenshot',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/data/',
    describeRoute({
      description:
        "Takes a chart ID and uses the query context stored when the chart was saved to return payload data response. When filters_dashboard_id is provided, the chart's compiled SQL includes in scope dashboard filter default values.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChartDataResponseSchemaSchema)),
            },
          },
          description: 'Query result',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChartDataAsyncResponseSchemaSchema)),
            },
          },
          description: 'Async job details',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Return payload data response for a chart',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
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
          filters_dashboard_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/deck_layers/',
    describeRoute({
      description:
        'Multiple Layers charts (viz_type "deck_multi") reference other saved charts as layers via their `deck_slices` config, but those layer charts typically sit on no dashboard of their own, so a per-layer `GET /api/v1/chart/<id>` can 404 for a principal (e.g. an embedded guest) who is only entitled to the container. This endpoint gates on the container chart and resolves the layers it declares, mirroring the access the legacy explore_json pipeline granted server-side.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          datasource_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          datasource_type: Schema.optionalKey(Schema.String),
                          params: Schema.optionalKey(Schema.String),
                          slice_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          viz_type: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: "The container's declared layer charts",
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the sub-layer charts declared by a deck.gl Multiple Layers chart',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:pk/favorites/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Chart added to favorites',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Mark the chart as favorite for the current user',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/chart/:pk/favorites/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Chart removed from favorites',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Remove the chart from the user favorite list',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/screenshot/:digest/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Chart screenshot image',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a computed screenshot from cache',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          digest: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:pk/thumbnail/:digest/',
    describeRoute({
      description: 'Compute or get already computed chart thumbnail from cache.',
      responses: {
        '200': {
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Chart thumbnail image',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get chart thumbnail',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          digest: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/activity/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActivityResponseSchema)),
            },
          },
          description: 'Activity stream ordered newest-first',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Activity stream — chart own edits + datasets the chart pointed at during association',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include: Schema.Literals(['self', 'related', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          q: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Version history ordered by oldest first',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Return the version history for a chart',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        _version: Schema.optionalKey(VersionListItemSchemaSchema),
                      }).annotate({
                        description:
                          "The chart's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Snapshot of the chart at the target version',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Read-only snapshot of the chart at a given version',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:uuid_str/versions/:version_uuid_str/restore',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Chart was restored',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Revert a chart to an earlier version (non-destructive)',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:uuid/purge',
    describeRoute({
      description:
        'Irreversibly remove an archived chart and its dependents. Limited to owners and admins (same audience as restore).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Chart permanently deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Permanently delete a soft-deleted chart',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chart/:uuid/restore',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Chart restored',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Restore a soft-deleted chart',
      tags: ['Charts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/css_template/',
    describeRoute({
      description:
        'Gets a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(CssTemplateRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of CSS templates',
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/css_template/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    result: Schema.optionalKey(CssTemplateRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a CSS template',
      tags: ['CSS Templates'],
    }),
    validator('json', Schema.toStandardSchemaV1(CssTemplateRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/css_template/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'CSS templates bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete CSS templates',
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/css_template/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['CSS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/css_template/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['CSS Templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/css_template/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(CssTemplateRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a CSS template',
      tags: ['CSS Templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/css_template/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(CssTemplateRestApiPutSchema) }),
                ),
              ),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a CSS template',
      tags: ['CSS Templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CssTemplateRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/css_template/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a CSS template',
      tags: ['CSS Templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/',
    describeRoute({
      description:
        'Gets a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
                    result: Schema.optionalKey(Schema.Array(DashboardRestApiGetListSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Dashboards',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of dashboards',
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DashboardRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dashboard added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new dashboard',
      tags: ['Dashboards'],
    }),
    validator('json', Schema.toStandardSchemaV1(DashboardRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dashboard bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Bulk delete dashboards (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/export/',
    describeRoute({
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Dashboard export',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Download multiple dashboards as YAML files',
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/export_xlsx/download/:job_id/',
    describeRoute({
      description:
        "Intentionally requires no login: the unguessable job_id, emailed only to the original requester (or handed to their own session via export_xlsx_status), is the credential. The dashboard access check already ran once, when the export was requested -- see security_manager.raise_for_access in export_xlsx. The file streams through Superset with the deployment's own storage credentials instead of redirecting to a signed storage URL, so it works for ambient identities that cannot sign (e.g. workload identity federation) and never mints a bearer URL Superset cannot observe or revoke.",
      responses: {
        '200': { description: 'The .xlsx file as an attachment' },
        '410': { description: 'The link is unknown, expired, or the export failed' },
        '501': { description: 'Excel export is not configured on this server' },
      },
      security: [],
      summary: 'Download a completed dashboard Excel export',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/export_xlsx/status/:job_id/',
    describeRoute({
      description:
        'For a session with no email address to be notified at (e.g. an embedded/guest session), the frontend polls this endpoint with the job_id from the export_xlsx response instead of waiting for an email. Behind the same @protect() as the export request itself, unlike the login-free download_xlsx stream (which also has to work when clicked from a plain email link, possibly with no active session at all).',
      responses: {
        '200': {
          description:
            'Job status: {"status": "pending"} while queued, {"status": "running"} once a worker has started executing, {"status": "ready", "download_url": "..."} once the file is available, or {"status": "error", "message": "..."} if the export failed.',
        },
        '401': _401Response,
        '403': _403Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Poll the status of a dashboard Excel export job',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/favorite_status/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema)),
            },
          },
          description: 'None',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Check favorited dashboards for current user',
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dashboard import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Import dashboard(s) with associated charts/datasets/databases',
      tags: ['Dashboards'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encrypted_extra_secrets: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
            }),
          ),
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP or JSON)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'overwrite existing dashboards?' }),
          ),
          overwrite_all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'overwrite all existing assets within the dashboard?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_private_key_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
            }),
          ),
          ssh_tunnel_private_keys: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/permalink/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    state: Schema.optionalKey(
                      Schema.Struct({}).annotate({ description: 'The stored state' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the stored state.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get dashboard's permanent link state",
      tags: ['Dashboard Permanent Link'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/related/:column_name',
    describeRoute({
      description: 'Get a list of all possible related entities for a dashboard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(DashboardGetResponseSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'Dashboard',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a dashboard detail information',
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/charts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Array(ChartEntityResponseSchemaSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Dashboard chart definitions',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get a dashboard's chart definitions.",
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/copy/',
    describeRoute({
      description:
        'Settings merge with the source by default. Set replace_metadata to true to use json_metadata as complete settings, as for a version fork. Chart-specific settings are pruned and remapped in both modes.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    last_modified_time: Schema.optionalKey(Schema.Number),
                  }),
                ),
              ),
            },
          },
          description: 'Id of new dashboard and last modified time',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a copy of an existing dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DashboardCopySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/datasets',
    describeRoute({
      description:
        "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Array(DashboardDatasetSchemaSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Dashboard dataset definitions',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get dashboard's datasets",
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/embedded',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Result contains the embedded dashboard config',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get the dashboard's embedded configuration",
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:id_or_slug/embedded',
    describeRoute({
      description: "Sets a dashboard's embedded configuration.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully set the configuration',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EmbeddedDashboardConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:id_or_slug/embedded',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully set the configuration',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Set a dashboard's embedded configuration",
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EmbeddedDashboardConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:id_or_slug/embedded',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Successfully removed the configuration',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Delete a dashboard's embedded configuration",
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:id_or_slug/tabs',
    describeRoute({
      description:
        "Returns a list of a dashboard's tabs and dashboard's nested tree structure for associated tabs.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Dashboard tabs',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get dashboard's tabs",
      tags: ['Dashboards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    last_modified_time: Schema.optionalKey(Schema.Number),
                    new_transaction_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Continuum transaction_id of the live row after this update. Differs from old_transaction_id when the update produced a new version row.',
                      }),
                    ),
                    new_version: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          '0-based version_number of the newly-live row after this update. Can equal old_version when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
                      }),
                    ),
                    new_version_uuid: Schema.optionalKey(
                      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                        description:
                          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
                      }),
                    ),
                    old_transaction_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Continuum transaction_id of the live row before this update. Stable across pruning.',
                      }),
                    ),
                    old_version: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          '0-based version_number of the live row before this update. Unstable under retention pruning — see old_transaction_id for a stable identifier.',
                      }),
                    ),
                    old_version_uuid: Schema.optionalKey(
                      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                        description:
                          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the entity has no version rows yet.',
                      }),
                    ),
                    result: Schema.optionalKey(DashboardRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dashboard changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dashboard deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Delete a dashboard (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/cache_dashboard_screenshot/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DashboardCacheScreenshotResponseSchemaSchema),
              ),
            },
          },
          description: 'Existing dashboard screenshot task status',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DashboardCacheScreenshotResponseSchemaSchema),
              ),
            },
          },
          description: 'Dashboard async result',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
        '503': { description: 'Screenshot cache unavailable' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Compute and cache a screenshot',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardScreenshotPostSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/chart_customizations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
                ),
              ),
            },
          },
          description: 'Dashboard chart customizations updated',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update chart customizations configuration for a dashboard.',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DashboardChartCustomizationsConfigUpdateSchemaSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/colors',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
                ),
              ),
            },
          },
          description: 'Dashboard colors updated',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update colors configuration for a dashboard.',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mark_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to update the dashboard changed_on field' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardColorsConfigUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/export_as_example/',
    describeRoute({
      description:
        'Exports a dashboard with its charts and datasets in the example format used by the Superset example loading system. The export includes Parquet data files and YAML configuration files. Charts and native-filter targets that use semantic views are not supported.',
      responses: {
        '200': {
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Example bundle ZIP file',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': { description: 'The dashboard contains unsupported semantic-view assets' },
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Export dashboard as example bundle',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export_data: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          sample_rows: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/export_xlsx/',
    describeRoute({
      description:
        'Writes each chart to a worksheet. With export storage configured, the work is queued: the requesting user is emailed a download link when they have an address on file, and either way the returned job id can be polled at export_xlsx/status/<job_id>/ for status and, once ready, the download link. Without export storage, eligible data workbooks are returned in the response.',
      responses: {
        '200': {
          content: {
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'The exported workbook, built during this request',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardExportXlsxResponseSchemaSchema)),
            },
          },
          description: 'Export task accepted',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Export dashboard chart data to Excel',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardExportXlsxPostSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/favorites/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Dashboard added to favorites',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Mark the dashboard as favorite for the current user',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk/favorites/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Dashboard removed from favorites',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Remove the dashboard from the user favorite list',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/filter_state',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The key to retrieve the value.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The value was stored successfully.',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Create a dashboard's filter state",
      tags: ['Dashboard Filter State'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tab_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TemporaryCachePostSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/filter_state/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    names: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          "A map of native filter id to that filter's human-readable label, for the filter ids present in `value`. Cross-referenced from the dashboard's native filter configuration, since the cached `value` itself has no notion of a filter's label.",
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The stored value' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the stored value.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get a dashboard's filter state value",
      tags: ['Dashboard Filter State'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          key: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/filter_state/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The key to retrieve the value.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The value was stored successfully.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Update a dashboard's filter state value",
      tags: ['Dashboard Filter State'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          key: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tab_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TemporaryCachePutSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dashboard/:pk/filter_state/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The result of the operation' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Deleted the stored value.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Delete a dashboard's filter state value",
      tags: ['Dashboard Filter State'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          key: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tab_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dashboard/:pk/filters',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
                ),
              ),
            },
          },
          description: 'Dashboard native filters updated',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update native filters configuration for a dashboard.',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardNativeFiltersConfigUpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:pk/permalink',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The key to retrieve the permanent link data.',
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'permanent link.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The permanent link was stored successfully.',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Create a new dashboard's permanent link",
      tags: ['Dashboard Permanent Link'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DashboardPermalinkStateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/screenshot/:digest/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dashboard thumbnail image',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a computed screenshot from cache',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          digest: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ download_format: Schema.optionalKey(Schema.Literals(['png', 'pdf'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:pk/thumbnail/:digest/',
    describeRoute({
      description: 'Computes async or get already computed dashboard thumbnail from cache.',
      responses: {
        '200': {
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dashboard thumbnail image',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Thumbnail does not exist on cache, fired async to compute',
        },
        '302': { description: 'Redirects to the current digest' },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get dashboard's thumbnail",
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          digest: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/activity/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActivityResponseSchema)),
            },
          },
          description: 'Activity stream ordered newest-first',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Activity stream — dashboard own edits + transitive chart-on-dashboard and dataset-via-chart edits, time-bounded by association windows',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include: Schema.Literals(['self', 'related', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          q: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Version history ordered by oldest first',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Return the version history for a dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        _restore_impact: Schema.optionalKey(
                          Schema.Struct({
                            removed_chart_count: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                            ),
                          }).annotate({ description: 'Current membership impact when requested' }),
                        ),
                        _version: Schema.optionalKey(VersionListItemSchemaSchema),
                      }).annotate({
                        description:
                          "The dashboard's scalar fields at the target version (entity-specific keys), plus a `_version` block with the version-level metadata.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Snapshot of the dashboard at the target version',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Read-only snapshot of the dashboard at a given version',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_restore_impact: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid_str/versions/:version_uuid_str/restore',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dashboard was restored',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description:
            'A chart the restore was linking or unlinking was permanently deleted while the restore ran. Nothing was changed; retry the same request.',
        },
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Revert a dashboard to an earlier version (non-destructive)',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid/purge',
    describeRoute({
      description:
        'Irreversibly remove an archived dashboard and its dependents. Limited to owners and admins (same audience as restore).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dashboard permanently deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Permanently delete a soft-deleted dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dashboard/:uuid/restore',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dashboard restored',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Restore a soft-deleted dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/',
    describeRoute({
      description:
        'Gets a list of databases, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(DatabaseRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of databases',
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DatabaseRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Database added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new database',
      tags: ['Database'],
    }),
    validator('json', Schema.toStandardSchemaV1(DatabaseRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/available/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      available_drivers: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description: 'Installed drivers for the engine',
                        }),
                      ),
                      default_driver: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Default driver for the engine' }),
                      ),
                      engine: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the SQLAlchemy engine' }),
                      ),
                      engine_information: Schema.optionalKey(
                        Schema.Struct({
                          disable_ssh_tunneling: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether the engine supports SSH Tunnels',
                            }),
                          ),
                          encrypted_extra_sensitive_fields: Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.String).annotate({
                              description:
                                'JSONPath of each sensitive encrypted_extra field and its label',
                            }),
                          ),
                          supports_file_upload: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether the engine supports file uploads',
                            }),
                          ),
                        }).annotate({
                          description: 'Dict with public properties form the DB Engine',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the database' }),
                      ),
                      parameters: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description: 'JSON schema defining the needed parameters',
                        }),
                      ),
                      preferred: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Is the database preferred?' }),
                      ),
                      sqlalchemy_uri_placeholder: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Example placeholder for the SQLAlchemy URI',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Database names',
        },
        '400': _400Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get names of databases currently available',
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/export/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A zip file with database(s) and dataset(s) as YAML',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Download database(s) and associated dataset(s) as a zip file',
      tags: ['Database'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Database import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Import database(s) with associated datasets',
      tags: ['Database'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encrypted_extra_secrets: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of sensitive values for masked_encrypted_extra fields. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets. (e.g., `{"databases/MyDatabase.yaml": {"$.credentials_info.private_key": "actual_key"}}`).',
            }),
          ),
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'overwrite existing databases?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_private_key_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
            }),
          ),
          ssh_tunnel_private_keys: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/oauth2/',
    describeRoute({
      description:
        '-> Receive and store personal access tokens from OAuth for user-level authorization',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'A dummy self-closing HTML page',
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Receive personal access tokens from OAuth2',
      tags: ['Database'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Database'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/test_connection/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Database Test Connection',
        },
        '400': _400Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Test a database connection',
      tags: ['Database'],
    }),
    validator('json', Schema.toStandardSchemaV1(DatabaseTestConnectionSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/upload_metadata/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(UploadFileMetadataSchema) }),
                ),
              ),
            },
          },
          description: 'Upload response',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '413': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Payload too large, file exceeds the maximum allowed size',
        },
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Upload a file and returns file metadata',
      tags: ['Database'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delimiter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
            }),
          ),
          file: Schema.instanceOf(File).annotate({ description: 'The file to upload' }),
          header_row: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Row containing the headers to use as column names(0 is first line of data). Leave empty if there is no header row.',
              }),
          ),
          type: Schema.Literals(['csv', 'excel', 'columnar']).annotate({
            description: 'File type to upload',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/validate_parameters/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Database Test Connection',
        },
        '400': _400Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Validate database connection parameters',
      tags: ['Database'],
    }),
    validator('json', Schema.toStandardSchemaV1(DatabaseValidateParametersSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Database',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/database/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DatabaseRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Database changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Change a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatabaseRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/database/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Database deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/catalogs/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CatalogsResponseSchemaSchema)),
            },
          },
          description: 'A List of all catalogs from the database',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get all catalogs from a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/connection',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseConnectionSchemaSchema)),
            },
          },
          description: 'Database with connection info',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a database connection info',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/encrypted_extra_hints/',
    describeRoute({
      description:
        "Returns the label and last characters of each sensitive field in the database's encrypted extra, so that a stored secret can be told apart from another one without revealing it. A JWT also gets the expiry its unverified exp claim states. The number of characters is set by `ENCRYPTED_EXTRA_HINT_CHARS`; the list is empty when it is 0 or less.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EncryptedExtraHintsResponseSchemaSchema)),
            },
          },
          description: 'Hints for the masked fields',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get hints for the masked fields of a database's encrypted extra",
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/function_names/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseFunctionNamesResponseSchema)),
            },
          },
          description: 'Query result',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get function names supported by a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/oauth2_tokens/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
                    result: Schema.optionalKey(
                      Schema.Array(DatabaseOAuth2TokensRestApiGetListSchema),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Paginated OAuth2 credential metadata',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List OAuth2 credential metadata for a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/all/',
    describeRoute({
      responses: {
        '200': { description: 'All OAuth2 credentials deleted successfully' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete all OAuth2 access and refresh tokens  for a DB connection.',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/oauth2_tokens/delete/',
    describeRoute({
      responses: {
        '200': { description: 'OAuth2 credentials deleted successfully' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete OAuth2 access and refresh tokens for a DB connection.',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatabaseOAuth2TokensDeleteSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/related_objects/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseRelatedObjectsResponseSchema)),
            },
          },
          description: 'Query result',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get charts and dashboards count associated to a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/schemas/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasResponseSchemaSchema)),
            },
          },
          description: 'A List of all schemas from the database',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get all schemas from a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/schemas_access_for_file_upload/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DatabaseSchemaAccessForFileUploadResponseSchema),
              ),
            },
          },
          description: 'The list of the database schemas where to upload information',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'The list of the database schemas where to upload information',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SelectStarResponseSchemaSchema)),
            },
          },
          description: 'SQL statement for a select star for table',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get database select star for table',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/select_star/:table_name/:schema_name/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SelectStarResponseSchemaSchema)),
            },
          },
          description: 'SQL statement for a select star for table',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get database select star for table',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/sync_permissions/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Task created to sync permissions.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Re-sync all permissions for a database connection',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table/:table_name/:schema_name/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TableMetadataResponseSchemaSchema)),
            },
          },
          description: 'Table metadata information',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get database table metadata',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_extra/:table_name/:schema_name/',
    describeRoute({
      description: 'Response depends on each DB engine spec normally focused on partitions.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TableExtraMetadataResponseSchemaSchema)),
            },
          },
          description: 'Table extra metadata information',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get table extra metadata',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          table_name: Schema.String,
          schema_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_metadata/',
    describeRoute({
      description: 'Metadata associated with the table (columns, indexes, etc.)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TableExtraMetadataResponseSchemaSchema)),
            },
          },
          description: 'Table metadata information',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get table metadata',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          schema: Schema.optionalKey(Schema.String),
          catalog: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/table_metadata/extra/',
    describeRoute({
      description: 'Extra metadata associated with the table (partitions, description, etc.)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TableExtraMetadataResponseSchemaSchema)),
            },
          },
          description: 'Table extra metadata information',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get table extra metadata',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          schema: Schema.optionalKey(Schema.String),
          catalog: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/database/:pk/tables/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    result: Schema.optionalKey(
                      Schema.Array(DatabaseTablesResponseSchema).annotate({
                        description: 'A List of tables for given database',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Tables list',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of tables for given database',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/upload/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'CSV upload response',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '413': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Payload too large, file exceeds the maximum allowed size',
        },
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Upload a file to a database table',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          already_exists: Schema.Literals(['fail', 'replace', 'append'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('fail')))
            .annotate({
              description: 'What to do if the table already exists accepts: fail, replace, append',
            }),
          column_data_types: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "[CSV only] A dictionary with column names and their data types if you need to change the defaults. Example: {'user_id':'int'}. Check Python Pandas library for supported data types",
            }),
          ),
          column_dates: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                '[CSV and Excel only] A list of column names that should be parsed as dates. Example: date,timestamp',
            }),
          ),
          columns_read: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A List of the column names that should be read' }),
          ),
          dataframe_index: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Write dataframe index as a column.' }),
          ),
          day_first: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: '[CSV only] DD/MM format dates, international and European format',
              }),
          ),
          decimal_character: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "[CSV and Excel only] Character to recognize as decimal point. Default is '.'",
            }),
          ),
          delimiter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[CSV only] The character used to separate values in the CSV file (e.g., a comma, semicolon, or tab).',
            }),
          ),
          file: Schema.String.annotate({ description: 'The file to upload' }),
          header_row: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  '[CSV and Excel only] Row containing the headers to use as column names (0 is first line of data). Leave empty if there is no header row.',
              }),
          ),
          index_column: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[CSV and Excel only] Column to use as the row labels of the dataframe. Leave empty if no index column',
            }),
          ),
          index_label: Schema.optionalKey(
            Schema.String.annotate({ description: 'Index label for index column.' }),
          ),
          null_values: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                "[CSV and Excel only] A list of strings that should be treated as null. Examples: '' for empty strings, 'None', 'N/A', Warning: Hive database supports only a single value",
            }),
          ),
          rows_to_read: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
                ),
              ),
            ).annotate({
              description:
                '[CSV and Excel only] Number of rows to read from the file. If None, reads all rows.',
            }),
          ),
          schema: Schema.optionalKey(
            Schema.String.annotate({ description: 'The schema to upload the data file to.' }),
          ),
          sheet_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Excel only]] Strings used for sheet names (default is the first sheet).',
            }),
          ),
          skip_blank_lines: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: '[CSV only] Skip blank lines in the CSV file.' }),
          ),
          skip_initial_space: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: '[CSV only] Skip spaces after delimiter.' }),
          ),
          skip_rows: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: '[CSV and Excel only] Number of rows to skip at start of file.',
              }),
          ),
          table_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({ description: 'The name of the table to be created/appended' }),
          type: Schema.Literals(['csv', 'excel', 'columnar']).annotate({
            description: 'File type to upload',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/database/:pk/validate_sql/',
    describeRoute({
      description: 'Validates that arbitrary SQL is acceptable for the given database.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(ValidateSQLResponseSchema).annotate({
                        description: 'A List of SQL errors found on the statement',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Validation result',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Validate arbitrary SQL',
      tags: ['Database'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ValidateSQLRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/',
    describeRoute({
      description:
        'Gets a list of datasets, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(DatasetRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of datasets',
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DatasetRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dataset added',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new dataset',
      tags: ['Datasets'],
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dataset bulk delete',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Bulk delete datasets (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistincResponseSchemaSchema)),
            },
          },
          description: 'Distinct field data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get distinct values from field data',
      tags: ['Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/duplicate',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DatasetDuplicateSchemaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dataset duplicated',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Duplicate a dataset',
      tags: ['Datasets'],
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetDuplicateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/export/',
    describeRoute({
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Dataset export',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Download multiple datasets as YAML files',
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/get_or_create/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        table_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The ID of the table',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Retrieve a table by name, or create it if it does not exist',
      tags: ['Datasets'],
    }),
    validator('json', Schema.toStandardSchemaV1(GetOrCreateDatasetSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dataset import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Import dataset(s) with associated databases',
      tags: ['Datasets'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encrypted_extra_secrets: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
            }),
          ),
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP or YAML)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'overwrite existing datasets?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_private_key_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
            }),
          ),
          ssh_tunnel_private_keys: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
            }),
          ),
          sync_columns: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'sync columns?' }),
          ),
          sync_metrics: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'sync metrics?' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/related_objects/',
    describeRoute({
      description:
        'Aggregates the charts built on any of the requested datasets and the dashboards that depend on them, through those charts or through a native filter or display control targeting a dataset. Each chart and dashboard is listed once even if it depends on several of the datasets. Requested datasets the user cannot see are ignored; the response is 404 only when none of them are visible.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetRelatedObjectsResponseSchema)),
            },
          },
          description: 'Query result',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get charts and dashboards associated to multiple datasets',
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dataset/warm_up_cache',
    describeRoute({
      description:
        'Warms up the cache for the table. Note for slices a force refresh occurs. In terms of the `extra_filters` these can be obtained from records in the JSON encoded `logs.json` column associated with the `explore` action.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetCacheWarmUpResponseSchemaSchema)),
            },
          },
          description: "Each chart's warmup status",
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Warm up the cache for each chart powered by the given table',
      tags: ['Datasets'],
    }),
    validator('json', Schema.toStandardSchemaV1(DatasetCacheWarmUpRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:id_or_uuid',
    describeRoute({
      description: 'Get a dataset by ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    result: Schema.optionalKey(DatasetRestApiGetSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dataset object has been returned.',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a dataset',
      tags: ['Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_uuid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_rendered_sql: Schema.optionalKey(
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
  .get(
    '/api/v1/dataset/:id_or_uuid/related_objects',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetRelatedObjectsResponseSchema)),
            },
          },
          description: 'Query result',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get charts and dashboards count associated to a dataset',
      tags: ['Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dataset/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    new_transaction_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Continuum transaction_id of the live row after this update. When this differs from ``old_transaction_id`` the update produced a new version row (regardless of whether ``new_version`` changed).',
                      }),
                    ),
                    new_version: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          '0-based version_number of the newly-live row after this update. Can equal ``old_version`` when no versioned column changed, or when retention pruning dropped an older closed row in the same commit.',
                      }),
                    ),
                    new_version_uuid: Schema.optionalKey(
                      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                        description:
                          'Deterministic version_uuid of the live row after this update. Null when version capture is disabled.',
                      }),
                    ),
                    old_transaction_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'Continuum transaction_id of the live row before this update. Stable across retention pruning.',
                      }),
                    ),
                    old_version: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          '0-based version_number of the live row before this update (null if the dataset had no prior history). Matches the ``version_number`` field of the list versions endpoint. Unstable under retention pruning — see ``old_transaction_id`` for a stable identifier.',
                      }),
                    ),
                    old_version_uuid: Schema.optionalKey(
                      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                        description:
                          'Deterministic version_uuid of the live row before this update. Null when version capture is disabled or the dataset has no version rows yet.',
                      }),
                    ),
                    result: Schema.optionalKey(DatasetRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Dataset changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description:
            "A concurrent save on this dataset won a database lock race, so this conditional request could not be applied. The client's ``If-Match`` token is NOT proven stale: unlike a 412, the correct action is to retry the SAME request (with backoff; a few attempts, then surface the conflict) rather than refetch the entity for a new token.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description:
            "The dataset changed since the version identified by the request's ``If-Match`` header; the update was not applied. The token is stale: refetch the entity to pick up the current version before retrying — retrying the same request unchanged will fail again (contrast the retryable 409 above).",
        },
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a dataset',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override_columns: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dataset delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary:
        'Delete a dataset (soft delete, recoverable via restore, when the SOFT_DELETE feature flag is enabled; permanent otherwise)',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk/column/:column_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Column deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a dataset column',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          column_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:pk/drill_info/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Dataset drill info',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get dataset drill info',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/dataset/:pk/metric/:metric_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Metric deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a dataset metric',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          metric_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:pk/partition_mapping/preview/',
    describeRoute({
      description:
        'Evaluate a partition value transform at sample values and return the predicate that would be appended to queries. The predicate is built by the same code the query path uses, so the preview cannot drift from what a chart emits. Parse and denylist checks run before anything reaches the engine, so an unparseable transform costs no query.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        data_validation: Schema.optionalKey(
                          Schema.Struct({
                            checked_rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            examples: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  source_value: Schema.optionalKey(Schema.String),
                                  stored_key: Schema.optionalKey(Schema.String),
                                  transformed_value: Schema.optionalKey(
                                    Schema.NullOr(Schema.String),
                                  ),
                                }),
                              ),
                            ),
                            inconclusive_keys: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description:
                                  'Partition keys whose rows could not be read, present when the status is inconclusive.',
                              }),
                            ),
                            message: Schema.optionalKey(Schema.String),
                            mismatch_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            partitions_checked: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            partitions_requested: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            skipped_rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            status: Schema.optionalKey(
                              Schema.Literals([
                                'not_checked',
                                'matched',
                                'mismatch',
                                'inconclusive',
                                'refused',
                              ]),
                            ),
                          }),
                        ),
                        emitted_predicate: Schema.optionalKey(Schema.String),
                        error: Schema.optionalKey(Schema.String),
                        reason: Schema.optionalKey(
                          Schema.Literals([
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
                          ]).annotate({
                            description:
                              'Why predicate evaluation was declined. Absent on evaluation success. The editor branches on this to decide how to present the failure.',
                          }),
                        ),
                        sample_input: Schema.optionalKey(Schema.String),
                        valid: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Expression/predicate evaluation succeeded; not a guarantee of partition correspondence.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Preview result',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Too many preview requests for this dataset',
        },
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Preview a partition filter mapping',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PartitionMappingPreviewSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/dataset/:pk/refresh',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dataset delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Refresh and update columns of a dataset',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/activity/',
    describeRoute({
      description:
        "A dataset's own edits only. Datasets have no transitive layer in V2 — chart and dashboard edits that touch this dataset do NOT appear here. ``?include=self`` and ``?include=all`` return the dataset's own edits; ``?include=related`` returns an empty stream (a dataset has no related entities to fan out to).",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActivityResponseSchema)),
            },
          },
          description: 'Activity stream ordered newest-first',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get a dataset's activity stream",
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include: Schema.Literals(['self', 'related', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          q: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    result: Schema.optionalKey(Schema.Array(VersionListItemSchemaSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Version history ordered by oldest first',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Return the version history for a dataset',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid_str: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/',
    describeRoute({
      description:
        "Returns the dataset's scalar fields plus reconstructed ``columns`` and ``metrics`` lists as they were at the target version. Does not modify live state.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        _version: Schema.optionalKey(VersionListItemSchemaSchema),
                      }).annotate({
                        description:
                          "The dataset's scalar fields at the target version (entity-specific keys), plus `columns` / `metrics` as they were at that version, plus a `_version` block with the version-level metadata.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Snapshot of the dataset at the target version',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Read-only snapshot of the dataset at a given version',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid_str/versions/:version_uuid_str/restore',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dataset was restored',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Revert a dataset to an earlier version (non-destructive)',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid_str: Schema.String.check(Schema.isUUID()),
          version_uuid_str: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid/purge',
    describeRoute({
      description:
        'Irreversibly remove an archived dataset and its dependents. Limited to owners and admins (same audience as restore).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dataset permanently deleted',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    impact: DatasetPurgeImpactSchemaSchema,
                    message: Schema.String,
                    reason: Schema.Literal('purge_impact_changed'),
                  }),
                ),
              ),
            },
          },
          description: 'Dataset dependency impact changed',
        },
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Permanently delete a soft-deleted dataset',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetPurgeRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dataset/:uuid/purge-impact',
    describeRoute({
      description:
        'Report the charts and dashboards that depend on an archived dataset, with an impact token that must be echoed back on the purge request. Limited to owners and admins (same audience as restore).',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetPurgeImpactSchemaSchema)),
            },
          },
          description: 'Dependency impact of purging the dataset',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Preview the dependency impact of purging an archived dataset',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dataset/:uuid/restore',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Dataset restored',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Restore a soft-deleted dataset',
      tags: ['Datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/datasource/',
    describeRoute({
      responses: {
        '200': { description: 'Combined list of datasets and semantic views' },
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List datasets and semantic views combined',
      tags: ['Datasources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Datasource metadata plus a capabilities block',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get datasource metadata and capabilities',
      tags: ['Datasources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/datasource/:datasource_type/:datasource_id/column/:column_name/values/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([
                          Schema.String,
                          Schema.Number.check(Schema.isInt()),
                          Schema.Number,
                          Schema.Boolean,
                          Schema.Struct({}),
                        ]),
                      ),
                    ),
                    suggestions_status: Schema.optionalKey(
                      Schema.Literal('unavailable_versioned_view').annotate({
                        description:
                          'Selection provenance is missing or stale for this versioned semantic view; reselect fields or enter values manually.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A List of distinct values for the column',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'Unexpected error, or the analytics database refused or dropped the connection (the response then carries a typed `errors` list). Deliberately not 502/503/504, which SupersetClient retries.',
        },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get possible values for a datasource column',
      tags: ['Datasources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          column_name: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          semantic_selection_version: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/compatible',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        compatible_dimensions: Schema.optionalKey(Schema.Array(Schema.String)),
                        compatible_metrics: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Compatible metrics and dimensions',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get compatible metrics and dimensions',
      tags: ['Datasources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_dimensions: Schema.optionalKey(Schema.Array(Schema.String)),
          selected_metrics: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/query',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
                ),
              ),
            },
            'application/vnd.apache.arrow.stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Query result',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Query a datasource by its semantic definitions',
      tags: ['Datasources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasourceQuerySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/datasource/:datasource_type/:datasource_id/validate_expression/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          end_column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          line_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          message: Schema.optionalKey(Schema.String),
                          start_column: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ).annotate({ description: 'Empty array for success, errors for failure' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Validation result',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Validate a SQL expression against a datasource',
      tags: ['Datasources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasource_type: Schema.String,
          datasource_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clause: Schema.optionalKey(
            Schema.Literals(['WHERE', 'HAVING']).annotate({
              description: 'SQL clause type for filter expressions',
            }),
          ),
          expression: Schema.String.annotate({ description: 'The SQL expression to validate' }),
          expression_type: Schema.Literals(['column', 'metric', 'where', 'having'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('where')))
            .annotate({ description: 'The type of SQL expression' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/embedded_dashboard/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(EmbeddedDashboardResponseSchemaSchema),
                  }),
                ),
              ),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Result contains the embedded dashboard configuration',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a report schedule log',
      tags: ['Embedded Dashboard'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uiConfig: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          show_filters: Schema.optionalKey(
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
          expand_filters: Schema.optionalKey(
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
          native_filters_key: Schema.optionalKey(Schema.String),
          permalink_key: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/',
    describeRoute({
      description:
        'Assembles Explore related information (form_data, slice, dataset) in a single endpoint.<br/><br/> The information can be assembled from:<br/> - The cache using a form_data_key<br/> - The metadata database using a permalink_key<br/> - Build from scratch using dataset or slice identifiers.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExploreContextSchemaSchema)),
            },
          },
          description: 'Returns the initial context.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Assemble Explore related information in a single endpoint',
      tags: ['Explore'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          form_data_key: Schema.optionalKey(Schema.String),
          permalink_key: Schema.optionalKey(Schema.String),
          slice_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          datasource_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          datasource_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/explore/form_data',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The key to retrieve the form_data.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The form_data was stored successfully.',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new form_data',
      tags: ['Explore Form Data'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tab_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FormDataPostSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/form_data/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    form_data: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The stored form_data' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the stored form_data.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a form_data',
      tags: ['Explore Form Data'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/explore/form_data/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The key to retrieve the form_data.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The form_data was stored successfully.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update an existing form_data',
      tags: ['Explore Form Data'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tab_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FormDataPutSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/explore/form_data/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The result of the operation' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Deleted the stored form_data.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a form_data',
      tags: ['Explore Form Data'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tab_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/explore/permalink',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The key to retrieve the permanent link data.',
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'permanent link.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The permanent link was stored successfully.',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new permanent link',
      tags: ['Explore Permanent Link'],
    }),
    validator('json', Schema.toStandardSchemaV1(ExplorePermalinkStateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/explore/permalink/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    state: Schema.optionalKey(
                      Schema.Struct({}).annotate({ description: 'The stored state' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the stored form_data.',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Get chart's permanent link state",
      tags: ['Explore Permanent Link'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/',
    describeRoute({
      description:
        'Gets a list of logs, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(LogRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of logs',
      tags: ['LogRestApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/log/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    result: Schema.optionalKey(LogRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['LogRestApi'],
    }),
    validator('json', Schema.toStandardSchemaV1(LogRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/recent_activity/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecentActivityResponseSchemaSchema)),
            },
          },
          description: 'A List of recent activity objects',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get recent activity data for a user',
      tags: ['LogRestApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(LogRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a log detail information',
      tags: ['LogRestApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me/',
    describeRoute({
      description:
        'Gets the user object corresponding to the agent making the request, or returns a 401 error if the user is unauthenticated.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(UserResponseSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'The current user',
        },
        '401': _401Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the user object',
      tags: ['Current User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/me/',
    describeRoute({
      description: "Updates the current user's first name, last name, or password.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(UserResponseSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'User updated successfully',
        },
        '400': _400Response,
        '401': _401Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update the current user',
      tags: ['Current User'],
    }),
    validator('json', Schema.toStandardSchemaV1(CurrentUserPutSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me/api_key_scopes/',
    describeRoute({
      description:
        "Lists the ``superset:<resource>:<action>`` API-key scopes the current user is allowed to put on a new API key, i.e. the subset of the scope catalog that does not exceed the user's own permissions. Returns a 401 error if the user is unauthenticated.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
            },
          },
          description: 'The allowed scopes',
        },
        '401': _401Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the self-issuable API-key scopes',
      tags: ['Current User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me/roles/',
    describeRoute({
      description:
        'Gets the user roles corresponding to the agent making the request, or returns a 401 error if the user is unauthenticated.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(UserResponseSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'The current user',
        },
        '401': _401Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the user roles',
      tags: ['Current User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/menu/',
    describeRoute({
      description:
        'Get the menu data structure. Returns a forest like structure with the menu the user has access to',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          childs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          icon: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Icon name to show for this menu item',
                            }),
                          ),
                          label: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Pretty name for the menu item',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The internal menu item name, maps to permission_name',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The URL for the menu item' }),
                          ),
                        }),
                      ).annotate({ description: 'Menu items in a forest like data structure' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Get menu data',
        },
        '401': _401Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Menu'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/query/',
    describeRoute({
      description:
        'Gets a list of queries, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(QueryRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of queries',
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/query/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistincResponseSchemaSchema)),
            },
          },
          description: 'Distinct field data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get distinct values from field data',
      tags: ['Queries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/query/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Queries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/query/stop',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Query stopped',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': {
          description:
            'Query already finished or target transaction committed; includes the recorded query\\n',
        },
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Manually stop a query with client_id',
      tags: ['Queries'],
    }),
    validator('json', Schema.toStandardSchemaV1(StopQuerySchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/query/updated_since',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(QueryRestApiGetSchema).annotate({
                        description: 'A List of queries that changed after last_updated_ms',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Queries list',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of queries that changed after last_updated_ms',
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/query/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(QueryRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get query detail information',
      tags: ['Queries'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/',
    describeRoute({
      description:
        'Gets a list of report schedules, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(ReportScheduleRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of report schedules',
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/report/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ReportScheduleRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Report schedule added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a report schedule',
      tags: ['Report Schedules'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReportScheduleRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/report/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Report Schedule bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete report schedules',
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/configuration/',
    describeRoute({
      description:
        'Returns the values in effect for every setting: the stored value when an admin saved one, otherwise the legacy application config or feature flag fallback.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    default_executor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Fixed default execution account, visible only to admins.',
                      }),
                    ),
                    result: Schema.optionalKey(ReportConfigurationSchemaSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Alerts & Reports configuration',
        },
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the global Alerts & Reports configuration',
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/report/configuration/',
    describeRoute({
      description:
        'Admin only. Absent fields keep their value and ``null`` clears a field without restoring its legacy fallback. Recipient restrictions and minimum intervals are validated against existing alerts/reports. When any conflicts, the configuration is not saved and the impacted schedules are returned.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(ReportConfigurationSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'Configuration updated',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    impacted_schedules: Schema.optionalKey(
                      Schema.Array(ReportConfigImpactedSchemaSchema),
                    ),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Existing schedules conflict with the configuration',
        },
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update the global Alerts & Reports configuration',
      tags: ['Report Schedules'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReportConfigurationSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Report Schedules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/slack_channels/',
    describeRoute({
      description: 'Get slack channels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Slack channels',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get slack channels',
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/report/subscribe',
    describeRoute({
      description:
        "Creates a report schedule locked to the authenticated user's email. ``creation_method`` is derived server-side from the payload (chart → charts, dashboard → dashboards). ``recipients`` are not accepted and are always set to the requesting user's email address.",
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ReportScheduleRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Report schedule subscription created',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Subscribe to a chart or dashboard report',
      tags: ['Report Schedules'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReportScheduleRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/teams_destinations/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          available: Schema.optionalKey(Schema.Boolean),
                          key: Schema.optionalKey(Schema.String),
                          label: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Approved destinations and installation availability',
        },
        '401': _401Response,
        '403': _403Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List approved Teams alert destinations',
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(ReportScheduleRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a report schedule',
      tags: ['Report Schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/report/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ReportScheduleRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Report Schedule changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a report schedule',
      tags: ['Report Schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReportScheduleRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/report/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a report schedule',
      tags: ['Report Schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/report/:pk/execute',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    execution_id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UUID to track the execution status' }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Success message' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Report schedule execution started',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
        '503': { description: 'Celery backend not configured' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Execute a report schedule immediately',
      tags: ['Report Schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/:pk/log/',
    describeRoute({
      description:
        'Gets a list of report schedule logs, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of log ids' }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(ReportExecutionLogRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from logs',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of report schedule logs',
      tags: ['Report Schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/report/:pk/log/:log_id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The log id' })),
                    result: Schema.optionalKey(ReportExecutionLogRestApiGetSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item log',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a report schedule log',
      tags: ['Report Schedules'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          log_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rowlevelsecurity/',
    describeRoute({
      description:
        'Gets a list of RLS, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(RLSRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of RLS',
      tags: ['Row Level Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rowlevelsecurity/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(RLSRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'RLS Rule added',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new RLS rule',
      tags: ['Row Level Security'],
    }),
    validator('json', Schema.toStandardSchemaV1(RLSRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/rowlevelsecurity/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'RLS Rule bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete RLS rules',
      tags: ['Row Level Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rowlevelsecurity/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Row Level Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rowlevelsecurity/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Row Level Security'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rowlevelsecurity/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(RLSRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get an RLS',
      tags: ['Row Level Security'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/rowlevelsecurity/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(RLSRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Rule changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update an RLS rule',
      tags: ['Row Level Security'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RLSRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/rowlevelsecurity/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete an RLS',
      tags: ['Row Level Security'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/',
    describeRoute({
      description:
        'Gets a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(SavedQueryRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of saved queries',
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/saved_query/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    result: Schema.optionalKey(SavedQueryRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a saved query',
      tags: ['Queries'],
    }),
    validator('json', Schema.toStandardSchemaV1(SavedQueryRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/saved_query/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Saved queries bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete saved queries',
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistincResponseSchemaSchema)),
            },
          },
          description: 'Distinct field data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get distinct values from field data',
      tags: ['Queries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/export/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A zip file with saved query(ies) and database(s) as YAML',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Download multiple saved queries as YAML files',
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/saved_query/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Saved Query import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Import saved queries with associated databases',
      tags: ['Queries'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encrypted_extra_secrets: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of sensitive values for masked_encrypted_extra fields of featured databases. Keys are file paths (e.g., "databases/db.yaml") and values are JSON objects mapping JSONPath expressions to secrets.',
            }),
          ),
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'overwrite existing saved queries?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each featured database in the ZIP file. If the ZIP includes a database config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the password should be provided in the following format: `{"databases/MyDatabase.yaml": "my_password"}`.',
            }),
          ),
          ssh_tunnel_private_key_passwords: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_key_passwords for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key_password"}`.',
            }),
          ),
          ssh_tunnel_private_keys: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON map of private_keys for each ssh_tunnel associated to a featured database in the ZIP file. If the ZIP includes a ssh_tunnel config in the path `databases/MyDatabase.yaml`, the private_key should be provided in the following format: `{"databases/MyDatabase.yaml": "my_private_key"}`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Queries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/saved_query/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(SavedQueryRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a saved query',
      tags: ['Queries'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/saved_query/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(SavedQueryRestApiPutSchema) }),
                ),
              ),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a saved query',
      tags: ['Queries'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SavedQueryRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/saved_query/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a saved query',
      tags: ['Queries'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/csrf_token/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Result contains the CSRF token',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the CSRF token',
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/groups/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(SupersetGroupApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/groups/',
    describeRoute({
      responses: {
        '201': { description: 'Group created' },
        '400': { description: 'Bad request' },
        '500': { description: 'Server error' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/groups/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/groups/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(SupersetGroupApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/groups/:pk',
    describeRoute({
      responses: {
        '200': { description: 'Group updated' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/groups/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/guest_token/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ token: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Result contains the guest token',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a guest token',
      tags: ['Security'],
    }),
    validator('json', Schema.toStandardSchemaV1(GuestTokenCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/login',
    describeRoute({
      description: 'Authenticate and get a JWT access and refresh token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.optionalKey(Schema.String),
                    refresh_token: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Authentication Successful',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      tags: ['Security'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The password for authentication',
              jsonSchemaExamples: ['complex-password'],
            }),
          ),
          provider: Schema.optionalKey(
            Schema.Literals(['db', 'ldap']).annotate({
              description: 'Choose an authentication provider',
              jsonSchemaExamples: ['db'],
            }),
          ),
          refresh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true a refresh token is provided also',
              jsonSchemaExamples: [true],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username for authentication',
              jsonSchemaExamples: ['admin'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/password_recovery/',
    describeRoute({
      description:
        'Emails a single-use password reset link if the address belongs to an active account with a local password. The response is the same whether or not it does.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Request accepted',
        },
        '400': _400Response,
        '404': _404Response,
        '429': { description: 'Too many requests' },
      },
      security: [],
      summary: 'Request a password reset link',
      tags: ['Security'],
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordRecoveryRequestSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/password_recovery/reset/',
    describeRoute({
      description:
        "Consumes the single-use token from a password reset link and sets the account's new password. Every existing browser session for the account is signed out.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Password reset',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description:
            'The new password was rejected (``message.password``) or the token is invalid, expired or already used (``message.token``)',
        },
        '404': _404Response,
        '429': { description: 'Too many requests' },
      },
      security: [],
      summary: 'Reset a password with a recovery token',
      tags: ['Security'],
    }),
    validator('json', Schema.toStandardSchemaV1(PasswordRecoveryResetSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/permissions-resources/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(SupersetPermissionViewMenuApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions on Resources (View Menus)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/permissions-resources/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    result: Schema.optionalKey(SupersetPermissionViewMenuApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions on Resources (View Menus)'],
    }),
    validator('json', Schema.toStandardSchemaV1(SupersetPermissionViewMenuApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/permissions-resources/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions on Resources (View Menus)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/permissions-resources/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(SupersetPermissionViewMenuApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions on Resources (View Menus)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/permissions-resources/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(SupersetPermissionViewMenuApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions on Resources (View Menus)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SupersetPermissionViewMenuApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/permissions-resources/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions on Resources (View Menus)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/permissions/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(PermissionApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/permissions/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/permissions/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(PermissionApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Permissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/refresh',
    describeRoute({
      description: 'Use the refresh token to get a new JWT access token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.optionalKey(
                      Schema.String.annotate({ description: 'A new refreshed access token' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Refresh Successful',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt_refresh: [] }],
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/resources/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(ViewMenuApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Resources (View Menus)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/resources/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    result: Schema.optionalKey(ViewMenuApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Resources (View Menus)'],
    }),
    validator('json', Schema.toStandardSchemaV1(ViewMenuApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/resources/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Resources (View Menus)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/resources/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(ViewMenuApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Resources (View Menus)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/resources/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(ViewMenuApiPutSchema) }),
                ),
              ),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Resources (View Menus)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ViewMenuApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/resources/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Resources (View Menus)'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(SupersetRoleApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/roles/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    result: Schema.optionalKey(SupersetRoleApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator('json', Schema.toStandardSchemaV1(SupersetRoleApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/search/',
    describeRoute({
      description: 'Fetch a paginated list of roles with user and permission IDs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RolesResponseSchemaSchema)),
            },
          },
          description: 'Successfully retrieved roles',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Bad request (invalid input)',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List roles',
      tags: ['Security Roles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.Struct({
            filters: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Struct({
                      col: Schema.optionalKey(
                        Schema.Literals(['user_ids', 'permission_ids', 'name']),
                      ),
                      value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
              ),
            ),
            order_column: Schema.Literals(['id', 'name']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('id')),
            ),
            order_direction: Schema.Literals(['asc', 'desc']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('asc')),
            ),
            page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
            page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(SupersetRoleApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(SupersetRoleApiPutSchema) }),
                ),
              ),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SupersetRoleApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/roles/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:role_id/groups',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(RoleGroupPutSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'Role groups updated',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleGroupPutSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/roles/:role_id/permissions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(RolePermissionPostSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'Permissions added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RolePermissionPostSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/roles/:role_id/permissions/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Array(RolePermissionListSchemaSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'List of permissions',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/roles/:role_id/users',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(RoleUserPutSchemaSchema) }),
                ),
              ),
            },
          },
          description: 'Role users updated',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Roles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleUserPutSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/subject/',
    describeRoute({
      description:
        'Gets a list of Subjects, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(SubjectRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of Subjects',
      tags: ['Security Subjects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/subject/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Security Subjects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/subject/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(SubjectRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a Subject',
      tags: ['Security Subjects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/user_registrations/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(UserRegistrationsRestAPIGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['UserRegistrationsRestAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/user_registrations/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['UserRegistrationsRestAPI'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/user_registrations/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(UserRegistrationsRestAPIGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['UserRegistrationsRestAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/user_registrations/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['UserRegistrationsRestAPI'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/users/',
    describeRoute({
      description: 'Get a list of models',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(SupersetUserApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/security/users/',
    describeRoute({
      responses: {
        '201': { description: 'User created' },
        '400': { description: 'Bad request' },
        '500': { description: 'Server error' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/users/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/security/users/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(SupersetUserApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/security/users/:pk',
    describeRoute({
      responses: {
        '200': { description: 'User updated' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/users/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/security/users/:pk/sessions',
    describeRoute({
      responses: {
        '200': { description: 'Sessions terminated' },
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Security Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/semantic_layer/',
    describeRoute({
      responses: { '200': { description: 'A list of semantic layers' }, '401': _401Response },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List all semantic layers',
      tags: ['Semantic Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/',
    describeRoute({
      responses: {
        '201': { description: 'Semantic layer created' },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a semantic layer',
      tags: ['Semantic Layers'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          configuration: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/semantic_layer/connections/',
    describeRoute({
      responses: {
        '200': { description: 'Combined list of databases and semantic layers' },
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List databases and semantic layers combined',
      tags: ['Semantic Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/schema/configuration',
    describeRoute({
      responses: {
        '200': { description: 'Configuration JSON Schema' },
        '400': _400Response,
        '401': _401Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get configuration schema for a semantic layer type',
      tags: ['Semantic Layers'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration: Schema.optionalKey(Schema.Struct({})),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/semantic_layer/types',
    describeRoute({
      responses: { '200': { description: 'A list of semantic layer types' }, '401': _401Response },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List available semantic layer types',
      tags: ['Semantic Layers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/semantic_layer/:uuid',
    describeRoute({
      responses: {
        '200': { description: 'A semantic layer' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a semantic layer by UUID',
      tags: ['Semantic Layers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/semantic_layer/:uuid',
    describeRoute({
      responses: {
        '200': { description: 'Semantic layer updated' },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a semantic layer',
      tags: ['Semantic Layers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          configuration: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/semantic_layer/:uuid',
    describeRoute({
      responses: {
        '200': { description: 'Semantic layer deleted' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    archived_count: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Archived dependents are named only to users who could restore them from Recently Archived; the others are included in inaccessible_count. The counts overlap and must not be added together.',
                    }),
                    dependents: Schema.Array(
                      Schema.Struct({
                        archived: Schema.Boolean,
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        type: Schema.Literals(['chart', 'dashboard', 'alert', 'report']),
                      }),
                    ).check(Schema.isMaxLength(20)),
                    inaccessible_count: Schema.Number.check(Schema.isInt()),
                    message: Schema.String,
                    total: Schema.Number.check(Schema.isInt()),
                  }),
                ),
              ),
            },
          },
          description: 'Semantic layer has dependent assets',
        },
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a semantic layer',
      tags: ['Semantic Layers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/clear_cache',
    describeRoute({
      responses: {
        '200': { description: 'Cache cleared; reload to fetch metadata' },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: "Clear a semantic layer's cache",
      tags: ['Semantic Layers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/schema/runtime',
    describeRoute({
      responses: {
        '200': { description: 'Runtime JSON Schema' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get runtime schema for a semantic layer',
      tags: ['Semantic Layers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ runtime_data: Schema.optionalKey(Schema.Struct({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_layer/:uuid/views',
    describeRoute({
      responses: {
        '200': { description: 'Available views' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List available views from a semantic layer',
      tags: ['Semantic Layers'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ runtime_data: Schema.optionalKey(Schema.Struct({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/semantic_view/',
    describeRoute({
      responses: {
        '201': { description: 'Semantic views created' },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create semantic views',
      tags: ['SemanticViewRestApi'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          views: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cache_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                configuration: Schema.optionalKey(Schema.Struct({})),
                description: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                semantic_layer_uuid: Schema.optionalKey(Schema.String),
              }),
            ).annotate({
              description:
                'At most SEMANTIC_VIEW_BULK_CREATE_MAX_VIEWS views. Views not validated within SEMANTIC_VIEW_BULK_CREATE_TIMEOUT seconds are reported with error_type TIMEOUT.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/semantic_view/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Semantic views deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    archived_count: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Archived dependents are named only to users who could restore them from Recently Archived; the others are included in inaccessible_count. The counts overlap and must not be added together.',
                    }),
                    blocked_view_ids: Schema.optionalKey(
                      Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                        description:
                          'The selected views that have dependents. Nothing is deleted; the others can be deleted in a new request.',
                      }),
                    ),
                    blocked_views: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          archived_count: Schema.Number.check(Schema.isInt()),
                          dependents: Schema.Array(
                            Schema.Struct({
                              archived: Schema.Boolean,
                              id: Schema.Number.check(Schema.isInt()),
                              name: Schema.String,
                              type: Schema.Literals(['chart', 'dashboard', 'alert', 'report']),
                            }),
                          ).check(Schema.isMaxLength(20)),
                          id: Schema.Number.check(Schema.isInt()),
                          inaccessible_count: Schema.Number.check(Schema.isInt()),
                          total: Schema.Number.check(Schema.isInt()),
                        }),
                      ).annotate({
                        description: 'Caller-visible dependency details for each blocked view.',
                      }),
                    ),
                    dependents: Schema.Array(
                      Schema.Struct({
                        archived: Schema.Boolean,
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        type: Schema.Literals(['chart', 'dashboard', 'alert', 'report']),
                      }),
                    ).check(Schema.isMaxLength(20)),
                    inaccessible_count: Schema.Number.check(Schema.isInt()),
                    message: Schema.String,
                    total: Schema.Number.check(Schema.isInt()),
                  }),
                ),
              ),
            },
          },
          description: 'A semantic view has dependent assets',
        },
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete semantic views',
      tags: ['SemanticViewRestApi'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/semantic_view/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(SemanticViewRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Semantic view changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a semantic view',
      tags: ['SemanticViewRestApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SemanticViewRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/semantic_view/:pk',
    describeRoute({
      responses: {
        '200': { description: 'Semantic view deleted' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    archived_count: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Archived dependents are named only to users who could restore them from Recently Archived; the others are included in inaccessible_count. The counts overlap and must not be added together.',
                    }),
                    dependents: Schema.Array(
                      Schema.Struct({
                        archived: Schema.Boolean,
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        type: Schema.Literals(['chart', 'dashboard', 'alert', 'report']),
                      }),
                    ).check(Schema.isMaxLength(20)),
                    inaccessible_count: Schema.Number.check(Schema.isInt()),
                    message: Schema.String,
                    total: Schema.Number.check(Schema.isInt()),
                  }),
                ),
              ),
            },
          },
          description: 'Semantic view has dependent assets',
        },
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a semantic view',
      tags: ['SemanticViewRestApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/semantic_view/:pk/structure',
    describeRoute({
      responses: {
        '200': { description: 'Semantic view structure' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get semantic view structure',
      tags: ['SemanticViewRestApi'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sqllab/',
    describeRoute({
      description:
        "Assembles SQLLab bootstrap data (active_tab, databases, queries, tab_state_ids) in a single endpoint. The data can be assembled from the current user's id.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SQLLabBootstrapSchemaSchema)),
            },
          },
          description: 'Returns the initial bootstrap data for SqlLab',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the bootstrap data for SqlLab page',
      tags: ['SQL Lab'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/estimate/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Query estimation result',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Estimate the SQL query execution cost',
      tags: ['SQL Lab'],
    }),
    validator('json', Schema.toStandardSchemaV1(EstimateQueryCostSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/execute/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryExecutionResponseSchemaSchema)),
            },
          },
          description: 'Query execution result',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryExecutionResponseSchemaSchema)),
            },
          },
          description: 'Query execution result, query still running',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Execute a SQL query',
      tags: ['SQL Lab'],
    }),
    validator('json', Schema.toStandardSchemaV1(ExecutePayloadSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sqllab/export/:client_id/',
    describeRoute({
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'SQL query results',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Export the SQL query results to a CSV',
      tags: ['SQL Lab'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/export_streaming/',
    describeRoute({
      responses: {
        '200': {
          content: { 'text/csv': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Streaming CSV export',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Export SQL query results to CSV with streaming',
      tags: ['SQL Lab'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The SQL query result identifier' }),
          ),
          expected_rows: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: 'Optional expected row count for progress tracking' }),
          ),
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional filename for the export' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/format_sql/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Format SQL result',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Format SQL code',
      tags: ['SQL Lab'],
    }),
    validator('json', Schema.toStandardSchemaV1(FormatQueryPayloadSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/sqllab/permalink',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    key: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The key to retrieve the permanent link data.',
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'permanent link.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The permanent link was stored successfully.',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a new permanent link',
      tags: ['SQL Lab Permanent Link'],
    }),
    validator('json', Schema.toStandardSchemaV1(ExplorePermalinkStateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sqllab/permalink/:key',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    state: Schema.optionalKey(
                      Schema.Struct({}).annotate({ description: 'The stored state' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the stored form_data.',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get permanent link state for SQLLab editor.',
      tags: ['SQL Lab Permanent Link'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/sqllab/results/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryExecutionResponseSchemaSchema)),
            },
          },
          description: 'SQL query execution result',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '410': _410Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the result of a SQL query execution',
      tags: ['SQL Lab'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/',
    describeRoute({
      description:
        'Get a list of tags, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(TagRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of tags',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/',
    describeRoute({
      description: 'Create a new Tag',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(TagRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Tag added',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a tag',
      tags: ['Tags'],
    }),
    validator('json', Schema.toStandardSchemaV1(TagRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/',
    describeRoute({
      description: 'Bulk deletes tags. This will remove all tagged objects with this tag.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Deletes multiple Tags',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete tags',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about tag API endpoints',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/bulk_create',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagPostBulkResponseSchemaSchema)),
            },
          },
          description: 'Bulk created tags and tagged objects',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk create tags and tagged objects',
      tags: ['Tags'],
    }),
    validator('json', Schema.toStandardSchemaV1(TagPostBulkSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/favorite_status/',
    describeRoute({
      description: 'Get favorited tags for current user',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema)),
            },
          },
          description: 'None',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/get_objects/',
    describeRoute({
      description: 'Get all objects associated with a tag. If tagIds is set, tags will be ignored.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(TaggedObjectEntityResponseSchemaSchema),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List of tagged objects associated with a Tag',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get all objects associated with a tag',
      tags: ['Tags'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/:object_type/:object_id/',
    describeRoute({
      description: 'Adds tags to an object. Creates new tags if they do not already exist.',
      responses: {
        '201': { description: 'Tag added' },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Add tags to an object',
      tags: ['Tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          object_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'list of tag names to add to object',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:object_type/:object_id/:tag/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Chart delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a tagged object',
      tags: ['Tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String,
          object_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          object_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(TagRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a tag detail information',
      tags: ['Tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tag/:pk',
    describeRoute({
      description: 'Changes a Tag.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(TagRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Tag changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:pk',
    describeRoute({
      description: 'Delete a Tag by id. This will remove all tagged objects with this tag.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Tag deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a tag',
      tags: ['Tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag/:pk/favorites/',
    describeRoute({
      description: 'Marks the tag as favorite for the current user',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Tag added to favorites',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:pk/favorites/',
    describeRoute({
      description: 'Remove the tag from the user favorite list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Tag removed from favorites',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      tags: ['Tags'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/',
    describeRoute({
      description:
        'Gets a list of themes, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(ThemeRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of themes',
      tags: ['Themes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/theme/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ThemeRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Theme created',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a theme',
      tags: ['Themes'],
    }),
    validator('json', Schema.toStandardSchemaV1(ThemeRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/theme/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Themes bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Bulk delete themes',
      tags: ['Themes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Themes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/export/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Theme export',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Download multiple themes as YAML files',
      tags: ['Themes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/theme/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Theme imported',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Import themes from a ZIP file',
      tags: ['Themes'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formData: Schema.optionalKey(Schema.instanceOf(File)),
          overwrite: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Themes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/system',
    describeRoute({
      description:
        'Returns the same processed theme payload embedded in the page bootstrap: the resolved system default and dark themes, the default mode, and the UI theme administration flag. The client uses this to apply system theme changes live without a full page reload, keeping the result identical to what a reload would render.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        dark: Schema.optionalKey(Schema.Struct({})),
                        default: Schema.optionalKey(Schema.Struct({})),
                        defaultMode: Schema.optionalKey(Schema.String),
                        enableUiThemeAdministration: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Resolved system theme slice',
        },
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the resolved system default and dark themes',
      tags: ['Themes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/theme/unset_system_dark',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'System dark theme cleared',
        },
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Clear the system dark theme',
      tags: ['Themes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/theme/unset_system_default',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'System default theme cleared',
        },
        '401': _401Response,
        '403': _403Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Clear the system default theme',
      tags: ['Themes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/theme/:pk',
    describeRoute({
      description: 'Get an item model',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    result: Schema.optionalKey(ThemeRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a theme',
      tags: ['Themes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ThemeRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Theme updated',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a theme',
      tags: ['Themes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ThemeRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/theme/:pk',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Theme deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a theme',
      tags: ['Themes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk/set_system_dark',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    result: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Theme successfully set as system dark',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Set a theme as the system dark theme',
      tags: ['Themes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/theme/:pk/set_system_default',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    result: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Theme successfully set as system default',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Set a theme as the system default theme',
      tags: ['Themes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/user/:user_id/avatar.png',
    describeRoute({
      description:
        'Gets the avatar URL for the user with the given ID, or returns a 401 error if the user is unauthenticated.',
      responses: {
        '301': { description: "A redirect to the user's avatar URL" },
        '401': _401Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the user avatar',
      tags: ['User'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widget/',
    describeRoute({
      description:
        'Gets a list of saved widgets, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(WidgetRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a list of widgets',
      tags: ['Widgets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/widget/',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(WidgetRestApiGetSchema) }),
                ),
              ),
            },
          },
          description: 'Widget created, with its revision as the ETag',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Create a widget',
      tags: ['Widgets'],
    }),
    validator('json', Schema.toStandardSchemaV1(WidgetRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widget/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get metadata information about this API resource',
      tags: ['Widgets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widget/related/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get related fields data',
      tags: ['Widgets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widget/:widget_uuid',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(WidgetRestApiGetSchema) }),
                ),
              ),
            },
          },
          description: 'Widget detail, with its revision as the ETag',
        },
        '401': _401Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get a widget',
      tags: ['Widgets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ widget_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/widget/:widget_uuid',
    describeRoute({
      description:
        'Send the revision the change is based on in the If-Match header; a stale revision is rejected with 409 and the current revision.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(WidgetRestApiGetSchema) }),
                ),
              ),
            },
          },
          description: 'Widget updated, with its new revision as the ETag',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': { description: 'The widget was changed since the given revision' },
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Update a widget',
      tags: ['Widgets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ widget_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(WidgetRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/widget/:widget_uuid',
    describeRoute({
      responses: {
        '200': { description: 'Widget deleted' },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Delete a widget',
      tags: ['Widgets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ widget_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widgets/type/:widget_type/control-schema',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: 'Control JSON Schema',
        },
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the base control schema for a widget type',
      tags: ['Dashboard Controls (experimental)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ widget_type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/widgets/type/:widget_type/control-schema',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Struct({})),
                    warning: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Control JSON Schema, or a map of path to schema',
        },
        '400': _400Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Get the enriched control schema (or requested subtrees)',
      tags: ['Dashboard Controls (experimental)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ widget_type: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          control_values: Schema.optionalKey(Schema.Struct({})),
          paths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'When given, return a `{path: schema}` map of just these drill-in subtrees instead of the whole schema.',
            }),
          ),
          series: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/widgets/type/:widget_type/validate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        values: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Validation result',
        },
        '400': _400Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'Validate control values for a widget type',
      tags: ['Dashboard Controls (experimental)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ widget_type: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ control_values: Schema.optionalKey(Schema.Struct({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/widgets/types',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
                ),
              ),
            },
          },
          description: 'A list of widget types',
        },
        '401': _401Response,
      },
      security: [{ jwt: [] }, { api_key: [] }],
      summary: 'List widget types that have a schema-driven control panel',
      tags: ['Dashboard Controls (experimental)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
