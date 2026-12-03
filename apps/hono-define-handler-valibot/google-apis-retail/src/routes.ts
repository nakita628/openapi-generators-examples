import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleApiHttpBodySchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(
        v.string(),
        v.description(
          'The HTTP Content-Type header value specifying the content type of the body.',
        ),
      ),
      data: v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
      extensions: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
        ),
      ),
    }),
  ),
  v.description(
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  ),
)

export type GoogleApiHttpBody = v.InferOutput<typeof GoogleApiHttpBodySchema>

export const GoogleCloudRetailLoggingHttpRequestContextSchema = v.pipe(
  v.partial(
    v.object({
      responseStatusCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status code for the request.'),
      ),
    }),
  ),
  v.description('HTTP request data that is related to a reported error.'),
)

export type GoogleCloudRetailLoggingHttpRequestContext = v.InferOutput<
  typeof GoogleCloudRetailLoggingHttpRequestContextSchema
>

export const GoogleCloudRetailLoggingSourceLocationSchema = v.pipe(
  v.partial(
    v.object({
      functionName: v.pipe(
        v.string(),
        v.description(
          'Human-readable name of a function or method. For example, "google.cloud.retail.v2.UserEventService.ImportUserEvents".',
        ),
      ),
    }),
  ),
  v.description(
    'Indicates a location in the source code of the service for which errors are reported.',
  ),
)

export type GoogleCloudRetailLoggingSourceLocation = v.InferOutput<
  typeof GoogleCloudRetailLoggingSourceLocationSchema
>

export const GoogleCloudRetailLoggingErrorContextSchema = v.pipe(
  v.partial(
    v.object({
      httpRequest: v.pipe(
        GoogleCloudRetailLoggingHttpRequestContextSchema,
        v.description('The HTTP request which was processed when the error was triggered.'),
      ),
      reportLocation: v.pipe(
        GoogleCloudRetailLoggingSourceLocationSchema,
        v.description(
          'The location in the source code where the decision was made to report the error, usually the place where it was logged.',
        ),
      ),
    }),
  ),
  v.description('A description of the context in which an error occurred.'),
)

export type GoogleCloudRetailLoggingErrorContext = v.InferOutput<
  typeof GoogleCloudRetailLoggingErrorContextSchema
>

export const GoogleCloudRetailLoggingImportErrorContextSchema = v.pipe(
  v.partial(
    v.object({
      catalogItem: v.pipe(
        v.string(),
        v.description('The detailed content which caused the error on importing a catalog item.'),
      ),
      gcsPath: v.pipe(
        v.string(),
        v.description(
          'Cloud Storage file path of the import source. Can be set for batch operation error.',
        ),
      ),
      lineNumber: v.pipe(
        v.string(),
        v.description(
          'Line number of the content in file. Should be empty for permission or batch operation error.',
        ),
      ),
      operationName: v.pipe(v.string(), v.description('The operation resource name of the LRO.')),
      product: v.pipe(
        v.string(),
        v.description('The detailed content which caused the error on importing a product.'),
      ),
      userEvent: v.pipe(
        v.string(),
        v.description('The detailed content which caused the error on importing a user event.'),
      ),
    }),
  ),
  v.description(
    'The error payload that is populated on LRO import APIs, including "google.cloud.retail.v2.ProductService.ImportProducts" and "google.cloud.retail.v2.EventService.ImportUserEvents".',
  ),
)

export type GoogleCloudRetailLoggingImportErrorContext = v.InferOutput<
  typeof GoogleCloudRetailLoggingImportErrorContextSchema
>

export const GoogleCloudRetailLoggingServiceContextSchema = v.pipe(
  v.partial(
    v.object({
      service: v.pipe(
        v.string(),
        v.description('An identifier of the service. For example, "retail.googleapis.com".'),
      ),
    }),
  ),
  v.description('Describes a running service that sends errors.'),
)

export type GoogleCloudRetailLoggingServiceContext = v.InferOutput<
  typeof GoogleCloudRetailLoggingServiceContextSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudRetailLoggingErrorLogSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        GoogleCloudRetailLoggingErrorContextSchema,
        v.description('A description of the context in which the error occurred.'),
      ),
      importPayload: v.pipe(
        GoogleCloudRetailLoggingImportErrorContextSchema,
        v.description('The error payload that is populated on LRO import APIs.'),
      ),
      message: v.pipe(v.string(), v.description('A message describing the error.')),
      requestPayload: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The API request payload, represented as a protocol buffer. Most API request types are supported. For example: "type.googleapis.com/google.cloud.retail.v2.ProductService.CreateProductRequest" "type.googleapis.com/google.cloud.retail.v2.UserEventService.WriteUserEventRequest"',
        ),
      ),
      responsePayload: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported and no PII is included: "google.cloud.retail.v2.PredictionService.Predict" "google.cloud.retail.v2.UserEventService.WriteUserEvent" "google.cloud.retail.v2.UserEventService.CollectUserEvent"',
        ),
      ),
      serviceContext: v.pipe(
        GoogleCloudRetailLoggingServiceContextSchema,
        v.description('The service context in which this error has occurred.'),
      ),
      status: v.pipe(
        GoogleRpcStatusSchema,
        v.description('The RPC status associated with the error log.'),
      ),
    }),
  ),
  v.description(
    'An error log which is reported to the Error Reporting system. This proto a superset of google.devtools.clouderrorreporting.v1beta1.ReportedErrorEvent.',
  ),
)

export type GoogleCloudRetailLoggingErrorLog = v.InferOutput<
  typeof GoogleCloudRetailLoggingErrorLogSchema
>

export const GoogleCloudRetailV2AddFulfillmentPlacesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2AddFulfillmentPlacesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2AddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2AddFulfillmentPlacesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2AddFulfillmentPlacesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2AddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2AddLocalInventoriesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2AddLocalInventoriesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2AddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2AddLocalInventoriesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2AddLocalInventoriesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2AddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2CreateModelMetadataSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
        ),
      ),
    }),
  ),
  v.description('Metadata associated with a create operation.'),
)

export type GoogleCloudRetailV2CreateModelMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2CreateModelMetadataSchema
>

export const GoogleCloudRetailV2ImportCompletionDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  ),
)

export type GoogleCloudRetailV2ImportCompletionDataResponse = v.InferOutput<
  typeof GoogleCloudRetailV2ImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2ImportErrorsConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
        ),
      ),
    }),
  ),
  v.description('Configuration of destination for Import related errors.'),
)

export type GoogleCloudRetailV2ImportErrorsConfig = v.InferOutput<
  typeof GoogleCloudRetailV2ImportErrorsConfigSchema
>

export const GoogleCloudRetailV2ImportMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
      notificationPubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('Deprecated. This field is never set.')),
      successCount: v.pipe(
        v.string(),
        v.description('Count of entries that were processed successfully.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2ImportMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2ImportMetadataSchema
>

export const GoogleCloudRetailV2ImportProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2ImportErrorsConfigSchema,
        v.description('Echoes the destination for the complete errors in the request if set.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2ImportProductsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2ImportProductsResponseSchema
>

export const GoogleCloudRetailV2UserEventImportSummarySchema = v.pipe(
  v.partial(
    v.object({
      joinedEventsCount: v.pipe(
        v.string(),
        v.description('Count of user events imported with complete existing catalog information.'),
      ),
      unjoinedEventsCount: v.pipe(
        v.string(),
        v.description(
          'Count of user events imported, but with catalog information not found in the imported catalog.',
        ),
      ),
    }),
  ),
  v.description(
    'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  ),
)

export type GoogleCloudRetailV2UserEventImportSummary = v.InferOutput<
  typeof GoogleCloudRetailV2UserEventImportSummarySchema
>

export const GoogleCloudRetailV2ImportUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2ImportErrorsConfigSchema,
        v.description(
          'Echoes the destination for the complete errors if this field was set in the request.',
        ),
      ),
      importSummary: v.pipe(
        GoogleCloudRetailV2UserEventImportSummarySchema,
        v.description('Aggregated statistics of user event import status.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2ImportUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2ImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2ModelServingConfigListSchema = v.pipe(
  v.partial(
    v.object({
      servingConfigIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  ),
)

export type GoogleCloudRetailV2ModelServingConfigList = v.InferOutput<
  typeof GoogleCloudRetailV2ModelServingConfigListSchema
>

export const GoogleCloudRetailV2ModelSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp the Recommendation Model was created at.'),
        v.metadata({ readOnly: true }),
      ),
      dataState: v.pipe(
        v.picklist(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR']),
        v.description(
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
        ),
      ),
      filteringOption: v.pipe(
        v.picklist([
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ]),
        v.description(
          'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
        ),
      ),
      lastTuneTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the latest successful tune finished.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
        ),
      ),
      optimizationObjective: v.pipe(
        v.string(),
        v.description(
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
        ),
      ),
      periodicTuningState: v.pipe(
        v.picklist([
          'PERIODIC_TUNING_STATE_UNSPECIFIED',
          'PERIODIC_TUNING_DISABLED',
          'ALL_TUNING_DISABLED',
          'PERIODIC_TUNING_ENABLED',
        ]),
        v.description(
          'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
        ),
      ),
      servingConfigLists: v.pipe(
        v.array(GoogleCloudRetailV2ModelServingConfigListSchema),
        v.description(
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        ),
        v.metadata({ readOnly: true }),
      ),
      servingState: v.pipe(
        v.picklist(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED']),
        v.description('Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.'),
        v.metadata({ readOnly: true }),
      ),
      trainingState: v.pipe(
        v.picklist(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING']),
        v.description(
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        ),
      ),
      tuningOperation: v.pipe(
        v.string(),
        v.description(
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  ),
)

export type GoogleCloudRetailV2Model = v.InferOutput<typeof GoogleCloudRetailV2ModelSchema>

export const GoogleCloudRetailV2PurgeMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2PurgeMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2PurgeMetadataSchema
>

export const GoogleCloudRetailV2PurgeUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      purgedEventsCount: v.pipe(
        v.string(),
        v.description('The total count of events purged as a result of the operation.'),
      ),
    }),
  ),
  v.description(
    'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  ),
)

export type GoogleCloudRetailV2PurgeUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2PurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2RejoinUserEventsMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for `RejoinUserEvents` method.'),
)

export type GoogleCloudRetailV2RejoinUserEventsMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2RejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2RejoinUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      rejoinedUserEventsCount: v.pipe(
        v.string(),
        v.description('Number of user events that were joined with latest product catalog.'),
      ),
    }),
  ),
  v.description('Response message for `RejoinUserEvents` method.'),
)

export type GoogleCloudRetailV2RejoinUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2RejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2RemoveFulfillmentPlacesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2RemoveFulfillmentPlacesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2RemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2RemoveFulfillmentPlacesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2RemoveFulfillmentPlacesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2RemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2RemoveLocalInventoriesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2RemoveLocalInventoriesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2RemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2RemoveLocalInventoriesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2RemoveLocalInventoriesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2RemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2SetInventoryMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  ),
)

export type GoogleCloudRetailV2SetInventoryMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2SetInventoryMetadataSchema
>

export const GoogleCloudRetailV2SetInventoryResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  ),
)

export type GoogleCloudRetailV2SetInventoryResponse = v.InferOutput<
  typeof GoogleCloudRetailV2SetInventoryResponseSchema
>

export const GoogleCloudRetailV2TuneModelMetadataSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
        ),
      ),
    }),
  ),
  v.description('Metadata associated with a tune operation.'),
)

export type GoogleCloudRetailV2TuneModelMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2TuneModelMetadataSchema
>

export const GoogleCloudRetailV2TuneModelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response associated with a tune operation.'),
)

export type GoogleCloudRetailV2TuneModelResponse = v.InferOutput<
  typeof GoogleCloudRetailV2TuneModelResponseSchema
>

export const GoogleCloudRetailV2alphaCatalogAttributeSchema = v.pipe(
  v.partial(
    v.object({
      dynamicFacetableOption: v.pipe(
        v.picklist([
          'DYNAMIC_FACETABLE_OPTION_UNSPECIFIED',
          'DYNAMIC_FACETABLE_ENABLED',
          'DYNAMIC_FACETABLE_DISABLED',
        ]),
        v.description(
          'If DYNAMIC_FACETABLE_ENABLED, attribute values are available for dynamic facet. Could only be DYNAMIC_FACETABLE_DISABLED if CatalogAttribute.indexable_option is INDEXABLE_DISABLED. Otherwise, an INVALID_ARGUMENT error is returned. Must be specified, otherwise throws INVALID_FORMAT error.',
        ),
      ),
      exactSearchableOption: v.pipe(
        v.picklist([
          'EXACT_SEARCHABLE_OPTION_UNSPECIFIED',
          'EXACT_SEARCHABLE_ENABLED',
          'EXACT_SEARCHABLE_DISABLED',
        ]),
        v.description(
          'If EXACT_SEARCHABLE_ENABLED, attribute values will be exact searchable. This property only applies to textual custom attributes and requires indexable set to enabled to enable exact-searchable. If unset, the server behavior defaults to EXACT_SEARCHABLE_DISABLED.',
        ),
      ),
      inUse: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Indicates whether this attribute has been used by any products. `True` if at least one Product is using this attribute in Product.attributes. Otherwise, this field is `False`. CatalogAttribute can be pre-loaded by using CatalogService.AddCatalogAttribute, CatalogService.ImportCatalogAttributes, or CatalogService.UpdateAttributesConfig APIs. This field is `False` for pre-loaded CatalogAttributes. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request. After catalog changes, it takes about 10 minutes for this field to update.',
        ),
        v.metadata({ readOnly: true }),
      ),
      indexableOption: v.pipe(
        v.picklist(['INDEXABLE_OPTION_UNSPECIFIED', 'INDEXABLE_ENABLED', 'INDEXABLE_DISABLED']),
        v.description(
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if INDEXABLE_ENABLED attribute values are indexed so that it can be filtered, faceted, or boosted in SearchService.Search. Must be specified, otherwise throws INVALID_FORMAT error.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Required. Attribute name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. To be indexable, the attribute name can contain only alpha-numeric characters and underscores. For example, an attribute named `attributes.abc_xyz` can be indexed, but an attribute named `attributes.abc-xyz` cannot be indexed. If the attribute key starts with `attributes.`, then the attribute is a custom attribute. Attributes such as `brands`, `patterns`, and `title` are built-in and called system attributes.',
        ),
      ),
      recommendationsFilteringOption: v.pipe(
        v.picklist([
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ]),
        v.description(
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if RECOMMENDATIONS_FILTERING_ENABLED, attribute values are filterable for recommendations. This option works for categorical features only, does not work for numerical features, inventory filtering.',
        ),
      ),
      retrievableOption: v.pipe(
        v.picklist([
          'RETRIEVABLE_OPTION_UNSPECIFIED',
          'RETRIEVABLE_ENABLED',
          'RETRIEVABLE_DISABLED',
        ]),
        v.description(
          'If RETRIEVABLE_ENABLED, attribute values are retrievable in the search results. If unset, the server behavior defaults to RETRIEVABLE_DISABLED.',
        ),
      ),
      searchableOption: v.pipe(
        v.picklist(['SEARCHABLE_OPTION_UNSPECIFIED', 'SEARCHABLE_ENABLED', 'SEARCHABLE_DISABLED']),
        v.description(
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if SEARCHABLE_ENABLED, attribute values are searchable by text queries in SearchService.Search. If SEARCHABLE_ENABLED but attribute type is numerical, attribute values will not be searchable by text queries in SearchService.Search, as there are no text values associated to numerical attributes. Must be specified, otherwise throws INVALID_FORMAT error.',
        ),
      ),
      type: v.pipe(
        v.picklist(['UNKNOWN', 'TEXTUAL', 'NUMERICAL']),
        v.description(
          'Output only. The type of this attribute. This is derived from the attribute in Product.attributes.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Catalog level attribute config for an attribute. For example, if customers want to enable/disable facet for a specific attribute.',
  ),
)

export type GoogleCloudRetailV2alphaCatalogAttribute = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCatalogAttributeSchema
>

export const GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema = v.pipe(
  v.partial(
    v.object({
      catalogAttribute: v.pipe(
        GoogleCloudRetailV2alphaCatalogAttributeSchema,
        v.description('Required. The CatalogAttribute to add.'),
      ),
    }),
  ),
  v.description('Request for CatalogService.AddCatalogAttribute method.'),
)

export type GoogleCloudRetailV2alphaAddCatalogAttributeRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaAddControlRequestSchema = v.pipe(
  v.partial(
    v.object({
      controlId: v.pipe(
        v.string(),
        v.description(
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config - if id is not found a NOT_FOUND error is returned.',
        ),
      ),
    }),
  ),
  v.description('Request for AddControl method.'),
)

export type GoogleCloudRetailV2alphaAddControlRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddControlRequestSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema = v.pipe(
  v.partial(
    v.object({
      addTime: v.pipe(
        v.string(),
        v.description(
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
        ),
      ),
      allowMissing: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
        ),
      ),
      placeIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery" to be added for this type. Duplicate IDs will be automatically ignored. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned. If the total number of place IDs exceeds 2000 for this type after adding, then the update will be rejected.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
        ),
      ),
    }),
  ),
  v.description('Request message for ProductService.AddFulfillmentPlaces method.'),
)

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2alphaAddLocalInventoriesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2alphaCustomAttributeSchema = v.pipe(
  v.partial(
    v.object({
      indexable: v.pipe(
        v.boolean(),
        v.description(
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are indexed, so that they can be filtered, faceted or boosted in SearchService.Search. This field is ignored in a UserEvent. See SearchRequest.filter, SearchRequest.facet_specs and SearchRequest.boost_spec for more details.",
        ),
      ),
      numbers: v.pipe(
        v.array(v.number()),
        v.description(
          'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      searchable: v.pipe(
        v.boolean(),
        v.description(
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are searchable by text queries in SearchService.Search. This field is ignored in a UserEvent. Only set if type text is set. Otherwise, a INVALID_ARGUMENT error is returned.",
        ),
      ),
      text: v.pipe(
        v.array(v.string()),
        v.description(
          'The textual values of this custom attribute. For example, `["yellow", "green"]` when the key is "color". Empty string is not allowed. Otherwise, an INVALID_ARGUMENT error is returned. Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
    }),
  ),
  v.description('A custom attribute that is not explicitly modeled in Product.'),
)

export type GoogleCloudRetailV2alphaCustomAttribute = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCustomAttributeSchema
>

export const GoogleCloudRetailV2alphaIntervalSchema = v.pipe(
  v.partial(
    v.object({
      exclusiveMaximum: v.pipe(v.number(), v.description('Exclusive upper bound.')),
      exclusiveMinimum: v.pipe(v.number(), v.description('Exclusive lower bound.')),
      maximum: v.pipe(v.number(), v.description('Inclusive upper bound.')),
      minimum: v.pipe(v.number(), v.description('Inclusive lower bound.')),
    }),
  ),
  v.description('A floating point interval.'),
)

export type GoogleCloudRetailV2alphaInterval = v.InferOutput<
  typeof GoogleCloudRetailV2alphaIntervalSchema
>

export const GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema = v.pipe(
  v.partial(
    v.object({
      originalPrice: v.pipe(
        GoogleCloudRetailV2alphaIntervalSchema,
        v.description(
          'The inclusive Product.pricing_info.original_price internal of all variant Product having the same Product.primary_product_id.',
        ),
      ),
      price: v.pipe(
        GoogleCloudRetailV2alphaIntervalSchema,
        v.description(
          'The inclusive Product.pricing_info.price interval of all variant Product having the same Product.primary_product_id.',
        ),
      ),
    }),
  ),
  v.description(
    'The price range of all variant Product having the same Product.primary_product_id.',
  ),
)

export type GoogleCloudRetailV2alphaPriceInfoPriceRange = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema
>

export const GoogleCloudRetailV2alphaPriceInfoSchema = v.pipe(
  v.partial(
    v.object({
      cost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The costs associated with the sale of a particular product. Used for gross profit reporting. * Profit = price - cost Google Merchant Center property [cost_of_goods_sold](https://support.google.com/merchants/answer/9017895).',
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'The 3-letter currency code defined in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html). If this field is an unrecognizable currency code, an INVALID_ARGUMENT error is returned. The Product.Type.VARIANT Products with the same Product.primary_product_id must share the same currency_code. Otherwise, a FAILED_PRECONDITION error is returned.',
        ),
      ),
      originalPrice: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Price of the product without any discount. If zero, by default set to be the price. If set, original_price should be greater than or equal to price, otherwise an INVALID_ARGUMENT error is thrown.',
        ),
      ),
      price: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Price of the product. Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371). Schema.org property [Offer.price](https://schema.org/price).',
        ),
      ),
      priceEffectiveTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the price starts to be effective. This can be set as a future timestamp, and the price is only used for search after price_effective_time. If so, the original_price must be set and original_price is used before price_effective_time. Do not set if price is always effective because it will cause additional latency during search.',
        ),
      ),
      priceExpireTime: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the price stops to be effective. The price is used for search before price_expire_time. If this field is set, the original_price must be set and original_price is used after price_expire_time. Do not set if price is always effective because it will cause additional latency during search.',
        ),
      ),
      priceRange: v.pipe(
        GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema,
        v.description(
          'Output only. The price range of all the child Product.Type.VARIANT Products grouped together on the Product.Type.PRIMARY Product. Only populated for Product.Type.PRIMARY Products. Note: This field is OUTPUT_ONLY for ProductService.GetProduct. Do not set this field in API requests.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The price information of a Product.'),
)

export type GoogleCloudRetailV2alphaPriceInfo = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPriceInfoSchema
>

export const GoogleCloudRetailV2alphaLocalInventorySchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), GoogleCloudRetailV2alphaCustomAttributeSchema),
        v.description(
          'Additional local inventory attributes, for example, store name, promotion tags, etc. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * At most 30 attributes are allowed. * The key must be a UTF-8 encoded string with a length limit of 32 characters. * The key must match the pattern: `a-zA-Z0-9*`. For example, key0LikeThis or KEY_1_LIKE_THIS. * The attribute values must be of the same type (text or number). * Only 1 value is allowed for each attribute. * For text values, the length limit is 256 UTF-8 characters. * The attribute does not support search. The `searchable` field should be unset or set to false. * The max summed total bytes of custom attribute keys and values per product is 5MiB.',
        ),
      ),
      fulfillmentTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Input only. Supported fulfillment types. Valid fulfillment type values include commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. All the elements must be distinct. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      placeId: v.pipe(
        v.string(),
        v.description('The place ID for the current set of inventory information.'),
      ),
      priceInfo: v.pipe(
        GoogleCloudRetailV2alphaPriceInfoSchema,
        v.description(
          'Product price and cost information. Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371).',
        ),
      ),
    }),
  ),
  v.description('The inventory information at a place (e.g. a store) identified by a place ID.'),
)

export type GoogleCloudRetailV2alphaLocalInventory = v.InferOutput<
  typeof GoogleCloudRetailV2alphaLocalInventorySchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      addMask: v.pipe(
        v.string(),
        v.description(
          'Indicates which inventory fields in the provided list of LocalInventory to update. The field is updated to the provided value. If a field is set while the place does not have a previous local inventory, the local inventory at that store is created. If a field is set while the value of that field is not provided, the original field value, if it exists, is deleted. If the mask is not set or set with empty paths, all inventory fields will be updated. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
        ),
      ),
      addTime: v.pipe(
        v.string(),
        v.description(
          'The time when the inventory updates are issued. Used to prevent out-of-order updates on local inventory fields. If not provided, the internal system time will be used.',
        ),
      ),
      allowMissing: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, and the Product is not found, the local inventory will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
        ),
      ),
      localInventories: v.pipe(
        v.array(GoogleCloudRetailV2alphaLocalInventorySchema),
        v.description(
          'Required. A list of inventory information at difference places. Each place is identified by its place ID. At most 3000 inventories are allowed per request.',
        ),
      ),
    }),
  ),
  v.description('Request message for ProductService.AddLocalInventories method.'),
)

export type GoogleCloudRetailV2alphaAddLocalInventoriesRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2alphaAddLocalInventoriesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2alphaAttributesConfigSchema = v.pipe(
  v.partial(
    v.object({
      attributeConfigLevel: v.pipe(
        v.picklist([
          'ATTRIBUTE_CONFIG_LEVEL_UNSPECIFIED',
          'PRODUCT_LEVEL_ATTRIBUTE_CONFIG',
          'CATALOG_LEVEL_ATTRIBUTE_CONFIG',
        ]),
        v.description('Output only. The AttributeConfigLevel used for this catalog.'),
        v.metadata({ readOnly: true }),
      ),
      catalogAttributes: v.pipe(
        v.record(v.string(), GoogleCloudRetailV2alphaCatalogAttributeSchema),
        v.description(
          "Enable attribute(s) config at catalog level. For example, indexable, dynamic_facetable, or searchable for each attribute. The key is catalog attribute's name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. The maximum number of catalog attributes allowed in a request is 1000.",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The fully qualified resource name of the attribute config. Format: `projects/*/locations/*/catalogs/*/attributesConfig`',
        ),
      ),
    }),
  ),
  v.description('Catalog level attribute config.'),
)

export type GoogleCloudRetailV2alphaAttributesConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAttributesConfigSchema
>

export const GoogleCloudRetailV2alphaAudienceSchema = v.pipe(
  v.partial(
    v.object({
      ageGroups: v.pipe(
        v.array(v.string()),
        v.description(
          'The age groups of the audience. Strongly encouraged to use the standard values: "newborn" (up to 3 months old), "infant" (3–12 months old), "toddler" (1–5 years old), "kids" (5–13 years old), "adult" (typically teens or older). At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [age_group](https://support.google.com/merchants/answer/6324463). Schema.org property [Product.audience.suggestedMinAge](https://schema.org/suggestedMinAge) and [Product.audience.suggestedMaxAge](https://schema.org/suggestedMaxAge).',
        ),
      ),
      genders: v.pipe(
        v.array(v.string()),
        v.description(
          'The genders of the audience. Strongly encouraged to use the standard values: "male", "female", "unisex". At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [gender](https://support.google.com/merchants/answer/6324479). Schema.org property [Product.audience.suggestedGender](https://schema.org/suggestedGender).',
        ),
      ),
    }),
  ),
  v.description("An intended audience of the Product for whom it's sold."),
)

export type GoogleCloudRetailV2alphaAudience = v.InferOutput<
  typeof GoogleCloudRetailV2alphaAudienceSchema
>

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      attributeKeys: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The attribute name keys of the CatalogAttributes to delete. A maximum of 1000 catalog attributes can be deleted in a batch.',
        ),
      ),
    }),
  ),
  v.description('Request for CatalogService.BatchRemoveCatalogAttributes method.'),
)

export type GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema
>

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      deletedCatalogAttributes: v.pipe(
        v.array(v.string()),
        v.description(
          'Catalog attributes that were deleted. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted.',
        ),
      ),
      resetCatalogAttributes: v.pipe(
        v.array(v.string()),
        v.description(
          'Catalog attributes that were reset. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request.',
        ),
      ),
    }),
  ),
  v.description('Response of the CatalogService.BatchRemoveCatalogAttributes.'),
)

export type GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema
>

export const GoogleCloudRetailV2alphaBigQueryOutputResultSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.pipe(v.string(), v.description('The ID of a BigQuery Dataset.')),
      tableId: v.pipe(v.string(), v.description('The ID of a BigQuery Table.')),
    }),
  ),
  v.description('A BigQuery output result.'),
)

export type GoogleCloudRetailV2alphaBigQueryOutputResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaBigQueryOutputResultSchema
>

export const GoogleTypeDateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleCloudRetailV2alphaBigQuerySourceSchema = v.pipe(
  v.partial(
    v.object({
      dataSchema: v.pipe(
        v.string(),
        v.description(
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: The schema is available here: https://support.google.com/analytics/answer/3437719. * `user_event_ga4`: The schema is available here: https://support.google.com/analytics/answer/7029846. Supported values for autocomplete imports: * `suggestions` (default): One JSON completion suggestion per line. * `denylist`: One JSON deny suggestion per line. * `allowlist`: One JSON allow suggestion per line.',
        ),
      ),
      datasetId: v.pipe(
        v.string(),
        v.description(
          'Required. The BigQuery data set to copy the data from with a length limit of 1,024 characters.',
        ),
      ),
      gcsStagingDir: v.pipe(
        v.string(),
        v.description(
          'Intermediate Cloud Storage directory used for the import with a length limit of 2,000 characters. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
        ),
      ),
      partitionDate: v.pipe(
        GoogleTypeDateSchema,
        v.description(
          "BigQuery time partitioned table's _PARTITIONDATE in YYYY-MM-DD format. Only supported in ImportProductsRequest.",
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description(
          'The project ID (can be project # or ID) that the BigQuery source is in with a length limit of 128 characters. If not specified, inherits the project ID from the parent request.',
        ),
      ),
      tableId: v.pipe(
        v.string(),
        v.description(
          'Required. The BigQuery table to copy the data from with a length limit of 1,024 characters.',
        ),
      ),
    }),
  ),
  v.description('BigQuery source import data from.'),
)

export type GoogleCloudRetailV2alphaBigQuerySource = v.InferOutput<
  typeof GoogleCloudRetailV2alphaBigQuerySourceSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema = v.pipe(
  v.partial(
    v.object({
      primaryFeedId: v.pipe(v.string(), v.description('Merchant Center primary feed ID.')),
      primaryFeedName: v.pipe(
        v.string(),
        v.description(
          'Merchant Center primary feed name. The name is used for the display purposes only.',
        ),
      ),
    }),
  ),
  v.description('Merchant Center Feed filter criterion.'),
)

export type GoogleCloudRetailV2alphaMerchantCenterFeedFilter = v.InferOutput<
  typeof GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterLinkSchema = v.pipe(
  v.partial(
    v.object({
      branchId: v.pipe(
        v.string(),
        v.description(
          "The branch ID (e.g. 0/1/2) within this catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch ID can only have one linked merchant center account ID.",
        ),
      ),
      destinations: v.pipe(
        v.array(v.string()),
        v.description(
          'String representing the destination to import for, all if left empty. List of possible values is given in [Included destination](https://support.google.com/merchants/answer/7501026). List of allowed string values: "Shopping_ads", "Buy_on_google_listings", "Display_ads", "Local_inventory _ads", "Free_listings", "Free_local_listings" NOTE: The string values are case sensitive.',
        ),
      ),
      feeds: v.pipe(
        v.array(GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema),
        v.description(
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty no language filtering will be performed. Example value: `en`.',
        ),
      ),
      merchantCenterAccountId: v.pipe(
        v.string(),
        v.description(
          'Required. The linked [Merchant center account ID](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Region code of offers to accept. 2-letter Uppercase ISO 3166-1 alpha-2 code. List of values can be found [here](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry) under the `region` tag. If left blank no region filtering will be performed. Example value: `US`.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  ),
)

export type GoogleCloudRetailV2alphaMerchantCenterLink = v.InferOutput<
  typeof GoogleCloudRetailV2alphaMerchantCenterLinkSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema = v.pipe(
  v.partial(
    v.object({
      links: v.pipe(
        v.array(GoogleCloudRetailV2alphaMerchantCenterLinkSchema),
        v.description('Links between Merchant Center accounts and branches.'),
      ),
    }),
  ),
  v.description(
    'Configures Merchant Center linking. Links contained in the config will be used to sync data from a Merchant Center account to a Cloud Retail branch.',
  ),
)

export type GoogleCloudRetailV2alphaMerchantCenterLinkingConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema
>

export const GoogleCloudRetailV2alphaProductLevelConfigSchema = v.pipe(
  v.partial(
    v.object({
      ingestionProductType: v.pipe(
        v.string(),
        v.description(
          'The type of Products allowed to be ingested into the catalog. Acceptable values are: * `primary` (default): You can ingest Products of all types. When ingesting a Product, its type will default to Product.Type.PRIMARY if unset. * `variant` (incompatible with Retail Search): You can only ingest Product.Type.VARIANT Products. This means Product.primary_product_id cannot be empty. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `variant` and merchant_center_product_id_field is `itemGroupId`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
        ),
      ),
      merchantCenterProductIdField: v.pipe(
        v.string(),
        v.description(
          'Which field of [Merchant Center Product](/bigquery-transfer/docs/merchant-center-products-schema) should be imported as Product.id. Acceptable values are: * `offerId` (default): Import `offerId` as the product ID. * `itemGroupId`: Import `itemGroupId` as the product ID. Notice that Retail API will choose one item from the ones with the same `itemGroupId`, and use it to represent the item group. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `itemGroupId` and ingestion_product_type is `variant`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
        ),
      ),
    }),
  ),
  v.description(
    'Configures what level the product should be uploaded with regards to how users will be send events and how predictions will be made.',
  ),
)

export type GoogleCloudRetailV2alphaProductLevelConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaProductLevelConfigSchema
>

export const GoogleCloudRetailV2alphaCatalogSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. The catalog display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      merchantCenterLinkingConfig: v.pipe(
        GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema,
        v.description(
          'The Merchant Center linking configuration. Once a link is added, the data stream from Merchant Center to Cloud Retail will be enabled automatically. The requester must have access to the merchant center account in order to make changes to this field.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Required. Immutable. The fully qualified resource name of the catalog.'),
      ),
      productLevelConfig: v.pipe(
        GoogleCloudRetailV2alphaProductLevelConfigSchema,
        v.description('Required. The product level configuration.'),
      ),
    }),
  ),
  v.description('The catalog configuration.'),
)

export type GoogleCloudRetailV2alphaCatalog = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCatalogSchema
>

export const GoogleCloudRetailV2alphaColorInfoSchema = v.pipe(
  v.partial(
    v.object({
      colorFamilies: v.pipe(
        v.array(v.string()),
        v.description(
          'The standard color families. Strongly recommended to use the following standard color groups: "Red", "Pink", "Orange", "Yellow", "Purple", "Green", "Cyan", "Blue", "Brown", "White", "Gray", "Black" and "Mixed". Normally it is expected to have only 1 color family. May consider using single "Mixed" instead of multiple values. A maximum of 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
        ),
      ),
      colors: v.pipe(
        v.array(v.string()),
        v.description(
          'The color display names, which may be different from standard color family names, such as the color aliases used in the website frontend. Normally it is expected to have only 1 color. May consider using single "Mixed" instead of multiple values. A maximum of 75 colors are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
        ),
      ),
    }),
  ),
  v.description('The color information of a Product.'),
)

export type GoogleCloudRetailV2alphaColorInfo = v.InferOutput<
  typeof GoogleCloudRetailV2alphaColorInfoSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema = v.pipe(
  v.partial(
    v.object({
      suggestions: v.pipe(
        v.array(v.string()),
        v.description('The list of suggestions for the attribute.'),
      ),
    }),
  ),
  v.description('Resource that represents attribute results.'),
)

export type GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema
>

export const GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.string(), v.description('Number of items that have this facet value.')),
      interval: v.pipe(
        GoogleCloudRetailV2alphaIntervalSchema,
        v.description('Interval value for a facet, such as [10, 20) for facet "price".'),
      ),
      maxValue: v.pipe(
        v.number(),
        v.description(
          'The maximum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
        ),
      ),
      minValue: v.pipe(
        v.number(),
        v.description(
          'The minimum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('Text value of a facet, such as "Black" for facet "colorFamilies".'),
      ),
    }),
  ),
  v.description('A facet value which contains value names and their count.'),
)

export type GoogleCloudRetailV2alphaSearchResponseFacetFacetValue = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema
>

export const GoogleCloudRetailV2alphaSearchResponseFacetSchema = v.pipe(
  v.partial(
    v.object({
      dynamicFacet: v.pipe(
        v.boolean(),
        v.description('Whether the facet is dynamically generated.'),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'The key for this facet. E.g., "colorFamilies" or "price" or "attributes.attr1".',
        ),
      ),
      values: v.pipe(
        v.array(GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema),
        v.description('The facet values for this field.'),
      ),
    }),
  ),
  v.description('A facet result.'),
)

export type GoogleCloudRetailV2alphaSearchResponseFacet = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchResponseFacetSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), GoogleCloudRetailV2alphaCustomAttributeSchema),
        v.description(
          'Custom attributes for the suggestion term. * For "user-data", the attributes are additional custom attributes ingested through BigQuery. * For "cloud-retail", the attributes are product attributes generated by Cloud Retail. It requires UserEvent.product_details is imported properly.',
        ),
      ),
      facets: v.pipe(
        v.array(GoogleCloudRetailV2alphaSearchResponseFacetSchema),
        v.description(
          'Facet information for the suggestion term. Gives the number of items resulting from a search with this suggestion term for each facet. This is an experimental feature for limited customers. If you want to receive this facet information, reach out to the Retail support team.',
        ),
      ),
      suggestion: v.pipe(v.string(), v.description('The suggestion for the query.')),
      totalProductCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total number of products associated with a search with this suggestion. This is an experimental feature for limited customers. If you want to receive this product count information, reach out to the Retail support team.',
        ),
      ),
    }),
  ),
  v.description('Resource that represents completion results.'),
)

export type GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema = v.pipe(
  v.partial(
    v.object({ recentSearch: v.pipe(v.string(), v.description('The recent search query.')) }),
  ),
  v.description('Recent search of this user.'),
)

export type GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributeResults: v.pipe(
        v.record(v.string(), GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema),
        v.description(
          'A map of matched attribute suggestions. This field is only available for "cloud-retail" dataset. Current supported keys: * `brands` * `categories`',
        ),
      ),
      attributionToken: v.pipe(
        v.string(),
        v.description(
          'A unique complete token. This should be included in the UserEvent.completion_detail for search events resulting from this completion, which enables accurate attribution of complete model performance.',
        ),
      ),
      completionResults: v.pipe(
        v.array(GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema),
        v.description(
          'Results of the matching suggestions. The result list is ordered and the first result is top suggestion.',
        ),
      ),
      recentSearchResults: v.pipe(
        v.array(GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema),
        v.description(
          'Matched recent searches of this user. The maximum number of recent searches is 10. This field is a restricted feature. Contact Retail Search support team if you are interested in enabling it. This feature is only available when CompleteQueryRequest.visitor_id field is set and UserEvent is imported. The recent searches satisfy the follow rules: * They are ordered from latest to oldest. * They are matched with CompleteQueryRequest.query case insensitively. * They are transformed to lower case. * They are UTF-8 safe. Recent searches are deduplicated. More recent searches will be reserved when duplication happens.',
        ),
      ),
    }),
  ),
  v.description('Response of the autocomplete query.'),
)

export type GoogleCloudRetailV2alphaCompleteQueryResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseSchema
>

export const GoogleCloudRetailV2alphaCompletionDataInputConfigSchema = v.pipe(
  v.partial(
    v.object({
      bigQuerySource: v.pipe(
        GoogleCloudRetailV2alphaBigQuerySourceSchema,
        v.description(
          'Required. BigQuery input source. Add the IAM permission "BigQuery Data Viewer" for cloud-retail-customer-data-access@system.gserviceaccount.com before using this feature otherwise an error is thrown.',
        ),
      ),
    }),
  ),
  v.description('The input config source for completion data.'),
)

export type GoogleCloudRetailV2alphaCompletionDataInputConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCompletionDataInputConfigSchema
>

export const GoogleCloudRetailV2alphaCompletionConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowlistInputConfig: v.pipe(
        GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
        v.description(
          'Output only. The source data for the latest import of the autocomplete allowlist phrases.',
        ),
        v.metadata({ readOnly: true }),
      ),
      autoLearning: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the auto learning function is enabled. Auto learning uses user data to generate suggestions using ML techniques. Default value is false. Only after enabling auto learning can users use `cloud-retail` data in CompleteQueryRequest.',
        ),
      ),
      denylistInputConfig: v.pipe(
        GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
        v.description(
          'Output only. The source data for the latest import of the autocomplete denylist phrases.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastAllowlistImportOperation: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the LRO corresponding to the latest allowlist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastDenylistImportOperation: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the LRO corresponding to the latest denylist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastSuggestionsImportOperation: v.pipe(
        v.string(),
        v.description(
          'Output only. Name of the LRO corresponding to the latest suggestion terms list import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      matchingOrder: v.pipe(
        v.string(),
        v.description(
          "Specifies the matching order for autocomplete suggestions, e.g., a query consisting of 'sh' with 'out-of-order' specified would suggest \"women's shoes\", whereas a query of 'red s' with 'exact-prefix' specified would suggest \"red shoes\". Currently supported values: * 'out-of-order' * 'exact-prefix' Default value: 'exact-prefix'.",
        ),
      ),
      maxSuggestions: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of autocomplete suggestions returned per term. Default value is 20. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
        ),
      ),
      minPrefixLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The minimum number of characters needed to be typed in order to get suggestions. Default value is 2. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Fully qualified name `projects/*/locations/*/catalogs/*/completionConfig`',
        ),
      ),
      suggestionsInputConfig: v.pipe(
        GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
        v.description(
          'Output only. The source data for the latest import of the autocomplete suggestion phrases.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Catalog level autocomplete config for customers to customize autocomplete feature's settings.",
  ),
)

export type GoogleCloudRetailV2alphaCompletionConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCompletionConfigSchema
>

export const GoogleCloudRetailV2alphaCompletionDetailSchema = v.pipe(
  v.partial(
    v.object({
      completionAttributionToken: v.pipe(
        v.string(),
        v.description('Completion attribution token in CompleteQueryResponse.attribution_token.'),
      ),
      selectedPosition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'End user selected CompleteQueryResponse.CompletionResult.suggestion position, starting from 0.',
        ),
      ),
      selectedSuggestion: v.pipe(
        v.string(),
        v.description('End user selected CompleteQueryResponse.CompletionResult.suggestion.'),
      ),
    }),
  ),
  v.description(
    'Detailed completion information including completion attribution token and clicked completion info.',
  ),
)

export type GoogleCloudRetailV2alphaCompletionDetail = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCompletionDetailSchema
>

export const GoogleCloudRetailV2alphaConditionTimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description('End of time range. Range is inclusive.')),
      startTime: v.pipe(v.string(), v.description('Start of time range. Range is inclusive.')),
    }),
  ),
  v.description(
    'Used for time-dependent conditions. Example: Want to have rule applied for week long sale.',
  ),
)

export type GoogleCloudRetailV2alphaConditionTimeRange = v.InferOutput<
  typeof GoogleCloudRetailV2alphaConditionTimeRangeSchema
>

export const GoogleCloudRetailV2alphaConditionQueryTermSchema = v.pipe(
  v.partial(
    v.object({
      fullMatch: v.pipe(
        v.boolean(),
        v.description('Whether this is supposed to be a full or partial match.'),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the term to match on. Value cannot be empty. Value can have at most 3 terms if specified as a partial match. Each space separated string is considered as one term. For example, "a b c" is 3 terms and allowed, but " a b c d" is 4 terms and not allowed for a partial match.',
        ),
      ),
    }),
  ),
  v.description('Query terms that we want to match on.'),
)

export type GoogleCloudRetailV2alphaConditionQueryTerm = v.InferOutput<
  typeof GoogleCloudRetailV2alphaConditionQueryTermSchema
>

export const GoogleCloudRetailV2alphaConditionSchema = v.pipe(
  v.partial(
    v.object({
      activeTimeRange: v.pipe(
        v.array(GoogleCloudRetailV2alphaConditionTimeRangeSchema),
        v.description(
          'Range of time(s) specifying when Condition is active. Condition true if any time range matches.',
        ),
      ),
      queryTerms: v.pipe(
        v.array(GoogleCloudRetailV2alphaConditionQueryTermSchema),
        v.description(
          'A list (up to 10 entries) of terms to match the query on. If not specified, match all queries. If many query terms are specified, the condition is matched if any of the terms is a match (i.e. using the OR operator).',
        ),
      ),
    }),
  ),
  v.description(
    "Metadata that is used to define a condition that triggers an action. A valid condition must specify at least one of 'query_terms' or 'products_filter'. If multiple fields are specified, the condition is met if all the fields are satisfied e.g. if a set of query terms and product_filter are set, then only items matching the product_filter for requests with a query matching the query terms wil get boosted.",
  ),
)

export type GoogleCloudRetailV2alphaCondition = v.InferOutput<
  typeof GoogleCloudRetailV2alphaConditionSchema
>

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema = v.pipe(
  v.partial(
    v.object({
      caseInsensitive: v.pipe(
        v.boolean(),
        v.description(
          'True to make facet keys case insensitive when getting faceting values with prefixes or contains; false otherwise.',
        ),
      ),
      contains: v.pipe(
        v.array(v.string()),
        v.description(
          'Only get facet values that contains the given strings. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "contains" to "Shoe", the "categories" facet will give only "Women > Shoe" and "Men > Shoe". Only supported on textual fields. Maximum is 10.',
        ),
      ),
      intervals: v.pipe(
        v.array(GoogleCloudRetailV2alphaIntervalSchema),
        v.description(
          'Set only if values should be bucketized into intervals. Must be set for facets with numerical values. Must not be set for facet with text values. Maximum number of intervals is 40. For all numerical facet keys that appear in the list of products from the catalog, the percentiles 0, 10, 30, 50, 70, 90 and 100 are computed from their distribution weekly. If the model assigns a high score to a numerical facet key and its intervals are not specified in the search request, these percentiles will become the bounds for its intervals and will be returned in the response. If the facet key intervals are specified in the request, then the specified intervals will be returned instead.',
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description(
          'Required. Supported textual and numerical facet keys in Product object, over which the facet values are computed. Facet key is case-sensitive. Allowed facet keys when FacetKey.query is not specified: * textual_field = * "brands" * "categories" * "genders" * "ageGroups" * "availability" * "colorFamilies" * "colors" * "sizes" * "materials" * "patterns" * "conditions" * "attributes.key" * "pickupInStore" * "shipToStore" * "sameDayDelivery" * "nextDayDelivery" * "customFulfillment1" * "customFulfillment2" * "customFulfillment3" * "customFulfillment4" * "customFulfillment5" * "inventory(place_id,attributes.key)" * numerical_field = * "price" * "discount" * "rating" * "ratingCount" * "attributes.key" * "inventory(place_id,price)" * "inventory(place_id,original_price)" * "inventory(place_id,attributes.key)"',
        ),
      ),
      orderBy: v.pipe(
        v.string(),
        v.description(
          'The order in which SearchResponse.Facet.values are returned. Allowed values are: * "count desc", which means order by SearchResponse.Facet.values.count descending. * "value desc", which means order by SearchResponse.Facet.values.value descending. Only applies to textual facets. If not set, textual values are sorted in [natural order](https://en.wikipedia.org/wiki/Natural_sort_order); numerical intervals are sorted in the order given by FacetSpec.FacetKey.intervals; FulfillmentInfo.place_ids are sorted in the order given by FacetSpec.FacetKey.restricted_values.',
        ),
      ),
      prefixes: v.pipe(
        v.array(v.string()),
        v.description(
          'Only get facet values that start with the given string prefix. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "prefixes" to "Women", the "categories" facet will give only "Women > Shoe" and "Women > Dress". Only supported on textual fields. Maximum is 10.',
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'The query that is used to compute facet for the given facet key. When provided, it will override the default behavior of facet computation. The query syntax is the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Notice that there is no limitation on FacetKey.key when query is specified. In the response, SearchResponse.Facet.values.value will be always "1" and SearchResponse.Facet.values.count will be the number of results that match the query. For example, you can set a customized facet for "shipToStore", where FacetKey.key is "customizedShipToStore", and FacetKey.query is "availability: ANY(\\"IN_STOCK\\") AND shipToStore: ANY(\\"123\\")". Then the facet will count the products that are both in stock and ship to store "123".',
        ),
      ),
      restrictedValues: v.pipe(
        v.array(v.string()),
        v.description(
          'Only get facet for the given restricted values. For example, when using "pickupInStore" as key and set restricted values to ["store123", "store456"], only facets for "store123" and "store456" are returned. Only supported on predefined textual fields, custom textual attributes and fulfillments. Maximum is 20. Must be set for the fulfillment facet keys: * pickupInStore * shipToStore * sameDayDelivery * nextDayDelivery * customFulfillment1 * customFulfillment2 * customFulfillment3 * customFulfillment4 * customFulfillment5',
        ),
      ),
      returnMinMax: v.pipe(
        v.boolean(),
        v.description(
          'Returns the min and max value for each numerical facet intervals. Ignored for textual facets.',
        ),
      ),
    }),
  ),
  v.description('Specifies how a facet is computed.'),
)

export type GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKey = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema
>

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema = v.pipe(
  v.partial(
    v.object({
      enableDynamicPosition: v.pipe(
        v.boolean(),
        v.description(
          'Enables dynamic position for this facet. If set to true, the position of this facet among all facets in the response is determined by Google Retail Search. It will be ordered together with dynamic facets if dynamic facets is enabled. If set to false, the position of this facet in the response will be the same as in the request, and it will be ranked before the facets with dynamic position enable and all dynamic facets. For example, you may always want to have rating facet returned in the response, but it\'s not necessarily to always display the rating facet at the top. In that case, you can set enable_dynamic_position to true so that the position of rating facet in response will be determined by Google Retail Search. Another example, assuming you have the following facets in the request: * "rating", enable_dynamic_position = true * "price", enable_dynamic_position = false * "brands", enable_dynamic_position = false And also you have a dynamic facets enable, which will generate a facet \'gender\'. Then the final order of the facets in the response can be ("price", "brands", "rating", "gender") or ("price", "brands", "gender", "rating") depends on how Google Retail Search orders "gender" and "rating" facets. However, notice that "price" and "brands" will always be ranked at 1st and 2nd position since their enable_dynamic_position are false.',
        ),
      ),
      excludedFilterKeys: v.pipe(
        v.array(v.string()),
        v.description(
          'List of keys to exclude when faceting. By default, FacetKey.key is not excluded from the filter unless it is listed in this field. Listing a facet key in this field allows its values to appear as facet results, even when they are filtered out of search results. Using this field does not affect what search results are returned. For example, suppose there are 100 products with the color facet "Red" and 200 products with the color facet "Blue". A query containing the filter "colorFamilies:ANY("Red")" and having "colorFamilies" as FacetKey.key would by default return only "Red" products in the search results, and also return "Red" with count 100 as the only color facet. Although there are also blue products available, "Blue" would not be shown as an available facet value. If "colorFamilies" is listed in "excludedFilterKeys", then the query returns the facet values "Red" with count 100 and "Blue" with count 200, because the "colorFamilies" key is now excluded from the filter. Because this field doesn\'t affect search results, the search results are still correctly filtered to return only "Red" products. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      facetKey: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema,
        v.description('Required. The facet key specification.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum of facet values that should be returned for this facet. If unspecified, defaults to 50. The maximum allowed value is 300. Values above 300 will be coerced to 300. If this field is negative, an INVALID_ARGUMENT is returned.',
        ),
      ),
    }),
  ),
  v.description('A facet specification to perform faceted search.'),
)

export type GoogleCloudRetailV2alphaSearchRequestFacetSpec = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema
>

export const GoogleCloudRetailV2alphaRuleBoostActionSchema = v.pipe(
  v.partial(
    v.object({
      boost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Strength of the condition boost, which must be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
        ),
      ),
      productsFilter: v.pipe(
        v.string(),
        v.description(
          'The filter can have a max size of 5000 characters. An expression which specifies which products to apply an action to. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
        ),
      ),
    }),
  ),
  v.description('A boost action to apply to results matching condition specified above.'),
)

export type GoogleCloudRetailV2alphaRuleBoostAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleBoostActionSchema
>

export const GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema = v.pipe(
  v.partial(
    v.object({
      doNotAssociateTerms: v.pipe(
        v.array(v.string()),
        v.description('Cannot contain duplicates or the query term. Can specify up to 100 terms.'),
      ),
      queryTerms: v.pipe(
        v.array(v.string()),
        v.description(
          'Terms from the search query. Will not consider do_not_associate_terms for search if in search query. Can specify up to 100 terms.',
        ),
      ),
      terms: v.pipe(
        v.array(v.string()),
        v.description('Will be [deprecated = true] post migration;'),
      ),
    }),
  ),
  v.description(
    'Prevents `query_term` from being associated with specified terms during search. Example: Don\'t associate "gShoe" and "cheap".',
  ),
)

export type GoogleCloudRetailV2alphaRuleDoNotAssociateAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema
>

export const GoogleCloudRetailV2alphaRuleFilterActionSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.pipe(
        v.string(),
        v.description(
          'A filter to apply on the matching condition results. Supported features: * filter must be set. * Filter syntax is identical to SearchRequest.filter. See more details at the Retail Search [user guide](/retail/search/docs/filter-and-order#filter). * To filter products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
        ),
      ),
    }),
  ),
  v.description(
    "* Rule Condition: - No Condition.query_terms provided is a global match. - 1 or more Condition.query_terms provided are combined with OR operator. * Action Input: The request query and filter that are applied to the retrieved products, in addition to any filters already provided with the SearchRequest. The AND operator is used to combine the query's existing filters with the filter rule(s). NOTE: May result in 0 results when filters conflict. * Action Result: Filters the returned objects to be ONLY those that passed the filter.",
  ),
)

export type GoogleCloudRetailV2alphaRuleFilterAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleFilterActionSchema
>

export const GoogleCloudRetailV2alphaRuleIgnoreActionSchema = v.pipe(
  v.partial(
    v.object({
      ignoreTerms: v.pipe(
        v.array(v.string()),
        v.description('Terms to ignore in the search query.'),
      ),
    }),
  ),
  v.description(
    'Prevents a term in the query from being used in search. Example: Don\'t search for "shoddy".',
  ),
)

export type GoogleCloudRetailV2alphaRuleIgnoreAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleIgnoreActionSchema
>

export const GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema = v.pipe(
  v.partial(
    v.object({
      onewayTerms: v.pipe(
        v.array(v.string()),
        v.description('Will be [deprecated = true] post migration;'),
      ),
      queryTerms: v.pipe(
        v.array(v.string()),
        v.description(
          'Terms from the search query. Will treat synonyms as their synonyms. Not themselves synonyms of the synonyms. Can specify up to 100 terms.',
        ),
      ),
      synonyms: v.pipe(
        v.array(v.string()),
        v.description(
          'Defines a set of synonyms. Cannot contain duplicates. Can specify up to 100 synonyms.',
        ),
      ),
    }),
  ),
  v.description(
    'Maps a set of terms to a set of synonyms. Set of synonyms will be treated as synonyms of each query term only. `query_terms` will not be treated as synonyms of each other. Example: "sneakers" will use a synonym of "shoes". "shoes" will not use a synonym of "sneakers".',
  ),
)

export type GoogleCloudRetailV2alphaRuleOnewaySynonymsAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema
>

export const GoogleCloudRetailV2alphaRuleRedirectActionSchema = v.pipe(
  v.partial(
    v.object({
      redirectUri: v.pipe(
        v.string(),
        v.description('URL must have length equal or less than 2000 characters.'),
      ),
    }),
  ),
  v.description(
    'Redirects a shopper to a specific page. * Rule Condition: - Must specify Condition.query_terms. * Action Input: Request Query * Action Result: Redirects shopper to provided uri.',
  ),
)

export type GoogleCloudRetailV2alphaRuleRedirectAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleRedirectActionSchema
>

export const GoogleCloudRetailV2alphaRuleReplacementActionSchema = v.pipe(
  v.partial(
    v.object({
      queryTerms: v.pipe(
        v.array(v.string()),
        v.description(
          'Terms from the search query. Will be replaced by replacement term. Can specify up to 100 terms.',
        ),
      ),
      replacementTerm: v.pipe(v.string(), v.description('Term that will be used for replacement.')),
      term: v.pipe(v.string(), v.description('Will be [deprecated = true] post migration;')),
    }),
  ),
  v.description(
    'Replaces a term in the query. Multiple replacement candidates can be specified. All `query_terms` will be replaced with the replacement term. Example: Replace "gShoe" with "google shoe".',
  ),
)

export type GoogleCloudRetailV2alphaRuleReplacementAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleReplacementActionSchema
>

export const GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema = v.pipe(
  v.partial(
    v.object({
      synonyms: v.pipe(
        v.array(v.string()),
        v.description(
          'Defines a set of synonyms. Can specify up to 100 synonyms. Must specify at least 2 synonyms.',
        ),
      ),
    }),
  ),
  v.description(
    'Creates a set of terms that will be treated as synonyms of each other. Example: synonyms of "sneakers" and "shoes": * "sneakers" will use a synonym of "shoes". * "shoes" will use a synonym of "sneakers".',
  ),
)

export type GoogleCloudRetailV2alphaRuleTwowaySynonymsAction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema
>

export const GoogleCloudRetailV2alphaRuleSchema = v.pipe(
  v.partial(
    v.object({
      boostAction: v.pipe(
        GoogleCloudRetailV2alphaRuleBoostActionSchema,
        v.description('A boost action.'),
      ),
      condition: v.pipe(
        GoogleCloudRetailV2alphaConditionSchema,
        v.description(
          'Required. The condition that triggers the rule. If the condition is empty, the rule will always apply.',
        ),
      ),
      doNotAssociateAction: v.pipe(
        GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema,
        v.description('Prevents term from being associated with other terms.'),
      ),
      filterAction: v.pipe(
        GoogleCloudRetailV2alphaRuleFilterActionSchema,
        v.description('Filters results.'),
      ),
      ignoreAction: v.pipe(
        GoogleCloudRetailV2alphaRuleIgnoreActionSchema,
        v.description('Ignores specific terms from query during search.'),
      ),
      onewaySynonymsAction: v.pipe(
        GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema,
        v.description(
          'Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term.',
        ),
      ),
      redirectAction: v.pipe(
        GoogleCloudRetailV2alphaRuleRedirectActionSchema,
        v.description('Redirects a shopper to a specific page.'),
      ),
      replacementAction: v.pipe(
        GoogleCloudRetailV2alphaRuleReplacementActionSchema,
        v.description('Replaces specific terms in the query.'),
      ),
      twowaySynonymsAction: v.pipe(
        GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema,
        v.description('Treats a set of terms as synonyms of one another.'),
      ),
    }),
  ),
  v.description(
    'A rule is a condition-action pair * A condition defines when a rule is to be triggered. * An action specifies what occurs on that trigger. Currently rules only work for controls with SOLUTION_TYPE_SEARCH.',
  ),
)

export type GoogleCloudRetailV2alphaRule = v.InferOutput<typeof GoogleCloudRetailV2alphaRuleSchema>

export const GoogleCloudRetailV2alphaControlSchema = v.pipe(
  v.partial(
    v.object({
      associatedServingConfigIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.',
        ),
      ),
      facetSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema,
        v.description(
          'A facet specification to perform faceted search. Note that this field is deprecated and will throw NOT_IMPLEMENTED if used for creating a control.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`',
        ),
      ),
      rule: v.pipe(
        GoogleCloudRetailV2alphaRuleSchema,
        v.description(
          'A rule control - a condition-action pair. Enacts a set action when the condition is triggered. For example: Boost "gShoe" when query full matches "Running Shoes".',
        ),
      ),
      searchSolutionUseCase: v.pipe(
        v.array(
          v.picklist([
            'SEARCH_SOLUTION_USE_CASE_UNSPECIFIED',
            'SEARCH_SOLUTION_USE_CASE_SEARCH',
            'SEARCH_SOLUTION_USE_CASE_BROWSE',
          ]),
        ),
        v.description(
          'Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.',
        ),
      ),
      solutionTypes: v.pipe(
        v.array(
          v.picklist([
            'SOLUTION_TYPE_UNSPECIFIED',
            'SOLUTION_TYPE_RECOMMENDATION',
            'SOLUTION_TYPE_SEARCH',
          ]),
        ),
        v.description(
          'Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.',
        ),
      ),
    }),
  ),
  v.description(
    'Configures dynamic metadata that can be linked to a ServingConfig and affect search or recommendation results at serving time.',
  ),
)

export type GoogleCloudRetailV2alphaControl = v.InferOutput<
  typeof GoogleCloudRetailV2alphaControlSchema
>

export const GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description('Common metadata related to the progress of the operations.'),
)

export type GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadataSchema
>

export const GoogleCloudRetailV2alphaCreateModelMetadataSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
        ),
      ),
    }),
  ),
  v.description('Metadata associated with a create operation.'),
)

export type GoogleCloudRetailV2alphaCreateModelMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaCreateModelMetadataSchema
>

export const GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema = v.pipe(
  v.partial(
    v.object({
      experimentServingConfig: v.pipe(
        v.string(),
        v.description(
          'The fully qualified resource name of the serving config VariantArm.serving_config_id responsible for generating the search response. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
        ),
      ),
      originalServingConfig: v.pipe(
        v.string(),
        v.description(
          'The fully qualified resource name of the original SearchRequest.placement in the search request prior to reassignment by experiment API. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
        ),
      ),
    }),
  ),
  v.description('Metadata for active serving config A/B tests.'),
)

export type GoogleCloudRetailV2alphaExperimentInfoServingConfigExperiment = v.InferOutput<
  typeof GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema
>

export const GoogleCloudRetailV2alphaExperimentInfoSchema = v.pipe(
  v.partial(
    v.object({
      experiment: v.pipe(
        v.string(),
        v.description(
          'The fully qualified resource name of the experiment that provides the serving config under test, should an active experiment exist. For example: `projects/*/locations/global/catalogs/default_catalog/experiments/experiment_id`',
        ),
      ),
      servingConfigExperiment: v.pipe(
        GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema,
        v.description('A/B test between existing Cloud Retail Search ServingConfigs.'),
      ),
    }),
  ),
  v.description('Metadata for active A/B testing Experiments.'),
)

export type GoogleCloudRetailV2alphaExperimentInfo = v.InferOutput<
  typeof GoogleCloudRetailV2alphaExperimentInfoSchema
>

export const GoogleCloudRetailV2alphaExportErrorsConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
        ),
      ),
    }),
  ),
  v.description('Configuration of destination for Export related errors.'),
)

export type GoogleCloudRetailV2alphaExportErrorsConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaExportErrorsConfigSchema
>

export const GoogleCloudRetailV2alphaExportMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2alphaExportMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaExportMetadataSchema
>

export const GoogleCloudRetailV2alphaGcsOutputResultSchema = v.pipe(
  v.partial(v.object({ outputUri: v.pipe(v.string(), v.description('The uri of Gcs output')) })),
  v.description('A Gcs output result.'),
)

export type GoogleCloudRetailV2alphaGcsOutputResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaGcsOutputResultSchema
>

export const GoogleCloudRetailV2alphaOutputResultSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryResult: v.pipe(
        v.array(GoogleCloudRetailV2alphaBigQueryOutputResultSchema),
        v.description('The BigQuery location where the result is stored.'),
      ),
      gcsResult: v.pipe(
        v.array(GoogleCloudRetailV2alphaGcsOutputResultSchema),
        v.description('The Google Cloud Storage location where the result is stored.'),
      ),
    }),
  ),
  v.description(
    'Output result that stores the information about where the exported data is stored.',
  ),
)

export type GoogleCloudRetailV2alphaOutputResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaOutputResultSchema
>

export const GoogleCloudRetailV2alphaExportProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2alphaExportErrorsConfigSchema,
        v.description('This field is never set.'),
      ),
      outputResult: v.pipe(
        GoogleCloudRetailV2alphaOutputResultSchema,
        v.description('Output result indicating where the data were exported to.'),
      ),
    }),
  ),
  v.description(
    'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2alphaExportProductsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaExportProductsResponseSchema
>

export const GoogleCloudRetailV2alphaExportUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2alphaExportErrorsConfigSchema,
        v.description('This field is never set.'),
      ),
      outputResult: v.pipe(
        GoogleCloudRetailV2alphaOutputResultSchema,
        v.description('Output result indicating where the data were exported to.'),
      ),
    }),
  ),
  v.description(
    'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2alphaExportUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaExportUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaFulfillmentInfoSchema = v.pipe(
  v.partial(
    v.object({
      placeIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The IDs for this type, such as the store IDs for FulfillmentInfo.type.pickup-in-store or the region IDs for FulfillmentInfo.type.same-day-delivery. A maximum of 3000 values are allowed. Each value must be a string with a length limit of 30 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
        ),
      ),
    }),
  ),
  v.description(
    'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods.',
  ),
)

export type GoogleCloudRetailV2alphaFulfillmentInfo = v.InferOutput<
  typeof GoogleCloudRetailV2alphaFulfillmentInfoSchema
>

export const GoogleCloudRetailV2alphaGcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      dataSchema: v.pipe(
        v.string(),
        v.description(
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: Using https://support.google.com/analytics/answer/3437719. Supported values for control imports: * `control` (default): One JSON Control per line. Supported values for catalog attribute imports: * `catalog_attribute` (default): One CSV CatalogAttribute per line.',
        ),
      ),
      inputUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing product information](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
        ),
      ),
    }),
  ),
  v.description('Google Cloud Storage location for input content.'),
)

export type GoogleCloudRetailV2alphaGcsSource = v.InferOutput<
  typeof GoogleCloudRetailV2alphaGcsSourceSchema
>

export const GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema = v.pipe(
  v.partial(
    v.object({
      branch: v.pipe(
        v.string(),
        v.description('Full resource name of the branch id currently set as default branch.'),
      ),
      note: v.pipe(
        v.string(),
        v.description(
          'This corresponds to SetDefaultBranchRequest.note field, when this branch was set as default.',
        ),
      ),
      setTime: v.pipe(v.string(), v.description('The time when this branch is set to default.')),
    }),
  ),
  v.description('Response message of CatalogService.GetDefaultBranch.'),
)

export type GoogleCloudRetailV2alphaGetDefaultBranchResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema
>

export const GoogleCloudRetailV2alphaImageSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Height of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'Required. URI of the image. This field must be a valid UTF-8 encoded URI with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
        ),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Width of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
    }),
  ),
  v.description(
    'Product image. Recommendations AI and Retail Search do not use product images to improve prediction and search results. However, product images can be returned in results, and are shown in prediction or search previews in the console.',
  ),
)

export type GoogleCloudRetailV2alphaImage = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImageSchema
>

export const GoogleCloudRetailV2alphaImportCompletionDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      inputConfig: v.pipe(
        GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
        v.description('Required. The desired input location of the data.'),
      ),
      notificationPubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
        ),
      ),
    }),
  ),
  v.description('Request message for ImportCompletionData methods.'),
)

export type GoogleCloudRetailV2alphaImportCompletionDataRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportCompletionDataRequestSchema
>

export const GoogleCloudRetailV2alphaImportCompletionDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  ),
)

export type GoogleCloudRetailV2alphaImportCompletionDataResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2alphaImportErrorsConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
        ),
      ),
    }),
  ),
  v.description('Configuration of destination for Import related errors.'),
)

export type GoogleCloudRetailV2alphaImportErrorsConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportErrorsConfigSchema
>

export const GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      sourceEventsCount: v.pipe(
        v.string(),
        v.description('Count of entries in the source user events BigQuery table.'),
      ),
      transformedEventsCount: v.pipe(
        v.string(),
        v.description(
          'Count of entries in the transformed user events BigQuery table, which could be different from the actually imported number of user events.',
        ),
      ),
    }),
  ),
  v.description('Metadata related to transform user events operation.'),
)

export type GoogleCloudRetailV2alphaTransformedUserEventsMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema
>

export const GoogleCloudRetailV2alphaImportMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
      notificationPubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('Deprecated. This field is never set.')),
      successCount: v.pipe(
        v.string(),
        v.description('Count of entries that were processed successfully.'),
      ),
      transformedUserEventsMetadata: v.pipe(
        GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema,
        v.description('Metadata related to transform user events.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2alphaImportMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportMetadataSchema
>

export const GoogleCloudRetailV2alphaPromotionSchema = v.pipe(
  v.partial(
    v.object({
      promotionId: v.pipe(
        v.string(),
        v.description(
          'Promotion identifier, which is the final component of name. For example, this field is "free_gift", if name is `projects/*/locations/global/catalogs/default_catalog/promotions/free_gift`. The value must be a UTF-8 encoded string with a length limit of 128 characters, and match the pattern: `a-zA-Z*`. For example, id0LikeThis or ID_1_LIKE_THIS. Otherwise, an INVALID_ARGUMENT error is returned. Corresponds to Google Merchant Center property [promotion_id](https://support.google.com/merchants/answer/7050148).',
        ),
      ),
    }),
  ),
  v.description('Promotion specification.'),
)

export type GoogleCloudRetailV2alphaPromotion = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPromotionSchema
>

export const GoogleCloudRetailV2alphaRatingSchema = v.pipe(
  v.partial(
    v.object({
      averageRating: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The average rating of the Product. The rating is scaled at 1-5. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      ratingCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of ratings. This value is independent of the value of rating_histogram. This value must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      ratingHistogram: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'List of rating counts per rating value (index = rating - 1). The list is empty if there is no rating. If the list is non-empty, its size is always 5. Otherwise, an INVALID_ARGUMENT error is returned. For example, [41, 14, 13, 47, 303]. It means that the Product got 41 ratings with 1 star, 14 ratings with 2 star, and so on.',
        ),
      ),
    }),
  ),
  v.description('The rating of a Product.'),
)

export type GoogleCloudRetailV2alphaRating = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRatingSchema
>

type GoogleCloudRetailV2alphaProductType = {
  attributes?:
    | { [key: string]: v.InferOutput<typeof GoogleCloudRetailV2alphaCustomAttributeSchema> }
    | undefined
  audience?: v.InferOutput<typeof GoogleCloudRetailV2alphaAudienceSchema> | undefined
  availability?:
    | 'AVAILABILITY_UNSPECIFIED'
    | 'IN_STOCK'
    | 'OUT_OF_STOCK'
    | 'PREORDER'
    | 'BACKORDER'
    | undefined
  availableQuantity?: number | undefined
  availableTime?: string | undefined
  brands?: string[] | undefined
  categories?: string[] | undefined
  collectionMemberIds?: string[] | undefined
  colorInfo?: v.InferOutput<typeof GoogleCloudRetailV2alphaColorInfoSchema> | undefined
  conditions?: string[] | undefined
  description?: string | undefined
  expireTime?: string | undefined
  fulfillmentInfo?:
    | v.InferOutput<typeof GoogleCloudRetailV2alphaFulfillmentInfoSchema>[]
    | undefined
  gtin?: string | undefined
  id?: string | undefined
  images?: v.InferOutput<typeof GoogleCloudRetailV2alphaImageSchema>[] | undefined
  languageCode?: string | undefined
  localInventories?:
    | v.InferOutput<typeof GoogleCloudRetailV2alphaLocalInventorySchema>[]
    | undefined
  materials?: string[] | undefined
  name?: string | undefined
  patterns?: string[] | undefined
  priceInfo?: v.InferOutput<typeof GoogleCloudRetailV2alphaPriceInfoSchema> | undefined
  primaryProductId?: string | undefined
  promotions?: v.InferOutput<typeof GoogleCloudRetailV2alphaPromotionSchema>[] | undefined
  publishTime?: string | undefined
  rating?: v.InferOutput<typeof GoogleCloudRetailV2alphaRatingSchema> | undefined
  retrievableFields?: string | undefined
  sizes?: string[] | undefined
  tags?: string[] | undefined
  title?: string | undefined
  ttl?: string | undefined
  type?: 'TYPE_UNSPECIFIED' | 'PRIMARY' | 'VARIANT' | 'COLLECTION' | undefined
  uri?: string | undefined
  variants?: GoogleCloudRetailV2alphaProductType[] | undefined
}

export const GoogleCloudRetailV2alphaProductSchema: v.GenericSchema<GoogleCloudRetailV2alphaProductType> =
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.record(v.string(), GoogleCloudRetailV2alphaCustomAttributeSchema),
          v.description(
            'Highly encouraged. Extra product attributes to be included. For example, for products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the attributes here. Features that can take on one of a limited number of possible values. Two types of features can be set are: Textual features. some examples would be the brand/maker of a product, or country of a customer. Numerical features. Some examples would be the height/weight of a product, or age of a customer. For example: `{ "vendor": {"text": ["vendor123", "vendor456"]}, "lengths_cm": {"numbers":[2.3, 15.4]}, "heights_cm": {"numbers":[8.1, 6.4]} }`. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * Max entries count: 200. * The key must be a UTF-8 encoded string with a length limit of 128 characters. * For indexable attribute, the key must match the pattern: `a-zA-Z0-9*`. For example, `key0LikeThis` or `KEY_1_LIKE_THIS`. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a non-empty UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed.',
          ),
        ),
        audience: v.pipe(
          GoogleCloudRetailV2alphaAudienceSchema,
          v.description(
            'The target group associated with a given audience (e.g. male, veterans, car owners, musicians, etc.) of the product.',
          ),
        ),
        availability: v.pipe(
          v.picklist([
            'AVAILABILITY_UNSPECIFIED',
            'IN_STOCK',
            'OUT_OF_STOCK',
            'PREORDER',
            'BACKORDER',
          ]),
          v.description(
            'The online availability of the Product. Default to Availability.IN_STOCK. Corresponding properties: Google Merchant Center property [availability](https://support.google.com/merchants/answer/6324448). Schema.org property [Offer.availability](https://schema.org/availability).',
          ),
        ),
        availableQuantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The available quantity of the item.'),
        ),
        availableTime: v.pipe(
          v.string(),
          v.description(
            'The timestamp when this Product becomes available for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT.',
          ),
        ),
        brands: v.pipe(
          v.array(v.string()),
          v.description(
            'The brands of the product. A maximum of 30 brands are allowed. Each brand must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [brand](https://support.google.com/merchants/answer/6324351). Schema.org property [Product.brand](https://schema.org/brand).',
          ),
        ),
        categories: v.pipe(
          v.array(v.string()),
          v.description(
            'Product categories. This field is repeated for supporting one product belonging to several parallel categories. Strongly recommended using the full path for better search / recommendation quality. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categories": [ "Shoes & Accessories > Shoes", "Sports & Fitness > Athletic Clothing > Shoes" ] Must be set for Type.PRIMARY Product otherwise an INVALID_ARGUMENT error is returned. At most 250 values are allowed per Product. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property google_product_category. Schema.org property [Product.category] (https://schema.org/category). [mc_google_product_category]: https://support.google.com/merchants/answer/6324436',
          ),
        ),
        collectionMemberIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The id of the collection members when type is Type.COLLECTION. Non-existent product ids are allowed. The type of the members must be either Type.PRIMARY or Type.VARIANT otherwise an INVALID_ARGUMENT error is thrown. Should not set it for other types. A maximum of 1000 values are allowed. Otherwise, an INVALID_ARGUMENT error is return.',
          ),
        ),
        colorInfo: v.pipe(
          GoogleCloudRetailV2alphaColorInfoSchema,
          v.description(
            'The color of the product. Corresponding properties: Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
          ),
        ),
        conditions: v.pipe(
          v.array(v.string()),
          v.description(
            'The condition of the product. Strongly encouraged to use the standard values: "new", "refurbished", "used". A maximum of 1 value is allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [condition](https://support.google.com/merchants/answer/6324469). Schema.org property [Offer.itemCondition](https://schema.org/itemCondition).',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Product description. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [description](https://support.google.com/merchants/answer/6324468). Schema.org property [Product.description](https://schema.org/description).',
          ),
        ),
        expireTime: v.pipe(
          v.string(),
          v.description(
            'The timestamp when this product becomes unavailable for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, the Product is not available for SearchService.Search after expire_time. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts. expire_time must be later than available_time and publish_time, otherwise an INVALID_ARGUMENT error is thrown. Corresponding properties: Google Merchant Center property [expiration_date](https://support.google.com/merchants/answer/6324499).',
          ),
        ),
        fulfillmentInfo: v.pipe(
          v.array(GoogleCloudRetailV2alphaFulfillmentInfoSchema),
          v.description(
            'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods. All the elements must have distinct FulfillmentInfo.type. Otherwise, an INVALID_ARGUMENT error is returned.',
          ),
        ),
        gtin: v.pipe(
          v.string(),
          v.description(
            'The Global Trade Item Number (GTIN) of the product. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. This field must be a Unigram. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [gtin](https://support.google.com/merchants/answer/6324461). Schema.org property [Product.isbn](https://schema.org/isbn), [Product.gtin8](https://schema.org/gtin8), [Product.gtin12](https://schema.org/gtin12), [Product.gtin13](https://schema.org/gtin13), or [Product.gtin14](https://schema.org/gtin14). If the value is not a valid GTIN, an INVALID_ARGUMENT error is returned.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Immutable. Product identifier, which is the final component of name. For example, this field is "id_1", if name is `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/id_1`. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [id](https://support.google.com/merchants/answer/6324405). Schema.org property [Product.sku](https://schema.org/sku).',
          ),
        ),
        images: v.pipe(
          v.array(GoogleCloudRetailV2alphaImageSchema),
          v.description(
            'Product images for the product. We highly recommend putting the main image first. A maximum of 300 images are allowed. Corresponding properties: Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). For product prediction, this field is ignored and the model automatically detects the text language. The Product can include text in different languages, but duplicating Products to provide text in multiple languages can result in degraded model performance. For product search this field is in use. It defaults to "en-US" if unset.',
          ),
        ),
        localInventories: v.pipe(
          v.array(GoogleCloudRetailV2alphaLocalInventorySchema),
          v.description(
            'Output only. A list of local inventories specific to different places. This field can be managed by ProductService.AddLocalInventories and ProductService.RemoveLocalInventories APIs if fine-grained, high-volume updates are necessary.',
          ),
          v.metadata({ readOnly: true }),
        ),
        materials: v.pipe(
          v.array(v.string()),
          v.description(
            'The material of the product. For example, "leather", "wooden". A maximum of 20 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 200 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [material](https://support.google.com/merchants/answer/6324410). Schema.org property [Product.material](https://schema.org/material).',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. Full resource name of the product, such as `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/product_id`.',
          ),
        ),
        patterns: v.pipe(
          v.array(v.string()),
          v.description(
            'The pattern or graphic print of the product. For example, "striped", "polka dot", "paisley". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [pattern](https://support.google.com/merchants/answer/6324483). Schema.org property [Product.pattern](https://schema.org/pattern).',
          ),
        ),
        priceInfo: v.pipe(
          GoogleCloudRetailV2alphaPriceInfoSchema,
          v.description(
            'Product price and cost information. Corresponding properties: Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371).',
          ),
        ),
        primaryProductId: v.pipe(
          v.string(),
          v.description(
            'Variant group identifier. Must be an id, with the same parent branch with this product. Otherwise, an error is thrown. For Type.PRIMARY Products, this field can only be empty or set to the same value as id. For VARIANT Products, this field cannot be empty. A maximum of 2,000 products are allowed to share the same Type.PRIMARY Product. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [item_group_id](https://support.google.com/merchants/answer/6324507). Schema.org property [Product.inProductGroupWithID](https://schema.org/inProductGroupWithID).',
          ),
        ),
        promotions: v.pipe(
          v.array(GoogleCloudRetailV2alphaPromotionSchema),
          v.description(
            'The promotions applied to the product. A maximum of 10 values are allowed per Product. Only Promotion.promotion_id will be used, other fields will be ignored if set.',
          ),
        ),
        publishTime: v.pipe(
          v.string(),
          v.description(
            'The timestamp when the product is published by the retailer for the first time, which indicates the freshness of the products. Note that this field is different from available_time, given it purely describes product freshness regardless of when it is available on search and recommendation.',
          ),
        ),
        rating: v.pipe(
          GoogleCloudRetailV2alphaRatingSchema,
          v.description('The rating of this product.'),
        ),
        retrievableFields: v.pipe(
          v.string(),
          v.description(
            'Indicates which fields in the Products are returned in SearchResponse. Supported fields for all types: * audience * availability * brands * color_info * conditions * gtin * materials * name * patterns * price_info * rating * sizes * title * uri Supported fields only for Type.PRIMARY and Type.COLLECTION: * categories * description * images Supported fields only for Type.VARIANT: * Only the first image in images To mark attributes as retrievable, include paths of the form "attributes.key" where "key" is the key of a custom attribute, as specified in attributes. For Type.PRIMARY and Type.COLLECTION, the following fields are always returned in SearchResponse by default: * name For Type.VARIANT, the following fields are always returned in by default: * name * color_info The maximum number of paths is 30. Otherwise, an INVALID_ARGUMENT error is returned. Note: Returning more fields in SearchResponse can increase response payload size and serving latency. This field is deprecated. Use the retrievable site-wide control instead.',
          ),
        ),
        sizes: v.pipe(
          v.array(v.string()),
          v.description(
            'The size of the product. To represent different size systems or size types, consider using this format: [[[size_system:]size_type:]size_value]. For example, in "US:MENS:M", "US" represents size system; "MENS" represents size type; "M" represents size value. In "GIRLS:27", size system is empty; "GIRLS" represents size type; "27" represents size value. In "32 inches", both size system and size type are empty, while size value is "32 inches". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [size](https://support.google.com/merchants/answer/6324492), [size_type](https://support.google.com/merchants/answer/6324497), and [size_system](https://support.google.com/merchants/answer/6324502). Schema.org property [Product.size](https://schema.org/size).',
          ),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description(
            'Custom tags associated with the product. At most 250 values are allowed per Product. This value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This tag can be used for filtering recommendation results by passing the tag as part of the PredictRequest.filter. Corresponding properties: Google Merchant Center property [custom_label_0–4](https://support.google.com/merchants/answer/6324473).',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Required. Product title. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [title](https://support.google.com/merchants/answer/6324415). Schema.org property [Product.name](https://schema.org/name).',
          ),
        ),
        ttl: v.pipe(
          v.string(),
          v.description(
            'Input only. The TTL (time to live) of the product. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, it must be a non-negative value, and expire_time is set as current timestamp plus ttl. The derived expire_time is returned in the output and ttl is left blank when retrieving the Product. If it is set, the product is not available for SearchService.Search after current timestamp plus ttl. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts.',
          ),
        ),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'PRIMARY', 'VARIANT', 'COLLECTION']),
          v.description(
            'Immutable. The type of the product. Default to Catalog.product_level_config.ingestion_product_type if unset.',
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Canonical URL directly linking to the product detail page. It is strongly recommended to provide a valid uri for the product, otherwise the service performance could be significantly degraded. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [link](https://support.google.com/merchants/answer/6324416). Schema.org property [Offer.url](https://schema.org/url).',
          ),
        ),
        variants: v.pipe(
          v.array(v.lazy(() => GoogleCloudRetailV2alphaProductSchema)),
          v.description(
            "Output only. Product variants grouped together on primary product which share similar product attributes. It's automatically grouped by primary_product_id for all the product variants. Only populated for Type.PRIMARY Products. Note: This field is OUTPUT_ONLY for ProductService.GetProduct. Do not set this field in API requests.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Product captures all metadata information of items to be recommended or searched.',
    ),
  )

export type GoogleCloudRetailV2alphaProduct = v.InferOutput<
  typeof GoogleCloudRetailV2alphaProductSchema
>

export const GoogleCloudRetailV2alphaProductInlineSourceSchema = v.pipe(
  v.partial(
    v.object({
      products: v.pipe(
        v.array(GoogleCloudRetailV2alphaProductSchema),
        v.description(
          'Required. A list of products to update/create. Each product must have a valid Product.id. Recommended max of 100 items.',
        ),
      ),
    }),
  ),
  v.description('The inline source for the input config for ImportProducts method.'),
)

export type GoogleCloudRetailV2alphaProductInlineSource = v.InferOutput<
  typeof GoogleCloudRetailV2alphaProductInlineSourceSchema
>

export const GoogleCloudRetailV2alphaProductInputConfigSchema = v.pipe(
  v.partial(
    v.object({
      bigQuerySource: v.pipe(
        GoogleCloudRetailV2alphaBigQuerySourceSchema,
        v.description('BigQuery input source.'),
      ),
      gcsSource: v.pipe(
        GoogleCloudRetailV2alphaGcsSourceSchema,
        v.description('Google Cloud Storage location for the input content.'),
      ),
      productInlineSource: v.pipe(
        GoogleCloudRetailV2alphaProductInlineSourceSchema,
        v.description('The Inline source for the input content for products.'),
      ),
    }),
  ),
  v.description('The input config source for products.'),
)

export type GoogleCloudRetailV2alphaProductInputConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaProductInputConfigSchema
>

export const GoogleCloudRetailV2alphaImportProductsRequestSchema = v.pipe(
  v.partial(
    v.object({
      errorsConfig: v.pipe(
        GoogleCloudRetailV2alphaImportErrorsConfigSchema,
        v.description('The desired location of errors incurred during the Import.'),
      ),
      inputConfig: v.pipe(
        GoogleCloudRetailV2alphaProductInputConfigSchema,
        v.description('Required. The desired input location of the data.'),
      ),
      notificationPubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Full Pub/Sub topic name for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`. It has to be within the same project as ImportProductsRequest.parent. Make sure that `service-@gcp-sa-retail.iam.gserviceaccount.com` has the `pubsub.topics.publish` IAM permission on the topic.',
        ),
      ),
      reconciliationMode: v.pipe(
        v.picklist(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL']),
        v.description(
          'The mode of reconciliation between existing products and the products to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
      skipDefaultBranchProtection: v.pipe(
        v.boolean(),
        v.description(
          'If true, this performs the FULL import even if it would delete a large proportion of the products in the default branch, which could potentially cause outages if you have live predict/search traffic. Only supported when ImportProductsRequest.reconciliation_mode is set to `FULL`.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Indicates which fields in the provided imported `products` to update. If not set, all fields are updated.',
        ),
      ),
    }),
  ),
  v.description('Request message for Import methods.'),
)

export type GoogleCloudRetailV2alphaImportProductsRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportProductsRequestSchema
>

export const GoogleCloudRetailV2alphaImportProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2alphaImportErrorsConfigSchema,
        v.description('Echoes the destination for the complete errors in the request if set.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2alphaImportProductsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportProductsResponseSchema
>

export const GoogleCloudRetailV2alphaProductDetailSchema = v.pipe(
  v.partial(
    v.object({
      product: v.pipe(
        GoogleCloudRetailV2alphaProductSchema,
        v.description(
          'Required. Product information. Required field(s): * Product.id Optional override field(s): * Product.price_info If any supported optional fields are provided, we will treat them as a full override when looking up product information from the catalog. Thus, it is important to ensure that the overriding fields are accurate and complete. All other product fields are ignored and instead populated via catalog lookup after event ingestion.',
        ),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `purchase-complete` event. Required for `add-to-cart` and `purchase-complete` event types.',
        ),
      ),
    }),
  ),
  v.description('Detailed product information associated with a user event.'),
)

export type GoogleCloudRetailV2alphaProductDetail = v.InferOutput<
  typeof GoogleCloudRetailV2alphaProductDetailSchema
>

export const GoogleCloudRetailV2alphaPurchaseTransactionSchema = v.pipe(
  v.partial(
    v.object({
      cost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = revenue - tax - cost',
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description('Required. Currency code. Use three-character ISO-4217 code.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('The transaction ID with a length limit of 128 characters.'),
      ),
      revenue: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Required. Total non-zero revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations.',
        ),
      ),
      tax: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('All the taxes associated with the transaction.'),
      ),
    }),
  ),
  v.description('A transaction represents the entire purchase transaction.'),
)

export type GoogleCloudRetailV2alphaPurchaseTransaction = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPurchaseTransactionSchema
>

export const GoogleCloudRetailV2alphaUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      directUserRequest: v.pipe(
        v.boolean(),
        v.description(
          'True if the request is made directly from the end user, in which case the ip_address and user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
        ),
      ),
      ipAddress: v.pipe(
        v.string(),
        v.description(
          'The end user\'s IP address. This field is used to extract location information for personalization. This field must be either an IPv4 address (e.g. "104.133.9.80") or an IPv6 address (e.g. "2001:0db8:85a3:0000:0000:8a2e:0370:7334"). Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when: * setting SearchRequest.user_info. * using the JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
        ),
      ),
      userAgent: v.pipe(
        v.string(),
        v.description(
          'User agent as included in the HTTP header. Required for getting SearchResponse.sponsored_results. The field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when using the client side event reporting with GTM or JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          "Highly recommended for logged-in users. Unique identifier for logged-in user, such as a user name. Don't set for anonymous users. Always use a hashed value for this ID. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.",
        ),
      ),
    }),
  ),
  v.description('Information of an end user.'),
)

export type GoogleCloudRetailV2alphaUserInfo = v.InferOutput<
  typeof GoogleCloudRetailV2alphaUserInfoSchema
>

export const GoogleCloudRetailV2alphaUserEventSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), GoogleCloudRetailV2alphaCustomAttributeSchema),
        v.description(
          'Extra user event features to include in the recommendation model. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Retail API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
        ),
      ),
      attributionToken: v.pipe(
        v.string(),
        v.description(
          "Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be a valid PredictResponse.attribution_token for user events that are the result of PredictionService.Predict. The value must be a valid SearchResponse.attribution_token for user events that are the result of SearchService.Search. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
        ),
      ),
      cartId: v.pipe(
        v.string(),
        v.description(
          'The ID or name of the associated shopping cart. This ID is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `purchase-complete`, or `shopping-cart-page-view` events.',
        ),
      ),
      completionDetail: v.pipe(
        GoogleCloudRetailV2alphaCompletionDetailSchema,
        v.description(
          'The main auto-completion details related to the event. This field should be set for `search` event when autocomplete function is enabled and the user clicks a suggestion for search.',
        ),
      ),
      entity: v.pipe(
        v.string(),
        v.description(
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. It is recommended to set this field to get better per-entity search, completion and prediction results.',
        ),
      ),
      eventTime: v.pipe(
        v.string(),
        v.description(
          'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
        ),
      ),
      eventType: v.pipe(
        v.string(),
        v.description(
          'Required. User event type. Allowed values are: * `add-to-cart`: Products being added to cart. * `category-page-view`: Special pages such as sale or promotion pages viewed. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed. * `promotion-offered`: Promotion is offered to a user. * `promotion-not-offered`: Promotion is not offered to a user. * `purchase-complete`: User finishing a purchase. * `search`: Product search. * `shopping-cart-page-view`: User viewing a shopping cart.',
        ),
      ),
      experimentIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Retail API, using different recommendation models).',
        ),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. See SearchRequest.filter for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      orderBy: v.pipe(
        v.string(),
        v.description(
          'The order in which products are returned. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      pageCategories: v.pipe(
        v.array(v.string()),
        v.description(
          'The categories associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"]. Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      pageViewId: v.pipe(
        v.string(),
        v.description(
          'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
        ),
      ),
      productDetails: v.pipe(
        v.array(GoogleCloudRetailV2alphaProductDetailSchema),
        v.description(
          'The main product details related to the event. This field is optional except for the following event types: * `add-to-cart` * `detail-page-view` * `purchase-complete` In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different product_details is desired. The end user may have not finished browsing the whole page yet.',
        ),
      ),
      purchaseTransaction: v.pipe(
        GoogleCloudRetailV2alphaPurchaseTransactionSchema,
        v.description(
          'A transaction represents the entire purchase transaction. Required for `purchase-complete` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      referrerUri: v.pipe(
        v.string(),
        v.description(
          'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
        ),
      ),
      searchQuery: v.pipe(
        v.string(),
        v.description(
          "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
        ),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the sesion_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add visitor_id as prefix.',
        ),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
        ),
      ),
      userInfo: v.pipe(GoogleCloudRetailV2alphaUserInfoSchema, v.description('User information.')),
      visitorId: v.pipe(
        v.string(),
        v.description(
          "Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.",
        ),
      ),
    }),
  ),
  v.description(
    "UserEvent captures all metadata information Retail API needs to know about how end users interact with customers' website.",
  ),
)

export type GoogleCloudRetailV2alphaUserEvent = v.InferOutput<
  typeof GoogleCloudRetailV2alphaUserEventSchema
>

export const GoogleCloudRetailV2alphaUserEventInlineSourceSchema = v.pipe(
  v.partial(
    v.object({
      userEvents: v.pipe(
        v.array(GoogleCloudRetailV2alphaUserEventSchema),
        v.description('Required. A list of user events to import. Recommended max of 10k items.'),
      ),
    }),
  ),
  v.description('The inline source for the input config for ImportUserEvents method.'),
)

export type GoogleCloudRetailV2alphaUserEventInlineSource = v.InferOutput<
  typeof GoogleCloudRetailV2alphaUserEventInlineSourceSchema
>

export const GoogleCloudRetailV2alphaUserEventInputConfigSchema = v.pipe(
  v.partial(
    v.object({
      bigQuerySource: v.pipe(
        GoogleCloudRetailV2alphaBigQuerySourceSchema,
        v.description('Required. BigQuery input source.'),
      ),
      gcsSource: v.pipe(
        GoogleCloudRetailV2alphaGcsSourceSchema,
        v.description('Required. Google Cloud Storage location for the input content.'),
      ),
      userEventInlineSource: v.pipe(
        GoogleCloudRetailV2alphaUserEventInlineSourceSchema,
        v.description('Required. The Inline source for the input content for UserEvents.'),
      ),
    }),
  ),
  v.description('The input config source for user events.'),
)

export type GoogleCloudRetailV2alphaUserEventInputConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaUserEventInputConfigSchema
>

export const GoogleCloudRetailV2alphaImportUserEventsRequestSchema = v.pipe(
  v.partial(
    v.object({
      errorsConfig: v.pipe(
        GoogleCloudRetailV2alphaImportErrorsConfigSchema,
        v.description(
          'The desired location of errors incurred during the Import. Cannot be set for inline user event imports.',
        ),
      ),
      inputConfig: v.pipe(
        GoogleCloudRetailV2alphaUserEventInputConfigSchema,
        v.description('Required. The desired input location of the data.'),
      ),
    }),
  ),
  v.description('Request message for the ImportUserEvents request.'),
)

export type GoogleCloudRetailV2alphaImportUserEventsRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaUserEventImportSummarySchema = v.pipe(
  v.partial(
    v.object({
      joinedEventsCount: v.pipe(
        v.string(),
        v.description('Count of user events imported with complete existing catalog information.'),
      ),
      unjoinedEventsCount: v.pipe(
        v.string(),
        v.description(
          'Count of user events imported, but with catalog information not found in the imported catalog.',
        ),
      ),
    }),
  ),
  v.description(
    'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  ),
)

export type GoogleCloudRetailV2alphaUserEventImportSummary = v.InferOutput<
  typeof GoogleCloudRetailV2alphaUserEventImportSummarySchema
>

export const GoogleCloudRetailV2alphaImportUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2alphaImportErrorsConfigSchema,
        v.description(
          'Echoes the destination for the complete errors if this field was set in the request.',
        ),
      ),
      importSummary: v.pipe(
        GoogleCloudRetailV2alphaUserEventImportSummarySchema,
        v.description('Aggregated statistics of user event import status.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2alphaImportUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaListCatalogsResponseSchema = v.pipe(
  v.partial(
    v.object({
      catalogs: v.pipe(
        v.array(GoogleCloudRetailV2alphaCatalogSchema),
        v.description("All the customer's Catalogs."),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as ListCatalogsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response for CatalogService.ListCatalogs method.'),
)

export type GoogleCloudRetailV2alphaListCatalogsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaListCatalogsResponseSchema
>

export const GoogleCloudRetailV2alphaListControlsResponseSchema = v.pipe(
  v.partial(
    v.object({
      controls: v.pipe(
        v.array(GoogleCloudRetailV2alphaControlSchema),
        v.description('All the Controls for a given catalog.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token, if not returned indicates the last page.'),
      ),
    }),
  ),
  v.description('Response for ListControls method.'),
)

export type GoogleCloudRetailV2alphaListControlsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaListControlsResponseSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema =
  v.pipe(
    v.partial(
      v.object({
        primaryFeedId: v.pipe(v.string(), v.description('Merchant Center primary feed ID.')),
        primaryFeedName: v.pipe(
          v.string(),
          v.description(
            'Merchant Center primary feed name. The name is used for the display purposes only.',
          ),
        ),
      }),
    ),
    v.description('Merchant Center Feed filter criterion.'),
  )

export type GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilter =
  v.InferOutput<
    typeof GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema
  >

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema = v.pipe(
  v.partial(
    v.object({
      branchId: v.pipe(
        v.string(),
        v.description(
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
        ),
      ),
      feedFilters: v.pipe(
        v.array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema),
        v.description(
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
        ),
      ),
      feedLabel: v.pipe(
        v.string(),
        v.description(
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
        ),
      ),
      merchantCenterAccountId: v.pipe(
        v.string(),
        v.description(
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Output only. Google Cloud project ID.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED']),
        v.description('Output only. Represents the state of the link.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  ),
)

export type GoogleCloudRetailV2alphaMerchantCenterAccountLink = v.InferOutput<
  typeof GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema
>

export const GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      merchantCenterAccountLinks: v.pipe(
        v.array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema),
        v.description('The links.'),
      ),
    }),
  ),
  v.description(
    'Response for MerchantCenterAccountLinkService.ListMerchantCenterAccountLinks method.',
  ),
)

export type GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema = v.pipe(
  v.partial(
    v.object({
      servingConfigId: v.pipe(
        v.string(),
        v.description(
          'This has to be a valid ServingConfig identifier. For example, for a ServingConfig with full name: `projects/*/locations/global/catalogs/default_catalog/servingConfigs/my_candidate_config`, this would be `my_candidate_config`.',
        ),
      ),
    }),
  ),
  v.description(
    'A candidate to consider for a given panel. Currently only ServingConfig are valid candidates.',
  ),
)

export type GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidate = v.InferOutput<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema = v.pipe(
  v.partial(
    v.object({
      candidates: v.pipe(
        v.array(GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema),
        v.description('Required. The candidates to consider on the panel.'),
      ),
      defaultCandidate: v.pipe(
        GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema,
        v.description(
          'Required. The default candidate. If the model fails at serving time, we fall back to the default.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Optional. The name to display for the panel.'),
      ),
    }),
  ),
  v.description('An individual panel with a list of ServingConfigs to consider for it.'),
)

export type GoogleCloudRetailV2alphaModelPageOptimizationConfigPanel = v.InferOutput<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema = v.pipe(
  v.partial(
    v.object({
      pageOptimizationEventType: v.pipe(
        v.string(),
        v.description(
          'Required. The type of UserEvent this page optimization is shown for. Each page has an associated event type - this will be the corresponding event type for the page that the page optimization model is used on. Supported types: * `add-to-cart`: Products being added to cart. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed * `category-page-view`: Homepage viewed * `shopping-cart-page-view`: User viewing a shopping cart. `home-page-view` only allows models with type `recommended-for-you`. All other page_optimization_event_type allow all Model.types.',
        ),
      ),
      panels: v.pipe(
        v.array(GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema),
        v.description('Required. A list of panel configurations. Limit = 5.'),
      ),
      restriction: v.pipe(
        v.picklist([
          'RESTRICTION_UNSPECIFIED',
          'NO_RESTRICTION',
          'UNIQUE_SERVING_CONFIG_RESTRICTION',
          'UNIQUE_MODEL_RESTRICTION',
          'UNIQUE_MODEL_TYPE_RESTRICTION',
        ]),
        v.description(
          'Optional. How to restrict results across panels e.g. can the same ServingConfig be shown on multiple panels at once. If unspecified, default to `UNIQUE_MODEL_RESTRICTION`.',
        ),
      ),
    }),
  ),
  v.description(
    'The PageOptimizationConfig for model training. This determines how many panels to optimize for, and which serving configs to consider for each panel. The purpose of this model is to optimize which ServingConfig to show on which panels in way that optimizes the visitors shopping journey.',
  ),
)

export type GoogleCloudRetailV2alphaModelPageOptimizationConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema
>

export const GoogleCloudRetailV2alphaModelServingConfigListSchema = v.pipe(
  v.partial(
    v.object({
      servingConfigIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  ),
)

export type GoogleCloudRetailV2alphaModelServingConfigList = v.InferOutput<
  typeof GoogleCloudRetailV2alphaModelServingConfigListSchema
>

export const GoogleCloudRetailV2alphaModelSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp the Recommendation Model was created at.'),
        v.metadata({ readOnly: true }),
      ),
      dataState: v.pipe(
        v.picklist(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR']),
        v.description(
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
        ),
      ),
      filteringOption: v.pipe(
        v.picklist([
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ]),
        v.description(
          'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
        ),
      ),
      lastTuneTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the latest successful tune finished.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
        ),
      ),
      optimizationObjective: v.pipe(
        v.string(),
        v.description(
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
        ),
      ),
      pageOptimizationConfig: v.pipe(
        GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema,
        v.description('Optional. The page optimization config.'),
      ),
      periodicTuningState: v.pipe(
        v.picklist([
          'PERIODIC_TUNING_STATE_UNSPECIFIED',
          'PERIODIC_TUNING_DISABLED',
          'ALL_TUNING_DISABLED',
          'PERIODIC_TUNING_ENABLED',
        ]),
        v.description(
          'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
        ),
      ),
      servingConfigLists: v.pipe(
        v.array(GoogleCloudRetailV2alphaModelServingConfigListSchema),
        v.description(
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        ),
        v.metadata({ readOnly: true }),
      ),
      servingState: v.pipe(
        v.picklist(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED']),
        v.description('Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.'),
        v.metadata({ readOnly: true }),
      ),
      trainingState: v.pipe(
        v.picklist(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING']),
        v.description(
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        ),
      ),
      tuningOperation: v.pipe(
        v.string(),
        v.description(
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  ),
)

export type GoogleCloudRetailV2alphaModel = v.InferOutput<
  typeof GoogleCloudRetailV2alphaModelSchema
>

export const GoogleCloudRetailV2alphaListModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      models: v.pipe(
        v.array(GoogleCloudRetailV2alphaModelSchema),
        v.description('List of Models.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token, if not returned indicates the last page.'),
      ),
    }),
  ),
  v.description('Response to a ListModelRequest.'),
)

export type GoogleCloudRetailV2alphaListModelsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaListModelsResponseSchema
>

export const GoogleCloudRetailV2alphaListProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as ListProductsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      products: v.pipe(
        v.array(GoogleCloudRetailV2alphaProductSchema),
        v.description('The Products.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total count of matched Products irrespective of pagination. The total number of Products returned by pagination may be less than the total_size that matches. This field is ignored if ListProductsRequest.require_total_size is not set or ListProductsRequest.page_token is not empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for ProductService.ListProducts method.'),
)

export type GoogleCloudRetailV2alphaListProductsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaListProductsResponseSchema
>

export const GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'DISABLED', 'ENABLED']),
        v.description("Mode of the DynamicFacet feature. Defaults to Mode.DISABLED if it's unset."),
      ),
    }),
  ),
  v.description('The specifications of dynamically generated facets.'),
)

export type GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpec = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'AUTO', 'DISABLED']),
        v.description('Defaults to Mode.AUTO.'),
      ),
    }),
  ),
  v.description('The specification for personalization.'),
)

export type GoogleCloudRetailV2alphaSearchRequestPersonalizationSpec = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema
>

export const GoogleCloudRetailV2alphaServingConfigSchema = v.pipe(
  v.partial(
    v.object({
      boostControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      diversityLevel: v.pipe(
        v.string(),
        v.description(
          'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
        ),
      ),
      diversityType: v.pipe(
        v.picklist(['DIVERSITY_TYPE_UNSPECIFIED', 'RULE_BASED_DIVERSITY', 'DATA_DRIVEN_DIVERSITY']),
        v.description(
          'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
        ),
      ),
      doNotAssociateControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      dynamicFacetSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema,
        v.description(
          'The specification for dynamically generated facets. Notice that only textual facets can be dynamically generated. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      enableCategoryFilterLevel: v.pipe(
        v.string(),
        v.description(
          "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
        ),
      ),
      facetControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      filterControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      ignoreControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      modelId: v.pipe(
        v.string(),
        v.description(
          'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/servingConfig/*`',
        ),
      ),
      onewaySynonymsControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      personalizationSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
        v.description(
          'The specification for personalization spec. Can only be set if solution_types is SOLUTION_TYPE_SEARCH. Notice that if both ServingConfig.personalization_spec and SearchRequest.personalization_spec are set. SearchRequest.personalization_spec will override ServingConfig.personalization_spec.',
        ),
      ),
      priceRerankingLevel: v.pipe(
        v.string(),
        v.description(
          'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
        ),
      ),
      redirectControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      replacementControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
      solutionTypes: v.pipe(
        v.array(
          v.picklist([
            'SOLUTION_TYPE_UNSPECIFIED',
            'SOLUTION_TYPE_RECOMMENDATION',
            'SOLUTION_TYPE_SEARCH',
          ]),
        ),
        v.description(
          'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
        ),
      ),
      twowaySynonymsControlIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
        ),
      ),
    }),
  ),
  v.description(
    'Configures metadata that is used to generate serving time results (e.g. search results or recommendation predictions).',
  ),
)

export type GoogleCloudRetailV2alphaServingConfig = v.InferOutput<
  typeof GoogleCloudRetailV2alphaServingConfigSchema
>

export const GoogleCloudRetailV2alphaListServingConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token, if not returned indicates the last page.'),
      ),
      servingConfigs: v.pipe(
        v.array(GoogleCloudRetailV2alphaServingConfigSchema),
        v.description('All the ServingConfigs for a given catalog.'),
      ),
    }),
  ),
  v.description('Response for ListServingConfigs method.'),
)

export type GoogleCloudRetailV2alphaListServingConfigsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaListServingConfigsResponseSchema
>

export const GoogleCloudRetailV2alphaPauseModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for pausing training of a model.'),
)

export type GoogleCloudRetailV2alphaPauseModelRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPauseModelRequestSchema
>

export const GoogleCloudRetailV2alphaPredictRequestSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.pipe(
        v.string(),
        v.description(
          'Filter for restricting prediction results with a length limit of 5,000 characters. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to products that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1,000 characters. Note: "Recently viewed" models don\'t support tag filtering at the moment. * filterOutOfStockItems. Restricts predictions to products that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, the API will return *no* results. If instead you want empty result sets to return generic (unfiltered) popular products, set `strictFiltering` to False in `PredictRequest.params`. Note that the API will never return items with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices. If `filterSyntaxV2` is set to true under the `params` field, then attribute-based expressions are expected instead of the above described tag-based syntax. Examples: * (colors: ANY("Red", "Blue")) AND NOT (categories: ANY("Phones")) * (availability: ANY("IN_STOCK")) AND (colors: ANY("Red") OR categories: ANY("Phones")) For more information, see [Filter recommendations](https://cloud.google.com/retail/docs/filter-recs).',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of results to return. Set this property to the number of prediction results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
        ),
      ),
      pageToken: v.pipe(v.string(), v.description('This field is not used; leave it unset.')),
      params: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Additional domain specific parameters for the predictions. Allowed values: * `returnProduct`: Boolean. If set to true, the associated product object will be returned in the `results.metadata` field in the prediction response. * `returnScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned product will be set in the `results.metadata` field in the prediction response. The given 'score' indicates the probability of a product being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular products instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request-level control and adjusts prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request-level control and adjusts prediction results based on product category. * `filterSyntaxV2`: Boolean. False by default. If set to true, the `filter` field is interpreteted according to the new, attribute-based syntax.",
        ),
      ),
      userEvent: v.pipe(
        GoogleCloudRetailV2alphaUserEventSchema,
        v.description(
          "Required. Context about the user, what they are looking at and what action they took to trigger the predict request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserEvent.visitor_id or UserInfo.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserEvent.visitor_id to a random unique ID and leave UserInfo.user_id unset.",
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'Use validate only mode for this prediction query. If set to true, a dummy model will be used that returns arbitrary products. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
        ),
      ),
    }),
  ),
  v.description('Request message for Predict method.'),
)

export type GoogleCloudRetailV2alphaPredictRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPredictRequestSchema
>

export const GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('ID of the recommended product')),
      metadata: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Additional product metadata / annotations. Possible values: * `product`: JSON representation of the product. Is set if `returnProduct` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Is set if `returnScore` is set to true in `PredictRequest.params`.',
        ),
      ),
    }),
  ),
  v.description('PredictionResult represents the recommendation prediction results.'),
)

export type GoogleCloudRetailV2alphaPredictResponsePredictionResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema
>

export const GoogleCloudRetailV2alphaPredictResponseSchema = v.pipe(
  v.partial(
    v.object({
      attributionToken: v.pipe(
        v.string(),
        v.description(
          'A unique attribution token. This should be included in the UserEvent logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
        ),
      ),
      missingIds: v.pipe(
        v.array(v.string()),
        v.description('IDs of products in the request that were missing from the inventory.'),
      ),
      results: v.pipe(
        v.array(GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema),
        v.description(
          'A list of recommended products. The order represents the ranking (from the most relevant product to the least).',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description('True if the validateOnly property was set in the request.'),
      ),
    }),
  ),
  v.description('Response message for predict method.'),
)

export type GoogleCloudRetailV2alphaPredictResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPredictResponseSchema
>

export const GoogleCloudRetailV2alphaPurgeMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2alphaPurgeMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPurgeMetadataSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
      successCount: v.pipe(
        v.string(),
        v.description('Count of entries that were deleted successfully.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata related to the progress of the PurgeProducts operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2alphaPurgeProductsMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPurgeProductsMetadataSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.pipe(
        v.string(),
        v.description(
          'Required. The filter string to specify the products to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. "*" implies delete all items in a branch. The eligible fields for filtering are: * `availability`: Double quoted Product.availability string. * `create_time` : in ISO 8601 "zulu" format. Supported syntax: * Comparators (">", "<", ">=", "<=", "="). Examples: * create_time <= "2015-02-13T17:05:46Z" * availability = "IN_STOCK" * Conjunctions ("AND") Examples: * create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER" * Disjunctions ("OR") Examples: * create_time <= "2015-02-13T17:05:46Z" OR availability = "IN_STOCK" * Can support nested queries. Examples: * (create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER") OR (create_time >= "2015-02-14T13:03:32Z" AND availability = "IN_STOCK") * Filter Limits: * Filter should not contain more than 6 conditions. * Max nesting depth should not exceed 2 levels. Examples queries: * Delete back order products created before a timestamp. create_time <= "2015-02-13T17:05:46Z" OR availability = "BACKORDER"',
        ),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any products.',
        ),
      ),
    }),
  ),
  v.description('Request message for PurgeProducts method.'),
)

export type GoogleCloudRetailV2alphaPurgeProductsRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPurgeProductsRequestSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      purgeCount: v.pipe(
        v.string(),
        v.description('The total count of products purged as a result of the operation.'),
      ),
      purgeSample: v.pipe(
        v.array(v.string()),
        v.description(
          'A sample of the product names that will be deleted. Only populated if `force` is set to false. A max of 100 names will be returned and the names are chosen at random.',
        ),
      ),
    }),
  ),
  v.description(
    'Response of the PurgeProductsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  ),
)

export type GoogleCloudRetailV2alphaPurgeProductsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPurgeProductsResponseSchema
>

export const GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.pipe(
        v.string(),
        v.description(
          'Required. The filter string to specify the events to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: Double quoted UserEvent.event_type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: Double quoted string. Specifying this will delete all events associated with a visitor. * `userId`: Double quoted string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
        ),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any user events.',
        ),
      ),
    }),
  ),
  v.description('Request message for PurgeUserEvents method.'),
)

export type GoogleCloudRetailV2alphaPurgeUserEventsRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaPurgeUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      purgedEventsCount: v.pipe(
        v.string(),
        v.description('The total count of events purged as a result of the operation.'),
      ),
    }),
  ),
  v.description(
    'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  ),
)

export type GoogleCloudRetailV2alphaPurgeUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaPurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for `RejoinUserEvents` method.'),
)

export type GoogleCloudRetailV2alphaRejoinUserEventsMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema = v.pipe(
  v.partial(
    v.object({
      userEventRejoinScope: v.pipe(
        v.picklist(['USER_EVENT_REJOIN_SCOPE_UNSPECIFIED', 'JOINED_EVENTS', 'UNJOINED_EVENTS']),
        v.description(
          'The type of the user event rejoin to define the scope and range of the user events to be rejoined with the latest product catalog. Defaults to `USER_EVENT_REJOIN_SCOPE_UNSPECIFIED` if this field is not set, or set to an invalid integer value.',
        ),
      ),
    }),
  ),
  v.description('Request message for RejoinUserEvents method.'),
)

export type GoogleCloudRetailV2alphaRejoinUserEventsRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      rejoinedUserEventsCount: v.pipe(
        v.string(),
        v.description('Number of user events that were joined with latest product catalog.'),
      ),
    }),
  ),
  v.description('Response message for `RejoinUserEvents` method.'),
)

export type GoogleCloudRetailV2alphaRejoinUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('Required. The attribute name key of the CatalogAttribute to remove.'),
      ),
    }),
  ),
  v.description('Request for CatalogService.RemoveCatalogAttribute method.'),
)

export type GoogleCloudRetailV2alphaRemoveCatalogAttributeRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveControlRequestSchema = v.pipe(
  v.partial(
    v.object({
      controlId: v.pipe(
        v.string(),
        v.description(
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config.',
        ),
      ),
    }),
  ),
  v.description('Request for RemoveControl method.'),
)

export type GoogleCloudRetailV2alphaRemoveControlRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveControlRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowMissing: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
        ),
      ),
      placeIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery", to be removed for this type. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      removeTime: v.pipe(
        v.string(),
        v.description(
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
        ),
      ),
    }),
  ),
  v.description('Request message for ProductService.RemoveFulfillmentPlaces method.'),
)

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowMissing: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, and the Product is not found, the local inventory removal request will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
        ),
      ),
      placeIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. A list of place IDs to have their inventory deleted. At most 3000 place IDs are allowed per request.',
        ),
      ),
      removeTime: v.pipe(
        v.string(),
        v.description(
          'The time when the inventory deletions are issued. Used to prevent out-of-order updates and deletions on local inventory fields. If not provided, the internal system time will be used.',
        ),
      ),
    }),
  ),
  v.description('Request message for ProductService.RemoveLocalInventories method.'),
)

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema = v.pipe(
  v.partial(
    v.object({
      catalogAttribute: v.pipe(
        GoogleCloudRetailV2alphaCatalogAttributeSchema,
        v.description('Required. The updated CatalogAttribute.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Indicates which fields in the provided CatalogAttribute to update. The following are NOT supported: * CatalogAttribute.key If not set, all supported fields are updated.',
        ),
      ),
    }),
  ),
  v.description('Request for CatalogService.ReplaceCatalogAttribute method.'),
)

export type GoogleCloudRetailV2alphaReplaceCatalogAttributeRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaResumeModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for resuming training of a model.'),
)

export type GoogleCloudRetailV2alphaResumeModelRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaResumeModelRequestSchema
>

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema = v.pipe(
  v.partial(
    v.object({
      boost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Strength of the condition boost, which should be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
        ),
      ),
      condition: v.pipe(
        v.string(),
        v.description(
          'An expression which specifies a boost condition. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": * (id: ANY("product_1", "product_2")) AND (colorFamilies: ANY("Red","Blue"))',
        ),
      ),
    }),
  ),
  v.description('Boost applies to products which match a condition.'),
)

export type GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpec = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema = v.pipe(
  v.partial(
    v.object({
      conditionBoostSpecs: v.pipe(
        v.array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema),
        v.description(
          'Condition boost specifications. If a product matches multiple conditions in the specifictions, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 20.',
        ),
      ),
      skipBoostSpecValidation: v.pipe(
        v.boolean(),
        v.description(
          'Whether to skip boostspec validation. If this field is set to true, invalid BoostSpec.condition_boost_specs will be ignored and valid BoostSpec.condition_boost_specs will still be applied.',
        ),
      ),
    }),
  ),
  v.description('Boost specification to boost certain items.'),
)

export type GoogleCloudRetailV2alphaSearchRequestBoostSpec = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        v.picklist(['CONDITION_UNSPECIFIED', 'DISABLED', 'AUTO']),
        v.description(
          'The condition under which query expansion should occur. Default to Condition.DISABLED.',
        ),
      ),
      pinUnexpandedResults: v.pipe(
        v.boolean(),
        v.description(
          'Whether to pin unexpanded results. If this field is set to true, unexpanded products are always at the top of the search results, followed by the expanded results.',
        ),
      ),
    }),
  ),
  v.description('Specification to determine under which conditions query expansion should occur.'),
)

export type GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpec = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['MODE_UNSPECIFIED', 'SUGGESTION_ONLY', 'AUTO']),
        v.description(
          'The mode under which spell correction should take effect to replace the original search query. Default to Mode.AUTO.',
        ),
      ),
    }),
  ),
  v.description('The specification for query spell correction.'),
)

export type GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpec = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestSchema = v.pipe(
  v.partial(
    v.object({
      boostSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema,
        v.description(
          'Boost specification to boost certain products. See more details at this [user guide](https://cloud.google.com/retail/docs/boosting). Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions.',
        ),
      ),
      branch: v.pipe(
        v.string(),
        v.description(
          'The branch resource name, such as `projects/*/locations/global/catalogs/default_catalog/branches/0`. Use "default_branch" as the branch ID or leave this field empty, to search products under the default branch.',
        ),
      ),
      canonicalFilter: v.pipe(
        v.string(),
        v.description(
          'The default filter that is applied when a user performs a search without checking any filters on the search page. The filter applied to every search request when quality improvement such as query expansion is needed. For example, if a query does not have enough results, an expanded query with SearchRequest.canonical_filter will be returned as a supplement of the original query. This field is strongly recommended to achieve high search quality. See SearchRequest.filter for more details about filter syntax.',
        ),
      ),
      dynamicFacetSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema,
        v.description(
          'Deprecated. Refer to https://cloud.google.com/retail/docs/configs#dynamic to enable dynamic facets. Do not set this field. The specification for dynamically generated facets. Notice that only textual facets can be dynamically generated.',
        ),
      ),
      entity: v.pipe(
        v.string(),
        v.description(
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. If this is set, it should be exactly matched with UserEvent.entity to get search results boosted by entity.',
        ),
      ),
      facetSpecs: v.pipe(
        v.array(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema),
        v.description(
          'Facet specifications for faceted search. If empty, no facets are returned. A maximum of 200 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. Filter expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#filter). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A 0-indexed integer that specifies the current offset (that is, starting result location, amongst the Products deemed by the API as relevant) in search results. This field is only considered if page_token is unset. If this field is negative, an INVALID_ARGUMENT is returned.',
        ),
      ),
      orderBy: v.pipe(
        v.string(),
        v.description(
          'The order in which products are returned. Products can be ordered by a field in an Product object. Leave it unset if ordered by relevance. OrderBy expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#order). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
        ),
      ),
      pageCategories: v.pipe(
        v.array(v.string()),
        v.description(
          'The categories associated with a category page. Must be set for category navigation queries to achieve good search quality. The format should be the same as UserEvent.page_categories; To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"].',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of Products to return. If unspecified, defaults to a reasonable value. The maximum allowed value is 120. Values above 120 will be coerced to 120. If this field is negative, an INVALID_ARGUMENT is returned.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'A page token SearchResponse.next_page_token, received from a previous SearchService.Search call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to SearchService.Search must match the call that provided the page token. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      personalizationSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
        v.description(
          'The specification for personalization. Notice that if both ServingConfig.personalization_spec and SearchRequest.personalization_spec are set. SearchRequest.personalization_spec will override ServingConfig.personalization_spec.',
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'Raw search query. If this field is empty, the request is considered a category browsing request and returned results are based on filter and page_categories.',
        ),
      ),
      queryExpansionSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema,
        v.description(
          'The query expansion specification that specifies the conditions under which query expansion will occur. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#query_expansion).',
        ),
      ),
      relevanceThreshold: v.pipe(
        v.picklist(['RELEVANCE_THRESHOLD_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'LOWEST']),
        v.description(
          'The relevance threshold of the search results. Defaults to RelevanceThreshold.HIGH, which means only the most relevant results are shown, and the least number of results are returned. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#relevance_thresholding).',
        ),
      ),
      searchMode: v.pipe(
        v.picklist(['SEARCH_MODE_UNSPECIFIED', 'PRODUCT_SEARCH_ONLY', 'FACETED_SEARCH_ONLY']),
        v.description(
          'The search mode of the search request. If not specified, a single search request triggers both product search and faceted search.',
        ),
      ),
      spellCorrectionSpec: v.pipe(
        GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema,
        v.description(
          'The spell correction specification that specifies the mode under which spell correction will take effect.',
        ),
      ),
      userInfo: v.pipe(GoogleCloudRetailV2alphaUserInfoSchema, v.description('User information.')),
      variantRollupKeys: v.pipe(
        v.array(v.string()),
        v.description(
          'The keys to fetch and rollup the matching variant Products attributes, FulfillmentInfo or LocalInventorys attributes. The attributes from all the matching variant Products or LocalInventorys are merged and de-duplicated. Notice that rollup attributes will lead to extra query latency. Maximum number of keys is 30. For FulfillmentInfo, a fulfillment type and a fulfillment ID must be provided in the format of "fulfillmentType.fulfillmentId". E.g., in "pickupInStore.store123", "pickupInStore" is fulfillment type and "store123" is the store ID. Supported keys are: * colorFamilies * price * originalPrice * discount * variantId * inventory(place_id,price) * inventory(place_id,original_price) * inventory(place_id,attributes.key), where key is any key in the Product.local_inventories.attributes map. * attributes.key, where key is any key in the Product.attributes map. * pickupInStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "pickup-in-store". * shipToStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "ship-to-store". * sameDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "same-day-delivery". * nextDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "next-day-delivery". * customFulfillment1.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-1". * customFulfillment2.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-2". * customFulfillment3.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-3". * customFulfillment4.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-4". * customFulfillment5.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-5". If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      visitorId: v.pipe(
        v.string(),
        v.description(
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. This should be the same identifier as UserEvent.visitor_id. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
    }),
  ),
  v.description('Request message for SearchService.Search method.'),
)

export type GoogleCloudRetailV2alphaSearchRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchRequestSchema
>

export const GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema = v.pipe(
  v.partial(
    v.object({
      expandedQuery: v.pipe(
        v.boolean(),
        v.description('Bool describing whether query expansion has occurred.'),
      ),
      pinnedResultCount: v.pipe(
        v.string(),
        v.description(
          'Number of pinned results. This field will only be set when expansion happens and SearchRequest.QueryExpansionSpec.pin_unexpanded_results is set to true.',
        ),
      ),
    }),
  ),
  v.description('Information describing query expansion including whether expansion has occurred.'),
)

export type GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfo = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema
>

export const GoogleCloudRetailV2alphaSearchResponseSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Product.id of the searched Product.')),
      matchingVariantCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of matched variant Products.'),
      ),
      matchingVariantFields: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'If a variant Product matches the search query, this map indicates which Product fields are matched. The key is the Product.name, the value is a field mask of the matched Product fields. If matched attributes cannot be determined, this map will be empty. For example, a key "sku1" with field mask "products.color_info" indicates there is a match between "sku1" ColorInfo and the query.',
        ),
      ),
      personalLabels: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies previous events related to this product for this user based on UserEvent with same SearchRequest.visitor_id or UserInfo.user_id. This is set only when SearchRequest.PersonalizationSpec.mode is SearchRequest.PersonalizationSpec.Mode.AUTO. Possible values: * `purchased`: Indicates that this product has been purchased before.',
        ),
      ),
      product: v.pipe(
        GoogleCloudRetailV2alphaProductSchema,
        v.description(
          'The product data snippet in the search response. Only Product.name is guaranteed to be populated. Product.variants contains the product variants that match the search query. If there are multiple product variants matching the query, top 5 most relevant product variants are returned and ordered by relevancy. If relevancy can be deternmined, use matching_variant_fields to look up matched product variants fields. If relevancy cannot be determined, e.g. when searching "shoe" all products in a shoe product can be a match, 5 product variants are returned but order is meaningless.',
        ),
      ),
      variantRollupValues: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'The rollup matching variant Product attributes. The key is one of the SearchRequest.variant_rollup_keys. The values are the merged and de-duplicated Product attributes. Notice that the rollup values are respect filter. For example, when filtering by "colorFamilies:ANY(\\"red\\")" and rollup "colorFamilies", only "red" is returned. For textual and numerical attributes, the rollup values is a list of string or double values with type google.protobuf.ListValue. For example, if there are two variants with colors "red" and "blue", the rollup values are { key: "colorFamilies" value { list_value { values { string_value: "red" } values { string_value: "blue" } } } } For FulfillmentInfo, the rollup values is a double value with type google.protobuf.Value. For example, `{key: "pickupInStore.store1" value { number_value: 10 }}` means a there are 10 variants in this product are available in the store "store1".',
        ),
      ),
    }),
  ),
  v.description('Represents the search results.'),
)

export type GoogleCloudRetailV2alphaSearchResponseSearchResult = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchResponseSearchResultSchema
>

export const GoogleCloudRetailV2alphaSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      appliedControls: v.pipe(
        v.array(v.string()),
        v.description(
          'The fully qualified resource name of applied [controls](https://cloud.google.com/retail/docs/serving-control-rules).',
        ),
      ),
      attributionToken: v.pipe(
        v.string(),
        v.description(
          'A unique search token. This should be included in the UserEvent logs resulting from this search, which enables accurate attribution of search model performance.',
        ),
      ),
      correctedQuery: v.pipe(
        v.string(),
        v.description(
          'Contains the spell corrected query, if found. If the spell correction type is AUTOMATIC, then the search results are based on corrected_query. Otherwise the original query is used for search.',
        ),
      ),
      experimentInfo: v.pipe(
        v.array(GoogleCloudRetailV2alphaExperimentInfoSchema),
        v.description(
          'Metadata related to A/B testing Experiment associated with this response. Only exists when an experiment is triggered.',
        ),
      ),
      facets: v.pipe(
        v.array(GoogleCloudRetailV2alphaSearchResponseFacetSchema),
        v.description('Results of facets requested by user.'),
      ),
      invalidConditionBoostSpecs: v.pipe(
        v.array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema),
        v.description(
          'The invalid SearchRequest.BoostSpec.condition_boost_specs that are not applied during serving.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as SearchRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      queryExpansionInfo: v.pipe(
        GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema,
        v.description('Query expansion information for the returned results.'),
      ),
      redirectUri: v.pipe(
        v.string(),
        v.description(
          'The URI of a customer-defined redirect page. If redirect action is triggered, no search is performed, and only redirect_uri and attribution_token are set in the response.',
        ),
      ),
      results: v.pipe(
        v.array(GoogleCloudRetailV2alphaSearchResponseSearchResultSchema),
        v.description('A list of matched items. The order represents the ranking.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The estimated total count of matched items irrespective of pagination. The count of results returned by pagination may be less than the total_size that matches.',
        ),
      ),
    }),
  ),
  v.description('Response message for SearchService.Search method.'),
)

export type GoogleCloudRetailV2alphaSearchResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSearchResponseSchema
>

export const GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema = v.pipe(
  v.partial(
    v.object({
      branchId: v.pipe(
        v.string(),
        v.description(
          'The final component of the resource name of a branch. This field must be one of "0", "1" or "2". Otherwise, an INVALID_ARGUMENT error is returned. If there are no sufficient active products in the targeted branch and force is not set, a FAILED_PRECONDITION error is returned.',
        ),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, it permits switching to a branch with branch_id even if it has no sufficient active products.',
        ),
      ),
      note: v.pipe(
        v.string(),
        v.description(
          'Some note on this request, this can be retrieved by CatalogService.GetDefaultBranch before next valid default branch set occurs. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
    }),
  ),
  v.description('Request message to set a specified branch as new default_branch.'),
)

export type GoogleCloudRetailV2alphaSetDefaultBranchRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema
>

export const GoogleCloudRetailV2alphaSetInventoryMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  ),
)

export type GoogleCloudRetailV2alphaSetInventoryMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSetInventoryMetadataSchema
>

export const GoogleCloudRetailV2alphaSetInventoryRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowMissing: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, and the Product with name Product.name is not found, the inventory update will still be processed and retained for at most 1 day until the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
        ),
      ),
      inventory: v.pipe(
        GoogleCloudRetailV2alphaProductSchema,
        v.description(
          'Required. The inventory information to update. The allowable fields to update are: * Product.price_info * Product.availability * Product.available_quantity * Product.fulfillment_info The updated inventory fields must be specified in SetInventoryRequest.set_mask. If SetInventoryRequest.inventory.name is empty or invalid, an INVALID_ARGUMENT error is returned. If the caller does not have permission to update the Product named in Product.name, regardless of whether or not it exists, a PERMISSION_DENIED error is returned. If the Product to update does not have existing inventory information, the provided inventory information will be inserted. If the Product to update has existing inventory information, the provided inventory information will be merged while respecting the last update time for each inventory field, using the provided or default value for SetInventoryRequest.set_time. The caller can replace place IDs for a subset of fulfillment types in the following ways: * Adds "fulfillment_info" in SetInventoryRequest.set_mask * Specifies only the desired fulfillment types and corresponding place IDs to update in SetInventoryRequest.inventory.fulfillment_info The caller can clear all place IDs from a subset of fulfillment types in the following ways: * Adds "fulfillment_info" in SetInventoryRequest.set_mask * Specifies only the desired fulfillment types to clear in SetInventoryRequest.inventory.fulfillment_info * Checks that only the desired fulfillment info types have empty SetInventoryRequest.inventory.fulfillment_info.place_ids The last update time is recorded for the following inventory fields: * Product.price_info * Product.availability * Product.available_quantity * Product.fulfillment_info If a full overwrite of inventory information while ignoring timestamps is needed, ProductService.UpdateProduct should be invoked instead.',
        ),
      ),
      setMask: v.pipe(
        v.string(),
        v.description(
          'Indicates which inventory fields in the provided Product to update. At least one field must be provided. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
        ),
      ),
      setTime: v.pipe(
        v.string(),
        v.description(
          'The time when the request is issued, used to prevent out-of-order updates on inventory fields with the last update time recorded. If not provided, the internal system time will be used.',
        ),
      ),
    }),
  ),
  v.description('Request message for ProductService.SetInventory method.'),
)

export type GoogleCloudRetailV2alphaSetInventoryRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSetInventoryRequestSchema
>

export const GoogleCloudRetailV2alphaSetInventoryResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  ),
)

export type GoogleCloudRetailV2alphaSetInventoryResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaSetInventoryResponseSchema
>

export const GoogleCloudRetailV2alphaTuneModelMetadataSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
        ),
      ),
    }),
  ),
  v.description('Metadata associated with a tune operation.'),
)

export type GoogleCloudRetailV2alphaTuneModelMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2alphaTuneModelMetadataSchema
>

export const GoogleCloudRetailV2alphaTuneModelRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Request to manually start a tuning process now (instead of waiting for the periodically scheduled tuning to happen).',
  ),
)

export type GoogleCloudRetailV2alphaTuneModelRequest = v.InferOutput<
  typeof GoogleCloudRetailV2alphaTuneModelRequestSchema
>

export const GoogleCloudRetailV2alphaTuneModelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response associated with a tune operation.'),
)

export type GoogleCloudRetailV2alphaTuneModelResponse = v.InferOutput<
  typeof GoogleCloudRetailV2alphaTuneModelResponseSchema
>

export const GoogleCloudRetailV2betaAddFulfillmentPlacesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2betaAddFulfillmentPlacesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaAddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2betaAddFulfillmentPlacesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2betaAddFulfillmentPlacesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaAddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2betaAddLocalInventoriesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2betaAddLocalInventoriesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaAddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2betaAddLocalInventoriesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2betaAddLocalInventoriesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaAddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2betaBigQueryOutputResultSchema = v.pipe(
  v.partial(
    v.object({
      datasetId: v.pipe(v.string(), v.description('The ID of a BigQuery Dataset.')),
      tableId: v.pipe(v.string(), v.description('The ID of a BigQuery Table.')),
    }),
  ),
  v.description('A BigQuery output result.'),
)

export type GoogleCloudRetailV2betaBigQueryOutputResult = v.InferOutput<
  typeof GoogleCloudRetailV2betaBigQueryOutputResultSchema
>

export const GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description('Common metadata related to the progress of the operations.'),
)

export type GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadataSchema
>

export const GoogleCloudRetailV2betaCreateModelMetadataSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
        ),
      ),
    }),
  ),
  v.description('Metadata associated with a create operation.'),
)

export type GoogleCloudRetailV2betaCreateModelMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaCreateModelMetadataSchema
>

export const GoogleCloudRetailV2betaExportErrorsConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
        ),
      ),
    }),
  ),
  v.description('Configuration of destination for Export related errors.'),
)

export type GoogleCloudRetailV2betaExportErrorsConfig = v.InferOutput<
  typeof GoogleCloudRetailV2betaExportErrorsConfigSchema
>

export const GoogleCloudRetailV2betaExportMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2betaExportMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaExportMetadataSchema
>

export const GoogleCloudRetailV2betaGcsOutputResultSchema = v.pipe(
  v.partial(v.object({ outputUri: v.pipe(v.string(), v.description('The uri of Gcs output')) })),
  v.description('A Gcs output result.'),
)

export type GoogleCloudRetailV2betaGcsOutputResult = v.InferOutput<
  typeof GoogleCloudRetailV2betaGcsOutputResultSchema
>

export const GoogleCloudRetailV2betaOutputResultSchema = v.pipe(
  v.partial(
    v.object({
      bigqueryResult: v.pipe(
        v.array(GoogleCloudRetailV2betaBigQueryOutputResultSchema),
        v.description('The BigQuery location where the result is stored.'),
      ),
      gcsResult: v.pipe(
        v.array(GoogleCloudRetailV2betaGcsOutputResultSchema),
        v.description('The Google Cloud Storage location where the result is stored.'),
      ),
    }),
  ),
  v.description(
    'Output result that stores the information about where the exported data is stored.',
  ),
)

export type GoogleCloudRetailV2betaOutputResult = v.InferOutput<
  typeof GoogleCloudRetailV2betaOutputResultSchema
>

export const GoogleCloudRetailV2betaExportProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2betaExportErrorsConfigSchema,
        v.description('This field is never set.'),
      ),
      outputResult: v.pipe(
        GoogleCloudRetailV2betaOutputResultSchema,
        v.description('Output result indicating where the data were exported to.'),
      ),
    }),
  ),
  v.description(
    'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2betaExportProductsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaExportProductsResponseSchema
>

export const GoogleCloudRetailV2betaExportUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2betaExportErrorsConfigSchema,
        v.description('This field is never set.'),
      ),
      outputResult: v.pipe(
        GoogleCloudRetailV2betaOutputResultSchema,
        v.description('Output result indicating where the data were exported to.'),
      ),
    }),
  ),
  v.description(
    'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2betaExportUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaExportUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaImportCompletionDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  ),
)

export type GoogleCloudRetailV2betaImportCompletionDataResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2betaImportErrorsConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
        ),
      ),
    }),
  ),
  v.description('Configuration of destination for Import related errors.'),
)

export type GoogleCloudRetailV2betaImportErrorsConfig = v.InferOutput<
  typeof GoogleCloudRetailV2betaImportErrorsConfigSchema
>

export const GoogleCloudRetailV2betaImportMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
      notificationPubsubTopic: v.pipe(
        v.string(),
        v.description(
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('Deprecated. This field is never set.')),
      successCount: v.pipe(
        v.string(),
        v.description('Count of entries that were processed successfully.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Operation last update time. If the operation is done, this is also the finish time.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2betaImportMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaImportMetadataSchema
>

export const GoogleCloudRetailV2betaImportProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2betaImportErrorsConfigSchema,
        v.description('Echoes the destination for the complete errors in the request if set.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2betaImportProductsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaImportProductsResponseSchema
>

export const GoogleCloudRetailV2betaUserEventImportSummarySchema = v.pipe(
  v.partial(
    v.object({
      joinedEventsCount: v.pipe(
        v.string(),
        v.description('Count of user events imported with complete existing catalog information.'),
      ),
      unjoinedEventsCount: v.pipe(
        v.string(),
        v.description(
          'Count of user events imported, but with catalog information not found in the imported catalog.',
        ),
      ),
    }),
  ),
  v.description(
    'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  ),
)

export type GoogleCloudRetailV2betaUserEventImportSummary = v.InferOutput<
  typeof GoogleCloudRetailV2betaUserEventImportSummarySchema
>

export const GoogleCloudRetailV2betaImportUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      errorsConfig: v.pipe(
        GoogleCloudRetailV2betaImportErrorsConfigSchema,
        v.description(
          'Echoes the destination for the complete errors if this field was set in the request.',
        ),
      ),
      importSummary: v.pipe(
        GoogleCloudRetailV2betaUserEventImportSummarySchema,
        v.description('Aggregated statistics of user event import status.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudRetailV2betaImportUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema =
  v.pipe(
    v.partial(
      v.object({
        primaryFeedId: v.pipe(v.string(), v.description('Merchant Center primary feed ID.')),
        primaryFeedName: v.pipe(
          v.string(),
          v.description(
            'Merchant Center primary feed name. The name is used for the display purposes only.',
          ),
        ),
      }),
    ),
    v.description('Merchant Center Feed filter criterion.'),
  )

export type GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilter =
  v.InferOutput<
    typeof GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema
  >

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkSchema = v.pipe(
  v.partial(
    v.object({
      branchId: v.pipe(
        v.string(),
        v.description(
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
        ),
      ),
      feedFilters: v.pipe(
        v.array(GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema),
        v.description(
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
        ),
      ),
      feedLabel: v.pipe(
        v.string(),
        v.description(
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
        ),
      ),
      merchantCenterAccountId: v.pipe(
        v.string(),
        v.description(
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Output only. Google Cloud project ID.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED']),
        v.description('Output only. Represents the state of the link.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  ),
)

export type GoogleCloudRetailV2betaMerchantCenterAccountLink = v.InferOutput<
  typeof GoogleCloudRetailV2betaMerchantCenterAccountLinkSchema
>

export const GoogleCloudRetailV2betaModelServingConfigListSchema = v.pipe(
  v.partial(
    v.object({
      servingConfigIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  ),
)

export type GoogleCloudRetailV2betaModelServingConfigList = v.InferOutput<
  typeof GoogleCloudRetailV2betaModelServingConfigListSchema
>

export const GoogleCloudRetailV2betaModelSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp the Recommendation Model was created at.'),
        v.metadata({ readOnly: true }),
      ),
      dataState: v.pipe(
        v.picklist(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR']),
        v.description(
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
        ),
      ),
      filteringOption: v.pipe(
        v.picklist([
          'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
          'RECOMMENDATIONS_FILTERING_DISABLED',
          'RECOMMENDATIONS_FILTERING_ENABLED',
        ]),
        v.description(
          'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
        ),
      ),
      lastTuneTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the latest successful tune finished.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
        ),
      ),
      optimizationObjective: v.pipe(
        v.string(),
        v.description(
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
        ),
      ),
      periodicTuningState: v.pipe(
        v.picklist([
          'PERIODIC_TUNING_STATE_UNSPECIFIED',
          'PERIODIC_TUNING_DISABLED',
          'ALL_TUNING_DISABLED',
          'PERIODIC_TUNING_ENABLED',
        ]),
        v.description(
          'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
        ),
      ),
      servingConfigLists: v.pipe(
        v.array(GoogleCloudRetailV2betaModelServingConfigListSchema),
        v.description(
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        ),
        v.metadata({ readOnly: true }),
      ),
      servingState: v.pipe(
        v.picklist(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED']),
        v.description('Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.'),
        v.metadata({ readOnly: true }),
      ),
      trainingState: v.pipe(
        v.picklist(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING']),
        v.description(
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        ),
      ),
      tuningOperation: v.pipe(
        v.string(),
        v.description(
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  ),
)

export type GoogleCloudRetailV2betaModel = v.InferOutput<typeof GoogleCloudRetailV2betaModelSchema>

export const GoogleCloudRetailV2betaPurgeMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudRetailV2betaPurgeMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaPurgeMetadataSchema
>

export const GoogleCloudRetailV2betaPurgeUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      purgedEventsCount: v.pipe(
        v.string(),
        v.description('The total count of events purged as a result of the operation.'),
      ),
    }),
  ),
  v.description(
    'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  ),
)

export type GoogleCloudRetailV2betaPurgeUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaPurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaRejoinUserEventsMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Metadata for `RejoinUserEvents` method.'),
)

export type GoogleCloudRetailV2betaRejoinUserEventsMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaRejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2betaRejoinUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      rejoinedUserEventsCount: v.pipe(
        v.string(),
        v.description('Number of user events that were joined with latest product catalog.'),
      ),
    }),
  ),
  v.description('Response message for `RejoinUserEvents` method.'),
)

export type GoogleCloudRetailV2betaRejoinUserEventsResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaRejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  ),
)

export type GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2betaRemoveLocalInventoriesMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2betaRemoveLocalInventoriesMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaRemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2betaRemoveLocalInventoriesResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  ),
)

export type GoogleCloudRetailV2betaRemoveLocalInventoriesResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaRemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2betaSetInventoryMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  ),
)

export type GoogleCloudRetailV2betaSetInventoryMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaSetInventoryMetadataSchema
>

export const GoogleCloudRetailV2betaSetInventoryResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  ),
)

export type GoogleCloudRetailV2betaSetInventoryResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaSetInventoryResponseSchema
>

export const GoogleCloudRetailV2betaTuneModelMetadataSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description(
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
        ),
      ),
    }),
  ),
  v.description('Metadata associated with a tune operation.'),
)

export type GoogleCloudRetailV2betaTuneModelMetadata = v.InferOutput<
  typeof GoogleCloudRetailV2betaTuneModelMetadataSchema
>

export const GoogleCloudRetailV2betaTuneModelResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response associated with a tune operation.'),
)

export type GoogleCloudRetailV2betaTuneModelResponse = v.InferOutput<
  typeof GoogleCloudRetailV2betaTuneModelResponseSchema
>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV2alphaAttributesConfigAddCatalogAttributeHandler = defineHandler({
  param: v.object({ attributesConfig: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema,
  response: GoogleCloudRetailV2alphaAttributesConfigSchema,
})

export const postV2alphaAttributesConfigBatchRemoveCatalogAttributesHandler = defineHandler({
  param: v.object({ attributesConfig: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema,
  response: GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema,
})

export const postV2alphaAttributesConfigRemoveCatalogAttributeHandler = defineHandler({
  param: v.object({ attributesConfig: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema,
  response: GoogleCloudRetailV2alphaAttributesConfigSchema,
})

export const postV2alphaAttributesConfigReplaceCatalogAttributeHandler = defineHandler({
  param: v.object({ attributesConfig: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema,
  response: GoogleCloudRetailV2alphaAttributesConfigSchema,
})

export const getV2alphaCatalogCompleteQueryHandler = defineHandler({
  param: v.object({ catalog: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dataset: v.string(),
      deviceType: v.string(),
      enableAttributeSuggestions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      entity: v.string(),
      languageCodes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxSuggestions: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      query: v.string(),
      visitorId: v.string(),
    }),
  ),
  response: GoogleCloudRetailV2alphaCompleteQueryResponseSchema,
})

export const getV2alphaCatalogGetDefaultBranchHandler = defineHandler({
  param: v.object({ catalog: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema,
})

export const postV2alphaCatalogSetDefaultBranchHandler = defineHandler({
  param: v.object({ catalog: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV2alphaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      parent: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema,
  response: GoogleLongrunningOperationSchema,
})

export const deleteV2alphaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV2alphaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaServingConfigSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})

export const getV2alphaNameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV2alphaNamePauseHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaPauseModelRequestSchema,
  response: GoogleCloudRetailV2alphaModelSchema,
})

export const postV2alphaNameResumeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaResumeModelRequestSchema,
  response: GoogleCloudRetailV2alphaModelSchema,
})

export const postV2alphaNameSetInventoryHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaSetInventoryRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaNameTuneHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaTuneModelRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentCatalogsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudRetailV2alphaListCatalogsResponseSchema,
})

export const postV2alphaParentCompletionDataImportHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaImportCompletionDataRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentControlsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudRetailV2alphaListControlsResponseSchema,
})

export const postV2alphaParentControlsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      controlId: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaControlSchema,
  response: GoogleCloudRetailV2alphaControlSchema,
})

export const getV2alphaParentMerchantCenterAccountLinksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema,
})

export const getV2alphaParentModelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudRetailV2alphaListModelsResponseSchema,
})

export const postV2alphaParentModelsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dryRun: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudRetailV2alphaModelSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentProductsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      readMask: v.string(),
      requireTotalSize: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudRetailV2alphaListProductsResponseSchema,
})

export const postV2alphaParentProductsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      productId: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaProductSchema,
  response: GoogleCloudRetailV2alphaProductSchema,
})

export const postV2alphaParentProductsImportHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaImportProductsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentProductsPurgeHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaPurgeProductsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentServingConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudRetailV2alphaListServingConfigsResponseSchema,
})

export const postV2alphaParentServingConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      servingConfigId: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaServingConfigSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})

export const getV2alphaParentUserEventsCollectHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      ets: v.string(),
      prebuiltRule: v.string(),
      rawJson: v.string(),
      uri: v.string(),
      userEvent: v.string(),
    }),
  ),
  response: GoogleApiHttpBodySchema,
})

export const postV2alphaParentUserEventsImportHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaImportUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentUserEventsPurgeHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentUserEventsRejoinHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentUserEventsWriteHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      writeAsync: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudRetailV2alphaUserEventSchema,
  response: GoogleCloudRetailV2alphaUserEventSchema,
})

export const postV2alphaPlacementPredictHandler = defineHandler({
  param: v.object({ placement: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaPredictRequestSchema,
  response: GoogleCloudRetailV2alphaPredictResponseSchema,
})

export const postV2alphaPlacementSearchHandler = defineHandler({
  param: v.object({ placement: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaSearchRequestSchema,
  response: GoogleCloudRetailV2alphaSearchResponseSchema,
})

export const postV2alphaProductAddFulfillmentPlacesHandler = defineHandler({
  param: v.object({ product: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaProductAddLocalInventoriesHandler = defineHandler({
  param: v.object({ product: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaProductRemoveFulfillmentPlacesHandler = defineHandler({
  param: v.object({ product: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaProductRemoveLocalInventoriesHandler = defineHandler({
  param: v.object({ product: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaServingConfigAddControlHandler = defineHandler({
  param: v.object({ servingConfig: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaAddControlRequestSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})

export const postV2alphaServingConfigRemoveControlHandler = defineHandler({
  param: v.object({ servingConfig: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudRetailV2alphaRemoveControlRequestSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})
