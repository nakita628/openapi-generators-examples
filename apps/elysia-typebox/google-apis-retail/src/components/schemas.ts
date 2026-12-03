import { t } from 'elysia'

export const GoogleApiHttpBodySchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: t.Optional(
      t.String({ format: 'byte', description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      }),
    ),
  },
  {
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export const GoogleCloudRetailLoggingHttpRequestContextSchema = t.Object(
  {
    responseStatusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status code for the request.',
      }),
    ),
  },
  { description: 'HTTP request data that is related to a reported error.' },
)

export const GoogleCloudRetailLoggingSourceLocationSchema = t.Object(
  {
    functionName: t.Optional(
      t.String({
        description:
          'Human-readable name of a function or method. For example, "google.cloud.retail.v2.UserEventService.ImportUserEvents".',
      }),
    ),
  },
  {
    description:
      'Indicates a location in the source code of the service for which errors are reported.',
  },
)

export const GoogleCloudRetailLoggingErrorContextSchema = t.Object(
  {
    httpRequest: t.Optional(GoogleCloudRetailLoggingHttpRequestContextSchema),
    reportLocation: t.Optional(GoogleCloudRetailLoggingSourceLocationSchema),
  },
  { description: 'A description of the context in which an error occurred.' },
)

export const GoogleCloudRetailLoggingImportErrorContextSchema = t.Object(
  {
    catalogItem: t.Optional(
      t.String({
        description: 'The detailed content which caused the error on importing a catalog item.',
      }),
    ),
    gcsPath: t.Optional(
      t.String({
        description:
          'Cloud Storage file path of the import source. Can be set for batch operation error.',
      }),
    ),
    lineNumber: t.Optional(
      t.String({
        description:
          'Line number of the content in file. Should be empty for permission or batch operation error.',
      }),
    ),
    operationName: t.Optional(t.String({ description: 'The operation resource name of the LRO.' })),
    product: t.Optional(
      t.String({
        description: 'The detailed content which caused the error on importing a product.',
      }),
    ),
    userEvent: t.Optional(
      t.String({
        description: 'The detailed content which caused the error on importing a user event.',
      }),
    ),
  },
  {
    description:
      'The error payload that is populated on LRO import APIs, including "google.cloud.retail.v2.ProductService.ImportProducts" and "google.cloud.retail.v2.EventService.ImportUserEvents".',
  },
)

export const GoogleCloudRetailLoggingServiceContextSchema = t.Object(
  {
    service: t.Optional(
      t.String({
        description: 'An identifier of the service. For example, "retail.googleapis.com".',
      }),
    ),
  },
  { description: 'Describes a running service that sends errors.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudRetailLoggingErrorLogSchema = t.Object(
  {
    context: t.Optional(GoogleCloudRetailLoggingErrorContextSchema),
    importPayload: t.Optional(GoogleCloudRetailLoggingImportErrorContextSchema),
    message: t.Optional(t.String({ description: 'A message describing the error.' })),
    requestPayload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The API request payload, represented as a protocol buffer. Most API request types are supported. For example: "type.googleapis.com/google.cloud.retail.v2.ProductService.CreateProductRequest" "type.googleapis.com/google.cloud.retail.v2.UserEventService.WriteUserEventRequest"',
      }),
    ),
    responsePayload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported and no PII is included: "google.cloud.retail.v2.PredictionService.Predict" "google.cloud.retail.v2.UserEventService.WriteUserEvent" "google.cloud.retail.v2.UserEventService.CollectUserEvent"',
      }),
    ),
    serviceContext: t.Optional(GoogleCloudRetailLoggingServiceContextSchema),
    status: t.Optional(GoogleRpcStatusSchema),
  },
  {
    description:
      'An error log which is reported to the Error Reporting system. This proto a superset of google.devtools.clouderrorreporting.v1beta1.ReportedErrorEvent.',
  },
)

export const GoogleCloudRetailV2AddFulfillmentPlacesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2AddFulfillmentPlacesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2AddLocalInventoriesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  },
)

export const GoogleCloudRetailV2AddLocalInventoriesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  },
)

export const GoogleCloudRetailV2CreateModelMetadataSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  { description: 'Metadata associated with a create operation.' },
)

export const GoogleCloudRetailV2ImportCompletionDataResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  },
)

export const GoogleCloudRetailV2ImportErrorsConfigSchema = t.Object(
  {
    gcsPrefix: t.Optional(
      t.String({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  { description: 'Configuration of destination for Import related errors.' },
)

export const GoogleCloudRetailV2ImportMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    notificationPubsubTopic: t.Optional(
      t.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'Deprecated. This field is never set.' })),
    successCount: t.Optional(
      t.String({ description: 'Count of entries that were processed successfully.' }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2ImportProductsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2ImportErrorsConfigSchema),
  },
  {
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2UserEventImportSummarySchema = t.Object(
  {
    joinedEventsCount: t.Optional(
      t.String({
        description: 'Count of user events imported with complete existing catalog information.',
      }),
    ),
    unjoinedEventsCount: t.Optional(
      t.String({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      }),
    ),
  },
  {
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  },
)

export const GoogleCloudRetailV2ImportUserEventsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2ImportErrorsConfigSchema),
    importSummary: t.Optional(GoogleCloudRetailV2UserEventImportSummarySchema),
  },
  {
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2ModelServingConfigListSchema = t.Object(
  {
    servingConfigIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      }),
    ),
  },
  {
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  },
)

export const GoogleCloudRetailV2ModelSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      }),
    ),
    dataState: t.ReadonlyOptional(
      t.UnionEnum(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR'], {
        description:
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        readOnly: true,
        default: undefined,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      }),
    ),
    filteringOption: t.Optional(
      t.UnionEnum(
        [
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ],
        {
          description:
            'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
          default: undefined,
        },
      ),
    ),
    lastTuneTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      }),
    ),
    optimizationObjective: t.Optional(
      t.String({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    periodicTuningState: t.Optional(
      t.UnionEnum(
        [
          'PERIODIC_TUNING_STATE_UNSPECIFIED',
          'PERIODIC_TUNING_DISABLED',
          'ALL_TUNING_DISABLED',
          'PERIODIC_TUNING_ENABLED',
        ],
        {
          description:
            'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
          default: undefined,
        },
      ),
    ),
    servingConfigLists: t.ReadonlyOptional(
      t.Array(GoogleCloudRetailV2ModelServingConfigListSchema, {
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      }),
    ),
    servingState: t.ReadonlyOptional(
      t.UnionEnum(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED'], {
        description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    trainingState: t.Optional(
      t.UnionEnum(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING'], {
        description:
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        default: undefined,
      }),
    ),
    tuningOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  },
)

export const GoogleCloudRetailV2PurgeMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2PurgeUserEventsResponseSchema = t.Object(
  {
    purgedEventsCount: t.Optional(
      t.String({ description: 'The total count of events purged as a result of the operation.' }),
    ),
  },
  {
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export const GoogleCloudRetailV2RejoinUserEventsMetadataSchema = t.Object(
  {},
  { description: 'Metadata for `RejoinUserEvents` method.' },
)

export const GoogleCloudRetailV2RejoinUserEventsResponseSchema = t.Object(
  {
    rejoinedUserEventsCount: t.Optional(
      t.String({
        description: 'Number of user events that were joined with latest product catalog.',
      }),
    ),
  },
  { description: 'Response message for `RejoinUserEvents` method.' },
)

export const GoogleCloudRetailV2RemoveFulfillmentPlacesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2RemoveFulfillmentPlacesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2RemoveLocalInventoriesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  },
)

export const GoogleCloudRetailV2RemoveLocalInventoriesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  },
)

export const GoogleCloudRetailV2SetInventoryMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  },
)

export const GoogleCloudRetailV2SetInventoryResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  },
)

export const GoogleCloudRetailV2TuneModelMetadataSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  { description: 'Metadata associated with a tune operation.' },
)

export const GoogleCloudRetailV2TuneModelResponseSchema = t.Object(
  {},
  { description: 'Response associated with a tune operation.' },
)

export const GoogleCloudRetailV2alphaCatalogAttributeSchema = t.Object(
  {
    dynamicFacetableOption: t.Optional(
      t.UnionEnum(
        [
          'DYNAMIC_FACETABLE_OPTION_UNSPECIFIED',
          'DYNAMIC_FACETABLE_ENABLED',
          'DYNAMIC_FACETABLE_DISABLED',
        ],
        {
          description:
            'If DYNAMIC_FACETABLE_ENABLED, attribute values are available for dynamic facet. Could only be DYNAMIC_FACETABLE_DISABLED if CatalogAttribute.indexable_option is INDEXABLE_DISABLED. Otherwise, an INVALID_ARGUMENT error is returned. Must be specified, otherwise throws INVALID_FORMAT error.',
          default: undefined,
        },
      ),
    ),
    exactSearchableOption: t.Optional(
      t.UnionEnum(
        [
          'EXACT_SEARCHABLE_OPTION_UNSPECIFIED',
          'EXACT_SEARCHABLE_ENABLED',
          'EXACT_SEARCHABLE_DISABLED',
        ],
        {
          description:
            'If EXACT_SEARCHABLE_ENABLED, attribute values will be exact searchable. This property only applies to textual custom attributes and requires indexable set to enabled to enable exact-searchable. If unset, the server behavior defaults to EXACT_SEARCHABLE_DISABLED.',
          default: undefined,
        },
      ),
    ),
    inUse: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Indicates whether this attribute has been used by any products. `True` if at least one Product is using this attribute in Product.attributes. Otherwise, this field is `False`. CatalogAttribute can be pre-loaded by using CatalogService.AddCatalogAttribute, CatalogService.ImportCatalogAttributes, or CatalogService.UpdateAttributesConfig APIs. This field is `False` for pre-loaded CatalogAttributes. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request. After catalog changes, it takes about 10 minutes for this field to update.',
        readOnly: true,
      }),
    ),
    indexableOption: t.Optional(
      t.UnionEnum(['INDEXABLE_OPTION_UNSPECIFIED', 'INDEXABLE_ENABLED', 'INDEXABLE_DISABLED'], {
        description:
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if INDEXABLE_ENABLED attribute values are indexed so that it can be filtered, faceted, or boosted in SearchService.Search. Must be specified, otherwise throws INVALID_FORMAT error.',
        default: undefined,
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'Required. Attribute name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. To be indexable, the attribute name can contain only alpha-numeric characters and underscores. For example, an attribute named `attributes.abc_xyz` can be indexed, but an attribute named `attributes.abc-xyz` cannot be indexed. If the attribute key starts with `attributes.`, then the attribute is a custom attribute. Attributes such as `brands`, `patterns`, and `title` are built-in and called system attributes.',
      }),
    ),
    recommendationsFilteringOption: t.Optional(
      t.UnionEnum(
        [
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ],
        {
          description:
            'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if RECOMMENDATIONS_FILTERING_ENABLED, attribute values are filterable for recommendations. This option works for categorical features only, does not work for numerical features, inventory filtering.',
          default: undefined,
        },
      ),
    ),
    retrievableOption: t.Optional(
      t.UnionEnum(
        ['RETRIEVABLE_OPTION_UNSPECIFIED', 'RETRIEVABLE_ENABLED', 'RETRIEVABLE_DISABLED'],
        {
          description:
            'If RETRIEVABLE_ENABLED, attribute values are retrievable in the search results. If unset, the server behavior defaults to RETRIEVABLE_DISABLED.',
          default: undefined,
        },
      ),
    ),
    searchableOption: t.Optional(
      t.UnionEnum(['SEARCHABLE_OPTION_UNSPECIFIED', 'SEARCHABLE_ENABLED', 'SEARCHABLE_DISABLED'], {
        description:
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if SEARCHABLE_ENABLED, attribute values are searchable by text queries in SearchService.Search. If SEARCHABLE_ENABLED but attribute type is numerical, attribute values will not be searchable by text queries in SearchService.Search, as there are no text values associated to numerical attributes. Must be specified, otherwise throws INVALID_FORMAT error.',
        default: undefined,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['UNKNOWN', 'TEXTUAL', 'NUMERICAL'], {
        description:
          'Output only. The type of this attribute. This is derived from the attribute in Product.attributes.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Catalog level attribute config for an attribute. For example, if customers want to enable/disable facet for a specific attribute.',
  },
)

export const GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema = t.Object(
  { catalogAttribute: t.Optional(GoogleCloudRetailV2alphaCatalogAttributeSchema) },
  { description: 'Request for CatalogService.AddCatalogAttribute method.' },
)

export const GoogleCloudRetailV2alphaAddControlRequestSchema = t.Object(
  {
    controlId: t.Optional(
      t.String({
        description:
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config - if id is not found a NOT_FOUND error is returned.',
      }),
    ),
  },
  { description: 'Request for AddControl method.' },
)

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema = t.Object(
  {
    addTime: t.Optional(
      t.String({
        description:
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
      }),
    ),
    allowMissing: t.Optional(
      t.Boolean({
        description:
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    placeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery" to be added for this type. Duplicate IDs will be automatically ignored. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned. If the total number of place IDs exceeds 2000 for this type after adding, then the update will be rejected.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
      }),
    ),
  },
  { description: 'Request message for ProductService.AddFulfillmentPlaces method.' },
)

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2alphaAddLocalInventoriesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  },
)

export const GoogleCloudRetailV2alphaCustomAttributeSchema = t.Object(
  {
    indexable: t.Optional(
      t.Boolean({
        description:
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are indexed, so that they can be filtered, faceted or boosted in SearchService.Search. This field is ignored in a UserEvent. See SearchRequest.filter, SearchRequest.facet_specs and SearchRequest.boost_spec for more details.",
      }),
    ),
    numbers: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description:
          'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    searchable: t.Optional(
      t.Boolean({
        description:
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are searchable by text queries in SearchService.Search. This field is ignored in a UserEvent. Only set if type text is set. Otherwise, a INVALID_ARGUMENT error is returned.",
      }),
    ),
    text: t.Optional(
      t.Array(t.String(), {
        description:
          'The textual values of this custom attribute. For example, `["yellow", "green"]` when the key is "color". Empty string is not allowed. Otherwise, an INVALID_ARGUMENT error is returned. Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  { description: 'A custom attribute that is not explicitly modeled in Product.' },
)

export const GoogleCloudRetailV2alphaIntervalSchema = t.Object(
  {
    exclusiveMaximum: t.Optional(
      t.Number({ format: 'double', description: 'Exclusive upper bound.' }),
    ),
    exclusiveMinimum: t.Optional(
      t.Number({ format: 'double', description: 'Exclusive lower bound.' }),
    ),
    maximum: t.Optional(t.Number({ format: 'double', description: 'Inclusive upper bound.' })),
    minimum: t.Optional(t.Number({ format: 'double', description: 'Inclusive lower bound.' })),
  },
  { description: 'A floating point interval.' },
)

export const GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema = t.Object(
  {
    originalPrice: t.Optional(GoogleCloudRetailV2alphaIntervalSchema),
    price: t.Optional(GoogleCloudRetailV2alphaIntervalSchema),
  },
  {
    description:
      'The price range of all variant Product having the same Product.primary_product_id.',
  },
)

export const GoogleCloudRetailV2alphaPriceInfoSchema = t.Object(
  {
    cost: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The costs associated with the sale of a particular product. Used for gross profit reporting. * Profit = price - cost Google Merchant Center property [cost_of_goods_sold](https://support.google.com/merchants/answer/9017895).',
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        description:
          'The 3-letter currency code defined in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html). If this field is an unrecognizable currency code, an INVALID_ARGUMENT error is returned. The Product.Type.VARIANT Products with the same Product.primary_product_id must share the same currency_code. Otherwise, a FAILED_PRECONDITION error is returned.',
      }),
    ),
    originalPrice: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Price of the product without any discount. If zero, by default set to be the price. If set, original_price should be greater than or equal to price, otherwise an INVALID_ARGUMENT error is thrown.',
      }),
    ),
    price: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Price of the product. Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371). Schema.org property [Offer.price](https://schema.org/price).',
      }),
    ),
    priceEffectiveTime: t.Optional(
      t.String({
        description:
          'The timestamp when the price starts to be effective. This can be set as a future timestamp, and the price is only used for search after price_effective_time. If so, the original_price must be set and original_price is used before price_effective_time. Do not set if price is always effective because it will cause additional latency during search.',
      }),
    ),
    priceExpireTime: t.Optional(
      t.String({
        description:
          'The timestamp when the price stops to be effective. The price is used for search before price_expire_time. If this field is set, the original_price must be set and original_price is used after price_expire_time. Do not set if price is always effective because it will cause additional latency during search.',
      }),
    ),
    priceRange: t.ReadonlyOptional(GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema),
  },
  { description: 'The price information of a Product.' },
)

export const GoogleCloudRetailV2alphaLocalInventorySchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
        description:
          'Additional local inventory attributes, for example, store name, promotion tags, etc. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * At most 30 attributes are allowed. * The key must be a UTF-8 encoded string with a length limit of 32 characters. * The key must match the pattern: `a-zA-Z0-9*`. For example, key0LikeThis or KEY_1_LIKE_THIS. * The attribute values must be of the same type (text or number). * Only 1 value is allowed for each attribute. * For text values, the length limit is 256 UTF-8 characters. * The attribute does not support search. The `searchable` field should be unset or set to false. * The max summed total bytes of custom attribute keys and values per product is 5MiB.',
      }),
    ),
    fulfillmentTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Input only. Supported fulfillment types. Valid fulfillment type values include commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. All the elements must be distinct. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    placeId: t.Optional(
      t.String({ description: 'The place ID for the current set of inventory information.' }),
    ),
    priceInfo: t.Optional(GoogleCloudRetailV2alphaPriceInfoSchema),
  },
  { description: 'The inventory information at a place (e.g. a store) identified by a place ID.' },
)

export const GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema = t.Object(
  {
    addMask: t.Optional(
      t.String({
        description:
          'Indicates which inventory fields in the provided list of LocalInventory to update. The field is updated to the provided value. If a field is set while the place does not have a previous local inventory, the local inventory at that store is created. If a field is set while the value of that field is not provided, the original field value, if it exists, is deleted. If the mask is not set or set with empty paths, all inventory fields will be updated. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
      }),
    ),
    addTime: t.Optional(
      t.String({
        description:
          'The time when the inventory updates are issued. Used to prevent out-of-order updates on local inventory fields. If not provided, the internal system time will be used.',
      }),
    ),
    allowMissing: t.Optional(
      t.Boolean({
        description:
          'If set to true, and the Product is not found, the local inventory will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    localInventories: t.Optional(
      t.Array(GoogleCloudRetailV2alphaLocalInventorySchema, {
        description:
          'Required. A list of inventory information at difference places. Each place is identified by its place ID. At most 3000 inventories are allowed per request.',
      }),
    ),
  },
  { description: 'Request message for ProductService.AddLocalInventories method.' },
)

export const GoogleCloudRetailV2alphaAddLocalInventoriesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  },
)

export const GoogleCloudRetailV2alphaAttributesConfigSchema = t.Object(
  {
    attributeConfigLevel: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ATTRIBUTE_CONFIG_LEVEL_UNSPECIFIED',
          'PRODUCT_LEVEL_ATTRIBUTE_CONFIG',
          'CATALOG_LEVEL_ATTRIBUTE_CONFIG',
        ],
        {
          description: 'Output only. The AttributeConfigLevel used for this catalog.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    catalogAttributes: t.Optional(
      t.Record(t.String(), GoogleCloudRetailV2alphaCatalogAttributeSchema, {
        description:
          "Enable attribute(s) config at catalog level. For example, indexable, dynamic_facetable, or searchable for each attribute. The key is catalog attribute's name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. The maximum number of catalog attributes allowed in a request is 1000.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Immutable. The fully qualified resource name of the attribute config. Format: `projects/*/locations/*/catalogs/*/attributesConfig`',
      }),
    ),
  },
  { description: 'Catalog level attribute config.' },
)

export const GoogleCloudRetailV2alphaAudienceSchema = t.Object(
  {
    ageGroups: t.Optional(
      t.Array(t.String(), {
        description:
          'The age groups of the audience. Strongly encouraged to use the standard values: "newborn" (up to 3 months old), "infant" (3–12 months old), "toddler" (1–5 years old), "kids" (5–13 years old), "adult" (typically teens or older). At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [age_group](https://support.google.com/merchants/answer/6324463). Schema.org property [Product.audience.suggestedMinAge](https://schema.org/suggestedMinAge) and [Product.audience.suggestedMaxAge](https://schema.org/suggestedMaxAge).',
      }),
    ),
    genders: t.Optional(
      t.Array(t.String(), {
        description:
          'The genders of the audience. Strongly encouraged to use the standard values: "male", "female", "unisex". At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [gender](https://support.google.com/merchants/answer/6324479). Schema.org property [Product.audience.suggestedGender](https://schema.org/suggestedGender).',
      }),
    ),
  },
  { description: "An intended audience of the Product for whom it's sold." },
)

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema = t.Object(
  {
    attributeKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The attribute name keys of the CatalogAttributes to delete. A maximum of 1000 catalog attributes can be deleted in a batch.',
      }),
    ),
  },
  { description: 'Request for CatalogService.BatchRemoveCatalogAttributes method.' },
)

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema = t.Object(
  {
    deletedCatalogAttributes: t.Optional(
      t.Array(t.String(), {
        description:
          'Catalog attributes that were deleted. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted.',
      }),
    ),
    resetCatalogAttributes: t.Optional(
      t.Array(t.String(), {
        description:
          'Catalog attributes that were reset. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request.',
      }),
    ),
  },
  { description: 'Response of the CatalogService.BatchRemoveCatalogAttributes.' },
)

export const GoogleCloudRetailV2alphaBigQueryOutputResultSchema = t.Object(
  {
    datasetId: t.Optional(t.String({ description: 'The ID of a BigQuery Dataset.' })),
    tableId: t.Optional(t.String({ description: 'The ID of a BigQuery Table.' })),
  },
  { description: 'A BigQuery output result.' },
)

export const GoogleTypeDateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const GoogleCloudRetailV2alphaBigQuerySourceSchema = t.Object(
  {
    dataSchema: t.Optional(
      t.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: The schema is available here: https://support.google.com/analytics/answer/3437719. * `user_event_ga4`: The schema is available here: https://support.google.com/analytics/answer/7029846. Supported values for autocomplete imports: * `suggestions` (default): One JSON completion suggestion per line. * `denylist`: One JSON deny suggestion per line. * `allowlist`: One JSON allow suggestion per line.',
      }),
    ),
    datasetId: t.Optional(
      t.String({
        description:
          'Required. The BigQuery data set to copy the data from with a length limit of 1,024 characters.',
      }),
    ),
    gcsStagingDir: t.Optional(
      t.String({
        description:
          'Intermediate Cloud Storage directory used for the import with a length limit of 2,000 characters. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
      }),
    ),
    partitionDate: t.Optional(GoogleTypeDateSchema),
    projectId: t.Optional(
      t.String({
        description:
          'The project ID (can be project # or ID) that the BigQuery source is in with a length limit of 128 characters. If not specified, inherits the project ID from the parent request.',
      }),
    ),
    tableId: t.Optional(
      t.String({
        description:
          'Required. The BigQuery table to copy the data from with a length limit of 1,024 characters.',
      }),
    ),
  },
  { description: 'BigQuery source import data from.' },
)

export const GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema = t.Object(
  {
    primaryFeedId: t.Optional(t.String({ description: 'Merchant Center primary feed ID.' })),
    primaryFeedName: t.Optional(
      t.String({
        description:
          'Merchant Center primary feed name. The name is used for the display purposes only.',
      }),
    ),
  },
  { description: 'Merchant Center Feed filter criterion.' },
)

export const GoogleCloudRetailV2alphaMerchantCenterLinkSchema = t.Object(
  {
    branchId: t.Optional(
      t.String({
        description:
          "The branch ID (e.g. 0/1/2) within this catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch ID can only have one linked merchant center account ID.",
      }),
    ),
    destinations: t.Optional(
      t.Array(t.String(), {
        description:
          'String representing the destination to import for, all if left empty. List of possible values is given in [Included destination](https://support.google.com/merchants/answer/7501026). List of allowed string values: "Shopping_ads", "Buy_on_google_listings", "Display_ads", "Local_inventory _ads", "Free_listings", "Free_local_listings" NOTE: The string values are case sensitive.',
      }),
    ),
    feeds: t.Optional(
      t.Array(GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema, {
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty no language filtering will be performed. Example value: `en`.',
      }),
    ),
    merchantCenterAccountId: t.Optional(
      t.String({
        description:
          'Required. The linked [Merchant center account ID](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Region code of offers to accept. 2-letter Uppercase ISO 3166-1 alpha-2 code. List of values can be found [here](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry) under the `region` tag. If left blank no region filtering will be performed. Example value: `US`.',
      }),
    ),
  },
  {
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  },
)

export const GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema = t.Object(
  {
    links: t.Optional(
      t.Array(GoogleCloudRetailV2alphaMerchantCenterLinkSchema, {
        description: 'Links between Merchant Center accounts and branches.',
      }),
    ),
  },
  {
    description:
      'Configures Merchant Center linking. Links contained in the config will be used to sync data from a Merchant Center account to a Cloud Retail branch.',
  },
)

export const GoogleCloudRetailV2alphaProductLevelConfigSchema = t.Object(
  {
    ingestionProductType: t.Optional(
      t.String({
        description:
          'The type of Products allowed to be ingested into the catalog. Acceptable values are: * `primary` (default): You can ingest Products of all types. When ingesting a Product, its type will default to Product.Type.PRIMARY if unset. * `variant` (incompatible with Retail Search): You can only ingest Product.Type.VARIANT Products. This means Product.primary_product_id cannot be empty. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `variant` and merchant_center_product_id_field is `itemGroupId`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
      }),
    ),
    merchantCenterProductIdField: t.Optional(
      t.String({
        description:
          'Which field of [Merchant Center Product](/bigquery-transfer/docs/merchant-center-products-schema) should be imported as Product.id. Acceptable values are: * `offerId` (default): Import `offerId` as the product ID. * `itemGroupId`: Import `itemGroupId` as the product ID. Notice that Retail API will choose one item from the ones with the same `itemGroupId`, and use it to represent the item group. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `itemGroupId` and ingestion_product_type is `variant`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
      }),
    ),
  },
  {
    description:
      'Configures what level the product should be uploaded with regards to how users will be send events and how predictions will be made.',
  },
)

export const GoogleCloudRetailV2alphaCatalogSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Required. Immutable. The catalog display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    merchantCenterLinkingConfig: t.Optional(
      GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema,
    ),
    name: t.Optional(
      t.String({
        description: 'Required. Immutable. The fully qualified resource name of the catalog.',
      }),
    ),
    productLevelConfig: t.Optional(GoogleCloudRetailV2alphaProductLevelConfigSchema),
  },
  { description: 'The catalog configuration.' },
)

export const GoogleCloudRetailV2alphaColorInfoSchema = t.Object(
  {
    colorFamilies: t.Optional(
      t.Array(t.String(), {
        description:
          'The standard color families. Strongly recommended to use the following standard color groups: "Red", "Pink", "Orange", "Yellow", "Purple", "Green", "Cyan", "Blue", "Brown", "White", "Gray", "Black" and "Mixed". Normally it is expected to have only 1 color family. May consider using single "Mixed" instead of multiple values. A maximum of 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
      }),
    ),
    colors: t.Optional(
      t.Array(t.String(), {
        description:
          'The color display names, which may be different from standard color family names, such as the color aliases used in the website frontend. Normally it is expected to have only 1 color. May consider using single "Mixed" instead of multiple values. A maximum of 75 colors are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
      }),
    ),
  },
  { description: 'The color information of a Product.' },
)

export const GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema = t.Object(
  {
    suggestions: t.Optional(
      t.Array(t.String(), { description: 'The list of suggestions for the attribute.' }),
    ),
  },
  { description: 'Resource that represents attribute results.' },
)

export const GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'Number of items that have this facet value.' })),
    interval: t.Optional(GoogleCloudRetailV2alphaIntervalSchema),
    maxValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The maximum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
      }),
    ),
    minValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The minimum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
      }),
    ),
    value: t.Optional(
      t.String({
        description: 'Text value of a facet, such as "Black" for facet "colorFamilies".',
      }),
    ),
  },
  { description: 'A facet value which contains value names and their count.' },
)

export const GoogleCloudRetailV2alphaSearchResponseFacetSchema = t.Object(
  {
    dynamicFacet: t.Optional(
      t.Boolean({ description: 'Whether the facet is dynamically generated.' }),
    ),
    key: t.Optional(
      t.String({
        description:
          'The key for this facet. E.g., "colorFamilies" or "price" or "attributes.attr1".',
      }),
    ),
    values: t.Optional(
      t.Array(GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema, {
        description: 'The facet values for this field.',
      }),
    ),
  },
  { description: 'A facet result.' },
)

export const GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
        description:
          'Custom attributes for the suggestion term. * For "user-data", the attributes are additional custom attributes ingested through BigQuery. * For "cloud-retail", the attributes are product attributes generated by Cloud Retail. It requires UserEvent.product_details is imported properly.',
      }),
    ),
    facets: t.Optional(
      t.Array(GoogleCloudRetailV2alphaSearchResponseFacetSchema, {
        description:
          'Facet information for the suggestion term. Gives the number of items resulting from a search with this suggestion term for each facet. This is an experimental feature for limited customers. If you want to receive this facet information, reach out to the Retail support team.',
      }),
    ),
    suggestion: t.Optional(t.String({ description: 'The suggestion for the query.' })),
    totalProductCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Total number of products associated with a search with this suggestion. This is an experimental feature for limited customers. If you want to receive this product count information, reach out to the Retail support team.',
      }),
    ),
  },
  { description: 'Resource that represents completion results.' },
)

export const GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema = t.Object(
  { recentSearch: t.Optional(t.String({ description: 'The recent search query.' })) },
  { description: 'Recent search of this user.' },
)

export const GoogleCloudRetailV2alphaCompleteQueryResponseSchema = t.Object(
  {
    attributeResults: t.Optional(
      t.Record(t.String(), GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema, {
        description:
          'A map of matched attribute suggestions. This field is only available for "cloud-retail" dataset. Current supported keys: * `brands` * `categories`',
      }),
    ),
    attributionToken: t.Optional(
      t.String({
        description:
          'A unique complete token. This should be included in the UserEvent.completion_detail for search events resulting from this completion, which enables accurate attribution of complete model performance.',
      }),
    ),
    completionResults: t.Optional(
      t.Array(GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema, {
        description:
          'Results of the matching suggestions. The result list is ordered and the first result is top suggestion.',
      }),
    ),
    recentSearchResults: t.Optional(
      t.Array(GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema, {
        description:
          'Matched recent searches of this user. The maximum number of recent searches is 10. This field is a restricted feature. Contact Retail Search support team if you are interested in enabling it. This feature is only available when CompleteQueryRequest.visitor_id field is set and UserEvent is imported. The recent searches satisfy the follow rules: * They are ordered from latest to oldest. * They are matched with CompleteQueryRequest.query case insensitively. * They are transformed to lower case. * They are UTF-8 safe. Recent searches are deduplicated. More recent searches will be reserved when duplication happens.',
      }),
    ),
  },
  { description: 'Response of the autocomplete query.' },
)

export const GoogleCloudRetailV2alphaCompletionDataInputConfigSchema = t.Object(
  { bigQuerySource: t.Optional(GoogleCloudRetailV2alphaBigQuerySourceSchema) },
  { description: 'The input config source for completion data.' },
)

export const GoogleCloudRetailV2alphaCompletionConfigSchema = t.Object(
  {
    allowlistInputConfig: t.ReadonlyOptional(
      GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
    ),
    autoLearning: t.Optional(
      t.Boolean({
        description:
          'If set to true, the auto learning function is enabled. Auto learning uses user data to generate suggestions using ML techniques. Default value is false. Only after enabling auto learning can users use `cloud-retail` data in CompleteQueryRequest.',
      }),
    ),
    denylistInputConfig: t.ReadonlyOptional(
      GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
    ),
    lastAllowlistImportOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the LRO corresponding to the latest allowlist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      }),
    ),
    lastDenylistImportOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the LRO corresponding to the latest denylist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      }),
    ),
    lastSuggestionsImportOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the LRO corresponding to the latest suggestion terms list import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      }),
    ),
    matchingOrder: t.Optional(
      t.String({
        description:
          "Specifies the matching order for autocomplete suggestions, e.g., a query consisting of 'sh' with 'out-of-order' specified would suggest \"women's shoes\", whereas a query of 'red s' with 'exact-prefix' specified would suggest \"red shoes\". Currently supported values: * 'out-of-order' * 'exact-prefix' Default value: 'exact-prefix'.",
      }),
    ),
    maxSuggestions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of autocomplete suggestions returned per term. Default value is 20. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
      }),
    ),
    minPrefixLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum number of characters needed to be typed in order to get suggestions. Default value is 2. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Immutable. Fully qualified name `projects/*/locations/*/catalogs/*/completionConfig`',
      }),
    ),
    suggestionsInputConfig: t.ReadonlyOptional(
      GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
    ),
  },
  {
    description:
      "Catalog level autocomplete config for customers to customize autocomplete feature's settings.",
  },
)

export const GoogleCloudRetailV2alphaCompletionDetailSchema = t.Object(
  {
    completionAttributionToken: t.Optional(
      t.String({
        description: 'Completion attribution token in CompleteQueryResponse.attribution_token.',
      }),
    ),
    selectedPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'End user selected CompleteQueryResponse.CompletionResult.suggestion position, starting from 0.',
      }),
    ),
    selectedSuggestion: t.Optional(
      t.String({
        description: 'End user selected CompleteQueryResponse.CompletionResult.suggestion.',
      }),
    ),
  },
  {
    description:
      'Detailed completion information including completion attribution token and clicked completion info.',
  },
)

export const GoogleCloudRetailV2alphaConditionTimeRangeSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'End of time range. Range is inclusive.' })),
    startTime: t.Optional(t.String({ description: 'Start of time range. Range is inclusive.' })),
  },
  {
    description:
      'Used for time-dependent conditions. Example: Want to have rule applied for week long sale.',
  },
)

export const GoogleCloudRetailV2alphaConditionQueryTermSchema = t.Object(
  {
    fullMatch: t.Optional(
      t.Boolean({ description: 'Whether this is supposed to be a full or partial match.' }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The value of the term to match on. Value cannot be empty. Value can have at most 3 terms if specified as a partial match. Each space separated string is considered as one term. For example, "a b c" is 3 terms and allowed, but " a b c d" is 4 terms and not allowed for a partial match.',
      }),
    ),
  },
  { description: 'Query terms that we want to match on.' },
)

export const GoogleCloudRetailV2alphaConditionSchema = t.Object(
  {
    activeTimeRange: t.Optional(
      t.Array(GoogleCloudRetailV2alphaConditionTimeRangeSchema, {
        description:
          'Range of time(s) specifying when Condition is active. Condition true if any time range matches.',
      }),
    ),
    queryTerms: t.Optional(
      t.Array(GoogleCloudRetailV2alphaConditionQueryTermSchema, {
        description:
          'A list (up to 10 entries) of terms to match the query on. If not specified, match all queries. If many query terms are specified, the condition is matched if any of the terms is a match (i.e. using the OR operator).',
      }),
    ),
  },
  {
    description:
      "Metadata that is used to define a condition that triggers an action. A valid condition must specify at least one of 'query_terms' or 'products_filter'. If multiple fields are specified, the condition is met if all the fields are satisfied e.g. if a set of query terms and product_filter are set, then only items matching the product_filter for requests with a query matching the query terms wil get boosted.",
  },
)

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema = t.Object(
  {
    caseInsensitive: t.Optional(
      t.Boolean({
        description:
          'True to make facet keys case insensitive when getting faceting values with prefixes or contains; false otherwise.',
      }),
    ),
    contains: t.Optional(
      t.Array(t.String(), {
        description:
          'Only get facet values that contains the given strings. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "contains" to "Shoe", the "categories" facet will give only "Women > Shoe" and "Men > Shoe". Only supported on textual fields. Maximum is 10.',
      }),
    ),
    intervals: t.Optional(
      t.Array(GoogleCloudRetailV2alphaIntervalSchema, {
        description:
          'Set only if values should be bucketized into intervals. Must be set for facets with numerical values. Must not be set for facet with text values. Maximum number of intervals is 40. For all numerical facet keys that appear in the list of products from the catalog, the percentiles 0, 10, 30, 50, 70, 90 and 100 are computed from their distribution weekly. If the model assigns a high score to a numerical facet key and its intervals are not specified in the search request, these percentiles will become the bounds for its intervals and will be returned in the response. If the facet key intervals are specified in the request, then the specified intervals will be returned instead.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'Required. Supported textual and numerical facet keys in Product object, over which the facet values are computed. Facet key is case-sensitive. Allowed facet keys when FacetKey.query is not specified: * textual_field = * "brands" * "categories" * "genders" * "ageGroups" * "availability" * "colorFamilies" * "colors" * "sizes" * "materials" * "patterns" * "conditions" * "attributes.key" * "pickupInStore" * "shipToStore" * "sameDayDelivery" * "nextDayDelivery" * "customFulfillment1" * "customFulfillment2" * "customFulfillment3" * "customFulfillment4" * "customFulfillment5" * "inventory(place_id,attributes.key)" * numerical_field = * "price" * "discount" * "rating" * "ratingCount" * "attributes.key" * "inventory(place_id,price)" * "inventory(place_id,original_price)" * "inventory(place_id,attributes.key)"',
      }),
    ),
    orderBy: t.Optional(
      t.String({
        description:
          'The order in which SearchResponse.Facet.values are returned. Allowed values are: * "count desc", which means order by SearchResponse.Facet.values.count descending. * "value desc", which means order by SearchResponse.Facet.values.value descending. Only applies to textual facets. If not set, textual values are sorted in [natural order](https://en.wikipedia.org/wiki/Natural_sort_order); numerical intervals are sorted in the order given by FacetSpec.FacetKey.intervals; FulfillmentInfo.place_ids are sorted in the order given by FacetSpec.FacetKey.restricted_values.',
      }),
    ),
    prefixes: t.Optional(
      t.Array(t.String(), {
        description:
          'Only get facet values that start with the given string prefix. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "prefixes" to "Women", the "categories" facet will give only "Women > Shoe" and "Women > Dress". Only supported on textual fields. Maximum is 10.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'The query that is used to compute facet for the given facet key. When provided, it will override the default behavior of facet computation. The query syntax is the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Notice that there is no limitation on FacetKey.key when query is specified. In the response, SearchResponse.Facet.values.value will be always "1" and SearchResponse.Facet.values.count will be the number of results that match the query. For example, you can set a customized facet for "shipToStore", where FacetKey.key is "customizedShipToStore", and FacetKey.query is "availability: ANY(\\"IN_STOCK\\") AND shipToStore: ANY(\\"123\\")". Then the facet will count the products that are both in stock and ship to store "123".',
      }),
    ),
    restrictedValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Only get facet for the given restricted values. For example, when using "pickupInStore" as key and set restricted values to ["store123", "store456"], only facets for "store123" and "store456" are returned. Only supported on predefined textual fields, custom textual attributes and fulfillments. Maximum is 20. Must be set for the fulfillment facet keys: * pickupInStore * shipToStore * sameDayDelivery * nextDayDelivery * customFulfillment1 * customFulfillment2 * customFulfillment3 * customFulfillment4 * customFulfillment5',
      }),
    ),
    returnMinMax: t.Optional(
      t.Boolean({
        description:
          'Returns the min and max value for each numerical facet intervals. Ignored for textual facets.',
      }),
    ),
  },
  { description: 'Specifies how a facet is computed.' },
)

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema = t.Object(
  {
    enableDynamicPosition: t.Optional(
      t.Boolean({
        description:
          'Enables dynamic position for this facet. If set to true, the position of this facet among all facets in the response is determined by Google Retail Search. It will be ordered together with dynamic facets if dynamic facets is enabled. If set to false, the position of this facet in the response will be the same as in the request, and it will be ranked before the facets with dynamic position enable and all dynamic facets. For example, you may always want to have rating facet returned in the response, but it\'s not necessarily to always display the rating facet at the top. In that case, you can set enable_dynamic_position to true so that the position of rating facet in response will be determined by Google Retail Search. Another example, assuming you have the following facets in the request: * "rating", enable_dynamic_position = true * "price", enable_dynamic_position = false * "brands", enable_dynamic_position = false And also you have a dynamic facets enable, which will generate a facet \'gender\'. Then the final order of the facets in the response can be ("price", "brands", "rating", "gender") or ("price", "brands", "gender", "rating") depends on how Google Retail Search orders "gender" and "rating" facets. However, notice that "price" and "brands" will always be ranked at 1st and 2nd position since their enable_dynamic_position are false.',
      }),
    ),
    excludedFilterKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'List of keys to exclude when faceting. By default, FacetKey.key is not excluded from the filter unless it is listed in this field. Listing a facet key in this field allows its values to appear as facet results, even when they are filtered out of search results. Using this field does not affect what search results are returned. For example, suppose there are 100 products with the color facet "Red" and 200 products with the color facet "Blue". A query containing the filter "colorFamilies:ANY("Red")" and having "colorFamilies" as FacetKey.key would by default return only "Red" products in the search results, and also return "Red" with count 100 as the only color facet. Although there are also blue products available, "Blue" would not be shown as an available facet value. If "colorFamilies" is listed in "excludedFilterKeys", then the query returns the facet values "Red" with count 100 and "Blue" with count 200, because the "colorFamilies" key is now excluded from the filter. Because this field doesn\'t affect search results, the search results are still correctly filtered to return only "Red" products. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    facetKey: t.Optional(GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum of facet values that should be returned for this facet. If unspecified, defaults to 50. The maximum allowed value is 300. Values above 300 will be coerced to 300. If this field is negative, an INVALID_ARGUMENT is returned.',
      }),
    ),
  },
  { description: 'A facet specification to perform faceted search.' },
)

export const GoogleCloudRetailV2alphaRuleBoostActionSchema = t.Object(
  {
    boost: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Strength of the condition boost, which must be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
      }),
    ),
    productsFilter: t.Optional(
      t.String({
        description:
          'The filter can have a max size of 5000 characters. An expression which specifies which products to apply an action to. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
      }),
    ),
  },
  { description: 'A boost action to apply to results matching condition specified above.' },
)

export const GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema = t.Object(
  {
    doNotAssociateTerms: t.Optional(
      t.Array(t.String(), {
        description: 'Cannot contain duplicates or the query term. Can specify up to 100 terms.',
      }),
    ),
    queryTerms: t.Optional(
      t.Array(t.String(), {
        description:
          'Terms from the search query. Will not consider do_not_associate_terms for search if in search query. Can specify up to 100 terms.',
      }),
    ),
    terms: t.Optional(
      t.Array(t.String(), { description: 'Will be [deprecated = true] post migration;' }),
    ),
  },
  {
    description:
      'Prevents `query_term` from being associated with specified terms during search. Example: Don\'t associate "gShoe" and "cheap".',
  },
)

export const GoogleCloudRetailV2alphaRuleFilterActionSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'A filter to apply on the matching condition results. Supported features: * filter must be set. * Filter syntax is identical to SearchRequest.filter. See more details at the Retail Search [user guide](/retail/search/docs/filter-and-order#filter). * To filter products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
      }),
    ),
  },
  {
    description:
      "* Rule Condition: - No Condition.query_terms provided is a global match. - 1 or more Condition.query_terms provided are combined with OR operator. * Action Input: The request query and filter that are applied to the retrieved products, in addition to any filters already provided with the SearchRequest. The AND operator is used to combine the query's existing filters with the filter rule(s). NOTE: May result in 0 results when filters conflict. * Action Result: Filters the returned objects to be ONLY those that passed the filter.",
  },
)

export const GoogleCloudRetailV2alphaRuleIgnoreActionSchema = t.Object(
  {
    ignoreTerms: t.Optional(
      t.Array(t.String(), { description: 'Terms to ignore in the search query.' }),
    ),
  },
  {
    description:
      'Prevents a term in the query from being used in search. Example: Don\'t search for "shoddy".',
  },
)

export const GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema = t.Object(
  {
    onewayTerms: t.Optional(
      t.Array(t.String(), { description: 'Will be [deprecated = true] post migration;' }),
    ),
    queryTerms: t.Optional(
      t.Array(t.String(), {
        description:
          'Terms from the search query. Will treat synonyms as their synonyms. Not themselves synonyms of the synonyms. Can specify up to 100 terms.',
      }),
    ),
    synonyms: t.Optional(
      t.Array(t.String(), {
        description:
          'Defines a set of synonyms. Cannot contain duplicates. Can specify up to 100 synonyms.',
      }),
    ),
  },
  {
    description:
      'Maps a set of terms to a set of synonyms. Set of synonyms will be treated as synonyms of each query term only. `query_terms` will not be treated as synonyms of each other. Example: "sneakers" will use a synonym of "shoes". "shoes" will not use a synonym of "sneakers".',
  },
)

export const GoogleCloudRetailV2alphaRuleRedirectActionSchema = t.Object(
  {
    redirectUri: t.Optional(
      t.String({ description: 'URL must have length equal or less than 2000 characters.' }),
    ),
  },
  {
    description:
      'Redirects a shopper to a specific page. * Rule Condition: - Must specify Condition.query_terms. * Action Input: Request Query * Action Result: Redirects shopper to provided uri.',
  },
)

export const GoogleCloudRetailV2alphaRuleReplacementActionSchema = t.Object(
  {
    queryTerms: t.Optional(
      t.Array(t.String(), {
        description:
          'Terms from the search query. Will be replaced by replacement term. Can specify up to 100 terms.',
      }),
    ),
    replacementTerm: t.Optional(
      t.String({ description: 'Term that will be used for replacement.' }),
    ),
    term: t.Optional(t.String({ description: 'Will be [deprecated = true] post migration;' })),
  },
  {
    description:
      'Replaces a term in the query. Multiple replacement candidates can be specified. All `query_terms` will be replaced with the replacement term. Example: Replace "gShoe" with "google shoe".',
  },
)

export const GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema = t.Object(
  {
    synonyms: t.Optional(
      t.Array(t.String(), {
        description:
          'Defines a set of synonyms. Can specify up to 100 synonyms. Must specify at least 2 synonyms.',
      }),
    ),
  },
  {
    description:
      'Creates a set of terms that will be treated as synonyms of each other. Example: synonyms of "sneakers" and "shoes": * "sneakers" will use a synonym of "shoes". * "shoes" will use a synonym of "sneakers".',
  },
)

export const GoogleCloudRetailV2alphaRuleSchema = t.Object(
  {
    boostAction: t.Optional(GoogleCloudRetailV2alphaRuleBoostActionSchema),
    condition: t.Optional(GoogleCloudRetailV2alphaConditionSchema),
    doNotAssociateAction: t.Optional(GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema),
    filterAction: t.Optional(GoogleCloudRetailV2alphaRuleFilterActionSchema),
    ignoreAction: t.Optional(GoogleCloudRetailV2alphaRuleIgnoreActionSchema),
    onewaySynonymsAction: t.Optional(GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema),
    redirectAction: t.Optional(GoogleCloudRetailV2alphaRuleRedirectActionSchema),
    replacementAction: t.Optional(GoogleCloudRetailV2alphaRuleReplacementActionSchema),
    twowaySynonymsAction: t.Optional(GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema),
  },
  {
    description:
      'A rule is a condition-action pair * A condition defines when a rule is to be triggered. * An action specifies what occurs on that trigger. Currently rules only work for controls with SOLUTION_TYPE_SEARCH.',
  },
)

export const GoogleCloudRetailV2alphaControlSchema = t.Object(
  {
    associatedServingConfigIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.',
      }),
    ),
    facetSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema),
    name: t.Optional(
      t.String({
        description:
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`',
      }),
    ),
    rule: t.Optional(GoogleCloudRetailV2alphaRuleSchema),
    searchSolutionUseCase: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SEARCH_SOLUTION_USE_CASE_UNSPECIFIED',
            'SEARCH_SOLUTION_USE_CASE_SEARCH',
            'SEARCH_SOLUTION_USE_CASE_BROWSE',
          ],
          { default: undefined },
        ),
        {
          description:
            'Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.',
        },
      ),
    ),
    solutionTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          ['SOLUTION_TYPE_UNSPECIFIED', 'SOLUTION_TYPE_RECOMMENDATION', 'SOLUTION_TYPE_SEARCH'],
          { default: undefined },
        ),
        {
          description:
            'Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.',
        },
      ),
    ),
  },
  {
    description:
      'Configures dynamic metadata that can be linked to a ServingConfig and affect search or recommendation results at serving time.',
  },
)

export const GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  { description: 'Common metadata related to the progress of the operations.' },
)

export const GoogleCloudRetailV2alphaCreateModelMetadataSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  { description: 'Metadata associated with a create operation.' },
)

export const GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema = t.Object(
  {
    experimentServingConfig: t.Optional(
      t.String({
        description:
          'The fully qualified resource name of the serving config VariantArm.serving_config_id responsible for generating the search response. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
      }),
    ),
    originalServingConfig: t.Optional(
      t.String({
        description:
          'The fully qualified resource name of the original SearchRequest.placement in the search request prior to reassignment by experiment API. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
      }),
    ),
  },
  { description: 'Metadata for active serving config A/B tests.' },
)

export const GoogleCloudRetailV2alphaExperimentInfoSchema = t.Object(
  {
    experiment: t.Optional(
      t.String({
        description:
          'The fully qualified resource name of the experiment that provides the serving config under test, should an active experiment exist. For example: `projects/*/locations/global/catalogs/default_catalog/experiments/experiment_id`',
      }),
    ),
    servingConfigExperiment: t.Optional(
      GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema,
    ),
  },
  { description: 'Metadata for active A/B testing Experiments.' },
)

export const GoogleCloudRetailV2alphaExportErrorsConfigSchema = t.Object(
  {
    gcsPrefix: t.Optional(
      t.String({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  { description: 'Configuration of destination for Export related errors.' },
)

export const GoogleCloudRetailV2alphaExportMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    description:
      'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2alphaGcsOutputResultSchema = t.Object(
  { outputUri: t.Optional(t.String({ description: 'The uri of Gcs output' })) },
  { description: 'A Gcs output result.' },
)

export const GoogleCloudRetailV2alphaOutputResultSchema = t.Object(
  {
    bigqueryResult: t.Optional(
      t.Array(GoogleCloudRetailV2alphaBigQueryOutputResultSchema, {
        description: 'The BigQuery location where the result is stored.',
      }),
    ),
    gcsResult: t.Optional(
      t.Array(GoogleCloudRetailV2alphaGcsOutputResultSchema, {
        description: 'The Google Cloud Storage location where the result is stored.',
      }),
    ),
  },
  {
    description:
      'Output result that stores the information about where the exported data is stored.',
  },
)

export const GoogleCloudRetailV2alphaExportProductsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2alphaExportErrorsConfigSchema),
    outputResult: t.Optional(GoogleCloudRetailV2alphaOutputResultSchema),
  },
  {
    description:
      'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2alphaExportUserEventsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2alphaExportErrorsConfigSchema),
    outputResult: t.Optional(GoogleCloudRetailV2alphaOutputResultSchema),
  },
  {
    description:
      'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2alphaFulfillmentInfoSchema = t.Object(
  {
    placeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The IDs for this type, such as the store IDs for FulfillmentInfo.type.pickup-in-store or the region IDs for FulfillmentInfo.type.same-day-delivery. A maximum of 3000 values are allowed. Each value must be a string with a length limit of 30 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    description:
      'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods.',
  },
)

export const GoogleCloudRetailV2alphaGcsSourceSchema = t.Object(
  {
    dataSchema: t.Optional(
      t.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: Using https://support.google.com/analytics/answer/3437719. Supported values for control imports: * `control` (default): One JSON Control per line. Supported values for catalog attribute imports: * `catalog_attribute` (default): One CSV CatalogAttribute per line.',
      }),
    ),
    inputUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing product information](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
      }),
    ),
  },
  { description: 'Google Cloud Storage location for input content.' },
)

export const GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema = t.Object(
  {
    branch: t.Optional(
      t.String({
        description: 'Full resource name of the branch id currently set as default branch.',
      }),
    ),
    note: t.Optional(
      t.String({
        description:
          'This corresponds to SetDefaultBranchRequest.note field, when this branch was set as default.',
      }),
    ),
    setTime: t.Optional(t.String({ description: 'The time when this branch is set to default.' })),
  },
  { description: 'Response message of CatalogService.GetDefaultBranch.' },
)

export const GoogleCloudRetailV2alphaImageSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Height of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          'Required. URI of the image. This field must be a valid UTF-8 encoded URI with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Width of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    description:
      'Product image. Recommendations AI and Retail Search do not use product images to improve prediction and search results. However, product images can be returned in results, and are shown in prediction or search previews in the console.',
  },
)

export const GoogleCloudRetailV2alphaImportCompletionDataRequestSchema = t.Object(
  {
    inputConfig: t.Optional(GoogleCloudRetailV2alphaCompletionDataInputConfigSchema),
    notificationPubsubTopic: t.Optional(
      t.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  { description: 'Request message for ImportCompletionData methods.' },
)

export const GoogleCloudRetailV2alphaImportCompletionDataResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  },
)

export const GoogleCloudRetailV2alphaImportErrorsConfigSchema = t.Object(
  {
    gcsPrefix: t.Optional(
      t.String({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  { description: 'Configuration of destination for Import related errors.' },
)

export const GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema = t.Object(
  {
    sourceEventsCount: t.Optional(
      t.String({ description: 'Count of entries in the source user events BigQuery table.' }),
    ),
    transformedEventsCount: t.Optional(
      t.String({
        description:
          'Count of entries in the transformed user events BigQuery table, which could be different from the actually imported number of user events.',
      }),
    ),
  },
  { description: 'Metadata related to transform user events operation.' },
)

export const GoogleCloudRetailV2alphaImportMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    notificationPubsubTopic: t.Optional(
      t.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'Deprecated. This field is never set.' })),
    successCount: t.Optional(
      t.String({ description: 'Count of entries that were processed successfully.' }),
    ),
    transformedUserEventsMetadata: t.Optional(
      GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema,
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2alphaPromotionSchema = t.Object(
  {
    promotionId: t.Optional(
      t.String({
        description:
          'Promotion identifier, which is the final component of name. For example, this field is "free_gift", if name is `projects/*/locations/global/catalogs/default_catalog/promotions/free_gift`. The value must be a UTF-8 encoded string with a length limit of 128 characters, and match the pattern: `a-zA-Z*`. For example, id0LikeThis or ID_1_LIKE_THIS. Otherwise, an INVALID_ARGUMENT error is returned. Corresponds to Google Merchant Center property [promotion_id](https://support.google.com/merchants/answer/7050148).',
      }),
    ),
  },
  { description: 'Promotion specification.' },
)

export const GoogleCloudRetailV2alphaRatingSchema = t.Object(
  {
    averageRating: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The average rating of the Product. The rating is scaled at 1-5. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    ratingCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of ratings. This value is independent of the value of rating_histogram. This value must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    ratingHistogram: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'List of rating counts per rating value (index = rating - 1). The list is empty if there is no rating. If the list is non-empty, its size is always 5. Otherwise, an INVALID_ARGUMENT error is returned. For example, [41, 14, 13, 47, 303]. It means that the Product got 41 ratings with 1 star, 14 ratings with 2 star, and so on.',
      }),
    ),
  },
  { description: 'The rating of a Product.' },
)

export const GoogleCloudRetailV2alphaProductSchema = t.Recursive((Self) =>
  t.Object(
    {
      attributes: t.Optional(
        t.Record(t.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
          description:
            'Highly encouraged. Extra product attributes to be included. For example, for products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the attributes here. Features that can take on one of a limited number of possible values. Two types of features can be set are: Textual features. some examples would be the brand/maker of a product, or country of a customer. Numerical features. Some examples would be the height/weight of a product, or age of a customer. For example: `{ "vendor": {"text": ["vendor123", "vendor456"]}, "lengths_cm": {"numbers":[2.3, 15.4]}, "heights_cm": {"numbers":[8.1, 6.4]} }`. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * Max entries count: 200. * The key must be a UTF-8 encoded string with a length limit of 128 characters. * For indexable attribute, the key must match the pattern: `a-zA-Z0-9*`. For example, `key0LikeThis` or `KEY_1_LIKE_THIS`. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a non-empty UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed.',
        }),
      ),
      audience: t.Optional(GoogleCloudRetailV2alphaAudienceSchema),
      availability: t.Optional(
        t.UnionEnum(
          ['AVAILABILITY_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'PREORDER', 'BACKORDER'],
          {
            description:
              'The online availability of the Product. Default to Availability.IN_STOCK. Corresponding properties: Google Merchant Center property [availability](https://support.google.com/merchants/answer/6324448). Schema.org property [Offer.availability](https://schema.org/availability).',
            default: undefined,
          },
        ),
      ),
      availableQuantity: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The available quantity of the item.',
        }),
      ),
      availableTime: t.Optional(
        t.String({
          description:
            'The timestamp when this Product becomes available for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT.',
        }),
      ),
      brands: t.Optional(
        t.Array(t.String(), {
          description:
            'The brands of the product. A maximum of 30 brands are allowed. Each brand must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [brand](https://support.google.com/merchants/answer/6324351). Schema.org property [Product.brand](https://schema.org/brand).',
        }),
      ),
      categories: t.Optional(
        t.Array(t.String(), {
          description:
            'Product categories. This field is repeated for supporting one product belonging to several parallel categories. Strongly recommended using the full path for better search / recommendation quality. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categories": [ "Shoes & Accessories > Shoes", "Sports & Fitness > Athletic Clothing > Shoes" ] Must be set for Type.PRIMARY Product otherwise an INVALID_ARGUMENT error is returned. At most 250 values are allowed per Product. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property google_product_category. Schema.org property [Product.category] (https://schema.org/category). [mc_google_product_category]: https://support.google.com/merchants/answer/6324436',
        }),
      ),
      collectionMemberIds: t.Optional(
        t.Array(t.String(), {
          description:
            'The id of the collection members when type is Type.COLLECTION. Non-existent product ids are allowed. The type of the members must be either Type.PRIMARY or Type.VARIANT otherwise an INVALID_ARGUMENT error is thrown. Should not set it for other types. A maximum of 1000 values are allowed. Otherwise, an INVALID_ARGUMENT error is return.',
        }),
      ),
      colorInfo: t.Optional(GoogleCloudRetailV2alphaColorInfoSchema),
      conditions: t.Optional(
        t.Array(t.String(), {
          description:
            'The condition of the product. Strongly encouraged to use the standard values: "new", "refurbished", "used". A maximum of 1 value is allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [condition](https://support.google.com/merchants/answer/6324469). Schema.org property [Offer.itemCondition](https://schema.org/itemCondition).',
        }),
      ),
      description: t.Optional(
        t.String({
          description:
            'Product description. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [description](https://support.google.com/merchants/answer/6324468). Schema.org property [Product.description](https://schema.org/description).',
        }),
      ),
      expireTime: t.Optional(
        t.String({
          description:
            'The timestamp when this product becomes unavailable for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, the Product is not available for SearchService.Search after expire_time. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts. expire_time must be later than available_time and publish_time, otherwise an INVALID_ARGUMENT error is thrown. Corresponding properties: Google Merchant Center property [expiration_date](https://support.google.com/merchants/answer/6324499).',
        }),
      ),
      fulfillmentInfo: t.Optional(
        t.Array(GoogleCloudRetailV2alphaFulfillmentInfoSchema, {
          description:
            'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods. All the elements must have distinct FulfillmentInfo.type. Otherwise, an INVALID_ARGUMENT error is returned.',
        }),
      ),
      gtin: t.Optional(
        t.String({
          description:
            'The Global Trade Item Number (GTIN) of the product. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. This field must be a Unigram. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [gtin](https://support.google.com/merchants/answer/6324461). Schema.org property [Product.isbn](https://schema.org/isbn), [Product.gtin8](https://schema.org/gtin8), [Product.gtin12](https://schema.org/gtin12), [Product.gtin13](https://schema.org/gtin13), or [Product.gtin14](https://schema.org/gtin14). If the value is not a valid GTIN, an INVALID_ARGUMENT error is returned.',
        }),
      ),
      id: t.Optional(
        t.String({
          description:
            'Immutable. Product identifier, which is the final component of name. For example, this field is "id_1", if name is `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/id_1`. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [id](https://support.google.com/merchants/answer/6324405). Schema.org property [Product.sku](https://schema.org/sku).',
        }),
      ),
      images: t.Optional(
        t.Array(GoogleCloudRetailV2alphaImageSchema, {
          description:
            'Product images for the product. We highly recommend putting the main image first. A maximum of 300 images are allowed. Corresponding properties: Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
        }),
      ),
      languageCode: t.Optional(
        t.String({
          description:
            'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). For product prediction, this field is ignored and the model automatically detects the text language. The Product can include text in different languages, but duplicating Products to provide text in multiple languages can result in degraded model performance. For product search this field is in use. It defaults to "en-US" if unset.',
        }),
      ),
      localInventories: t.ReadonlyOptional(
        t.Array(GoogleCloudRetailV2alphaLocalInventorySchema, {
          description:
            'Output only. A list of local inventories specific to different places. This field can be managed by ProductService.AddLocalInventories and ProductService.RemoveLocalInventories APIs if fine-grained, high-volume updates are necessary.',
          readOnly: true,
        }),
      ),
      materials: t.Optional(
        t.Array(t.String(), {
          description:
            'The material of the product. For example, "leather", "wooden". A maximum of 20 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 200 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [material](https://support.google.com/merchants/answer/6324410). Schema.org property [Product.material](https://schema.org/material).',
        }),
      ),
      name: t.Optional(
        t.String({
          description:
            'Immutable. Full resource name of the product, such as `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/product_id`.',
        }),
      ),
      patterns: t.Optional(
        t.Array(t.String(), {
          description:
            'The pattern or graphic print of the product. For example, "striped", "polka dot", "paisley". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [pattern](https://support.google.com/merchants/answer/6324483). Schema.org property [Product.pattern](https://schema.org/pattern).',
        }),
      ),
      priceInfo: t.Optional(GoogleCloudRetailV2alphaPriceInfoSchema),
      primaryProductId: t.Optional(
        t.String({
          description:
            'Variant group identifier. Must be an id, with the same parent branch with this product. Otherwise, an error is thrown. For Type.PRIMARY Products, this field can only be empty or set to the same value as id. For VARIANT Products, this field cannot be empty. A maximum of 2,000 products are allowed to share the same Type.PRIMARY Product. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [item_group_id](https://support.google.com/merchants/answer/6324507). Schema.org property [Product.inProductGroupWithID](https://schema.org/inProductGroupWithID).',
        }),
      ),
      promotions: t.Optional(
        t.Array(GoogleCloudRetailV2alphaPromotionSchema, {
          description:
            'The promotions applied to the product. A maximum of 10 values are allowed per Product. Only Promotion.promotion_id will be used, other fields will be ignored if set.',
        }),
      ),
      publishTime: t.Optional(
        t.String({
          description:
            'The timestamp when the product is published by the retailer for the first time, which indicates the freshness of the products. Note that this field is different from available_time, given it purely describes product freshness regardless of when it is available on search and recommendation.',
        }),
      ),
      rating: t.Optional(GoogleCloudRetailV2alphaRatingSchema),
      retrievableFields: t.Optional(
        t.String({
          description:
            'Indicates which fields in the Products are returned in SearchResponse. Supported fields for all types: * audience * availability * brands * color_info * conditions * gtin * materials * name * patterns * price_info * rating * sizes * title * uri Supported fields only for Type.PRIMARY and Type.COLLECTION: * categories * description * images Supported fields only for Type.VARIANT: * Only the first image in images To mark attributes as retrievable, include paths of the form "attributes.key" where "key" is the key of a custom attribute, as specified in attributes. For Type.PRIMARY and Type.COLLECTION, the following fields are always returned in SearchResponse by default: * name For Type.VARIANT, the following fields are always returned in by default: * name * color_info The maximum number of paths is 30. Otherwise, an INVALID_ARGUMENT error is returned. Note: Returning more fields in SearchResponse can increase response payload size and serving latency. This field is deprecated. Use the retrievable site-wide control instead.',
        }),
      ),
      sizes: t.Optional(
        t.Array(t.String(), {
          description:
            'The size of the product. To represent different size systems or size types, consider using this format: [[[size_system:]size_type:]size_value]. For example, in "US:MENS:M", "US" represents size system; "MENS" represents size type; "M" represents size value. In "GIRLS:27", size system is empty; "GIRLS" represents size type; "27" represents size value. In "32 inches", both size system and size type are empty, while size value is "32 inches". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [size](https://support.google.com/merchants/answer/6324492), [size_type](https://support.google.com/merchants/answer/6324497), and [size_system](https://support.google.com/merchants/answer/6324502). Schema.org property [Product.size](https://schema.org/size).',
        }),
      ),
      tags: t.Optional(
        t.Array(t.String(), {
          description:
            'Custom tags associated with the product. At most 250 values are allowed per Product. This value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This tag can be used for filtering recommendation results by passing the tag as part of the PredictRequest.filter. Corresponding properties: Google Merchant Center property [custom_label_0–4](https://support.google.com/merchants/answer/6324473).',
        }),
      ),
      title: t.Optional(
        t.String({
          description:
            'Required. Product title. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [title](https://support.google.com/merchants/answer/6324415). Schema.org property [Product.name](https://schema.org/name).',
        }),
      ),
      ttl: t.Optional(
        t.String({
          description:
            'Input only. The TTL (time to live) of the product. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, it must be a non-negative value, and expire_time is set as current timestamp plus ttl. The derived expire_time is returned in the output and ttl is left blank when retrieving the Product. If it is set, the product is not available for SearchService.Search after current timestamp plus ttl. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['TYPE_UNSPECIFIED', 'PRIMARY', 'VARIANT', 'COLLECTION'], {
          description:
            'Immutable. The type of the product. Default to Catalog.product_level_config.ingestion_product_type if unset.',
          default: undefined,
        }),
      ),
      uri: t.Optional(
        t.String({
          description:
            'Canonical URL directly linking to the product detail page. It is strongly recommended to provide a valid uri for the product, otherwise the service performance could be significantly degraded. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [link](https://support.google.com/merchants/answer/6324416). Schema.org property [Offer.url](https://schema.org/url).',
        }),
      ),
      variants: t.ReadonlyOptional(
        t.Array(Self, {
          description:
            "Output only. Product variants grouped together on primary product which share similar product attributes. It's automatically grouped by primary_product_id for all the product variants. Only populated for Type.PRIMARY Products. Note: This field is OUTPUT_ONLY for ProductService.GetProduct. Do not set this field in API requests.",
          readOnly: true,
        }),
      ),
    },
    {
      description:
        'Product captures all metadata information of items to be recommended or searched.',
    },
  ),
)

export const GoogleCloudRetailV2alphaProductInlineSourceSchema = t.Object(
  {
    products: t.Optional(
      t.Array(GoogleCloudRetailV2alphaProductSchema, {
        description:
          'Required. A list of products to update/create. Each product must have a valid Product.id. Recommended max of 100 items.',
      }),
    ),
  },
  { description: 'The inline source for the input config for ImportProducts method.' },
)

export const GoogleCloudRetailV2alphaProductInputConfigSchema = t.Object(
  {
    bigQuerySource: t.Optional(GoogleCloudRetailV2alphaBigQuerySourceSchema),
    gcsSource: t.Optional(GoogleCloudRetailV2alphaGcsSourceSchema),
    productInlineSource: t.Optional(GoogleCloudRetailV2alphaProductInlineSourceSchema),
  },
  { description: 'The input config source for products.' },
)

export const GoogleCloudRetailV2alphaImportProductsRequestSchema = t.Object(
  {
    errorsConfig: t.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
    inputConfig: t.Optional(GoogleCloudRetailV2alphaProductInputConfigSchema),
    notificationPubsubTopic: t.Optional(
      t.String({
        description:
          'Full Pub/Sub topic name for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`. It has to be within the same project as ImportProductsRequest.parent. Make sure that `service-@gcp-sa-retail.iam.gserviceaccount.com` has the `pubsub.topics.publish` IAM permission on the topic.',
      }),
    ),
    reconciliationMode: t.Optional(
      t.UnionEnum(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL'], {
        description:
          'The mode of reconciliation between existing products and the products to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
        default: undefined,
      }),
    ),
    requestId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
    skipDefaultBranchProtection: t.Optional(
      t.Boolean({
        description:
          'If true, this performs the FULL import even if it would delete a large proportion of the products in the default branch, which could potentially cause outages if you have live predict/search traffic. Only supported when ImportProductsRequest.reconciliation_mode is set to `FULL`.',
      }),
    ),
    updateMask: t.Optional(
      t.String({
        description:
          'Indicates which fields in the provided imported `products` to update. If not set, all fields are updated.',
      }),
    ),
  },
  { description: 'Request message for Import methods.' },
)

export const GoogleCloudRetailV2alphaImportProductsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
  },
  {
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2alphaProductDetailSchema = t.Object(
  {
    product: t.Optional(GoogleCloudRetailV2alphaProductSchema),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `purchase-complete` event. Required for `add-to-cart` and `purchase-complete` event types.',
      }),
    ),
  },
  { description: 'Detailed product information associated with a user event.' },
)

export const GoogleCloudRetailV2alphaPurchaseTransactionSchema = t.Object(
  {
    cost: t.Optional(
      t.Number({
        format: 'float',
        description:
          'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = revenue - tax - cost',
      }),
    ),
    currencyCode: t.Optional(
      t.String({ description: 'Required. Currency code. Use three-character ISO-4217 code.' }),
    ),
    id: t.Optional(
      t.String({ description: 'The transaction ID with a length limit of 128 characters.' }),
    ),
    revenue: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Required. Total non-zero revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations.',
      }),
    ),
    tax: t.Optional(
      t.Number({ format: 'float', description: 'All the taxes associated with the transaction.' }),
    ),
  },
  { description: 'A transaction represents the entire purchase transaction.' },
)

export const GoogleCloudRetailV2alphaUserInfoSchema = t.Object(
  {
    directUserRequest: t.Optional(
      t.Boolean({
        description:
          'True if the request is made directly from the end user, in which case the ip_address and user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
      }),
    ),
    ipAddress: t.Optional(
      t.String({
        description:
          'The end user\'s IP address. This field is used to extract location information for personalization. This field must be either an IPv4 address (e.g. "104.133.9.80") or an IPv6 address (e.g. "2001:0db8:85a3:0000:0000:8a2e:0370:7334"). Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when: * setting SearchRequest.user_info. * using the JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
      }),
    ),
    userAgent: t.Optional(
      t.String({
        description:
          'User agent as included in the HTTP header. Required for getting SearchResponse.sponsored_results. The field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when using the client side event reporting with GTM or JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
      }),
    ),
    userId: t.Optional(
      t.String({
        description:
          "Highly recommended for logged-in users. Unique identifier for logged-in user, such as a user name. Don't set for anonymous users. Always use a hashed value for this ID. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.",
      }),
    ),
  },
  { description: 'Information of an end user.' },
)

export const GoogleCloudRetailV2alphaUserEventSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
        description:
          'Extra user event features to include in the recommendation model. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Retail API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
      }),
    ),
    attributionToken: t.Optional(
      t.String({
        description:
          "Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be a valid PredictResponse.attribution_token for user events that are the result of PredictionService.Predict. The value must be a valid SearchResponse.attribution_token for user events that are the result of SearchService.Search. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
      }),
    ),
    cartId: t.Optional(
      t.String({
        description:
          'The ID or name of the associated shopping cart. This ID is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `purchase-complete`, or `shopping-cart-page-view` events.',
      }),
    ),
    completionDetail: t.Optional(GoogleCloudRetailV2alphaCompletionDetailSchema),
    entity: t.Optional(
      t.String({
        description:
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. It is recommended to set this field to get better per-entity search, completion and prediction results.',
      }),
    ),
    eventTime: t.Optional(
      t.String({
        description:
          'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
      }),
    ),
    eventType: t.Optional(
      t.String({
        description:
          'Required. User event type. Allowed values are: * `add-to-cart`: Products being added to cart. * `category-page-view`: Special pages such as sale or promotion pages viewed. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed. * `promotion-offered`: Promotion is offered to a user. * `promotion-not-offered`: Promotion is not offered to a user. * `purchase-complete`: User finishing a purchase. * `search`: Product search. * `shopping-cart-page-view`: User viewing a shopping cart.',
      }),
    ),
    experimentIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Retail API, using different recommendation models).',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. See SearchRequest.filter for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    orderBy: t.Optional(
      t.String({
        description:
          'The order in which products are returned. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    pageCategories: t.Optional(
      t.Array(t.String(), {
        description:
          'The categories associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"]. Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    pageViewId: t.Optional(
      t.String({
        description:
          'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      }),
    ),
    productDetails: t.Optional(
      t.Array(GoogleCloudRetailV2alphaProductDetailSchema, {
        description:
          'The main product details related to the event. This field is optional except for the following event types: * `add-to-cart` * `detail-page-view` * `purchase-complete` In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different product_details is desired. The end user may have not finished browsing the whole page yet.',
      }),
    ),
    purchaseTransaction: t.Optional(GoogleCloudRetailV2alphaPurchaseTransactionSchema),
    referrerUri: t.Optional(
      t.String({
        description:
          'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      }),
    ),
    searchQuery: t.Optional(
      t.String({
        description:
          "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
      }),
    ),
    sessionId: t.Optional(
      t.String({
        description:
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the sesion_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add visitor_id as prefix.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
      }),
    ),
    userInfo: t.Optional(GoogleCloudRetailV2alphaUserInfoSchema),
    visitorId: t.Optional(
      t.String({
        description:
          "Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.",
      }),
    ),
  },
  {
    description:
      "UserEvent captures all metadata information Retail API needs to know about how end users interact with customers' website.",
  },
)

export const GoogleCloudRetailV2alphaUserEventInlineSourceSchema = t.Object(
  {
    userEvents: t.Optional(
      t.Array(GoogleCloudRetailV2alphaUserEventSchema, {
        description: 'Required. A list of user events to import. Recommended max of 10k items.',
      }),
    ),
  },
  { description: 'The inline source for the input config for ImportUserEvents method.' },
)

export const GoogleCloudRetailV2alphaUserEventInputConfigSchema = t.Object(
  {
    bigQuerySource: t.Optional(GoogleCloudRetailV2alphaBigQuerySourceSchema),
    gcsSource: t.Optional(GoogleCloudRetailV2alphaGcsSourceSchema),
    userEventInlineSource: t.Optional(GoogleCloudRetailV2alphaUserEventInlineSourceSchema),
  },
  { description: 'The input config source for user events.' },
)

export const GoogleCloudRetailV2alphaImportUserEventsRequestSchema = t.Object(
  {
    errorsConfig: t.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
    inputConfig: t.Optional(GoogleCloudRetailV2alphaUserEventInputConfigSchema),
  },
  { description: 'Request message for the ImportUserEvents request.' },
)

export const GoogleCloudRetailV2alphaUserEventImportSummarySchema = t.Object(
  {
    joinedEventsCount: t.Optional(
      t.String({
        description: 'Count of user events imported with complete existing catalog information.',
      }),
    ),
    unjoinedEventsCount: t.Optional(
      t.String({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      }),
    ),
  },
  {
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  },
)

export const GoogleCloudRetailV2alphaImportUserEventsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
    importSummary: t.Optional(GoogleCloudRetailV2alphaUserEventImportSummarySchema),
  },
  {
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2alphaListCatalogsResponseSchema = t.Object(
  {
    catalogs: t.Optional(
      t.Array(GoogleCloudRetailV2alphaCatalogSchema, {
        description: "All the customer's Catalogs.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as ListCatalogsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response for CatalogService.ListCatalogs method.' },
)

export const GoogleCloudRetailV2alphaListControlsResponseSchema = t.Object(
  {
    controls: t.Optional(
      t.Array(GoogleCloudRetailV2alphaControlSchema, {
        description: 'All the Controls for a given catalog.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token, if not returned indicates the last page.' }),
    ),
  },
  { description: 'Response for ListControls method.' },
)

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema =
  t.Object(
    {
      primaryFeedId: t.Optional(t.String({ description: 'Merchant Center primary feed ID.' })),
      primaryFeedName: t.Optional(
        t.String({
          description:
            'Merchant Center primary feed name. The name is used for the display purposes only.',
        }),
      ),
    },
    { description: 'Merchant Center Feed filter criterion.' },
  )

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema = t.Object(
  {
    branchId: t.Optional(
      t.String({
        description:
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
      }),
    ),
    feedFilters: t.Optional(
      t.Array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema, {
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      }),
    ),
    feedLabel: t.Optional(
      t.String({
        description:
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        readOnly: true,
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
      }),
    ),
    merchantCenterAccountId: t.Optional(
      t.String({
        description:
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        readOnly: true,
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Google Cloud project ID.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'], {
        description: 'Output only. Represents the state of the link.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  },
)

export const GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema = t.Object(
  {
    merchantCenterAccountLinks: t.Optional(
      t.Array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema, {
        description: 'The links.',
      }),
    ),
  },
  {
    description:
      'Response for MerchantCenterAccountLinkService.ListMerchantCenterAccountLinks method.',
  },
)

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema = t.Object(
  {
    servingConfigId: t.Optional(
      t.String({
        description:
          'This has to be a valid ServingConfig identifier. For example, for a ServingConfig with full name: `projects/*/locations/global/catalogs/default_catalog/servingConfigs/my_candidate_config`, this would be `my_candidate_config`.',
      }),
    ),
  },
  {
    description:
      'A candidate to consider for a given panel. Currently only ServingConfig are valid candidates.',
  },
)

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema = t.Object(
  {
    candidates: t.Optional(
      t.Array(GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema, {
        description: 'Required. The candidates to consider on the panel.',
      }),
    ),
    defaultCandidate: t.Optional(
      GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema,
    ),
    displayName: t.Optional(
      t.String({ description: 'Optional. The name to display for the panel.' }),
    ),
  },
  { description: 'An individual panel with a list of ServingConfigs to consider for it.' },
)

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema = t.Object(
  {
    pageOptimizationEventType: t.Optional(
      t.String({
        description:
          'Required. The type of UserEvent this page optimization is shown for. Each page has an associated event type - this will be the corresponding event type for the page that the page optimization model is used on. Supported types: * `add-to-cart`: Products being added to cart. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed * `category-page-view`: Homepage viewed * `shopping-cart-page-view`: User viewing a shopping cart. `home-page-view` only allows models with type `recommended-for-you`. All other page_optimization_event_type allow all Model.types.',
      }),
    ),
    panels: t.Optional(
      t.Array(GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema, {
        description: 'Required. A list of panel configurations. Limit = 5.',
      }),
    ),
    restriction: t.Optional(
      t.UnionEnum(
        [
          'RESTRICTION_UNSPECIFIED',
          'NO_RESTRICTION',
          'UNIQUE_SERVING_CONFIG_RESTRICTION',
          'UNIQUE_MODEL_RESTRICTION',
          'UNIQUE_MODEL_TYPE_RESTRICTION',
        ],
        {
          description:
            'Optional. How to restrict results across panels e.g. can the same ServingConfig be shown on multiple panels at once. If unspecified, default to `UNIQUE_MODEL_RESTRICTION`.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'The PageOptimizationConfig for model training. This determines how many panels to optimize for, and which serving configs to consider for each panel. The purpose of this model is to optimize which ServingConfig to show on which panels in way that optimizes the visitors shopping journey.',
  },
)

export const GoogleCloudRetailV2alphaModelServingConfigListSchema = t.Object(
  {
    servingConfigIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      }),
    ),
  },
  {
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  },
)

export const GoogleCloudRetailV2alphaModelSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      }),
    ),
    dataState: t.ReadonlyOptional(
      t.UnionEnum(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR'], {
        description:
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        readOnly: true,
        default: undefined,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      }),
    ),
    filteringOption: t.Optional(
      t.UnionEnum(
        [
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ],
        {
          description:
            'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
          default: undefined,
        },
      ),
    ),
    lastTuneTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      }),
    ),
    optimizationObjective: t.Optional(
      t.String({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    pageOptimizationConfig: t.Optional(GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema),
    periodicTuningState: t.Optional(
      t.UnionEnum(
        [
          'PERIODIC_TUNING_STATE_UNSPECIFIED',
          'PERIODIC_TUNING_DISABLED',
          'ALL_TUNING_DISABLED',
          'PERIODIC_TUNING_ENABLED',
        ],
        {
          description:
            'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
          default: undefined,
        },
      ),
    ),
    servingConfigLists: t.ReadonlyOptional(
      t.Array(GoogleCloudRetailV2alphaModelServingConfigListSchema, {
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      }),
    ),
    servingState: t.ReadonlyOptional(
      t.UnionEnum(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED'], {
        description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    trainingState: t.Optional(
      t.UnionEnum(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING'], {
        description:
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        default: undefined,
      }),
    ),
    tuningOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  },
)

export const GoogleCloudRetailV2alphaListModelsResponseSchema = t.Object(
  {
    models: t.Optional(
      t.Array(GoogleCloudRetailV2alphaModelSchema, { description: 'List of Models.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token, if not returned indicates the last page.' }),
    ),
  },
  { description: 'Response to a ListModelRequest.' },
)

export const GoogleCloudRetailV2alphaListProductsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as ListProductsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    products: t.Optional(
      t.Array(GoogleCloudRetailV2alphaProductSchema, { description: 'The Products.' }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total count of matched Products irrespective of pagination. The total number of Products returned by pagination may be less than the total_size that matches. This field is ignored if ListProductsRequest.require_total_size is not set or ListProductsRequest.page_token is not empty.',
      }),
    ),
  },
  { description: 'Response message for ProductService.ListProducts method.' },
)

export const GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'DISABLED', 'ENABLED'], {
        description: "Mode of the DynamicFacet feature. Defaults to Mode.DISABLED if it's unset.",
        default: undefined,
      }),
    ),
  },
  { description: 'The specifications of dynamically generated facets.' },
)

export const GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'AUTO', 'DISABLED'], {
        description: 'Defaults to Mode.AUTO.',
        default: undefined,
      }),
    ),
  },
  { description: 'The specification for personalization.' },
)

export const GoogleCloudRetailV2alphaServingConfigSchema = t.Object(
  {
    boostControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    diversityLevel: t.Optional(
      t.String({
        description:
          'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      }),
    ),
    diversityType: t.Optional(
      t.UnionEnum(['DIVERSITY_TYPE_UNSPECIFIED', 'RULE_BASED_DIVERSITY', 'DATA_DRIVEN_DIVERSITY'], {
        description:
          'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
        default: undefined,
      }),
    ),
    doNotAssociateControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    dynamicFacetSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema),
    enableCategoryFilterLevel: t.Optional(
      t.String({
        description:
          "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
      }),
    ),
    facetControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    filterControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    ignoreControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    modelId: t.Optional(
      t.String({
        description:
          'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/servingConfig/*`',
      }),
    ),
    onewaySynonymsControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    personalizationSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema),
    priceRerankingLevel: t.Optional(
      t.String({
        description:
          'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      }),
    ),
    redirectControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    replacementControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    solutionTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          ['SOLUTION_TYPE_UNSPECIFIED', 'SOLUTION_TYPE_RECOMMENDATION', 'SOLUTION_TYPE_SEARCH'],
          { default: undefined },
        ),
        {
          description:
            'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
        },
      ),
    ),
    twowaySynonymsControlIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
  },
  {
    description:
      'Configures metadata that is used to generate serving time results (e.g. search results or recommendation predictions).',
  },
)

export const GoogleCloudRetailV2alphaListServingConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token, if not returned indicates the last page.' }),
    ),
    servingConfigs: t.Optional(
      t.Array(GoogleCloudRetailV2alphaServingConfigSchema, {
        description: 'All the ServingConfigs for a given catalog.',
      }),
    ),
  },
  { description: 'Response for ListServingConfigs method.' },
)

export const GoogleCloudRetailV2alphaPauseModelRequestSchema = t.Object(
  {},
  { description: 'Request for pausing training of a model.' },
)

export const GoogleCloudRetailV2alphaPredictRequestSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'Filter for restricting prediction results with a length limit of 5,000 characters. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to products that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1,000 characters. Note: "Recently viewed" models don\'t support tag filtering at the moment. * filterOutOfStockItems. Restricts predictions to products that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, the API will return *no* results. If instead you want empty result sets to return generic (unfiltered) popular products, set `strictFiltering` to False in `PredictRequest.params`. Note that the API will never return items with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices. If `filterSyntaxV2` is set to true under the `params` field, then attribute-based expressions are expected instead of the above described tag-based syntax. Examples: * (colors: ANY("Red", "Blue")) AND NOT (categories: ANY("Phones")) * (availability: ANY("IN_STOCK")) AND (colors: ANY("Red") OR categories: ANY("Phones")) For more information, see [Filter recommendations](https://cloud.google.com/retail/docs/filter-recs).',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of results to return. Set this property to the number of prediction results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
      }),
    ),
    pageToken: t.Optional(t.String({ description: 'This field is not used; leave it unset.' })),
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Additional domain specific parameters for the predictions. Allowed values: * `returnProduct`: Boolean. If set to true, the associated product object will be returned in the `results.metadata` field in the prediction response. * `returnScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned product will be set in the `results.metadata` field in the prediction response. The given 'score' indicates the probability of a product being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular products instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request-level control and adjusts prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request-level control and adjusts prediction results based on product category. * `filterSyntaxV2`: Boolean. False by default. If set to true, the `filter` field is interpreteted according to the new, attribute-based syntax.",
      }),
    ),
    userEvent: t.Optional(GoogleCloudRetailV2alphaUserEventSchema),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'Use validate only mode for this prediction query. If set to true, a dummy model will be used that returns arbitrary products. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
      }),
    ),
  },
  { description: 'Request message for Predict method.' },
)

export const GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of the recommended product' })),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Additional product metadata / annotations. Possible values: * `product`: JSON representation of the product. Is set if `returnProduct` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Is set if `returnScore` is set to true in `PredictRequest.params`.',
      }),
    ),
  },
  { description: 'PredictionResult represents the recommendation prediction results.' },
)

export const GoogleCloudRetailV2alphaPredictResponseSchema = t.Object(
  {
    attributionToken: t.Optional(
      t.String({
        description:
          'A unique attribution token. This should be included in the UserEvent logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
      }),
    ),
    missingIds: t.Optional(
      t.Array(t.String(), {
        description: 'IDs of products in the request that were missing from the inventory.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema, {
        description:
          'A list of recommended products. The order represents the ranking (from the most relevant product to the least).',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({ description: 'True if the validateOnly property was set in the request.' }),
    ),
  },
  { description: 'Response message for predict method.' },
)

export const GoogleCloudRetailV2alphaPurgeMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2alphaPurgeProductsMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    successCount: t.Optional(
      t.String({ description: 'Count of entries that were deleted successfully.' }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    description:
      'Metadata related to the progress of the PurgeProducts operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2alphaPurgeProductsRequestSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'Required. The filter string to specify the products to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. "*" implies delete all items in a branch. The eligible fields for filtering are: * `availability`: Double quoted Product.availability string. * `create_time` : in ISO 8601 "zulu" format. Supported syntax: * Comparators (">", "<", ">=", "<=", "="). Examples: * create_time <= "2015-02-13T17:05:46Z" * availability = "IN_STOCK" * Conjunctions ("AND") Examples: * create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER" * Disjunctions ("OR") Examples: * create_time <= "2015-02-13T17:05:46Z" OR availability = "IN_STOCK" * Can support nested queries. Examples: * (create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER") OR (create_time >= "2015-02-14T13:03:32Z" AND availability = "IN_STOCK") * Filter Limits: * Filter should not contain more than 6 conditions. * Max nesting depth should not exceed 2 levels. Examples queries: * Delete back order products created before a timestamp. create_time <= "2015-02-13T17:05:46Z" OR availability = "BACKORDER"',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any products.',
      }),
    ),
  },
  { description: 'Request message for PurgeProducts method.' },
)

export const GoogleCloudRetailV2alphaPurgeProductsResponseSchema = t.Object(
  {
    purgeCount: t.Optional(
      t.String({ description: 'The total count of products purged as a result of the operation.' }),
    ),
    purgeSample: t.Optional(
      t.Array(t.String(), {
        description:
          'A sample of the product names that will be deleted. Only populated if `force` is set to false. A max of 100 names will be returned and the names are chosen at random.',
      }),
    ),
  },
  {
    description:
      'Response of the PurgeProductsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export const GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'Required. The filter string to specify the events to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: Double quoted UserEvent.event_type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: Double quoted string. Specifying this will delete all events associated with a visitor. * `userId`: Double quoted string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any user events.',
      }),
    ),
  },
  { description: 'Request message for PurgeUserEvents method.' },
)

export const GoogleCloudRetailV2alphaPurgeUserEventsResponseSchema = t.Object(
  {
    purgedEventsCount: t.Optional(
      t.String({ description: 'The total count of events purged as a result of the operation.' }),
    ),
  },
  {
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export const GoogleCloudRetailV2alphaRejoinUserEventsMetadataSchema = t.Object(
  {},
  { description: 'Metadata for `RejoinUserEvents` method.' },
)

export const GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema = t.Object(
  {
    userEventRejoinScope: t.Optional(
      t.UnionEnum(['USER_EVENT_REJOIN_SCOPE_UNSPECIFIED', 'JOINED_EVENTS', 'UNJOINED_EVENTS'], {
        description:
          'The type of the user event rejoin to define the scope and range of the user events to be rejoined with the latest product catalog. Defaults to `USER_EVENT_REJOIN_SCOPE_UNSPECIFIED` if this field is not set, or set to an invalid integer value.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request message for RejoinUserEvents method.' },
)

export const GoogleCloudRetailV2alphaRejoinUserEventsResponseSchema = t.Object(
  {
    rejoinedUserEventsCount: t.Optional(
      t.String({
        description: 'Number of user events that were joined with latest product catalog.',
      }),
    ),
  },
  { description: 'Response message for `RejoinUserEvents` method.' },
)

export const GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description: 'Required. The attribute name key of the CatalogAttribute to remove.',
      }),
    ),
  },
  { description: 'Request for CatalogService.RemoveCatalogAttribute method.' },
)

export const GoogleCloudRetailV2alphaRemoveControlRequestSchema = t.Object(
  {
    controlId: t.Optional(
      t.String({
        description:
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config.',
      }),
    ),
  },
  { description: 'Request for RemoveControl method.' },
)

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema = t.Object(
  {
    allowMissing: t.Optional(
      t.Boolean({
        description:
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    placeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery", to be removed for this type. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    removeTime: t.Optional(
      t.String({
        description:
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
      }),
    ),
  },
  { description: 'Request message for ProductService.RemoveFulfillmentPlaces method.' },
)

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  },
)

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema = t.Object(
  {
    allowMissing: t.Optional(
      t.Boolean({
        description:
          'If set to true, and the Product is not found, the local inventory removal request will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    placeIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. A list of place IDs to have their inventory deleted. At most 3000 place IDs are allowed per request.',
      }),
    ),
    removeTime: t.Optional(
      t.String({
        description:
          'The time when the inventory deletions are issued. Used to prevent out-of-order updates and deletions on local inventory fields. If not provided, the internal system time will be used.',
      }),
    ),
  },
  { description: 'Request message for ProductService.RemoveLocalInventories method.' },
)

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  },
)

export const GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema = t.Object(
  {
    catalogAttribute: t.Optional(GoogleCloudRetailV2alphaCatalogAttributeSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Indicates which fields in the provided CatalogAttribute to update. The following are NOT supported: * CatalogAttribute.key If not set, all supported fields are updated.',
      }),
    ),
  },
  { description: 'Request for CatalogService.ReplaceCatalogAttribute method.' },
)

export const GoogleCloudRetailV2alphaResumeModelRequestSchema = t.Object(
  {},
  { description: 'Request for resuming training of a model.' },
)

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema = t.Object(
  {
    boost: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Strength of the condition boost, which should be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
      }),
    ),
    condition: t.Optional(
      t.String({
        description:
          'An expression which specifies a boost condition. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": * (id: ANY("product_1", "product_2")) AND (colorFamilies: ANY("Red","Blue"))',
      }),
    ),
  },
  { description: 'Boost applies to products which match a condition.' },
)

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema = t.Object(
  {
    conditionBoostSpecs: t.Optional(
      t.Array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema, {
        description:
          'Condition boost specifications. If a product matches multiple conditions in the specifictions, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 20.',
      }),
    ),
    skipBoostSpecValidation: t.Optional(
      t.Boolean({
        description:
          'Whether to skip boostspec validation. If this field is set to true, invalid BoostSpec.condition_boost_specs will be ignored and valid BoostSpec.condition_boost_specs will still be applied.',
      }),
    ),
  },
  { description: 'Boost specification to boost certain items.' },
)

export const GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema = t.Object(
  {
    condition: t.Optional(
      t.UnionEnum(['CONDITION_UNSPECIFIED', 'DISABLED', 'AUTO'], {
        description:
          'The condition under which query expansion should occur. Default to Condition.DISABLED.',
        default: undefined,
      }),
    ),
    pinUnexpandedResults: t.Optional(
      t.Boolean({
        description:
          'Whether to pin unexpanded results. If this field is set to true, unexpanded products are always at the top of the search results, followed by the expanded results.',
      }),
    ),
  },
  {
    description: 'Specification to determine under which conditions query expansion should occur.',
  },
)

export const GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['MODE_UNSPECIFIED', 'SUGGESTION_ONLY', 'AUTO'], {
        description:
          'The mode under which spell correction should take effect to replace the original search query. Default to Mode.AUTO.',
        default: undefined,
      }),
    ),
  },
  { description: 'The specification for query spell correction.' },
)

export const GoogleCloudRetailV2alphaSearchRequestSchema = t.Object(
  {
    boostSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema),
    branch: t.Optional(
      t.String({
        description:
          'The branch resource name, such as `projects/*/locations/global/catalogs/default_catalog/branches/0`. Use "default_branch" as the branch ID or leave this field empty, to search products under the default branch.',
      }),
    ),
    canonicalFilter: t.Optional(
      t.String({
        description:
          'The default filter that is applied when a user performs a search without checking any filters on the search page. The filter applied to every search request when quality improvement such as query expansion is needed. For example, if a query does not have enough results, an expanded query with SearchRequest.canonical_filter will be returned as a supplement of the original query. This field is strongly recommended to achieve high search quality. See SearchRequest.filter for more details about filter syntax.',
      }),
    ),
    dynamicFacetSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema),
    entity: t.Optional(
      t.String({
        description:
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. If this is set, it should be exactly matched with UserEvent.entity to get search results boosted by entity.',
      }),
    ),
    facetSpecs: t.Optional(
      t.Array(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema, {
        description:
          'Facet specifications for faceted search. If empty, no facets are returned. A maximum of 200 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. Filter expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#filter). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A 0-indexed integer that specifies the current offset (that is, starting result location, amongst the Products deemed by the API as relevant) in search results. This field is only considered if page_token is unset. If this field is negative, an INVALID_ARGUMENT is returned.',
      }),
    ),
    orderBy: t.Optional(
      t.String({
        description:
          'The order in which products are returned. Products can be ordered by a field in an Product object. Leave it unset if ordered by relevance. OrderBy expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#order). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
      }),
    ),
    pageCategories: t.Optional(
      t.Array(t.String(), {
        description:
          'The categories associated with a category page. Must be set for category navigation queries to achieve good search quality. The format should be the same as UserEvent.page_categories; To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"].',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of Products to return. If unspecified, defaults to a reasonable value. The maximum allowed value is 120. Values above 120 will be coerced to 120. If this field is negative, an INVALID_ARGUMENT is returned.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'A page token SearchResponse.next_page_token, received from a previous SearchService.Search call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to SearchService.Search must match the call that provided the page token. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    personalizationSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema),
    query: t.Optional(
      t.String({
        description:
          'Raw search query. If this field is empty, the request is considered a category browsing request and returned results are based on filter and page_categories.',
      }),
    ),
    queryExpansionSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema),
    relevanceThreshold: t.Optional(
      t.UnionEnum(['RELEVANCE_THRESHOLD_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'LOWEST'], {
        description:
          'The relevance threshold of the search results. Defaults to RelevanceThreshold.HIGH, which means only the most relevant results are shown, and the least number of results are returned. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#relevance_thresholding).',
        default: undefined,
      }),
    ),
    searchMode: t.Optional(
      t.UnionEnum(['SEARCH_MODE_UNSPECIFIED', 'PRODUCT_SEARCH_ONLY', 'FACETED_SEARCH_ONLY'], {
        description:
          'The search mode of the search request. If not specified, a single search request triggers both product search and faceted search.',
        default: undefined,
      }),
    ),
    spellCorrectionSpec: t.Optional(GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema),
    userInfo: t.Optional(GoogleCloudRetailV2alphaUserInfoSchema),
    variantRollupKeys: t.Optional(
      t.Array(t.String(), {
        description:
          'The keys to fetch and rollup the matching variant Products attributes, FulfillmentInfo or LocalInventorys attributes. The attributes from all the matching variant Products or LocalInventorys are merged and de-duplicated. Notice that rollup attributes will lead to extra query latency. Maximum number of keys is 30. For FulfillmentInfo, a fulfillment type and a fulfillment ID must be provided in the format of "fulfillmentType.fulfillmentId". E.g., in "pickupInStore.store123", "pickupInStore" is fulfillment type and "store123" is the store ID. Supported keys are: * colorFamilies * price * originalPrice * discount * variantId * inventory(place_id,price) * inventory(place_id,original_price) * inventory(place_id,attributes.key), where key is any key in the Product.local_inventories.attributes map. * attributes.key, where key is any key in the Product.attributes map. * pickupInStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "pickup-in-store". * shipToStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "ship-to-store". * sameDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "same-day-delivery". * nextDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "next-day-delivery". * customFulfillment1.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-1". * customFulfillment2.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-2". * customFulfillment3.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-3". * customFulfillment4.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-4". * customFulfillment5.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-5". If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    visitorId: t.Optional(
      t.String({
        description:
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. This should be the same identifier as UserEvent.visitor_id. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  { description: 'Request message for SearchService.Search method.' },
)

export const GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema = t.Object(
  {
    expandedQuery: t.Optional(
      t.Boolean({ description: 'Bool describing whether query expansion has occurred.' }),
    ),
    pinnedResultCount: t.Optional(
      t.String({
        description:
          'Number of pinned results. This field will only be set when expansion happens and SearchRequest.QueryExpansionSpec.pin_unexpanded_results is set to true.',
      }),
    ),
  },
  {
    description: 'Information describing query expansion including whether expansion has occurred.',
  },
)

export const GoogleCloudRetailV2alphaSearchResponseSearchResultSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Product.id of the searched Product.' })),
    matchingVariantCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The count of matched variant Products.',
      }),
    ),
    matchingVariantFields: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'If a variant Product matches the search query, this map indicates which Product fields are matched. The key is the Product.name, the value is a field mask of the matched Product fields. If matched attributes cannot be determined, this map will be empty. For example, a key "sku1" with field mask "products.color_info" indicates there is a match between "sku1" ColorInfo and the query.',
      }),
    ),
    personalLabels: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies previous events related to this product for this user based on UserEvent with same SearchRequest.visitor_id or UserInfo.user_id. This is set only when SearchRequest.PersonalizationSpec.mode is SearchRequest.PersonalizationSpec.Mode.AUTO. Possible values: * `purchased`: Indicates that this product has been purchased before.',
      }),
    ),
    product: t.Optional(GoogleCloudRetailV2alphaProductSchema),
    variantRollupValues: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The rollup matching variant Product attributes. The key is one of the SearchRequest.variant_rollup_keys. The values are the merged and de-duplicated Product attributes. Notice that the rollup values are respect filter. For example, when filtering by "colorFamilies:ANY(\\"red\\")" and rollup "colorFamilies", only "red" is returned. For textual and numerical attributes, the rollup values is a list of string or double values with type google.protobuf.ListValue. For example, if there are two variants with colors "red" and "blue", the rollup values are { key: "colorFamilies" value { list_value { values { string_value: "red" } values { string_value: "blue" } } } } For FulfillmentInfo, the rollup values is a double value with type google.protobuf.Value. For example, `{key: "pickupInStore.store1" value { number_value: 10 }}` means a there are 10 variants in this product are available in the store "store1".',
      }),
    ),
  },
  { description: 'Represents the search results.' },
)

export const GoogleCloudRetailV2alphaSearchResponseSchema = t.Object(
  {
    appliedControls: t.Optional(
      t.Array(t.String(), {
        description:
          'The fully qualified resource name of applied [controls](https://cloud.google.com/retail/docs/serving-control-rules).',
      }),
    ),
    attributionToken: t.Optional(
      t.String({
        description:
          'A unique search token. This should be included in the UserEvent logs resulting from this search, which enables accurate attribution of search model performance.',
      }),
    ),
    correctedQuery: t.Optional(
      t.String({
        description:
          'Contains the spell corrected query, if found. If the spell correction type is AUTOMATIC, then the search results are based on corrected_query. Otherwise the original query is used for search.',
      }),
    ),
    experimentInfo: t.Optional(
      t.Array(GoogleCloudRetailV2alphaExperimentInfoSchema, {
        description:
          'Metadata related to A/B testing Experiment associated with this response. Only exists when an experiment is triggered.',
      }),
    ),
    facets: t.Optional(
      t.Array(GoogleCloudRetailV2alphaSearchResponseFacetSchema, {
        description: 'Results of facets requested by user.',
      }),
    ),
    invalidConditionBoostSpecs: t.Optional(
      t.Array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema, {
        description:
          'The invalid SearchRequest.BoostSpec.condition_boost_specs that are not applied during serving.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as SearchRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    queryExpansionInfo: t.Optional(GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema),
    redirectUri: t.Optional(
      t.String({
        description:
          'The URI of a customer-defined redirect page. If redirect action is triggered, no search is performed, and only redirect_uri and attribution_token are set in the response.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudRetailV2alphaSearchResponseSearchResultSchema, {
        description: 'A list of matched items. The order represents the ranking.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The estimated total count of matched items irrespective of pagination. The count of results returned by pagination may be less than the total_size that matches.',
      }),
    ),
  },
  { description: 'Response message for SearchService.Search method.' },
)

export const GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema = t.Object(
  {
    branchId: t.Optional(
      t.String({
        description:
          'The final component of the resource name of a branch. This field must be one of "0", "1" or "2". Otherwise, an INVALID_ARGUMENT error is returned. If there are no sufficient active products in the targeted branch and force is not set, a FAILED_PRECONDITION error is returned.',
      }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          'If set to true, it permits switching to a branch with branch_id even if it has no sufficient active products.',
      }),
    ),
    note: t.Optional(
      t.String({
        description:
          'Some note on this request, this can be retrieved by CatalogService.GetDefaultBranch before next valid default branch set occurs. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  { description: 'Request message to set a specified branch as new default_branch.' },
)

export const GoogleCloudRetailV2alphaSetInventoryMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  },
)

export const GoogleCloudRetailV2alphaSetInventoryRequestSchema = t.Object(
  {
    allowMissing: t.Optional(
      t.Boolean({
        description:
          'If set to true, and the Product with name Product.name is not found, the inventory update will still be processed and retained for at most 1 day until the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    inventory: t.Optional(GoogleCloudRetailV2alphaProductSchema),
    setMask: t.Optional(
      t.String({
        description:
          'Indicates which inventory fields in the provided Product to update. At least one field must be provided. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
      }),
    ),
    setTime: t.Optional(
      t.String({
        description:
          'The time when the request is issued, used to prevent out-of-order updates on inventory fields with the last update time recorded. If not provided, the internal system time will be used.',
      }),
    ),
  },
  { description: 'Request message for ProductService.SetInventory method.' },
)

export const GoogleCloudRetailV2alphaSetInventoryResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  },
)

export const GoogleCloudRetailV2alphaTuneModelMetadataSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  { description: 'Metadata associated with a tune operation.' },
)

export const GoogleCloudRetailV2alphaTuneModelRequestSchema = t.Object(
  {},
  {
    description:
      'Request to manually start a tuning process now (instead of waiting for the periodically scheduled tuning to happen).',
  },
)

export const GoogleCloudRetailV2alphaTuneModelResponseSchema = t.Object(
  {},
  { description: 'Response associated with a tune operation.' },
)

export const GoogleCloudRetailV2betaAddFulfillmentPlacesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2betaAddFulfillmentPlacesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2betaAddLocalInventoriesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  },
)

export const GoogleCloudRetailV2betaAddLocalInventoriesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  },
)

export const GoogleCloudRetailV2betaBigQueryOutputResultSchema = t.Object(
  {
    datasetId: t.Optional(t.String({ description: 'The ID of a BigQuery Dataset.' })),
    tableId: t.Optional(t.String({ description: 'The ID of a BigQuery Table.' })),
  },
  { description: 'A BigQuery output result.' },
)

export const GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  { description: 'Common metadata related to the progress of the operations.' },
)

export const GoogleCloudRetailV2betaCreateModelMetadataSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  { description: 'Metadata associated with a create operation.' },
)

export const GoogleCloudRetailV2betaExportErrorsConfigSchema = t.Object(
  {
    gcsPrefix: t.Optional(
      t.String({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  { description: 'Configuration of destination for Export related errors.' },
)

export const GoogleCloudRetailV2betaExportMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    description:
      'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2betaGcsOutputResultSchema = t.Object(
  { outputUri: t.Optional(t.String({ description: 'The uri of Gcs output' })) },
  { description: 'A Gcs output result.' },
)

export const GoogleCloudRetailV2betaOutputResultSchema = t.Object(
  {
    bigqueryResult: t.Optional(
      t.Array(GoogleCloudRetailV2betaBigQueryOutputResultSchema, {
        description: 'The BigQuery location where the result is stored.',
      }),
    ),
    gcsResult: t.Optional(
      t.Array(GoogleCloudRetailV2betaGcsOutputResultSchema, {
        description: 'The Google Cloud Storage location where the result is stored.',
      }),
    ),
  },
  {
    description:
      'Output result that stores the information about where the exported data is stored.',
  },
)

export const GoogleCloudRetailV2betaExportProductsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2betaExportErrorsConfigSchema),
    outputResult: t.Optional(GoogleCloudRetailV2betaOutputResultSchema),
  },
  {
    description:
      'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2betaExportUserEventsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2betaExportErrorsConfigSchema),
    outputResult: t.Optional(GoogleCloudRetailV2betaOutputResultSchema),
  },
  {
    description:
      'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2betaImportCompletionDataResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  },
)

export const GoogleCloudRetailV2betaImportErrorsConfigSchema = t.Object(
  {
    gcsPrefix: t.Optional(
      t.String({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  { description: 'Configuration of destination for Import related errors.' },
)

export const GoogleCloudRetailV2betaImportMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    notificationPubsubTopic: t.Optional(
      t.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'Deprecated. This field is never set.' })),
    successCount: t.Optional(
      t.String({ description: 'Count of entries that were processed successfully.' }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2betaImportProductsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2betaImportErrorsConfigSchema),
  },
  {
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2betaUserEventImportSummarySchema = t.Object(
  {
    joinedEventsCount: t.Optional(
      t.String({
        description: 'Count of user events imported with complete existing catalog information.',
      }),
    ),
    unjoinedEventsCount: t.Optional(
      t.String({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      }),
    ),
  },
  {
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  },
)

export const GoogleCloudRetailV2betaImportUserEventsResponseSchema = t.Object(
  {
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: t.Optional(GoogleCloudRetailV2betaImportErrorsConfigSchema),
    importSummary: t.Optional(GoogleCloudRetailV2betaUserEventImportSummarySchema),
  },
  {
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema =
  t.Object(
    {
      primaryFeedId: t.Optional(t.String({ description: 'Merchant Center primary feed ID.' })),
      primaryFeedName: t.Optional(
        t.String({
          description:
            'Merchant Center primary feed name. The name is used for the display purposes only.',
        }),
      ),
    },
    { description: 'Merchant Center Feed filter criterion.' },
  )

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkSchema = t.Object(
  {
    branchId: t.Optional(
      t.String({
        description:
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
      }),
    ),
    feedFilters: t.Optional(
      t.Array(GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema, {
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      }),
    ),
    feedLabel: t.Optional(
      t.String({
        description:
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        readOnly: true,
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
      }),
    ),
    merchantCenterAccountId: t.Optional(
      t.String({
        description:
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        readOnly: true,
      }),
    ),
    projectId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Google Cloud project ID.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'], {
        description: 'Output only. Represents the state of the link.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  },
)

export const GoogleCloudRetailV2betaModelServingConfigListSchema = t.Object(
  {
    servingConfigIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      }),
    ),
  },
  {
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  },
)

export const GoogleCloudRetailV2betaModelSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      }),
    ),
    dataState: t.ReadonlyOptional(
      t.UnionEnum(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR'], {
        description:
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        readOnly: true,
        default: undefined,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      }),
    ),
    filteringOption: t.Optional(
      t.UnionEnum(
        [
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ],
        {
          description:
            'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
          default: undefined,
        },
      ),
    ),
    lastTuneTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      }),
    ),
    optimizationObjective: t.Optional(
      t.String({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    periodicTuningState: t.Optional(
      t.UnionEnum(
        [
          'PERIODIC_TUNING_STATE_UNSPECIFIED',
          'PERIODIC_TUNING_DISABLED',
          'ALL_TUNING_DISABLED',
          'PERIODIC_TUNING_ENABLED',
        ],
        {
          description:
            'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
          default: undefined,
        },
      ),
    ),
    servingConfigLists: t.ReadonlyOptional(
      t.Array(GoogleCloudRetailV2betaModelServingConfigListSchema, {
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      }),
    ),
    servingState: t.ReadonlyOptional(
      t.UnionEnum(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED'], {
        description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
        readOnly: true,
        default: undefined,
      }),
    ),
    trainingState: t.Optional(
      t.UnionEnum(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING'], {
        description:
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        default: undefined,
      }),
    ),
    tuningOperation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  },
)

export const GoogleCloudRetailV2betaPurgeMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudRetailV2betaPurgeUserEventsResponseSchema = t.Object(
  {
    purgedEventsCount: t.Optional(
      t.String({ description: 'The total count of events purged as a result of the operation.' }),
    ),
  },
  {
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export const GoogleCloudRetailV2betaRejoinUserEventsMetadataSchema = t.Object(
  {},
  { description: 'Metadata for `RejoinUserEvents` method.' },
)

export const GoogleCloudRetailV2betaRejoinUserEventsResponseSchema = t.Object(
  {
    rejoinedUserEventsCount: t.Optional(
      t.String({
        description: 'Number of user events that were joined with latest product catalog.',
      }),
    ),
  },
  { description: 'Response message for `RejoinUserEvents` method.' },
)

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export const GoogleCloudRetailV2betaRemoveLocalInventoriesMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  },
)

export const GoogleCloudRetailV2betaRemoveLocalInventoriesResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  },
)

export const GoogleCloudRetailV2betaSetInventoryMetadataSchema = t.Object(
  {},
  {
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  },
)

export const GoogleCloudRetailV2betaSetInventoryResponseSchema = t.Object(
  {},
  {
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  },
)

export const GoogleCloudRetailV2betaTuneModelMetadataSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  { description: 'Metadata associated with a tune operation.' },
)

export const GoogleCloudRetailV2betaTuneModelResponseSchema = t.Object(
  {},
  { description: 'Response associated with a tune operation.' },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
