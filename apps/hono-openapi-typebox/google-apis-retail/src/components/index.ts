import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleApiHttpBodySchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Application specific response metadata. Must be set in the first response for streaming APIs.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleApiHttpBody',
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export type GoogleApiHttpBody = Static<typeof GoogleApiHttpBodySchema>

export const GoogleCloudRetailLoggingHttpRequestContextSchema = Type.Object(
  {
    responseStatusCode: Type.Optional(
      Type.Integer({ description: 'The HTTP response status code for the request.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailLoggingHttpRequestContext',
    description: 'HTTP request data that is related to a reported error.',
  },
)

export type GoogleCloudRetailLoggingHttpRequestContext = Static<
  typeof GoogleCloudRetailLoggingHttpRequestContextSchema
>

export const GoogleCloudRetailLoggingSourceLocationSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.String({
        description:
          'Human-readable name of a function or method. For example, "google.cloud.retail.v2.UserEventService.ImportUserEvents".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailLoggingSourceLocation',
    description:
      'Indicates a location in the source code of the service for which errors are reported.',
  },
)

export type GoogleCloudRetailLoggingSourceLocation = Static<
  typeof GoogleCloudRetailLoggingSourceLocationSchema
>

export const GoogleCloudRetailLoggingErrorContextSchema = Type.Object(
  {
    httpRequest: Type.Optional(GoogleCloudRetailLoggingHttpRequestContextSchema),
    reportLocation: Type.Optional(GoogleCloudRetailLoggingSourceLocationSchema),
  },
  {
    ref: 'GoogleCloudRetailLoggingErrorContext',
    description: 'A description of the context in which an error occurred.',
  },
)

export type GoogleCloudRetailLoggingErrorContext = Static<
  typeof GoogleCloudRetailLoggingErrorContextSchema
>

export const GoogleCloudRetailLoggingImportErrorContextSchema = Type.Object(
  {
    catalogItem: Type.Optional(
      Type.String({
        description: 'The detailed content which caused the error on importing a catalog item.',
      }),
    ),
    gcsPath: Type.Optional(
      Type.String({
        description:
          'Cloud Storage file path of the import source. Can be set for batch operation error.',
      }),
    ),
    lineNumber: Type.Optional(
      Type.String({
        description:
          'Line number of the content in file. Should be empty for permission or batch operation error.',
      }),
    ),
    operationName: Type.Optional(
      Type.String({ description: 'The operation resource name of the LRO.' }),
    ),
    product: Type.Optional(
      Type.String({
        description: 'The detailed content which caused the error on importing a product.',
      }),
    ),
    userEvent: Type.Optional(
      Type.String({
        description: 'The detailed content which caused the error on importing a user event.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailLoggingImportErrorContext',
    description:
      'The error payload that is populated on LRO import APIs, including "google.cloud.retail.v2.ProductService.ImportProducts" and "google.cloud.retail.v2.EventService.ImportUserEvents".',
  },
)

export type GoogleCloudRetailLoggingImportErrorContext = Static<
  typeof GoogleCloudRetailLoggingImportErrorContextSchema
>

export const GoogleCloudRetailLoggingServiceContextSchema = Type.Object(
  {
    service: Type.Optional(
      Type.String({
        description: 'An identifier of the service. For example, "retail.googleapis.com".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailLoggingServiceContext',
    description: 'Describes a running service that sends errors.',
  },
)

export type GoogleCloudRetailLoggingServiceContext = Static<
  typeof GoogleCloudRetailLoggingServiceContextSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudRetailLoggingErrorLogSchema = Type.Object(
  {
    context: Type.Optional(GoogleCloudRetailLoggingErrorContextSchema),
    importPayload: Type.Optional(GoogleCloudRetailLoggingImportErrorContextSchema),
    message: Type.Optional(Type.String({ description: 'A message describing the error.' })),
    requestPayload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The API request payload, represented as a protocol buffer. Most API request types are supported. For example: "type.googleapis.com/google.cloud.retail.v2.ProductService.CreateProductRequest" "type.googleapis.com/google.cloud.retail.v2.UserEventService.WriteUserEventRequest"',
      }),
    ),
    responsePayload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported and no PII is included: "google.cloud.retail.v2.PredictionService.Predict" "google.cloud.retail.v2.UserEventService.WriteUserEvent" "google.cloud.retail.v2.UserEventService.CollectUserEvent"',
      }),
    ),
    serviceContext: Type.Optional(GoogleCloudRetailLoggingServiceContextSchema),
    status: Type.Optional(GoogleRpcStatusSchema),
  },
  {
    ref: 'GoogleCloudRetailLoggingErrorLog',
    description:
      'An error log which is reported to the Error Reporting system. This proto a superset of google.devtools.clouderrorreporting.v1beta1.ReportedErrorEvent.',
  },
)

export type GoogleCloudRetailLoggingErrorLog = Static<typeof GoogleCloudRetailLoggingErrorLogSchema>

export const GoogleCloudRetailV2AddFulfillmentPlacesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2AddFulfillmentPlacesMetadata',
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2AddFulfillmentPlacesMetadata = Static<
  typeof GoogleCloudRetailV2AddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2AddFulfillmentPlacesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2AddFulfillmentPlacesResponse',
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2AddFulfillmentPlacesResponse = Static<
  typeof GoogleCloudRetailV2AddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2AddLocalInventoriesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2AddLocalInventoriesMetadata',
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  },
)

export type GoogleCloudRetailV2AddLocalInventoriesMetadata = Static<
  typeof GoogleCloudRetailV2AddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2AddLocalInventoriesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2AddLocalInventoriesResponse',
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  },
)

export type GoogleCloudRetailV2AddLocalInventoriesResponse = Static<
  typeof GoogleCloudRetailV2AddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2CreateModelMetadataSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2CreateModelMetadata',
    description: 'Metadata associated with a create operation.',
  },
)

export type GoogleCloudRetailV2CreateModelMetadata = Static<
  typeof GoogleCloudRetailV2CreateModelMetadataSchema
>

export const GoogleCloudRetailV2ImportCompletionDataResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2ImportCompletionDataResponse',
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  },
)

export type GoogleCloudRetailV2ImportCompletionDataResponse = Static<
  typeof GoogleCloudRetailV2ImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2ImportErrorsConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2ImportErrorsConfig',
    description: 'Configuration of destination for Import related errors.',
  },
)

export type GoogleCloudRetailV2ImportErrorsConfig = Static<
  typeof GoogleCloudRetailV2ImportErrorsConfigSchema
>

export const GoogleCloudRetailV2ImportMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    notificationPubsubTopic: Type.Optional(
      Type.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Deprecated. This field is never set.' })),
    successCount: Type.Optional(
      Type.String({ description: 'Count of entries that were processed successfully.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2ImportMetadata',
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2ImportMetadata = Static<
  typeof GoogleCloudRetailV2ImportMetadataSchema
>

export const GoogleCloudRetailV2ImportProductsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2ImportErrorsConfigSchema),
  },
  {
    ref: 'GoogleCloudRetailV2ImportProductsResponse',
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2ImportProductsResponse = Static<
  typeof GoogleCloudRetailV2ImportProductsResponseSchema
>

export const GoogleCloudRetailV2UserEventImportSummarySchema = Type.Object(
  {
    joinedEventsCount: Type.Optional(
      Type.String({
        description: 'Count of user events imported with complete existing catalog information.',
      }),
    ),
    unjoinedEventsCount: Type.Optional(
      Type.String({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2UserEventImportSummary',
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  },
)

export type GoogleCloudRetailV2UserEventImportSummary = Static<
  typeof GoogleCloudRetailV2UserEventImportSummarySchema
>

export const GoogleCloudRetailV2ImportUserEventsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2ImportErrorsConfigSchema),
    importSummary: Type.Optional(GoogleCloudRetailV2UserEventImportSummarySchema),
  },
  {
    ref: 'GoogleCloudRetailV2ImportUserEventsResponse',
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2ImportUserEventsResponse = Static<
  typeof GoogleCloudRetailV2ImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2ModelServingConfigListSchema = Type.Object(
  {
    servingConfigIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2ModelServingConfigList',
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  },
)

export type GoogleCloudRetailV2ModelServingConfigList = Static<
  typeof GoogleCloudRetailV2ModelServingConfigListSchema
>

export const GoogleCloudRetailV2ModelSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      }),
    ),
    dataState: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_STATE_UNSPECIFIED'),
          Type.Literal('DATA_OK'),
          Type.Literal('DATA_ERROR'),
        ],
        {
          description:
            'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
          readOnly: true,
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      }),
    ),
    filteringOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_DISABLED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_ENABLED'),
        ],
        {
          description:
            'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
        },
      ),
    ),
    lastTuneTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      }),
    ),
    optimizationObjective: Type.Optional(
      Type.String({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    periodicTuningState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERIODIC_TUNING_STATE_UNSPECIFIED'),
          Type.Literal('PERIODIC_TUNING_DISABLED'),
          Type.Literal('ALL_TUNING_DISABLED'),
          Type.Literal('PERIODIC_TUNING_ENABLED'),
        ],
        {
          description:
            'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
        },
      ),
    ),
    servingConfigLists: Type.Optional(
      Type.Array(GoogleCloudRetailV2ModelServingConfigListSchema, {
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      }),
    ),
    servingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SERVING_STATE_UNSPECIFIED'),
          Type.Literal('INACTIVE'),
          Type.Literal('ACTIVE'),
          Type.Literal('TUNED'),
        ],
        {
          description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
          readOnly: true,
        },
      ),
    ),
    trainingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAINING_STATE_UNSPECIFIED'),
          Type.Literal('PAUSED'),
          Type.Literal('TRAINING'),
        ],
        {
          description:
            'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        },
      ),
    ),
    tuningOperation: Type.Optional(
      Type.String({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2Model',
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  },
)

export type GoogleCloudRetailV2Model = Static<typeof GoogleCloudRetailV2ModelSchema>

export const GoogleCloudRetailV2PurgeMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2PurgeMetadata',
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2PurgeMetadata = Static<typeof GoogleCloudRetailV2PurgeMetadataSchema>

export const GoogleCloudRetailV2PurgeUserEventsResponseSchema = Type.Object(
  {
    purgedEventsCount: Type.Optional(
      Type.String({
        description: 'The total count of events purged as a result of the operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2PurgeUserEventsResponse',
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export type GoogleCloudRetailV2PurgeUserEventsResponse = Static<
  typeof GoogleCloudRetailV2PurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2RejoinUserEventsMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2RejoinUserEventsMetadata',
    description: 'Metadata for `RejoinUserEvents` method.',
  },
)

export type GoogleCloudRetailV2RejoinUserEventsMetadata = Static<
  typeof GoogleCloudRetailV2RejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2RejoinUserEventsResponseSchema = Type.Object(
  {
    rejoinedUserEventsCount: Type.Optional(
      Type.String({
        description: 'Number of user events that were joined with latest product catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2RejoinUserEventsResponse',
    description: 'Response message for `RejoinUserEvents` method.',
  },
)

export type GoogleCloudRetailV2RejoinUserEventsResponse = Static<
  typeof GoogleCloudRetailV2RejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2RemoveFulfillmentPlacesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2RemoveFulfillmentPlacesMetadata',
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2RemoveFulfillmentPlacesMetadata = Static<
  typeof GoogleCloudRetailV2RemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2RemoveFulfillmentPlacesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2RemoveFulfillmentPlacesResponse',
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2RemoveFulfillmentPlacesResponse = Static<
  typeof GoogleCloudRetailV2RemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2RemoveLocalInventoriesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2RemoveLocalInventoriesMetadata',
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  },
)

export type GoogleCloudRetailV2RemoveLocalInventoriesMetadata = Static<
  typeof GoogleCloudRetailV2RemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2RemoveLocalInventoriesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2RemoveLocalInventoriesResponse',
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  },
)

export type GoogleCloudRetailV2RemoveLocalInventoriesResponse = Static<
  typeof GoogleCloudRetailV2RemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2SetInventoryMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2SetInventoryMetadata',
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  },
)

export type GoogleCloudRetailV2SetInventoryMetadata = Static<
  typeof GoogleCloudRetailV2SetInventoryMetadataSchema
>

export const GoogleCloudRetailV2SetInventoryResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2SetInventoryResponse',
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  },
)

export type GoogleCloudRetailV2SetInventoryResponse = Static<
  typeof GoogleCloudRetailV2SetInventoryResponseSchema
>

export const GoogleCloudRetailV2TuneModelMetadataSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2TuneModelMetadata',
    description: 'Metadata associated with a tune operation.',
  },
)

export type GoogleCloudRetailV2TuneModelMetadata = Static<
  typeof GoogleCloudRetailV2TuneModelMetadataSchema
>

export const GoogleCloudRetailV2TuneModelResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2TuneModelResponse',
    description: 'Response associated with a tune operation.',
  },
)

export type GoogleCloudRetailV2TuneModelResponse = Static<
  typeof GoogleCloudRetailV2TuneModelResponseSchema
>

export const GoogleCloudRetailV2alphaCatalogAttributeSchema = Type.Object(
  {
    dynamicFacetableOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('DYNAMIC_FACETABLE_OPTION_UNSPECIFIED'),
          Type.Literal('DYNAMIC_FACETABLE_ENABLED'),
          Type.Literal('DYNAMIC_FACETABLE_DISABLED'),
        ],
        {
          description:
            'If DYNAMIC_FACETABLE_ENABLED, attribute values are available for dynamic facet. Could only be DYNAMIC_FACETABLE_DISABLED if CatalogAttribute.indexable_option is INDEXABLE_DISABLED. Otherwise, an INVALID_ARGUMENT error is returned. Must be specified, otherwise throws INVALID_FORMAT error.',
        },
      ),
    ),
    exactSearchableOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXACT_SEARCHABLE_OPTION_UNSPECIFIED'),
          Type.Literal('EXACT_SEARCHABLE_ENABLED'),
          Type.Literal('EXACT_SEARCHABLE_DISABLED'),
        ],
        {
          description:
            'If EXACT_SEARCHABLE_ENABLED, attribute values will be exact searchable. This property only applies to textual custom attributes and requires indexable set to enabled to enable exact-searchable. If unset, the server behavior defaults to EXACT_SEARCHABLE_DISABLED.',
        },
      ),
    ),
    inUse: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Indicates whether this attribute has been used by any products. `True` if at least one Product is using this attribute in Product.attributes. Otherwise, this field is `False`. CatalogAttribute can be pre-loaded by using CatalogService.AddCatalogAttribute, CatalogService.ImportCatalogAttributes, or CatalogService.UpdateAttributesConfig APIs. This field is `False` for pre-loaded CatalogAttributes. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request. After catalog changes, it takes about 10 minutes for this field to update.',
        readOnly: true,
      }),
    ),
    indexableOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('INDEXABLE_OPTION_UNSPECIFIED'),
          Type.Literal('INDEXABLE_ENABLED'),
          Type.Literal('INDEXABLE_DISABLED'),
        ],
        {
          description:
            'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if INDEXABLE_ENABLED attribute values are indexed so that it can be filtered, faceted, or boosted in SearchService.Search. Must be specified, otherwise throws INVALID_FORMAT error.',
        },
      ),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Required. Attribute name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. To be indexable, the attribute name can contain only alpha-numeric characters and underscores. For example, an attribute named `attributes.abc_xyz` can be indexed, but an attribute named `attributes.abc-xyz` cannot be indexed. If the attribute key starts with `attributes.`, then the attribute is a custom attribute. Attributes such as `brands`, `patterns`, and `title` are built-in and called system attributes.',
      }),
    ),
    recommendationsFilteringOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_DISABLED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_ENABLED'),
        ],
        {
          description:
            'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if RECOMMENDATIONS_FILTERING_ENABLED, attribute values are filterable for recommendations. This option works for categorical features only, does not work for numerical features, inventory filtering.',
        },
      ),
    ),
    retrievableOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('RETRIEVABLE_OPTION_UNSPECIFIED'),
          Type.Literal('RETRIEVABLE_ENABLED'),
          Type.Literal('RETRIEVABLE_DISABLED'),
        ],
        {
          description:
            'If RETRIEVABLE_ENABLED, attribute values are retrievable in the search results. If unset, the server behavior defaults to RETRIEVABLE_DISABLED.',
        },
      ),
    ),
    searchableOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEARCHABLE_OPTION_UNSPECIFIED'),
          Type.Literal('SEARCHABLE_ENABLED'),
          Type.Literal('SEARCHABLE_DISABLED'),
        ],
        {
          description:
            'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if SEARCHABLE_ENABLED, attribute values are searchable by text queries in SearchService.Search. If SEARCHABLE_ENABLED but attribute type is numerical, attribute values will not be searchable by text queries in SearchService.Search, as there are no text values associated to numerical attributes. Must be specified, otherwise throws INVALID_FORMAT error.',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('TEXTUAL'), Type.Literal('NUMERICAL')], {
        description:
          'Output only. The type of this attribute. This is derived from the attribute in Product.attributes.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCatalogAttribute',
    description:
      'Catalog level attribute config for an attribute. For example, if customers want to enable/disable facet for a specific attribute.',
  },
)

export type GoogleCloudRetailV2alphaCatalogAttribute = Static<
  typeof GoogleCloudRetailV2alphaCatalogAttributeSchema
>

export const GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema = Type.Object(
  { catalogAttribute: Type.Optional(GoogleCloudRetailV2alphaCatalogAttributeSchema) },
  {
    ref: 'GoogleCloudRetailV2alphaAddCatalogAttributeRequest',
    description: 'Request for CatalogService.AddCatalogAttribute method.',
  },
)

export type GoogleCloudRetailV2alphaAddCatalogAttributeRequest = Static<
  typeof GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaAddControlRequestSchema = Type.Object(
  {
    controlId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config - if id is not found a NOT_FOUND error is returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaAddControlRequest',
    description: 'Request for AddControl method.',
  },
)

export type GoogleCloudRetailV2alphaAddControlRequest = Static<
  typeof GoogleCloudRetailV2alphaAddControlRequestSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadata',
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadata = Static<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema = Type.Object(
  {
    addTime: Type.Optional(
      Type.String({
        description:
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
      }),
    ),
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    placeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery" to be added for this type. Duplicate IDs will be automatically ignored. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned. If the total number of place IDs exceeds 2000 for this type after adding, then the update will be rejected.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaAddFulfillmentPlacesRequest',
    description: 'Request message for ProductService.AddFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesRequest = Static<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaAddFulfillmentPlacesResponse',
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesResponse = Static<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaAddLocalInventoriesMetadata',
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  },
)

export type GoogleCloudRetailV2alphaAddLocalInventoriesMetadata = Static<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2alphaCustomAttributeSchema = Type.Object(
  {
    indexable: Type.Optional(
      Type.Boolean({
        description:
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are indexed, so that they can be filtered, faceted or boosted in SearchService.Search. This field is ignored in a UserEvent. See SearchRequest.filter, SearchRequest.facet_specs and SearchRequest.boost_spec for more details.",
      }),
    ),
    numbers: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    searchable: Type.Optional(
      Type.Boolean({
        description:
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are searchable by text queries in SearchService.Search. This field is ignored in a UserEvent. Only set if type text is set. Otherwise, a INVALID_ARGUMENT error is returned.",
      }),
    ),
    text: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The textual values of this custom attribute. For example, `["yellow", "green"]` when the key is "color". Empty string is not allowed. Otherwise, an INVALID_ARGUMENT error is returned. Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCustomAttribute',
    description: 'A custom attribute that is not explicitly modeled in Product.',
  },
)

export type GoogleCloudRetailV2alphaCustomAttribute = Static<
  typeof GoogleCloudRetailV2alphaCustomAttributeSchema
>

export const GoogleCloudRetailV2alphaIntervalSchema = Type.Object(
  {
    exclusiveMaximum: Type.Optional(Type.Number({ description: 'Exclusive upper bound.' })),
    exclusiveMinimum: Type.Optional(Type.Number({ description: 'Exclusive lower bound.' })),
    maximum: Type.Optional(Type.Number({ description: 'Inclusive upper bound.' })),
    minimum: Type.Optional(Type.Number({ description: 'Inclusive lower bound.' })),
  },
  { ref: 'GoogleCloudRetailV2alphaInterval', description: 'A floating point interval.' },
)

export type GoogleCloudRetailV2alphaInterval = Static<typeof GoogleCloudRetailV2alphaIntervalSchema>

export const GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema = Type.Object(
  {
    originalPrice: Type.Optional(GoogleCloudRetailV2alphaIntervalSchema),
    price: Type.Optional(GoogleCloudRetailV2alphaIntervalSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPriceInfoPriceRange',
    description:
      'The price range of all variant Product having the same Product.primary_product_id.',
  },
)

export type GoogleCloudRetailV2alphaPriceInfoPriceRange = Static<
  typeof GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema
>

export const GoogleCloudRetailV2alphaPriceInfoSchema = Type.Object(
  {
    cost: Type.Optional(
      Type.Number({
        description:
          'The costs associated with the sale of a particular product. Used for gross profit reporting. * Profit = price - cost Google Merchant Center property [cost_of_goods_sold](https://support.google.com/merchants/answer/9017895).',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          'The 3-letter currency code defined in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html). If this field is an unrecognizable currency code, an INVALID_ARGUMENT error is returned. The Product.Type.VARIANT Products with the same Product.primary_product_id must share the same currency_code. Otherwise, a FAILED_PRECONDITION error is returned.',
      }),
    ),
    originalPrice: Type.Optional(
      Type.Number({
        description:
          'Price of the product without any discount. If zero, by default set to be the price. If set, original_price should be greater than or equal to price, otherwise an INVALID_ARGUMENT error is thrown.',
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description:
          'Price of the product. Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371). Schema.org property [Offer.price](https://schema.org/price).',
      }),
    ),
    priceEffectiveTime: Type.Optional(
      Type.String({
        description:
          'The timestamp when the price starts to be effective. This can be set as a future timestamp, and the price is only used for search after price_effective_time. If so, the original_price must be set and original_price is used before price_effective_time. Do not set if price is always effective because it will cause additional latency during search.',
      }),
    ),
    priceExpireTime: Type.Optional(
      Type.String({
        description:
          'The timestamp when the price stops to be effective. The price is used for search before price_expire_time. If this field is set, the original_price must be set and original_price is used after price_expire_time. Do not set if price is always effective because it will cause additional latency during search.',
      }),
    ),
    priceRange: Type.Optional(GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema),
  },
  { ref: 'GoogleCloudRetailV2alphaPriceInfo', description: 'The price information of a Product.' },
)

export type GoogleCloudRetailV2alphaPriceInfo = Static<
  typeof GoogleCloudRetailV2alphaPriceInfoSchema
>

export const GoogleCloudRetailV2alphaLocalInventorySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
        description:
          'Additional local inventory attributes, for example, store name, promotion tags, etc. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * At most 30 attributes are allowed. * The key must be a UTF-8 encoded string with a length limit of 32 characters. * The key must match the pattern: `a-zA-Z0-9*`. For example, key0LikeThis or KEY_1_LIKE_THIS. * The attribute values must be of the same type (text or number). * Only 1 value is allowed for each attribute. * For text values, the length limit is 256 UTF-8 characters. * The attribute does not support search. The `searchable` field should be unset or set to false. * The max summed total bytes of custom attribute keys and values per product is 5MiB.',
      }),
    ),
    fulfillmentTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Input only. Supported fulfillment types. Valid fulfillment type values include commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. All the elements must be distinct. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    placeId: Type.Optional(
      Type.String({ description: 'The place ID for the current set of inventory information.' }),
    ),
    priceInfo: Type.Optional(GoogleCloudRetailV2alphaPriceInfoSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaLocalInventory',
    description: 'The inventory information at a place (e.g. a store) identified by a place ID.',
  },
)

export type GoogleCloudRetailV2alphaLocalInventory = Static<
  typeof GoogleCloudRetailV2alphaLocalInventorySchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema = Type.Object(
  {
    addMask: Type.Optional(
      Type.String({
        description:
          'Indicates which inventory fields in the provided list of LocalInventory to update. The field is updated to the provided value. If a field is set while the place does not have a previous local inventory, the local inventory at that store is created. If a field is set while the value of that field is not provided, the original field value, if it exists, is deleted. If the mask is not set or set with empty paths, all inventory fields will be updated. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
      }),
    ),
    addTime: Type.Optional(
      Type.String({
        description:
          'The time when the inventory updates are issued. Used to prevent out-of-order updates on local inventory fields. If not provided, the internal system time will be used.',
      }),
    ),
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the Product is not found, the local inventory will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    localInventories: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaLocalInventorySchema, {
        description:
          'Required. A list of inventory information at difference places. Each place is identified by its place ID. At most 3000 inventories are allowed per request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaAddLocalInventoriesRequest',
    description: 'Request message for ProductService.AddLocalInventories method.',
  },
)

export type GoogleCloudRetailV2alphaAddLocalInventoriesRequest = Static<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaAddLocalInventoriesResponse',
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  },
)

export type GoogleCloudRetailV2alphaAddLocalInventoriesResponse = Static<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2alphaAttributesConfigSchema = Type.Object(
  {
    attributeConfigLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTRIBUTE_CONFIG_LEVEL_UNSPECIFIED'),
          Type.Literal('PRODUCT_LEVEL_ATTRIBUTE_CONFIG'),
          Type.Literal('CATALOG_LEVEL_ATTRIBUTE_CONFIG'),
        ],
        {
          description: 'Output only. The AttributeConfigLevel used for this catalog.',
          readOnly: true,
        },
      ),
    ),
    catalogAttributes: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRetailV2alphaCatalogAttributeSchema, {
        description:
          "Enable attribute(s) config at catalog level. For example, indexable, dynamic_facetable, or searchable for each attribute. The key is catalog attribute's name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. The maximum number of catalog attributes allowed in a request is 1000.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The fully qualified resource name of the attribute config. Format: `projects/*/locations/*/catalogs/*/attributesConfig`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaAttributesConfig',
    description: 'Catalog level attribute config.',
  },
)

export type GoogleCloudRetailV2alphaAttributesConfig = Static<
  typeof GoogleCloudRetailV2alphaAttributesConfigSchema
>

export const GoogleCloudRetailV2alphaAudienceSchema = Type.Object(
  {
    ageGroups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The age groups of the audience. Strongly encouraged to use the standard values: "newborn" (up to 3 months old), "infant" (3–12 months old), "toddler" (1–5 years old), "kids" (5–13 years old), "adult" (typically teens or older). At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [age_group](https://support.google.com/merchants/answer/6324463). Schema.org property [Product.audience.suggestedMinAge](https://schema.org/suggestedMinAge) and [Product.audience.suggestedMaxAge](https://schema.org/suggestedMaxAge).',
      }),
    ),
    genders: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The genders of the audience. Strongly encouraged to use the standard values: "male", "female", "unisex". At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [gender](https://support.google.com/merchants/answer/6324479). Schema.org property [Product.audience.suggestedGender](https://schema.org/suggestedGender).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaAudience',
    description: "An intended audience of the Product for whom it's sold.",
  },
)

export type GoogleCloudRetailV2alphaAudience = Static<typeof GoogleCloudRetailV2alphaAudienceSchema>

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema = Type.Object(
  {
    attributeKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The attribute name keys of the CatalogAttributes to delete. A maximum of 1000 catalog attributes can be deleted in a batch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequest',
    description: 'Request for CatalogService.BatchRemoveCatalogAttributes method.',
  },
)

export type GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequest = Static<
  typeof GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema
>

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema = Type.Object(
  {
    deletedCatalogAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Catalog attributes that were deleted. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted.',
      }),
    ),
    resetCatalogAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Catalog attributes that were reset. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponse',
    description: 'Response of the CatalogService.BatchRemoveCatalogAttributes.',
  },
)

export type GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponse = Static<
  typeof GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema
>

export const GoogleCloudRetailV2alphaBigQueryOutputResultSchema = Type.Object(
  {
    datasetId: Type.Optional(Type.String({ description: 'The ID of a BigQuery Dataset.' })),
    tableId: Type.Optional(Type.String({ description: 'The ID of a BigQuery Table.' })),
  },
  { ref: 'GoogleCloudRetailV2alphaBigQueryOutputResult', description: 'A BigQuery output result.' },
)

export type GoogleCloudRetailV2alphaBigQueryOutputResult = Static<
  typeof GoogleCloudRetailV2alphaBigQueryOutputResultSchema
>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleCloudRetailV2alphaBigQuerySourceSchema = Type.Object(
  {
    dataSchema: Type.Optional(
      Type.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: The schema is available here: https://support.google.com/analytics/answer/3437719. * `user_event_ga4`: The schema is available here: https://support.google.com/analytics/answer/7029846. Supported values for autocomplete imports: * `suggestions` (default): One JSON completion suggestion per line. * `denylist`: One JSON deny suggestion per line. * `allowlist`: One JSON allow suggestion per line.',
      }),
    ),
    datasetId: Type.Optional(
      Type.String({
        description:
          'Required. The BigQuery data set to copy the data from with a length limit of 1,024 characters.',
      }),
    ),
    gcsStagingDir: Type.Optional(
      Type.String({
        description:
          'Intermediate Cloud Storage directory used for the import with a length limit of 2,000 characters. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
      }),
    ),
    partitionDate: Type.Optional(GoogleTypeDateSchema),
    projectId: Type.Optional(
      Type.String({
        description:
          'The project ID (can be project # or ID) that the BigQuery source is in with a length limit of 128 characters. If not specified, inherits the project ID from the parent request.',
      }),
    ),
    tableId: Type.Optional(
      Type.String({
        description:
          'Required. The BigQuery table to copy the data from with a length limit of 1,024 characters.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaBigQuerySource',
    description: 'BigQuery source import data from.',
  },
)

export type GoogleCloudRetailV2alphaBigQuerySource = Static<
  typeof GoogleCloudRetailV2alphaBigQuerySourceSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema = Type.Object(
  {
    primaryFeedId: Type.Optional(Type.String({ description: 'Merchant Center primary feed ID.' })),
    primaryFeedName: Type.Optional(
      Type.String({
        description:
          'Merchant Center primary feed name. The name is used for the display purposes only.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaMerchantCenterFeedFilter',
    description: 'Merchant Center Feed filter criterion.',
  },
)

export type GoogleCloudRetailV2alphaMerchantCenterFeedFilter = Static<
  typeof GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterLinkSchema = Type.Object(
  {
    branchId: Type.Optional(
      Type.String({
        description:
          "The branch ID (e.g. 0/1/2) within this catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch ID can only have one linked merchant center account ID.",
      }),
    ),
    destinations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'String representing the destination to import for, all if left empty. List of possible values is given in [Included destination](https://support.google.com/merchants/answer/7501026). List of allowed string values: "Shopping_ads", "Buy_on_google_listings", "Display_ads", "Local_inventory _ads", "Free_listings", "Free_local_listings" NOTE: The string values are case sensitive.',
      }),
    ),
    feeds: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema, {
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty no language filtering will be performed. Example value: `en`.',
      }),
    ),
    merchantCenterAccountId: Type.Optional(
      Type.String({
        description:
          'Required. The linked [Merchant center account ID](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Region code of offers to accept. 2-letter Uppercase ISO 3166-1 alpha-2 code. List of values can be found [here](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry) under the `region` tag. If left blank no region filtering will be performed. Example value: `US`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaMerchantCenterLink',
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  },
)

export type GoogleCloudRetailV2alphaMerchantCenterLink = Static<
  typeof GoogleCloudRetailV2alphaMerchantCenterLinkSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaMerchantCenterLinkSchema, {
        description: 'Links between Merchant Center accounts and branches.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaMerchantCenterLinkingConfig',
    description:
      'Configures Merchant Center linking. Links contained in the config will be used to sync data from a Merchant Center account to a Cloud Retail branch.',
  },
)

export type GoogleCloudRetailV2alphaMerchantCenterLinkingConfig = Static<
  typeof GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema
>

export const GoogleCloudRetailV2alphaProductLevelConfigSchema = Type.Object(
  {
    ingestionProductType: Type.Optional(
      Type.String({
        description:
          'The type of Products allowed to be ingested into the catalog. Acceptable values are: * `primary` (default): You can ingest Products of all types. When ingesting a Product, its type will default to Product.Type.PRIMARY if unset. * `variant` (incompatible with Retail Search): You can only ingest Product.Type.VARIANT Products. This means Product.primary_product_id cannot be empty. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `variant` and merchant_center_product_id_field is `itemGroupId`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
      }),
    ),
    merchantCenterProductIdField: Type.Optional(
      Type.String({
        description:
          'Which field of [Merchant Center Product](/bigquery-transfer/docs/merchant-center-products-schema) should be imported as Product.id. Acceptable values are: * `offerId` (default): Import `offerId` as the product ID. * `itemGroupId`: Import `itemGroupId` as the product ID. Notice that Retail API will choose one item from the ones with the same `itemGroupId`, and use it to represent the item group. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `itemGroupId` and ingestion_product_type is `variant`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaProductLevelConfig',
    description:
      'Configures what level the product should be uploaded with regards to how users will be send events and how predictions will be made.',
  },
)

export type GoogleCloudRetailV2alphaProductLevelConfig = Static<
  typeof GoogleCloudRetailV2alphaProductLevelConfigSchema
>

export const GoogleCloudRetailV2alphaCatalogSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The catalog display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    merchantCenterLinkingConfig: Type.Optional(
      GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema,
    ),
    name: Type.Optional(
      Type.String({
        description: 'Required. Immutable. The fully qualified resource name of the catalog.',
      }),
    ),
    productLevelConfig: Type.Optional(GoogleCloudRetailV2alphaProductLevelConfigSchema),
  },
  { ref: 'GoogleCloudRetailV2alphaCatalog', description: 'The catalog configuration.' },
)

export type GoogleCloudRetailV2alphaCatalog = Static<typeof GoogleCloudRetailV2alphaCatalogSchema>

export const GoogleCloudRetailV2alphaColorInfoSchema = Type.Object(
  {
    colorFamilies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The standard color families. Strongly recommended to use the following standard color groups: "Red", "Pink", "Orange", "Yellow", "Purple", "Green", "Cyan", "Blue", "Brown", "White", "Gray", "Black" and "Mixed". Normally it is expected to have only 1 color family. May consider using single "Mixed" instead of multiple values. A maximum of 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
      }),
    ),
    colors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The color display names, which may be different from standard color family names, such as the color aliases used in the website frontend. Normally it is expected to have only 1 color. May consider using single "Mixed" instead of multiple values. A maximum of 75 colors are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
      }),
    ),
  },
  { ref: 'GoogleCloudRetailV2alphaColorInfo', description: 'The color information of a Product.' },
)

export type GoogleCloudRetailV2alphaColorInfo = Static<
  typeof GoogleCloudRetailV2alphaColorInfoSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema = Type.Object(
  {
    suggestions: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of suggestions for the attribute.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResult',
    description: 'Resource that represents attribute results.',
  },
)

export type GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResult = Static<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema
>

export const GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({ description: 'Number of items that have this facet value.' }),
    ),
    interval: Type.Optional(GoogleCloudRetailV2alphaIntervalSchema),
    maxValue: Type.Optional(
      Type.Number({
        description:
          'The maximum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
      }),
    ),
    minValue: Type.Optional(
      Type.Number({
        description:
          'The minimum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'Text value of a facet, such as "Black" for facet "colorFamilies".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchResponseFacetFacetValue',
    description: 'A facet value which contains value names and their count.',
  },
)

export type GoogleCloudRetailV2alphaSearchResponseFacetFacetValue = Static<
  typeof GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema
>

export const GoogleCloudRetailV2alphaSearchResponseFacetSchema = Type.Object(
  {
    dynamicFacet: Type.Optional(
      Type.Boolean({ description: 'Whether the facet is dynamically generated.' }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'The key for this facet. E.g., "colorFamilies" or "price" or "attributes.attr1".',
      }),
    ),
    values: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema, {
        description: 'The facet values for this field.',
      }),
    ),
  },
  { ref: 'GoogleCloudRetailV2alphaSearchResponseFacet', description: 'A facet result.' },
)

export type GoogleCloudRetailV2alphaSearchResponseFacet = Static<
  typeof GoogleCloudRetailV2alphaSearchResponseFacetSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
        description:
          'Custom attributes for the suggestion term. * For "user-data", the attributes are additional custom attributes ingested through BigQuery. * For "cloud-retail", the attributes are product attributes generated by Cloud Retail. It requires UserEvent.product_details is imported properly.',
      }),
    ),
    facets: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaSearchResponseFacetSchema, {
        description:
          'Facet information for the suggestion term. Gives the number of items resulting from a search with this suggestion term for each facet. This is an experimental feature for limited customers. If you want to receive this facet information, reach out to the Retail support team.',
      }),
    ),
    suggestion: Type.Optional(Type.String({ description: 'The suggestion for the query.' })),
    totalProductCount: Type.Optional(
      Type.Integer({
        description:
          'Total number of products associated with a search with this suggestion. This is an experimental feature for limited customers. If you want to receive this product count information, reach out to the Retail support team.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResult',
    description: 'Resource that represents completion results.',
  },
)

export type GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResult = Static<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema = Type.Object(
  { recentSearch: Type.Optional(Type.String({ description: 'The recent search query.' })) },
  {
    ref: 'GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResult',
    description: 'Recent search of this user.',
  },
)

export type GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResult = Static<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseSchema = Type.Object(
  {
    attributeResults: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema,
        {
          description:
            'A map of matched attribute suggestions. This field is only available for "cloud-retail" dataset. Current supported keys: * `brands` * `categories`',
        },
      ),
    ),
    attributionToken: Type.Optional(
      Type.String({
        description:
          'A unique complete token. This should be included in the UserEvent.completion_detail for search events resulting from this completion, which enables accurate attribution of complete model performance.',
      }),
    ),
    completionResults: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema, {
        description:
          'Results of the matching suggestions. The result list is ordered and the first result is top suggestion.',
      }),
    ),
    recentSearchResults: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema, {
        description:
          'Matched recent searches of this user. The maximum number of recent searches is 10. This field is a restricted feature. Contact Retail Search support team if you are interested in enabling it. This feature is only available when CompleteQueryRequest.visitor_id field is set and UserEvent is imported. The recent searches satisfy the follow rules: * They are ordered from latest to oldest. * They are matched with CompleteQueryRequest.query case insensitively. * They are transformed to lower case. * They are UTF-8 safe. Recent searches are deduplicated. More recent searches will be reserved when duplication happens.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCompleteQueryResponse',
    description: 'Response of the autocomplete query.',
  },
)

export type GoogleCloudRetailV2alphaCompleteQueryResponse = Static<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseSchema
>

export const GoogleCloudRetailV2alphaCompletionDataInputConfigSchema = Type.Object(
  { bigQuerySource: Type.Optional(GoogleCloudRetailV2alphaBigQuerySourceSchema) },
  {
    ref: 'GoogleCloudRetailV2alphaCompletionDataInputConfig',
    description: 'The input config source for completion data.',
  },
)

export type GoogleCloudRetailV2alphaCompletionDataInputConfig = Static<
  typeof GoogleCloudRetailV2alphaCompletionDataInputConfigSchema
>

export const GoogleCloudRetailV2alphaCompletionConfigSchema = Type.Object(
  {
    allowlistInputConfig: Type.Optional(GoogleCloudRetailV2alphaCompletionDataInputConfigSchema),
    autoLearning: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the auto learning function is enabled. Auto learning uses user data to generate suggestions using ML techniques. Default value is false. Only after enabling auto learning can users use `cloud-retail` data in CompleteQueryRequest.',
      }),
    ),
    denylistInputConfig: Type.Optional(GoogleCloudRetailV2alphaCompletionDataInputConfigSchema),
    lastAllowlistImportOperation: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the LRO corresponding to the latest allowlist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      }),
    ),
    lastDenylistImportOperation: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the LRO corresponding to the latest denylist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      }),
    ),
    lastSuggestionsImportOperation: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the LRO corresponding to the latest suggestion terms list import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      }),
    ),
    matchingOrder: Type.Optional(
      Type.String({
        description:
          "Specifies the matching order for autocomplete suggestions, e.g., a query consisting of 'sh' with 'out-of-order' specified would suggest \"women's shoes\", whereas a query of 'red s' with 'exact-prefix' specified would suggest \"red shoes\". Currently supported values: * 'out-of-order' * 'exact-prefix' Default value: 'exact-prefix'.",
      }),
    ),
    maxSuggestions: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of autocomplete suggestions returned per term. Default value is 20. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
      }),
    ),
    minPrefixLength: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of characters needed to be typed in order to get suggestions. Default value is 2. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Fully qualified name `projects/*/locations/*/catalogs/*/completionConfig`',
      }),
    ),
    suggestionsInputConfig: Type.Optional(GoogleCloudRetailV2alphaCompletionDataInputConfigSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCompletionConfig',
    description:
      "Catalog level autocomplete config for customers to customize autocomplete feature's settings.",
  },
)

export type GoogleCloudRetailV2alphaCompletionConfig = Static<
  typeof GoogleCloudRetailV2alphaCompletionConfigSchema
>

export const GoogleCloudRetailV2alphaCompletionDetailSchema = Type.Object(
  {
    completionAttributionToken: Type.Optional(
      Type.String({
        description: 'Completion attribution token in CompleteQueryResponse.attribution_token.',
      }),
    ),
    selectedPosition: Type.Optional(
      Type.Integer({
        description:
          'End user selected CompleteQueryResponse.CompletionResult.suggestion position, starting from 0.',
      }),
    ),
    selectedSuggestion: Type.Optional(
      Type.String({
        description: 'End user selected CompleteQueryResponse.CompletionResult.suggestion.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCompletionDetail',
    description:
      'Detailed completion information including completion attribution token and clicked completion info.',
  },
)

export type GoogleCloudRetailV2alphaCompletionDetail = Static<
  typeof GoogleCloudRetailV2alphaCompletionDetailSchema
>

export const GoogleCloudRetailV2alphaConditionTimeRangeSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'End of time range. Range is inclusive.' })),
    startTime: Type.Optional(
      Type.String({ description: 'Start of time range. Range is inclusive.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaConditionTimeRange',
    description:
      'Used for time-dependent conditions. Example: Want to have rule applied for week long sale.',
  },
)

export type GoogleCloudRetailV2alphaConditionTimeRange = Static<
  typeof GoogleCloudRetailV2alphaConditionTimeRangeSchema
>

export const GoogleCloudRetailV2alphaConditionQueryTermSchema = Type.Object(
  {
    fullMatch: Type.Optional(
      Type.Boolean({ description: 'Whether this is supposed to be a full or partial match.' }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the term to match on. Value cannot be empty. Value can have at most 3 terms if specified as a partial match. Each space separated string is considered as one term. For example, "a b c" is 3 terms and allowed, but " a b c d" is 4 terms and not allowed for a partial match.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaConditionQueryTerm',
    description: 'Query terms that we want to match on.',
  },
)

export type GoogleCloudRetailV2alphaConditionQueryTerm = Static<
  typeof GoogleCloudRetailV2alphaConditionQueryTermSchema
>

export const GoogleCloudRetailV2alphaConditionSchema = Type.Object(
  {
    activeTimeRange: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaConditionTimeRangeSchema, {
        description:
          'Range of time(s) specifying when Condition is active. Condition true if any time range matches.',
      }),
    ),
    queryTerms: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaConditionQueryTermSchema, {
        description:
          'A list (up to 10 entries) of terms to match the query on. If not specified, match all queries. If many query terms are specified, the condition is matched if any of the terms is a match (i.e. using the OR operator).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCondition',
    description:
      "Metadata that is used to define a condition that triggers an action. A valid condition must specify at least one of 'query_terms' or 'products_filter'. If multiple fields are specified, the condition is met if all the fields are satisfied e.g. if a set of query terms and product_filter are set, then only items matching the product_filter for requests with a query matching the query terms wil get boosted.",
  },
)

export type GoogleCloudRetailV2alphaCondition = Static<
  typeof GoogleCloudRetailV2alphaConditionSchema
>

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema = Type.Object(
  {
    caseInsensitive: Type.Optional(
      Type.Boolean({
        description:
          'True to make facet keys case insensitive when getting faceting values with prefixes or contains; false otherwise.',
      }),
    ),
    contains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only get facet values that contains the given strings. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "contains" to "Shoe", the "categories" facet will give only "Women > Shoe" and "Men > Shoe". Only supported on textual fields. Maximum is 10.',
      }),
    ),
    intervals: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaIntervalSchema, {
        description:
          'Set only if values should be bucketized into intervals. Must be set for facets with numerical values. Must not be set for facet with text values. Maximum number of intervals is 40. For all numerical facet keys that appear in the list of products from the catalog, the percentiles 0, 10, 30, 50, 70, 90 and 100 are computed from their distribution weekly. If the model assigns a high score to a numerical facet key and its intervals are not specified in the search request, these percentiles will become the bounds for its intervals and will be returned in the response. If the facet key intervals are specified in the request, then the specified intervals will be returned instead.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'Required. Supported textual and numerical facet keys in Product object, over which the facet values are computed. Facet key is case-sensitive. Allowed facet keys when FacetKey.query is not specified: * textual_field = * "brands" * "categories" * "genders" * "ageGroups" * "availability" * "colorFamilies" * "colors" * "sizes" * "materials" * "patterns" * "conditions" * "attributes.key" * "pickupInStore" * "shipToStore" * "sameDayDelivery" * "nextDayDelivery" * "customFulfillment1" * "customFulfillment2" * "customFulfillment3" * "customFulfillment4" * "customFulfillment5" * "inventory(place_id,attributes.key)" * numerical_field = * "price" * "discount" * "rating" * "ratingCount" * "attributes.key" * "inventory(place_id,price)" * "inventory(place_id,original_price)" * "inventory(place_id,attributes.key)"',
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'The order in which SearchResponse.Facet.values are returned. Allowed values are: * "count desc", which means order by SearchResponse.Facet.values.count descending. * "value desc", which means order by SearchResponse.Facet.values.value descending. Only applies to textual facets. If not set, textual values are sorted in [natural order](https://en.wikipedia.org/wiki/Natural_sort_order); numerical intervals are sorted in the order given by FacetSpec.FacetKey.intervals; FulfillmentInfo.place_ids are sorted in the order given by FacetSpec.FacetKey.restricted_values.',
      }),
    ),
    prefixes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only get facet values that start with the given string prefix. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "prefixes" to "Women", the "categories" facet will give only "Women > Shoe" and "Women > Dress". Only supported on textual fields. Maximum is 10.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'The query that is used to compute facet for the given facet key. When provided, it will override the default behavior of facet computation. The query syntax is the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Notice that there is no limitation on FacetKey.key when query is specified. In the response, SearchResponse.Facet.values.value will be always "1" and SearchResponse.Facet.values.count will be the number of results that match the query. For example, you can set a customized facet for "shipToStore", where FacetKey.key is "customizedShipToStore", and FacetKey.query is "availability: ANY(\\"IN_STOCK\\") AND shipToStore: ANY(\\"123\\")". Then the facet will count the products that are both in stock and ship to store "123".',
      }),
    ),
    restrictedValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Only get facet for the given restricted values. For example, when using "pickupInStore" as key and set restricted values to ["store123", "store456"], only facets for "store123" and "store456" are returned. Only supported on predefined textual fields, custom textual attributes and fulfillments. Maximum is 20. Must be set for the fulfillment facet keys: * pickupInStore * shipToStore * sameDayDelivery * nextDayDelivery * customFulfillment1 * customFulfillment2 * customFulfillment3 * customFulfillment4 * customFulfillment5',
      }),
    ),
    returnMinMax: Type.Optional(
      Type.Boolean({
        description:
          'Returns the min and max value for each numerical facet intervals. Ignored for textual facets.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKey',
    description: 'Specifies how a facet is computed.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKey = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema
>

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema = Type.Object(
  {
    enableDynamicPosition: Type.Optional(
      Type.Boolean({
        description:
          'Enables dynamic position for this facet. If set to true, the position of this facet among all facets in the response is determined by Google Retail Search. It will be ordered together with dynamic facets if dynamic facets is enabled. If set to false, the position of this facet in the response will be the same as in the request, and it will be ranked before the facets with dynamic position enable and all dynamic facets. For example, you may always want to have rating facet returned in the response, but it\'s not necessarily to always display the rating facet at the top. In that case, you can set enable_dynamic_position to true so that the position of rating facet in response will be determined by Google Retail Search. Another example, assuming you have the following facets in the request: * "rating", enable_dynamic_position = true * "price", enable_dynamic_position = false * "brands", enable_dynamic_position = false And also you have a dynamic facets enable, which will generate a facet \'gender\'. Then the final order of the facets in the response can be ("price", "brands", "rating", "gender") or ("price", "brands", "gender", "rating") depends on how Google Retail Search orders "gender" and "rating" facets. However, notice that "price" and "brands" will always be ranked at 1st and 2nd position since their enable_dynamic_position are false.',
      }),
    ),
    excludedFilterKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of keys to exclude when faceting. By default, FacetKey.key is not excluded from the filter unless it is listed in this field. Listing a facet key in this field allows its values to appear as facet results, even when they are filtered out of search results. Using this field does not affect what search results are returned. For example, suppose there are 100 products with the color facet "Red" and 200 products with the color facet "Blue". A query containing the filter "colorFamilies:ANY("Red")" and having "colorFamilies" as FacetKey.key would by default return only "Red" products in the search results, and also return "Red" with count 100 as the only color facet. Although there are also blue products available, "Blue" would not be shown as an available facet value. If "colorFamilies" is listed in "excludedFilterKeys", then the query returns the facet values "Red" with count 100 and "Blue" with count 200, because the "colorFamilies" key is now excluded from the filter. Because this field doesn\'t affect search results, the search results are still correctly filtered to return only "Red" products. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    facetKey: Type.Optional(GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum of facet values that should be returned for this facet. If unspecified, defaults to 50. The maximum allowed value is 300. Values above 300 will be coerced to 300. If this field is negative, an INVALID_ARGUMENT is returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestFacetSpec',
    description: 'A facet specification to perform faceted search.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestFacetSpec = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema
>

export const GoogleCloudRetailV2alphaRuleBoostActionSchema = Type.Object(
  {
    boost: Type.Optional(
      Type.Number({
        description:
          'Strength of the condition boost, which must be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
      }),
    ),
    productsFilter: Type.Optional(
      Type.String({
        description:
          'The filter can have a max size of 5000 characters. An expression which specifies which products to apply an action to. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleBoostAction',
    description: 'A boost action to apply to results matching condition specified above.',
  },
)

export type GoogleCloudRetailV2alphaRuleBoostAction = Static<
  typeof GoogleCloudRetailV2alphaRuleBoostActionSchema
>

export const GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema = Type.Object(
  {
    doNotAssociateTerms: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Cannot contain duplicates or the query term. Can specify up to 100 terms.',
      }),
    ),
    queryTerms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Terms from the search query. Will not consider do_not_associate_terms for search if in search query. Can specify up to 100 terms.',
      }),
    ),
    terms: Type.Optional(
      Type.Array(Type.String(), { description: 'Will be [deprecated = true] post migration;' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleDoNotAssociateAction',
    description:
      'Prevents `query_term` from being associated with specified terms during search. Example: Don\'t associate "gShoe" and "cheap".',
  },
)

export type GoogleCloudRetailV2alphaRuleDoNotAssociateAction = Static<
  typeof GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema
>

export const GoogleCloudRetailV2alphaRuleFilterActionSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'A filter to apply on the matching condition results. Supported features: * filter must be set. * Filter syntax is identical to SearchRequest.filter. See more details at the Retail Search [user guide](/retail/search/docs/filter-and-order#filter). * To filter products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleFilterAction',
    description:
      "* Rule Condition: - No Condition.query_terms provided is a global match. - 1 or more Condition.query_terms provided are combined with OR operator. * Action Input: The request query and filter that are applied to the retrieved products, in addition to any filters already provided with the SearchRequest. The AND operator is used to combine the query's existing filters with the filter rule(s). NOTE: May result in 0 results when filters conflict. * Action Result: Filters the returned objects to be ONLY those that passed the filter.",
  },
)

export type GoogleCloudRetailV2alphaRuleFilterAction = Static<
  typeof GoogleCloudRetailV2alphaRuleFilterActionSchema
>

export const GoogleCloudRetailV2alphaRuleIgnoreActionSchema = Type.Object(
  {
    ignoreTerms: Type.Optional(
      Type.Array(Type.String(), { description: 'Terms to ignore in the search query.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleIgnoreAction',
    description:
      'Prevents a term in the query from being used in search. Example: Don\'t search for "shoddy".',
  },
)

export type GoogleCloudRetailV2alphaRuleIgnoreAction = Static<
  typeof GoogleCloudRetailV2alphaRuleIgnoreActionSchema
>

export const GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema = Type.Object(
  {
    onewayTerms: Type.Optional(
      Type.Array(Type.String(), { description: 'Will be [deprecated = true] post migration;' }),
    ),
    queryTerms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Terms from the search query. Will treat synonyms as their synonyms. Not themselves synonyms of the synonyms. Can specify up to 100 terms.',
      }),
    ),
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Defines a set of synonyms. Cannot contain duplicates. Can specify up to 100 synonyms.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleOnewaySynonymsAction',
    description:
      'Maps a set of terms to a set of synonyms. Set of synonyms will be treated as synonyms of each query term only. `query_terms` will not be treated as synonyms of each other. Example: "sneakers" will use a synonym of "shoes". "shoes" will not use a synonym of "sneakers".',
  },
)

export type GoogleCloudRetailV2alphaRuleOnewaySynonymsAction = Static<
  typeof GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema
>

export const GoogleCloudRetailV2alphaRuleRedirectActionSchema = Type.Object(
  {
    redirectUri: Type.Optional(
      Type.String({ description: 'URL must have length equal or less than 2000 characters.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleRedirectAction',
    description:
      'Redirects a shopper to a specific page. * Rule Condition: - Must specify Condition.query_terms. * Action Input: Request Query * Action Result: Redirects shopper to provided uri.',
  },
)

export type GoogleCloudRetailV2alphaRuleRedirectAction = Static<
  typeof GoogleCloudRetailV2alphaRuleRedirectActionSchema
>

export const GoogleCloudRetailV2alphaRuleReplacementActionSchema = Type.Object(
  {
    queryTerms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Terms from the search query. Will be replaced by replacement term. Can specify up to 100 terms.',
      }),
    ),
    replacementTerm: Type.Optional(
      Type.String({ description: 'Term that will be used for replacement.' }),
    ),
    term: Type.Optional(
      Type.String({ description: 'Will be [deprecated = true] post migration;' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleReplacementAction',
    description:
      'Replaces a term in the query. Multiple replacement candidates can be specified. All `query_terms` will be replaced with the replacement term. Example: Replace "gShoe" with "google shoe".',
  },
)

export type GoogleCloudRetailV2alphaRuleReplacementAction = Static<
  typeof GoogleCloudRetailV2alphaRuleReplacementActionSchema
>

export const GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema = Type.Object(
  {
    synonyms: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Defines a set of synonyms. Can specify up to 100 synonyms. Must specify at least 2 synonyms.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRuleTwowaySynonymsAction',
    description:
      'Creates a set of terms that will be treated as synonyms of each other. Example: synonyms of "sneakers" and "shoes": * "sneakers" will use a synonym of "shoes". * "shoes" will use a synonym of "sneakers".',
  },
)

export type GoogleCloudRetailV2alphaRuleTwowaySynonymsAction = Static<
  typeof GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema
>

export const GoogleCloudRetailV2alphaRuleSchema = Type.Object(
  {
    boostAction: Type.Optional(GoogleCloudRetailV2alphaRuleBoostActionSchema),
    condition: Type.Optional(GoogleCloudRetailV2alphaConditionSchema),
    doNotAssociateAction: Type.Optional(GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema),
    filterAction: Type.Optional(GoogleCloudRetailV2alphaRuleFilterActionSchema),
    ignoreAction: Type.Optional(GoogleCloudRetailV2alphaRuleIgnoreActionSchema),
    onewaySynonymsAction: Type.Optional(GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema),
    redirectAction: Type.Optional(GoogleCloudRetailV2alphaRuleRedirectActionSchema),
    replacementAction: Type.Optional(GoogleCloudRetailV2alphaRuleReplacementActionSchema),
    twowaySynonymsAction: Type.Optional(GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRule',
    description:
      'A rule is a condition-action pair * A condition defines when a rule is to be triggered. * An action specifies what occurs on that trigger. Currently rules only work for controls with SOLUTION_TYPE_SEARCH.',
  },
)

export type GoogleCloudRetailV2alphaRule = Static<typeof GoogleCloudRetailV2alphaRuleSchema>

export const GoogleCloudRetailV2alphaControlSchema = Type.Object(
  {
    associatedServingConfigIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.',
      }),
    ),
    facetSpec: Type.Optional(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`',
      }),
    ),
    rule: Type.Optional(GoogleCloudRetailV2alphaRuleSchema),
    searchSolutionUseCase: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SEARCH_SOLUTION_USE_CASE_UNSPECIFIED'),
          Type.Literal('SEARCH_SOLUTION_USE_CASE_SEARCH'),
          Type.Literal('SEARCH_SOLUTION_USE_CASE_BROWSE'),
        ]),
        {
          description:
            'Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.',
        },
      ),
    ),
    solutionTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SOLUTION_TYPE_UNSPECIFIED'),
          Type.Literal('SOLUTION_TYPE_RECOMMENDATION'),
          Type.Literal('SOLUTION_TYPE_SEARCH'),
        ]),
        {
          description:
            'Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaControl',
    description:
      'Configures dynamic metadata that can be linked to a ServingConfig and affect search or recommendation results at serving time.',
  },
)

export type GoogleCloudRetailV2alphaControl = Static<typeof GoogleCloudRetailV2alphaControlSchema>

export const GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadata',
    description: 'Common metadata related to the progress of the operations.',
  },
)

export type GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadata = Static<
  typeof GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadataSchema
>

export const GoogleCloudRetailV2alphaCreateModelMetadataSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaCreateModelMetadata',
    description: 'Metadata associated with a create operation.',
  },
)

export type GoogleCloudRetailV2alphaCreateModelMetadata = Static<
  typeof GoogleCloudRetailV2alphaCreateModelMetadataSchema
>

export const GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema = Type.Object(
  {
    experimentServingConfig: Type.Optional(
      Type.String({
        description:
          'The fully qualified resource name of the serving config VariantArm.serving_config_id responsible for generating the search response. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
      }),
    ),
    originalServingConfig: Type.Optional(
      Type.String({
        description:
          'The fully qualified resource name of the original SearchRequest.placement in the search request prior to reassignment by experiment API. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaExperimentInfoServingConfigExperiment',
    description: 'Metadata for active serving config A/B tests.',
  },
)

export type GoogleCloudRetailV2alphaExperimentInfoServingConfigExperiment = Static<
  typeof GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema
>

export const GoogleCloudRetailV2alphaExperimentInfoSchema = Type.Object(
  {
    experiment: Type.Optional(
      Type.String({
        description:
          'The fully qualified resource name of the experiment that provides the serving config under test, should an active experiment exist. For example: `projects/*/locations/global/catalogs/default_catalog/experiments/experiment_id`',
      }),
    ),
    servingConfigExperiment: Type.Optional(
      GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema,
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaExperimentInfo',
    description: 'Metadata for active A/B testing Experiments.',
  },
)

export type GoogleCloudRetailV2alphaExperimentInfo = Static<
  typeof GoogleCloudRetailV2alphaExperimentInfoSchema
>

export const GoogleCloudRetailV2alphaExportErrorsConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaExportErrorsConfig',
    description: 'Configuration of destination for Export related errors.',
  },
)

export type GoogleCloudRetailV2alphaExportErrorsConfig = Static<
  typeof GoogleCloudRetailV2alphaExportErrorsConfigSchema
>

export const GoogleCloudRetailV2alphaExportMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaExportMetadata',
    description:
      'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2alphaExportMetadata = Static<
  typeof GoogleCloudRetailV2alphaExportMetadataSchema
>

export const GoogleCloudRetailV2alphaGcsOutputResultSchema = Type.Object(
  { outputUri: Type.Optional(Type.String({ description: 'The uri of Gcs output' })) },
  { ref: 'GoogleCloudRetailV2alphaGcsOutputResult', description: 'A Gcs output result.' },
)

export type GoogleCloudRetailV2alphaGcsOutputResult = Static<
  typeof GoogleCloudRetailV2alphaGcsOutputResultSchema
>

export const GoogleCloudRetailV2alphaOutputResultSchema = Type.Object(
  {
    bigqueryResult: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaBigQueryOutputResultSchema, {
        description: 'The BigQuery location where the result is stored.',
      }),
    ),
    gcsResult: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaGcsOutputResultSchema, {
        description: 'The Google Cloud Storage location where the result is stored.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaOutputResult',
    description:
      'Output result that stores the information about where the exported data is stored.',
  },
)

export type GoogleCloudRetailV2alphaOutputResult = Static<
  typeof GoogleCloudRetailV2alphaOutputResultSchema
>

export const GoogleCloudRetailV2alphaExportProductsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2alphaExportErrorsConfigSchema),
    outputResult: Type.Optional(GoogleCloudRetailV2alphaOutputResultSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaExportProductsResponse',
    description:
      'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2alphaExportProductsResponse = Static<
  typeof GoogleCloudRetailV2alphaExportProductsResponseSchema
>

export const GoogleCloudRetailV2alphaExportUserEventsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2alphaExportErrorsConfigSchema),
    outputResult: Type.Optional(GoogleCloudRetailV2alphaOutputResultSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaExportUserEventsResponse',
    description:
      'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2alphaExportUserEventsResponse = Static<
  typeof GoogleCloudRetailV2alphaExportUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaFulfillmentInfoSchema = Type.Object(
  {
    placeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The IDs for this type, such as the store IDs for FulfillmentInfo.type.pickup-in-store or the region IDs for FulfillmentInfo.type.same-day-delivery. A maximum of 3000 values are allowed. Each value must be a string with a length limit of 30 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaFulfillmentInfo',
    description:
      'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods.',
  },
)

export type GoogleCloudRetailV2alphaFulfillmentInfo = Static<
  typeof GoogleCloudRetailV2alphaFulfillmentInfoSchema
>

export const GoogleCloudRetailV2alphaGcsSourceSchema = Type.Object(
  {
    dataSchema: Type.Optional(
      Type.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: Using https://support.google.com/analytics/answer/3437719. Supported values for control imports: * `control` (default): One JSON Control per line. Supported values for catalog attribute imports: * `catalog_attribute` (default): One CSV CatalogAttribute per line.',
      }),
    ),
    inputUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing product information](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaGcsSource',
    description: 'Google Cloud Storage location for input content.',
  },
)

export type GoogleCloudRetailV2alphaGcsSource = Static<
  typeof GoogleCloudRetailV2alphaGcsSourceSchema
>

export const GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema = Type.Object(
  {
    branch: Type.Optional(
      Type.String({
        description: 'Full resource name of the branch id currently set as default branch.',
      }),
    ),
    note: Type.Optional(
      Type.String({
        description:
          'This corresponds to SetDefaultBranchRequest.note field, when this branch was set as default.',
      }),
    ),
    setTime: Type.Optional(
      Type.String({ description: 'The time when this branch is set to default.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaGetDefaultBranchResponse',
    description: 'Response message of CatalogService.GetDefaultBranch.',
  },
)

export type GoogleCloudRetailV2alphaGetDefaultBranchResponse = Static<
  typeof GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema
>

export const GoogleCloudRetailV2alphaImageSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({
        description:
          'Height of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. URI of the image. This field must be a valid UTF-8 encoded URI with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        description:
          'Width of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImage',
    description:
      'Product image. Recommendations AI and Retail Search do not use product images to improve prediction and search results. However, product images can be returned in results, and are shown in prediction or search previews in the console.',
  },
)

export type GoogleCloudRetailV2alphaImage = Static<typeof GoogleCloudRetailV2alphaImageSchema>

export const GoogleCloudRetailV2alphaImportCompletionDataRequestSchema = Type.Object(
  {
    inputConfig: Type.Optional(GoogleCloudRetailV2alphaCompletionDataInputConfigSchema),
    notificationPubsubTopic: Type.Optional(
      Type.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportCompletionDataRequest',
    description: 'Request message for ImportCompletionData methods.',
  },
)

export type GoogleCloudRetailV2alphaImportCompletionDataRequest = Static<
  typeof GoogleCloudRetailV2alphaImportCompletionDataRequestSchema
>

export const GoogleCloudRetailV2alphaImportCompletionDataResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportCompletionDataResponse',
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  },
)

export type GoogleCloudRetailV2alphaImportCompletionDataResponse = Static<
  typeof GoogleCloudRetailV2alphaImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2alphaImportErrorsConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportErrorsConfig',
    description: 'Configuration of destination for Import related errors.',
  },
)

export type GoogleCloudRetailV2alphaImportErrorsConfig = Static<
  typeof GoogleCloudRetailV2alphaImportErrorsConfigSchema
>

export const GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema = Type.Object(
  {
    sourceEventsCount: Type.Optional(
      Type.String({ description: 'Count of entries in the source user events BigQuery table.' }),
    ),
    transformedEventsCount: Type.Optional(
      Type.String({
        description:
          'Count of entries in the transformed user events BigQuery table, which could be different from the actually imported number of user events.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaTransformedUserEventsMetadata',
    description: 'Metadata related to transform user events operation.',
  },
)

export type GoogleCloudRetailV2alphaTransformedUserEventsMetadata = Static<
  typeof GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema
>

export const GoogleCloudRetailV2alphaImportMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    notificationPubsubTopic: Type.Optional(
      Type.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Deprecated. This field is never set.' })),
    successCount: Type.Optional(
      Type.String({ description: 'Count of entries that were processed successfully.' }),
    ),
    transformedUserEventsMetadata: Type.Optional(
      GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema,
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportMetadata',
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2alphaImportMetadata = Static<
  typeof GoogleCloudRetailV2alphaImportMetadataSchema
>

export const GoogleCloudRetailV2alphaPromotionSchema = Type.Object(
  {
    promotionId: Type.Optional(
      Type.String({
        description:
          'Promotion identifier, which is the final component of name. For example, this field is "free_gift", if name is `projects/*/locations/global/catalogs/default_catalog/promotions/free_gift`. The value must be a UTF-8 encoded string with a length limit of 128 characters, and match the pattern: `a-zA-Z*`. For example, id0LikeThis or ID_1_LIKE_THIS. Otherwise, an INVALID_ARGUMENT error is returned. Corresponds to Google Merchant Center property [promotion_id](https://support.google.com/merchants/answer/7050148).',
      }),
    ),
  },
  { ref: 'GoogleCloudRetailV2alphaPromotion', description: 'Promotion specification.' },
)

export type GoogleCloudRetailV2alphaPromotion = Static<
  typeof GoogleCloudRetailV2alphaPromotionSchema
>

export const GoogleCloudRetailV2alphaRatingSchema = Type.Object(
  {
    averageRating: Type.Optional(
      Type.Number({
        description:
          'The average rating of the Product. The rating is scaled at 1-5. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    ratingCount: Type.Optional(
      Type.Integer({
        description:
          'The total number of ratings. This value is independent of the value of rating_histogram. This value must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    ratingHistogram: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'List of rating counts per rating value (index = rating - 1). The list is empty if there is no rating. If the list is non-empty, its size is always 5. Otherwise, an INVALID_ARGUMENT error is returned. For example, [41, 14, 13, 47, 303]. It means that the Product got 41 ratings with 1 star, 14 ratings with 2 star, and so on.',
      }),
    ),
  },
  { ref: 'GoogleCloudRetailV2alphaRating', description: 'The rating of a Product.' },
)

export type GoogleCloudRetailV2alphaRating = Static<typeof GoogleCloudRetailV2alphaRatingSchema>

export const GoogleCloudRetailV2alphaProductSchema = Type.Cyclic(
  {
    GoogleCloudRetailV2alphaProductSchema: Type.Object(
      {
        attributes: Type.Optional(
          Type.Record(Type.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
            description:
              'Highly encouraged. Extra product attributes to be included. For example, for products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the attributes here. Features that can take on one of a limited number of possible values. Two types of features can be set are: Textual features. some examples would be the brand/maker of a product, or country of a customer. Numerical features. Some examples would be the height/weight of a product, or age of a customer. For example: `{ "vendor": {"text": ["vendor123", "vendor456"]}, "lengths_cm": {"numbers":[2.3, 15.4]}, "heights_cm": {"numbers":[8.1, 6.4]} }`. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * Max entries count: 200. * The key must be a UTF-8 encoded string with a length limit of 128 characters. * For indexable attribute, the key must match the pattern: `a-zA-Z0-9*`. For example, `key0LikeThis` or `KEY_1_LIKE_THIS`. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a non-empty UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed.',
          }),
        ),
        audience: Type.Optional(GoogleCloudRetailV2alphaAudienceSchema),
        availability: Type.Optional(
          Type.Union(
            [
              Type.Literal('AVAILABILITY_UNSPECIFIED'),
              Type.Literal('IN_STOCK'),
              Type.Literal('OUT_OF_STOCK'),
              Type.Literal('PREORDER'),
              Type.Literal('BACKORDER'),
            ],
            {
              description:
                'The online availability of the Product. Default to Availability.IN_STOCK. Corresponding properties: Google Merchant Center property [availability](https://support.google.com/merchants/answer/6324448). Schema.org property [Offer.availability](https://schema.org/availability).',
            },
          ),
        ),
        availableQuantity: Type.Optional(
          Type.Integer({ description: 'The available quantity of the item.' }),
        ),
        availableTime: Type.Optional(
          Type.String({
            description:
              'The timestamp when this Product becomes available for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT.',
          }),
        ),
        brands: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The brands of the product. A maximum of 30 brands are allowed. Each brand must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [brand](https://support.google.com/merchants/answer/6324351). Schema.org property [Product.brand](https://schema.org/brand).',
          }),
        ),
        categories: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Product categories. This field is repeated for supporting one product belonging to several parallel categories. Strongly recommended using the full path for better search / recommendation quality. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categories": [ "Shoes & Accessories > Shoes", "Sports & Fitness > Athletic Clothing > Shoes" ] Must be set for Type.PRIMARY Product otherwise an INVALID_ARGUMENT error is returned. At most 250 values are allowed per Product. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property google_product_category. Schema.org property [Product.category] (https://schema.org/category). [mc_google_product_category]: https://support.google.com/merchants/answer/6324436',
          }),
        ),
        collectionMemberIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The id of the collection members when type is Type.COLLECTION. Non-existent product ids are allowed. The type of the members must be either Type.PRIMARY or Type.VARIANT otherwise an INVALID_ARGUMENT error is thrown. Should not set it for other types. A maximum of 1000 values are allowed. Otherwise, an INVALID_ARGUMENT error is return.',
          }),
        ),
        colorInfo: Type.Optional(GoogleCloudRetailV2alphaColorInfoSchema),
        conditions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The condition of the product. Strongly encouraged to use the standard values: "new", "refurbished", "used". A maximum of 1 value is allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [condition](https://support.google.com/merchants/answer/6324469). Schema.org property [Offer.itemCondition](https://schema.org/itemCondition).',
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'Product description. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [description](https://support.google.com/merchants/answer/6324468). Schema.org property [Product.description](https://schema.org/description).',
          }),
        ),
        expireTime: Type.Optional(
          Type.String({
            description:
              'The timestamp when this product becomes unavailable for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, the Product is not available for SearchService.Search after expire_time. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts. expire_time must be later than available_time and publish_time, otherwise an INVALID_ARGUMENT error is thrown. Corresponding properties: Google Merchant Center property [expiration_date](https://support.google.com/merchants/answer/6324499).',
          }),
        ),
        fulfillmentInfo: Type.Optional(
          Type.Array(GoogleCloudRetailV2alphaFulfillmentInfoSchema, {
            description:
              'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods. All the elements must have distinct FulfillmentInfo.type. Otherwise, an INVALID_ARGUMENT error is returned.',
          }),
        ),
        gtin: Type.Optional(
          Type.String({
            description:
              'The Global Trade Item Number (GTIN) of the product. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. This field must be a Unigram. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [gtin](https://support.google.com/merchants/answer/6324461). Schema.org property [Product.isbn](https://schema.org/isbn), [Product.gtin8](https://schema.org/gtin8), [Product.gtin12](https://schema.org/gtin12), [Product.gtin13](https://schema.org/gtin13), or [Product.gtin14](https://schema.org/gtin14). If the value is not a valid GTIN, an INVALID_ARGUMENT error is returned.',
          }),
        ),
        id: Type.Optional(
          Type.String({
            description:
              'Immutable. Product identifier, which is the final component of name. For example, this field is "id_1", if name is `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/id_1`. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [id](https://support.google.com/merchants/answer/6324405). Schema.org property [Product.sku](https://schema.org/sku).',
          }),
        ),
        images: Type.Optional(
          Type.Array(GoogleCloudRetailV2alphaImageSchema, {
            description:
              'Product images for the product. We highly recommend putting the main image first. A maximum of 300 images are allowed. Corresponding properties: Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
          }),
        ),
        languageCode: Type.Optional(
          Type.String({
            description:
              'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). For product prediction, this field is ignored and the model automatically detects the text language. The Product can include text in different languages, but duplicating Products to provide text in multiple languages can result in degraded model performance. For product search this field is in use. It defaults to "en-US" if unset.',
          }),
        ),
        localInventories: Type.Optional(
          Type.Array(GoogleCloudRetailV2alphaLocalInventorySchema, {
            description:
              'Output only. A list of local inventories specific to different places. This field can be managed by ProductService.AddLocalInventories and ProductService.RemoveLocalInventories APIs if fine-grained, high-volume updates are necessary.',
            readOnly: true,
          }),
        ),
        materials: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The material of the product. For example, "leather", "wooden". A maximum of 20 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 200 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [material](https://support.google.com/merchants/answer/6324410). Schema.org property [Product.material](https://schema.org/material).',
          }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Immutable. Full resource name of the product, such as `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/product_id`.',
          }),
        ),
        patterns: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The pattern or graphic print of the product. For example, "striped", "polka dot", "paisley". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [pattern](https://support.google.com/merchants/answer/6324483). Schema.org property [Product.pattern](https://schema.org/pattern).',
          }),
        ),
        priceInfo: Type.Optional(GoogleCloudRetailV2alphaPriceInfoSchema),
        primaryProductId: Type.Optional(
          Type.String({
            description:
              'Variant group identifier. Must be an id, with the same parent branch with this product. Otherwise, an error is thrown. For Type.PRIMARY Products, this field can only be empty or set to the same value as id. For VARIANT Products, this field cannot be empty. A maximum of 2,000 products are allowed to share the same Type.PRIMARY Product. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [item_group_id](https://support.google.com/merchants/answer/6324507). Schema.org property [Product.inProductGroupWithID](https://schema.org/inProductGroupWithID).',
          }),
        ),
        promotions: Type.Optional(
          Type.Array(GoogleCloudRetailV2alphaPromotionSchema, {
            description:
              'The promotions applied to the product. A maximum of 10 values are allowed per Product. Only Promotion.promotion_id will be used, other fields will be ignored if set.',
          }),
        ),
        publishTime: Type.Optional(
          Type.String({
            description:
              'The timestamp when the product is published by the retailer for the first time, which indicates the freshness of the products. Note that this field is different from available_time, given it purely describes product freshness regardless of when it is available on search and recommendation.',
          }),
        ),
        rating: Type.Optional(GoogleCloudRetailV2alphaRatingSchema),
        retrievableFields: Type.Optional(
          Type.String({
            description:
              'Indicates which fields in the Products are returned in SearchResponse. Supported fields for all types: * audience * availability * brands * color_info * conditions * gtin * materials * name * patterns * price_info * rating * sizes * title * uri Supported fields only for Type.PRIMARY and Type.COLLECTION: * categories * description * images Supported fields only for Type.VARIANT: * Only the first image in images To mark attributes as retrievable, include paths of the form "attributes.key" where "key" is the key of a custom attribute, as specified in attributes. For Type.PRIMARY and Type.COLLECTION, the following fields are always returned in SearchResponse by default: * name For Type.VARIANT, the following fields are always returned in by default: * name * color_info The maximum number of paths is 30. Otherwise, an INVALID_ARGUMENT error is returned. Note: Returning more fields in SearchResponse can increase response payload size and serving latency. This field is deprecated. Use the retrievable site-wide control instead.',
          }),
        ),
        sizes: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The size of the product. To represent different size systems or size types, consider using this format: [[[size_system:]size_type:]size_value]. For example, in "US:MENS:M", "US" represents size system; "MENS" represents size type; "M" represents size value. In "GIRLS:27", size system is empty; "GIRLS" represents size type; "27" represents size value. In "32 inches", both size system and size type are empty, while size value is "32 inches". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [size](https://support.google.com/merchants/answer/6324492), [size_type](https://support.google.com/merchants/answer/6324497), and [size_system](https://support.google.com/merchants/answer/6324502). Schema.org property [Product.size](https://schema.org/size).',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Custom tags associated with the product. At most 250 values are allowed per Product. This value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This tag can be used for filtering recommendation results by passing the tag as part of the PredictRequest.filter. Corresponding properties: Google Merchant Center property [custom_label_0–4](https://support.google.com/merchants/answer/6324473).',
          }),
        ),
        title: Type.Optional(
          Type.String({
            description:
              'Required. Product title. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [title](https://support.google.com/merchants/answer/6324415). Schema.org property [Product.name](https://schema.org/name).',
          }),
        ),
        ttl: Type.Optional(
          Type.String({
            description:
              'Input only. The TTL (time to live) of the product. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, it must be a non-negative value, and expire_time is set as current timestamp plus ttl. The derived expire_time is returned in the output and ttl is left blank when retrieving the Product. If it is set, the product is not available for SearchService.Search after current timestamp plus ttl. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts.',
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_UNSPECIFIED'),
              Type.Literal('PRIMARY'),
              Type.Literal('VARIANT'),
              Type.Literal('COLLECTION'),
            ],
            {
              description:
                'Immutable. The type of the product. Default to Catalog.product_level_config.ingestion_product_type if unset.',
            },
          ),
        ),
        uri: Type.Optional(
          Type.String({
            description:
              'Canonical URL directly linking to the product detail page. It is strongly recommended to provide a valid uri for the product, otherwise the service performance could be significantly degraded. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [link](https://support.google.com/merchants/answer/6324416). Schema.org property [Offer.url](https://schema.org/url).',
          }),
        ),
        variants: Type.Optional(
          Type.Array(Type.Ref('GoogleCloudRetailV2alphaProductSchema'), {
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
  },
  'GoogleCloudRetailV2alphaProductSchema',
  { ref: 'GoogleCloudRetailV2alphaProduct' },
)

export type GoogleCloudRetailV2alphaProduct = Static<typeof GoogleCloudRetailV2alphaProductSchema>

export const GoogleCloudRetailV2alphaProductInlineSourceSchema = Type.Object(
  {
    products: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaProductSchema, {
        description:
          'Required. A list of products to update/create. Each product must have a valid Product.id. Recommended max of 100 items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaProductInlineSource',
    description: 'The inline source for the input config for ImportProducts method.',
  },
)

export type GoogleCloudRetailV2alphaProductInlineSource = Static<
  typeof GoogleCloudRetailV2alphaProductInlineSourceSchema
>

export const GoogleCloudRetailV2alphaProductInputConfigSchema = Type.Object(
  {
    bigQuerySource: Type.Optional(GoogleCloudRetailV2alphaBigQuerySourceSchema),
    gcsSource: Type.Optional(GoogleCloudRetailV2alphaGcsSourceSchema),
    productInlineSource: Type.Optional(GoogleCloudRetailV2alphaProductInlineSourceSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaProductInputConfig',
    description: 'The input config source for products.',
  },
)

export type GoogleCloudRetailV2alphaProductInputConfig = Static<
  typeof GoogleCloudRetailV2alphaProductInputConfigSchema
>

export const GoogleCloudRetailV2alphaImportProductsRequestSchema = Type.Object(
  {
    errorsConfig: Type.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
    inputConfig: Type.Optional(GoogleCloudRetailV2alphaProductInputConfigSchema),
    notificationPubsubTopic: Type.Optional(
      Type.String({
        description:
          'Full Pub/Sub topic name for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`. It has to be within the same project as ImportProductsRequest.parent. Make sure that `service-@gcp-sa-retail.iam.gserviceaccount.com` has the `pubsub.topics.publish` IAM permission on the topic.',
      }),
    ),
    reconciliationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECONCILIATION_MODE_UNSPECIFIED'),
          Type.Literal('INCREMENTAL'),
          Type.Literal('FULL'),
        ],
        {
          description:
            'The mode of reconciliation between existing products and the products to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
        },
      ),
    ),
    requestId: Type.Optional(Type.String({ description: 'Deprecated. This field has no effect.' })),
    skipDefaultBranchProtection: Type.Optional(
      Type.Boolean({
        description:
          'If true, this performs the FULL import even if it would delete a large proportion of the products in the default branch, which could potentially cause outages if you have live predict/search traffic. Only supported when ImportProductsRequest.reconciliation_mode is set to `FULL`.',
      }),
    ),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Indicates which fields in the provided imported `products` to update. If not set, all fields are updated.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportProductsRequest',
    description: 'Request message for Import methods.',
  },
)

export type GoogleCloudRetailV2alphaImportProductsRequest = Static<
  typeof GoogleCloudRetailV2alphaImportProductsRequestSchema
>

export const GoogleCloudRetailV2alphaImportProductsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportProductsResponse',
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2alphaImportProductsResponse = Static<
  typeof GoogleCloudRetailV2alphaImportProductsResponseSchema
>

export const GoogleCloudRetailV2alphaProductDetailSchema = Type.Object(
  {
    product: Type.Optional(GoogleCloudRetailV2alphaProductSchema),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `purchase-complete` event. Required for `add-to-cart` and `purchase-complete` event types.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaProductDetail',
    description: 'Detailed product information associated with a user event.',
  },
)

export type GoogleCloudRetailV2alphaProductDetail = Static<
  typeof GoogleCloudRetailV2alphaProductDetailSchema
>

export const GoogleCloudRetailV2alphaPurchaseTransactionSchema = Type.Object(
  {
    cost: Type.Optional(
      Type.Number({
        description:
          'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = revenue - tax - cost',
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({ description: 'Required. Currency code. Use three-character ISO-4217 code.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The transaction ID with a length limit of 128 characters.' }),
    ),
    revenue: Type.Optional(
      Type.Number({
        description:
          'Required. Total non-zero revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations.',
      }),
    ),
    tax: Type.Optional(
      Type.Number({ description: 'All the taxes associated with the transaction.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPurchaseTransaction',
    description: 'A transaction represents the entire purchase transaction.',
  },
)

export type GoogleCloudRetailV2alphaPurchaseTransaction = Static<
  typeof GoogleCloudRetailV2alphaPurchaseTransactionSchema
>

export const GoogleCloudRetailV2alphaUserInfoSchema = Type.Object(
  {
    directUserRequest: Type.Optional(
      Type.Boolean({
        description:
          'True if the request is made directly from the end user, in which case the ip_address and user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
      }),
    ),
    ipAddress: Type.Optional(
      Type.String({
        description:
          'The end user\'s IP address. This field is used to extract location information for personalization. This field must be either an IPv4 address (e.g. "104.133.9.80") or an IPv6 address (e.g. "2001:0db8:85a3:0000:0000:8a2e:0370:7334"). Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when: * setting SearchRequest.user_info. * using the JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
      }),
    ),
    userAgent: Type.Optional(
      Type.String({
        description:
          'User agent as included in the HTTP header. Required for getting SearchResponse.sponsored_results. The field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when using the client side event reporting with GTM or JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          "Highly recommended for logged-in users. Unique identifier for logged-in user, such as a user name. Don't set for anonymous users. Always use a hashed value for this ID. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.",
      }),
    ),
  },
  { ref: 'GoogleCloudRetailV2alphaUserInfo', description: 'Information of an end user.' },
)

export type GoogleCloudRetailV2alphaUserInfo = Static<typeof GoogleCloudRetailV2alphaUserInfoSchema>

export const GoogleCloudRetailV2alphaUserEventSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRetailV2alphaCustomAttributeSchema, {
        description:
          'Extra user event features to include in the recommendation model. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Retail API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
      }),
    ),
    attributionToken: Type.Optional(
      Type.String({
        description:
          "Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be a valid PredictResponse.attribution_token for user events that are the result of PredictionService.Predict. The value must be a valid SearchResponse.attribution_token for user events that are the result of SearchService.Search. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
      }),
    ),
    cartId: Type.Optional(
      Type.String({
        description:
          'The ID or name of the associated shopping cart. This ID is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `purchase-complete`, or `shopping-cart-page-view` events.',
      }),
    ),
    completionDetail: Type.Optional(GoogleCloudRetailV2alphaCompletionDetailSchema),
    entity: Type.Optional(
      Type.String({
        description:
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. It is recommended to set this field to get better per-entity search, completion and prediction results.',
      }),
    ),
    eventTime: Type.Optional(
      Type.String({
        description:
          'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
      }),
    ),
    eventType: Type.Optional(
      Type.String({
        description:
          'Required. User event type. Allowed values are: * `add-to-cart`: Products being added to cart. * `category-page-view`: Special pages such as sale or promotion pages viewed. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed. * `promotion-offered`: Promotion is offered to a user. * `promotion-not-offered`: Promotion is not offered to a user. * `purchase-complete`: User finishing a purchase. * `search`: Product search. * `shopping-cart-page-view`: User viewing a shopping cart.',
      }),
    ),
    experimentIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Retail API, using different recommendation models).',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. See SearchRequest.filter for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'The order in which products are returned. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    pageCategories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The categories associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"]. Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    pageViewId: Type.Optional(
      Type.String({
        description:
          'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      }),
    ),
    productDetails: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaProductDetailSchema, {
        description:
          'The main product details related to the event. This field is optional except for the following event types: * `add-to-cart` * `detail-page-view` * `purchase-complete` In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different product_details is desired. The end user may have not finished browsing the whole page yet.',
      }),
    ),
    purchaseTransaction: Type.Optional(GoogleCloudRetailV2alphaPurchaseTransactionSchema),
    referrerUri: Type.Optional(
      Type.String({
        description:
          'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      }),
    ),
    searchQuery: Type.Optional(
      Type.String({
        description:
          "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the sesion_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add visitor_id as prefix.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
      }),
    ),
    userInfo: Type.Optional(GoogleCloudRetailV2alphaUserInfoSchema),
    visitorId: Type.Optional(
      Type.String({
        description:
          "Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaUserEvent',
    description:
      "UserEvent captures all metadata information Retail API needs to know about how end users interact with customers' website.",
  },
)

export type GoogleCloudRetailV2alphaUserEvent = Static<
  typeof GoogleCloudRetailV2alphaUserEventSchema
>

export const GoogleCloudRetailV2alphaUserEventInlineSourceSchema = Type.Object(
  {
    userEvents: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaUserEventSchema, {
        description: 'Required. A list of user events to import. Recommended max of 10k items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaUserEventInlineSource',
    description: 'The inline source for the input config for ImportUserEvents method.',
  },
)

export type GoogleCloudRetailV2alphaUserEventInlineSource = Static<
  typeof GoogleCloudRetailV2alphaUserEventInlineSourceSchema
>

export const GoogleCloudRetailV2alphaUserEventInputConfigSchema = Type.Object(
  {
    bigQuerySource: Type.Optional(GoogleCloudRetailV2alphaBigQuerySourceSchema),
    gcsSource: Type.Optional(GoogleCloudRetailV2alphaGcsSourceSchema),
    userEventInlineSource: Type.Optional(GoogleCloudRetailV2alphaUserEventInlineSourceSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaUserEventInputConfig',
    description: 'The input config source for user events.',
  },
)

export type GoogleCloudRetailV2alphaUserEventInputConfig = Static<
  typeof GoogleCloudRetailV2alphaUserEventInputConfigSchema
>

export const GoogleCloudRetailV2alphaImportUserEventsRequestSchema = Type.Object(
  {
    errorsConfig: Type.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
    inputConfig: Type.Optional(GoogleCloudRetailV2alphaUserEventInputConfigSchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportUserEventsRequest',
    description: 'Request message for the ImportUserEvents request.',
  },
)

export type GoogleCloudRetailV2alphaImportUserEventsRequest = Static<
  typeof GoogleCloudRetailV2alphaImportUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaUserEventImportSummarySchema = Type.Object(
  {
    joinedEventsCount: Type.Optional(
      Type.String({
        description: 'Count of user events imported with complete existing catalog information.',
      }),
    ),
    unjoinedEventsCount: Type.Optional(
      Type.String({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaUserEventImportSummary',
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  },
)

export type GoogleCloudRetailV2alphaUserEventImportSummary = Static<
  typeof GoogleCloudRetailV2alphaUserEventImportSummarySchema
>

export const GoogleCloudRetailV2alphaImportUserEventsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2alphaImportErrorsConfigSchema),
    importSummary: Type.Optional(GoogleCloudRetailV2alphaUserEventImportSummarySchema),
  },
  {
    ref: 'GoogleCloudRetailV2alphaImportUserEventsResponse',
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2alphaImportUserEventsResponse = Static<
  typeof GoogleCloudRetailV2alphaImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaListCatalogsResponseSchema = Type.Object(
  {
    catalogs: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaCatalogSchema, {
        description: "All the customer's Catalogs.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as ListCatalogsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaListCatalogsResponse',
    description: 'Response for CatalogService.ListCatalogs method.',
  },
)

export type GoogleCloudRetailV2alphaListCatalogsResponse = Static<
  typeof GoogleCloudRetailV2alphaListCatalogsResponseSchema
>

export const GoogleCloudRetailV2alphaListControlsResponseSchema = Type.Object(
  {
    controls: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaControlSchema, {
        description: 'All the Controls for a given catalog.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token, if not returned indicates the last page.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaListControlsResponse',
    description: 'Response for ListControls method.',
  },
)

export type GoogleCloudRetailV2alphaListControlsResponse = Static<
  typeof GoogleCloudRetailV2alphaListControlsResponseSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema =
  Type.Object(
    {
      primaryFeedId: Type.Optional(
        Type.String({ description: 'Merchant Center primary feed ID.' }),
      ),
      primaryFeedName: Type.Optional(
        Type.String({
          description:
            'Merchant Center primary feed name. The name is used for the display purposes only.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilter',
      description: 'Merchant Center Feed filter criterion.',
    },
  )

export type GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilter = Static<
  typeof GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema = Type.Object(
  {
    branchId: Type.Optional(
      Type.String({
        description:
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
      }),
    ),
    feedFilters: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema, {
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      }),
    ),
    feedLabel: Type.Optional(
      Type.String({
        description:
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
      }),
    ),
    merchantCenterAccountId: Type.Optional(
      Type.String({
        description:
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        readOnly: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Output only. Google Cloud project ID.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. Represents the state of the link.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaMerchantCenterAccountLink',
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  },
)

export type GoogleCloudRetailV2alphaMerchantCenterAccountLink = Static<
  typeof GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema
>

export const GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema = Type.Object(
  {
    merchantCenterAccountLinks: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema, {
        description: 'The links.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponse',
    description:
      'Response for MerchantCenterAccountLinkService.ListMerchantCenterAccountLinks method.',
  },
)

export type GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponse = Static<
  typeof GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema = Type.Object(
  {
    servingConfigId: Type.Optional(
      Type.String({
        description:
          'This has to be a valid ServingConfig identifier. For example, for a ServingConfig with full name: `projects/*/locations/global/catalogs/default_catalog/servingConfigs/my_candidate_config`, this would be `my_candidate_config`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidate',
    description:
      'A candidate to consider for a given panel. Currently only ServingConfig are valid candidates.',
  },
)

export type GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidate = Static<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema = Type.Object(
  {
    candidates: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema, {
        description: 'Required. The candidates to consider on the panel.',
      }),
    ),
    defaultCandidate: Type.Optional(
      GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema,
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Optional. The name to display for the panel.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaModelPageOptimizationConfigPanel',
    description: 'An individual panel with a list of ServingConfigs to consider for it.',
  },
)

export type GoogleCloudRetailV2alphaModelPageOptimizationConfigPanel = Static<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema = Type.Object(
  {
    pageOptimizationEventType: Type.Optional(
      Type.String({
        description:
          'Required. The type of UserEvent this page optimization is shown for. Each page has an associated event type - this will be the corresponding event type for the page that the page optimization model is used on. Supported types: * `add-to-cart`: Products being added to cart. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed * `category-page-view`: Homepage viewed * `shopping-cart-page-view`: User viewing a shopping cart. `home-page-view` only allows models with type `recommended-for-you`. All other page_optimization_event_type allow all Model.types.',
      }),
    ),
    panels: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema, {
        description: 'Required. A list of panel configurations. Limit = 5.',
      }),
    ),
    restriction: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESTRICTION_UNSPECIFIED'),
          Type.Literal('NO_RESTRICTION'),
          Type.Literal('UNIQUE_SERVING_CONFIG_RESTRICTION'),
          Type.Literal('UNIQUE_MODEL_RESTRICTION'),
          Type.Literal('UNIQUE_MODEL_TYPE_RESTRICTION'),
        ],
        {
          description:
            'Optional. How to restrict results across panels e.g. can the same ServingConfig be shown on multiple panels at once. If unspecified, default to `UNIQUE_MODEL_RESTRICTION`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaModelPageOptimizationConfig',
    description:
      'The PageOptimizationConfig for model training. This determines how many panels to optimize for, and which serving configs to consider for each panel. The purpose of this model is to optimize which ServingConfig to show on which panels in way that optimizes the visitors shopping journey.',
  },
)

export type GoogleCloudRetailV2alphaModelPageOptimizationConfig = Static<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema
>

export const GoogleCloudRetailV2alphaModelServingConfigListSchema = Type.Object(
  {
    servingConfigIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaModelServingConfigList',
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  },
)

export type GoogleCloudRetailV2alphaModelServingConfigList = Static<
  typeof GoogleCloudRetailV2alphaModelServingConfigListSchema
>

export const GoogleCloudRetailV2alphaModelSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      }),
    ),
    dataState: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_STATE_UNSPECIFIED'),
          Type.Literal('DATA_OK'),
          Type.Literal('DATA_ERROR'),
        ],
        {
          description:
            'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
          readOnly: true,
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      }),
    ),
    filteringOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_DISABLED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_ENABLED'),
        ],
        {
          description:
            'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
        },
      ),
    ),
    lastTuneTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      }),
    ),
    optimizationObjective: Type.Optional(
      Type.String({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    pageOptimizationConfig: Type.Optional(
      GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema,
    ),
    periodicTuningState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERIODIC_TUNING_STATE_UNSPECIFIED'),
          Type.Literal('PERIODIC_TUNING_DISABLED'),
          Type.Literal('ALL_TUNING_DISABLED'),
          Type.Literal('PERIODIC_TUNING_ENABLED'),
        ],
        {
          description:
            'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
        },
      ),
    ),
    servingConfigLists: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaModelServingConfigListSchema, {
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      }),
    ),
    servingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SERVING_STATE_UNSPECIFIED'),
          Type.Literal('INACTIVE'),
          Type.Literal('ACTIVE'),
          Type.Literal('TUNED'),
        ],
        {
          description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
          readOnly: true,
        },
      ),
    ),
    trainingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAINING_STATE_UNSPECIFIED'),
          Type.Literal('PAUSED'),
          Type.Literal('TRAINING'),
        ],
        {
          description:
            'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        },
      ),
    ),
    tuningOperation: Type.Optional(
      Type.String({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaModel',
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  },
)

export type GoogleCloudRetailV2alphaModel = Static<typeof GoogleCloudRetailV2alphaModelSchema>

export const GoogleCloudRetailV2alphaListModelsResponseSchema = Type.Object(
  {
    models: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaModelSchema, { description: 'List of Models.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token, if not returned indicates the last page.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaListModelsResponse',
    description: 'Response to a ListModelRequest.',
  },
)

export type GoogleCloudRetailV2alphaListModelsResponse = Static<
  typeof GoogleCloudRetailV2alphaListModelsResponseSchema
>

export const GoogleCloudRetailV2alphaListProductsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as ListProductsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    products: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaProductSchema, { description: 'The Products.' }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description:
          'The total count of matched Products irrespective of pagination. The total number of Products returned by pagination may be less than the total_size that matches. This field is ignored if ListProductsRequest.require_total_size is not set or ListProductsRequest.page_token is not empty.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaListProductsResponse',
    description: 'Response message for ProductService.ListProducts method.',
  },
)

export type GoogleCloudRetailV2alphaListProductsResponse = Static<
  typeof GoogleCloudRetailV2alphaListProductsResponseSchema
>

export const GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [Type.Literal('MODE_UNSPECIFIED'), Type.Literal('DISABLED'), Type.Literal('ENABLED')],
        {
          description: "Mode of the DynamicFacet feature. Defaults to Mode.DISABLED if it's unset.",
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpec',
    description: 'The specifications of dynamically generated facets.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpec = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [Type.Literal('MODE_UNSPECIFIED'), Type.Literal('AUTO'), Type.Literal('DISABLED')],
        { description: 'Defaults to Mode.AUTO.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestPersonalizationSpec',
    description: 'The specification for personalization.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestPersonalizationSpec = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema
>

export const GoogleCloudRetailV2alphaServingConfigSchema = Type.Object(
  {
    boostControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    diversityLevel: Type.Optional(
      Type.String({
        description:
          'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      }),
    ),
    diversityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIVERSITY_TYPE_UNSPECIFIED'),
          Type.Literal('RULE_BASED_DIVERSITY'),
          Type.Literal('DATA_DRIVEN_DIVERSITY'),
        ],
        {
          description:
            'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
        },
      ),
    ),
    doNotAssociateControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    dynamicFacetSpec: Type.Optional(GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema),
    enableCategoryFilterLevel: Type.Optional(
      Type.String({
        description:
          "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
      }),
    ),
    facetControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    filterControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    ignoreControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    modelId: Type.Optional(
      Type.String({
        description:
          'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/servingConfig/*`',
      }),
    ),
    onewaySynonymsControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    personalizationSpec: Type.Optional(
      GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
    ),
    priceRerankingLevel: Type.Optional(
      Type.String({
        description:
          'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      }),
    ),
    redirectControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    replacementControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
    solutionTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SOLUTION_TYPE_UNSPECIFIED'),
          Type.Literal('SOLUTION_TYPE_RECOMMENDATION'),
          Type.Literal('SOLUTION_TYPE_SEARCH'),
        ]),
        {
          description:
            'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
        },
      ),
    ),
    twowaySynonymsControlIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaServingConfig',
    description:
      'Configures metadata that is used to generate serving time results (e.g. search results or recommendation predictions).',
  },
)

export type GoogleCloudRetailV2alphaServingConfig = Static<
  typeof GoogleCloudRetailV2alphaServingConfigSchema
>

export const GoogleCloudRetailV2alphaListServingConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token, if not returned indicates the last page.' }),
    ),
    servingConfigs: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaServingConfigSchema, {
        description: 'All the ServingConfigs for a given catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaListServingConfigsResponse',
    description: 'Response for ListServingConfigs method.',
  },
)

export type GoogleCloudRetailV2alphaListServingConfigsResponse = Static<
  typeof GoogleCloudRetailV2alphaListServingConfigsResponseSchema
>

export const GoogleCloudRetailV2alphaPauseModelRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaPauseModelRequest',
    description: 'Request for pausing training of a model.',
  },
)

export type GoogleCloudRetailV2alphaPauseModelRequest = Static<
  typeof GoogleCloudRetailV2alphaPauseModelRequestSchema
>

export const GoogleCloudRetailV2alphaPredictRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'Filter for restricting prediction results with a length limit of 5,000 characters. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to products that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1,000 characters. Note: "Recently viewed" models don\'t support tag filtering at the moment. * filterOutOfStockItems. Restricts predictions to products that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, the API will return *no* results. If instead you want empty result sets to return generic (unfiltered) popular products, set `strictFiltering` to False in `PredictRequest.params`. Note that the API will never return items with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices. If `filterSyntaxV2` is set to true under the `params` field, then attribute-based expressions are expected instead of the above described tag-based syntax. Examples: * (colors: ANY("Red", "Blue")) AND NOT (categories: ANY("Phones")) * (availability: ANY("IN_STOCK")) AND (colors: ANY("Red") OR categories: ANY("Phones")) For more information, see [Filter recommendations](https://cloud.google.com/retail/docs/filter-recs).',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of results to return. Set this property to the number of prediction results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({ description: 'This field is not used; leave it unset.' }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Additional domain specific parameters for the predictions. Allowed values: * `returnProduct`: Boolean. If set to true, the associated product object will be returned in the `results.metadata` field in the prediction response. * `returnScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned product will be set in the `results.metadata` field in the prediction response. The given 'score' indicates the probability of a product being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular products instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request-level control and adjusts prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request-level control and adjusts prediction results based on product category. * `filterSyntaxV2`: Boolean. False by default. If set to true, the `filter` field is interpreteted according to the new, attribute-based syntax.",
      }),
    ),
    userEvent: Type.Optional(GoogleCloudRetailV2alphaUserEventSchema),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'Use validate only mode for this prediction query. If set to true, a dummy model will be used that returns arbitrary products. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPredictRequest',
    description: 'Request message for Predict method.',
  },
)

export type GoogleCloudRetailV2alphaPredictRequest = Static<
  typeof GoogleCloudRetailV2alphaPredictRequestSchema
>

export const GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the recommended product' })),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Additional product metadata / annotations. Possible values: * `product`: JSON representation of the product. Is set if `returnProduct` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Is set if `returnScore` is set to true in `PredictRequest.params`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPredictResponsePredictionResult',
    description: 'PredictionResult represents the recommendation prediction results.',
  },
)

export type GoogleCloudRetailV2alphaPredictResponsePredictionResult = Static<
  typeof GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema
>

export const GoogleCloudRetailV2alphaPredictResponseSchema = Type.Object(
  {
    attributionToken: Type.Optional(
      Type.String({
        description:
          'A unique attribution token. This should be included in the UserEvent logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
      }),
    ),
    missingIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of products in the request that were missing from the inventory.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema, {
        description:
          'A list of recommended products. The order represents the ranking (from the most relevant product to the least).',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({ description: 'True if the validateOnly property was set in the request.' }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPredictResponse',
    description: 'Response message for predict method.',
  },
)

export type GoogleCloudRetailV2alphaPredictResponse = Static<
  typeof GoogleCloudRetailV2alphaPredictResponseSchema
>

export const GoogleCloudRetailV2alphaPurgeMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaPurgeMetadata',
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2alphaPurgeMetadata = Static<
  typeof GoogleCloudRetailV2alphaPurgeMetadataSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    successCount: Type.Optional(
      Type.String({ description: 'Count of entries that were deleted successfully.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPurgeProductsMetadata',
    description:
      'Metadata related to the progress of the PurgeProducts operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2alphaPurgeProductsMetadata = Static<
  typeof GoogleCloudRetailV2alphaPurgeProductsMetadataSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'Required. The filter string to specify the products to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. "*" implies delete all items in a branch. The eligible fields for filtering are: * `availability`: Double quoted Product.availability string. * `create_time` : in ISO 8601 "zulu" format. Supported syntax: * Comparators (">", "<", ">=", "<=", "="). Examples: * create_time <= "2015-02-13T17:05:46Z" * availability = "IN_STOCK" * Conjunctions ("AND") Examples: * create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER" * Disjunctions ("OR") Examples: * create_time <= "2015-02-13T17:05:46Z" OR availability = "IN_STOCK" * Can support nested queries. Examples: * (create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER") OR (create_time >= "2015-02-14T13:03:32Z" AND availability = "IN_STOCK") * Filter Limits: * Filter should not contain more than 6 conditions. * Max nesting depth should not exceed 2 levels. Examples queries: * Delete back order products created before a timestamp. create_time <= "2015-02-13T17:05:46Z" OR availability = "BACKORDER"',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any products.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPurgeProductsRequest',
    description: 'Request message for PurgeProducts method.',
  },
)

export type GoogleCloudRetailV2alphaPurgeProductsRequest = Static<
  typeof GoogleCloudRetailV2alphaPurgeProductsRequestSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsResponseSchema = Type.Object(
  {
    purgeCount: Type.Optional(
      Type.String({
        description: 'The total count of products purged as a result of the operation.',
      }),
    ),
    purgeSample: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A sample of the product names that will be deleted. Only populated if `force` is set to false. A max of 100 names will be returned and the names are chosen at random.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPurgeProductsResponse',
    description:
      'Response of the PurgeProductsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export type GoogleCloudRetailV2alphaPurgeProductsResponse = Static<
  typeof GoogleCloudRetailV2alphaPurgeProductsResponseSchema
>

export const GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'Required. The filter string to specify the events to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: Double quoted UserEvent.event_type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: Double quoted string. Specifying this will delete all events associated with a visitor. * `userId`: Double quoted string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any user events.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPurgeUserEventsRequest',
    description: 'Request message for PurgeUserEvents method.',
  },
)

export type GoogleCloudRetailV2alphaPurgeUserEventsRequest = Static<
  typeof GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaPurgeUserEventsResponseSchema = Type.Object(
  {
    purgedEventsCount: Type.Optional(
      Type.String({
        description: 'The total count of events purged as a result of the operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaPurgeUserEventsResponse',
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export type GoogleCloudRetailV2alphaPurgeUserEventsResponse = Static<
  typeof GoogleCloudRetailV2alphaPurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaRejoinUserEventsMetadata',
    description: 'Metadata for `RejoinUserEvents` method.',
  },
)

export type GoogleCloudRetailV2alphaRejoinUserEventsMetadata = Static<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema = Type.Object(
  {
    userEventRejoinScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_EVENT_REJOIN_SCOPE_UNSPECIFIED'),
          Type.Literal('JOINED_EVENTS'),
          Type.Literal('UNJOINED_EVENTS'),
        ],
        {
          description:
            'The type of the user event rejoin to define the scope and range of the user events to be rejoined with the latest product catalog. Defaults to `USER_EVENT_REJOIN_SCOPE_UNSPECIFIED` if this field is not set, or set to an invalid integer value.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRejoinUserEventsRequest',
    description: 'Request message for RejoinUserEvents method.',
  },
)

export type GoogleCloudRetailV2alphaRejoinUserEventsRequest = Static<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsResponseSchema = Type.Object(
  {
    rejoinedUserEventsCount: Type.Optional(
      Type.String({
        description: 'Number of user events that were joined with latest product catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRejoinUserEventsResponse',
    description: 'Response message for `RejoinUserEvents` method.',
  },
)

export type GoogleCloudRetailV2alphaRejoinUserEventsResponse = Static<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'Required. The attribute name key of the CatalogAttribute to remove.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRemoveCatalogAttributeRequest',
    description: 'Request for CatalogService.RemoveCatalogAttribute method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveCatalogAttributeRequest = Static<
  typeof GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveControlRequestSchema = Type.Object(
  {
    controlId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRemoveControlRequest',
    description: 'Request for RemoveControl method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveControlRequest = Static<
  typeof GoogleCloudRetailV2alphaRemoveControlRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadata',
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadata = Static<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    placeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery", to be removed for this type. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    removeTime: Type.Optional(
      Type.String({
        description:
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequest',
    description: 'Request message for ProductService.RemoveFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequest = Static<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponse',
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponse = Static<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadata',
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadata = Static<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the Product is not found, the local inventory removal request will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    placeIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. A list of place IDs to have their inventory deleted. At most 3000 place IDs are allowed per request.',
      }),
    ),
    removeTime: Type.Optional(
      Type.String({
        description:
          'The time when the inventory deletions are issued. Used to prevent out-of-order updates and deletions on local inventory fields. If not provided, the internal system time will be used.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaRemoveLocalInventoriesRequest',
    description: 'Request message for ProductService.RemoveLocalInventories method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesRequest = Static<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaRemoveLocalInventoriesResponse',
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  },
)

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesResponse = Static<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema = Type.Object(
  {
    catalogAttribute: Type.Optional(GoogleCloudRetailV2alphaCatalogAttributeSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Indicates which fields in the provided CatalogAttribute to update. The following are NOT supported: * CatalogAttribute.key If not set, all supported fields are updated.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaReplaceCatalogAttributeRequest',
    description: 'Request for CatalogService.ReplaceCatalogAttribute method.',
  },
)

export type GoogleCloudRetailV2alphaReplaceCatalogAttributeRequest = Static<
  typeof GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaResumeModelRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaResumeModelRequest',
    description: 'Request for resuming training of a model.',
  },
)

export type GoogleCloudRetailV2alphaResumeModelRequest = Static<
  typeof GoogleCloudRetailV2alphaResumeModelRequestSchema
>

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema = Type.Object(
  {
    boost: Type.Optional(
      Type.Number({
        description:
          'Strength of the condition boost, which should be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
      }),
    ),
    condition: Type.Optional(
      Type.String({
        description:
          'An expression which specifies a boost condition. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": * (id: ANY("product_1", "product_2")) AND (colorFamilies: ANY("Red","Blue"))',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpec',
    description: 'Boost applies to products which match a condition.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpec = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema = Type.Object(
  {
    conditionBoostSpecs: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema, {
        description:
          'Condition boost specifications. If a product matches multiple conditions in the specifictions, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 20.',
      }),
    ),
    skipBoostSpecValidation: Type.Optional(
      Type.Boolean({
        description:
          'Whether to skip boostspec validation. If this field is set to true, invalid BoostSpec.condition_boost_specs will be ignored and valid BoostSpec.condition_boost_specs will still be applied.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestBoostSpec',
    description: 'Boost specification to boost certain items.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestBoostSpec = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.Union(
        [Type.Literal('CONDITION_UNSPECIFIED'), Type.Literal('DISABLED'), Type.Literal('AUTO')],
        {
          description:
            'The condition under which query expansion should occur. Default to Condition.DISABLED.',
        },
      ),
    ),
    pinUnexpandedResults: Type.Optional(
      Type.Boolean({
        description:
          'Whether to pin unexpanded results. If this field is set to true, unexpanded products are always at the top of the search results, followed by the expanded results.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpec',
    description: 'Specification to determine under which conditions query expansion should occur.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpec = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [Type.Literal('MODE_UNSPECIFIED'), Type.Literal('SUGGESTION_ONLY'), Type.Literal('AUTO')],
        {
          description:
            'The mode under which spell correction should take effect to replace the original search query. Default to Mode.AUTO.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpec',
    description: 'The specification for query spell correction.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpec = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestSchema = Type.Object(
  {
    boostSpec: Type.Optional(GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema),
    branch: Type.Optional(
      Type.String({
        description:
          'The branch resource name, such as `projects/*/locations/global/catalogs/default_catalog/branches/0`. Use "default_branch" as the branch ID or leave this field empty, to search products under the default branch.',
      }),
    ),
    canonicalFilter: Type.Optional(
      Type.String({
        description:
          'The default filter that is applied when a user performs a search without checking any filters on the search page. The filter applied to every search request when quality improvement such as query expansion is needed. For example, if a query does not have enough results, an expanded query with SearchRequest.canonical_filter will be returned as a supplement of the original query. This field is strongly recommended to achieve high search quality. See SearchRequest.filter for more details about filter syntax.',
      }),
    ),
    dynamicFacetSpec: Type.Optional(GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema),
    entity: Type.Optional(
      Type.String({
        description:
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. If this is set, it should be exactly matched with UserEvent.entity to get search results boosted by entity.',
      }),
    ),
    facetSpecs: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema, {
        description:
          'Facet specifications for faceted search. If empty, no facets are returned. A maximum of 200 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. Filter expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#filter). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'A 0-indexed integer that specifies the current offset (that is, starting result location, amongst the Products deemed by the API as relevant) in search results. This field is only considered if page_token is unset. If this field is negative, an INVALID_ARGUMENT is returned.',
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'The order in which products are returned. Products can be ordered by a field in an Product object. Leave it unset if ordered by relevance. OrderBy expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#order). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
      }),
    ),
    pageCategories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The categories associated with a category page. Must be set for category navigation queries to achieve good search quality. The format should be the same as UserEvent.page_categories; To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"].',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of Products to return. If unspecified, defaults to a reasonable value. The maximum allowed value is 120. Values above 120 will be coerced to 120. If this field is negative, an INVALID_ARGUMENT is returned.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A page token SearchResponse.next_page_token, received from a previous SearchService.Search call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to SearchService.Search must match the call that provided the page token. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    personalizationSpec: Type.Optional(
      GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
    ),
    query: Type.Optional(
      Type.String({
        description:
          'Raw search query. If this field is empty, the request is considered a category browsing request and returned results are based on filter and page_categories.',
      }),
    ),
    queryExpansionSpec: Type.Optional(
      GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema,
    ),
    relevanceThreshold: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELEVANCE_THRESHOLD_UNSPECIFIED'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM'),
          Type.Literal('LOW'),
          Type.Literal('LOWEST'),
        ],
        {
          description:
            'The relevance threshold of the search results. Defaults to RelevanceThreshold.HIGH, which means only the most relevant results are shown, and the least number of results are returned. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#relevance_thresholding).',
        },
      ),
    ),
    searchMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEARCH_MODE_UNSPECIFIED'),
          Type.Literal('PRODUCT_SEARCH_ONLY'),
          Type.Literal('FACETED_SEARCH_ONLY'),
        ],
        {
          description:
            'The search mode of the search request. If not specified, a single search request triggers both product search and faceted search.',
        },
      ),
    ),
    spellCorrectionSpec: Type.Optional(
      GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema,
    ),
    userInfo: Type.Optional(GoogleCloudRetailV2alphaUserInfoSchema),
    variantRollupKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The keys to fetch and rollup the matching variant Products attributes, FulfillmentInfo or LocalInventorys attributes. The attributes from all the matching variant Products or LocalInventorys are merged and de-duplicated. Notice that rollup attributes will lead to extra query latency. Maximum number of keys is 30. For FulfillmentInfo, a fulfillment type and a fulfillment ID must be provided in the format of "fulfillmentType.fulfillmentId". E.g., in "pickupInStore.store123", "pickupInStore" is fulfillment type and "store123" is the store ID. Supported keys are: * colorFamilies * price * originalPrice * discount * variantId * inventory(place_id,price) * inventory(place_id,original_price) * inventory(place_id,attributes.key), where key is any key in the Product.local_inventories.attributes map. * attributes.key, where key is any key in the Product.attributes map. * pickupInStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "pickup-in-store". * shipToStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "ship-to-store". * sameDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "same-day-delivery". * nextDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "next-day-delivery". * customFulfillment1.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-1". * customFulfillment2.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-2". * customFulfillment3.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-3". * customFulfillment4.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-4". * customFulfillment5.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-5". If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    visitorId: Type.Optional(
      Type.String({
        description:
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. This should be the same identifier as UserEvent.visitor_id. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchRequest',
    description: 'Request message for SearchService.Search method.',
  },
)

export type GoogleCloudRetailV2alphaSearchRequest = Static<
  typeof GoogleCloudRetailV2alphaSearchRequestSchema
>

export const GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema = Type.Object(
  {
    expandedQuery: Type.Optional(
      Type.Boolean({ description: 'Bool describing whether query expansion has occurred.' }),
    ),
    pinnedResultCount: Type.Optional(
      Type.String({
        description:
          'Number of pinned results. This field will only be set when expansion happens and SearchRequest.QueryExpansionSpec.pin_unexpanded_results is set to true.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfo',
    description: 'Information describing query expansion including whether expansion has occurred.',
  },
)

export type GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfo = Static<
  typeof GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema
>

export const GoogleCloudRetailV2alphaSearchResponseSearchResultSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Product.id of the searched Product.' })),
    matchingVariantCount: Type.Optional(
      Type.Integer({ description: 'The count of matched variant Products.' }),
    ),
    matchingVariantFields: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'If a variant Product matches the search query, this map indicates which Product fields are matched. The key is the Product.name, the value is a field mask of the matched Product fields. If matched attributes cannot be determined, this map will be empty. For example, a key "sku1" with field mask "products.color_info" indicates there is a match between "sku1" ColorInfo and the query.',
      }),
    ),
    personalLabels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies previous events related to this product for this user based on UserEvent with same SearchRequest.visitor_id or UserInfo.user_id. This is set only when SearchRequest.PersonalizationSpec.mode is SearchRequest.PersonalizationSpec.Mode.AUTO. Possible values: * `purchased`: Indicates that this product has been purchased before.',
      }),
    ),
    product: Type.Optional(GoogleCloudRetailV2alphaProductSchema),
    variantRollupValues: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'The rollup matching variant Product attributes. The key is one of the SearchRequest.variant_rollup_keys. The values are the merged and de-duplicated Product attributes. Notice that the rollup values are respect filter. For example, when filtering by "colorFamilies:ANY(\\"red\\")" and rollup "colorFamilies", only "red" is returned. For textual and numerical attributes, the rollup values is a list of string or double values with type google.protobuf.ListValue. For example, if there are two variants with colors "red" and "blue", the rollup values are { key: "colorFamilies" value { list_value { values { string_value: "red" } values { string_value: "blue" } } } } For FulfillmentInfo, the rollup values is a double value with type google.protobuf.Value. For example, `{key: "pickupInStore.store1" value { number_value: 10 }}` means a there are 10 variants in this product are available in the store "store1".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchResponseSearchResult',
    description: 'Represents the search results.',
  },
)

export type GoogleCloudRetailV2alphaSearchResponseSearchResult = Static<
  typeof GoogleCloudRetailV2alphaSearchResponseSearchResultSchema
>

export const GoogleCloudRetailV2alphaSearchResponseSchema = Type.Object(
  {
    appliedControls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The fully qualified resource name of applied [controls](https://cloud.google.com/retail/docs/serving-control-rules).',
      }),
    ),
    attributionToken: Type.Optional(
      Type.String({
        description:
          'A unique search token. This should be included in the UserEvent logs resulting from this search, which enables accurate attribution of search model performance.',
      }),
    ),
    correctedQuery: Type.Optional(
      Type.String({
        description:
          'Contains the spell corrected query, if found. If the spell correction type is AUTOMATIC, then the search results are based on corrected_query. Otherwise the original query is used for search.',
      }),
    ),
    experimentInfo: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaExperimentInfoSchema, {
        description:
          'Metadata related to A/B testing Experiment associated with this response. Only exists when an experiment is triggered.',
      }),
    ),
    facets: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaSearchResponseFacetSchema, {
        description: 'Results of facets requested by user.',
      }),
    ),
    invalidConditionBoostSpecs: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema, {
        description:
          'The invalid SearchRequest.BoostSpec.condition_boost_specs that are not applied during serving.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as SearchRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    queryExpansionInfo: Type.Optional(
      GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema,
    ),
    redirectUri: Type.Optional(
      Type.String({
        description:
          'The URI of a customer-defined redirect page. If redirect action is triggered, no search is performed, and only redirect_uri and attribution_token are set in the response.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudRetailV2alphaSearchResponseSearchResultSchema, {
        description: 'A list of matched items. The order represents the ranking.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description:
          'The estimated total count of matched items irrespective of pagination. The count of results returned by pagination may be less than the total_size that matches.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSearchResponse',
    description: 'Response message for SearchService.Search method.',
  },
)

export type GoogleCloudRetailV2alphaSearchResponse = Static<
  typeof GoogleCloudRetailV2alphaSearchResponseSchema
>

export const GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema = Type.Object(
  {
    branchId: Type.Optional(
      Type.String({
        description:
          'The final component of the resource name of a branch. This field must be one of "0", "1" or "2". Otherwise, an INVALID_ARGUMENT error is returned. If there are no sufficient active products in the targeted branch and force is not set, a FAILED_PRECONDITION error is returned.',
      }),
    ),
    force: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, it permits switching to a branch with branch_id even if it has no sufficient active products.',
      }),
    ),
    note: Type.Optional(
      Type.String({
        description:
          'Some note on this request, this can be retrieved by CatalogService.GetDefaultBranch before next valid default branch set occurs. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSetDefaultBranchRequest',
    description: 'Request message to set a specified branch as new default_branch.',
  },
)

export type GoogleCloudRetailV2alphaSetDefaultBranchRequest = Static<
  typeof GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema
>

export const GoogleCloudRetailV2alphaSetInventoryMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaSetInventoryMetadata',
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  },
)

export type GoogleCloudRetailV2alphaSetInventoryMetadata = Static<
  typeof GoogleCloudRetailV2alphaSetInventoryMetadataSchema
>

export const GoogleCloudRetailV2alphaSetInventoryRequestSchema = Type.Object(
  {
    allowMissing: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, and the Product with name Product.name is not found, the inventory update will still be processed and retained for at most 1 day until the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      }),
    ),
    inventory: Type.Optional(GoogleCloudRetailV2alphaProductSchema),
    setMask: Type.Optional(
      Type.String({
        description:
          'Indicates which inventory fields in the provided Product to update. At least one field must be provided. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
      }),
    ),
    setTime: Type.Optional(
      Type.String({
        description:
          'The time when the request is issued, used to prevent out-of-order updates on inventory fields with the last update time recorded. If not provided, the internal system time will be used.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaSetInventoryRequest',
    description: 'Request message for ProductService.SetInventory method.',
  },
)

export type GoogleCloudRetailV2alphaSetInventoryRequest = Static<
  typeof GoogleCloudRetailV2alphaSetInventoryRequestSchema
>

export const GoogleCloudRetailV2alphaSetInventoryResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaSetInventoryResponse',
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  },
)

export type GoogleCloudRetailV2alphaSetInventoryResponse = Static<
  typeof GoogleCloudRetailV2alphaSetInventoryResponseSchema
>

export const GoogleCloudRetailV2alphaTuneModelMetadataSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2alphaTuneModelMetadata',
    description: 'Metadata associated with a tune operation.',
  },
)

export type GoogleCloudRetailV2alphaTuneModelMetadata = Static<
  typeof GoogleCloudRetailV2alphaTuneModelMetadataSchema
>

export const GoogleCloudRetailV2alphaTuneModelRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaTuneModelRequest',
    description:
      'Request to manually start a tuning process now (instead of waiting for the periodically scheduled tuning to happen).',
  },
)

export type GoogleCloudRetailV2alphaTuneModelRequest = Static<
  typeof GoogleCloudRetailV2alphaTuneModelRequestSchema
>

export const GoogleCloudRetailV2alphaTuneModelResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2alphaTuneModelResponse',
    description: 'Response associated with a tune operation.',
  },
)

export type GoogleCloudRetailV2alphaTuneModelResponse = Static<
  typeof GoogleCloudRetailV2alphaTuneModelResponseSchema
>

export const GoogleCloudRetailV2betaAddFulfillmentPlacesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaAddFulfillmentPlacesMetadata',
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2betaAddFulfillmentPlacesMetadata = Static<
  typeof GoogleCloudRetailV2betaAddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2betaAddFulfillmentPlacesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaAddFulfillmentPlacesResponse',
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2betaAddFulfillmentPlacesResponse = Static<
  typeof GoogleCloudRetailV2betaAddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2betaAddLocalInventoriesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaAddLocalInventoriesMetadata',
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  },
)

export type GoogleCloudRetailV2betaAddLocalInventoriesMetadata = Static<
  typeof GoogleCloudRetailV2betaAddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2betaAddLocalInventoriesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaAddLocalInventoriesResponse',
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  },
)

export type GoogleCloudRetailV2betaAddLocalInventoriesResponse = Static<
  typeof GoogleCloudRetailV2betaAddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2betaBigQueryOutputResultSchema = Type.Object(
  {
    datasetId: Type.Optional(Type.String({ description: 'The ID of a BigQuery Dataset.' })),
    tableId: Type.Optional(Type.String({ description: 'The ID of a BigQuery Table.' })),
  },
  { ref: 'GoogleCloudRetailV2betaBigQueryOutputResult', description: 'A BigQuery output result.' },
)

export type GoogleCloudRetailV2betaBigQueryOutputResult = Static<
  typeof GoogleCloudRetailV2betaBigQueryOutputResultSchema
>

export const GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadata',
    description: 'Common metadata related to the progress of the operations.',
  },
)

export type GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadata = Static<
  typeof GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadataSchema
>

export const GoogleCloudRetailV2betaCreateModelMetadataSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaCreateModelMetadata',
    description: 'Metadata associated with a create operation.',
  },
)

export type GoogleCloudRetailV2betaCreateModelMetadata = Static<
  typeof GoogleCloudRetailV2betaCreateModelMetadataSchema
>

export const GoogleCloudRetailV2betaExportErrorsConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaExportErrorsConfig',
    description: 'Configuration of destination for Export related errors.',
  },
)

export type GoogleCloudRetailV2betaExportErrorsConfig = Static<
  typeof GoogleCloudRetailV2betaExportErrorsConfigSchema
>

export const GoogleCloudRetailV2betaExportMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaExportMetadata',
    description:
      'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2betaExportMetadata = Static<
  typeof GoogleCloudRetailV2betaExportMetadataSchema
>

export const GoogleCloudRetailV2betaGcsOutputResultSchema = Type.Object(
  { outputUri: Type.Optional(Type.String({ description: 'The uri of Gcs output' })) },
  { ref: 'GoogleCloudRetailV2betaGcsOutputResult', description: 'A Gcs output result.' },
)

export type GoogleCloudRetailV2betaGcsOutputResult = Static<
  typeof GoogleCloudRetailV2betaGcsOutputResultSchema
>

export const GoogleCloudRetailV2betaOutputResultSchema = Type.Object(
  {
    bigqueryResult: Type.Optional(
      Type.Array(GoogleCloudRetailV2betaBigQueryOutputResultSchema, {
        description: 'The BigQuery location where the result is stored.',
      }),
    ),
    gcsResult: Type.Optional(
      Type.Array(GoogleCloudRetailV2betaGcsOutputResultSchema, {
        description: 'The Google Cloud Storage location where the result is stored.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaOutputResult',
    description:
      'Output result that stores the information about where the exported data is stored.',
  },
)

export type GoogleCloudRetailV2betaOutputResult = Static<
  typeof GoogleCloudRetailV2betaOutputResultSchema
>

export const GoogleCloudRetailV2betaExportProductsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2betaExportErrorsConfigSchema),
    outputResult: Type.Optional(GoogleCloudRetailV2betaOutputResultSchema),
  },
  {
    ref: 'GoogleCloudRetailV2betaExportProductsResponse',
    description:
      'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2betaExportProductsResponse = Static<
  typeof GoogleCloudRetailV2betaExportProductsResponseSchema
>

export const GoogleCloudRetailV2betaExportUserEventsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2betaExportErrorsConfigSchema),
    outputResult: Type.Optional(GoogleCloudRetailV2betaOutputResultSchema),
  },
  {
    ref: 'GoogleCloudRetailV2betaExportUserEventsResponse',
    description:
      'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2betaExportUserEventsResponse = Static<
  typeof GoogleCloudRetailV2betaExportUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaImportCompletionDataResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaImportCompletionDataResponse',
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  },
)

export type GoogleCloudRetailV2betaImportCompletionDataResponse = Static<
  typeof GoogleCloudRetailV2betaImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2betaImportErrorsConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaImportErrorsConfig',
    description: 'Configuration of destination for Import related errors.',
  },
)

export type GoogleCloudRetailV2betaImportErrorsConfig = Static<
  typeof GoogleCloudRetailV2betaImportErrorsConfigSchema
>

export const GoogleCloudRetailV2betaImportMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
    notificationPubsubTopic: Type.Optional(
      Type.String({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'Deprecated. This field is never set.' })),
    successCount: Type.Optional(
      Type.String({ description: 'Count of entries that were processed successfully.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaImportMetadata',
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2betaImportMetadata = Static<
  typeof GoogleCloudRetailV2betaImportMetadataSchema
>

export const GoogleCloudRetailV2betaImportProductsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2betaImportErrorsConfigSchema),
  },
  {
    ref: 'GoogleCloudRetailV2betaImportProductsResponse',
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2betaImportProductsResponse = Static<
  typeof GoogleCloudRetailV2betaImportProductsResponseSchema
>

export const GoogleCloudRetailV2betaUserEventImportSummarySchema = Type.Object(
  {
    joinedEventsCount: Type.Optional(
      Type.String({
        description: 'Count of user events imported with complete existing catalog information.',
      }),
    ),
    unjoinedEventsCount: Type.Optional(
      Type.String({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaUserEventImportSummary',
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  },
)

export type GoogleCloudRetailV2betaUserEventImportSummary = Static<
  typeof GoogleCloudRetailV2betaUserEventImportSummarySchema
>

export const GoogleCloudRetailV2betaImportUserEventsResponseSchema = Type.Object(
  {
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    errorsConfig: Type.Optional(GoogleCloudRetailV2betaImportErrorsConfigSchema),
    importSummary: Type.Optional(GoogleCloudRetailV2betaUserEventImportSummarySchema),
  },
  {
    ref: 'GoogleCloudRetailV2betaImportUserEventsResponse',
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudRetailV2betaImportUserEventsResponse = Static<
  typeof GoogleCloudRetailV2betaImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema =
  Type.Object(
    {
      primaryFeedId: Type.Optional(
        Type.String({ description: 'Merchant Center primary feed ID.' }),
      ),
      primaryFeedName: Type.Optional(
        Type.String({
          description:
            'Merchant Center primary feed name. The name is used for the display purposes only.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilter',
      description: 'Merchant Center Feed filter criterion.',
    },
  )

export type GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilter = Static<
  typeof GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema
>

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkSchema = Type.Object(
  {
    branchId: Type.Optional(
      Type.String({
        description:
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
      }),
    ),
    feedFilters: Type.Optional(
      Type.Array(GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema, {
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      }),
    ),
    feedLabel: Type.Optional(
      Type.String({
        description:
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
      }),
    ),
    merchantCenterAccountId: Type.Optional(
      Type.String({
        description:
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        readOnly: true,
      }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'Output only. Google Cloud project ID.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. Represents the state of the link.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaMerchantCenterAccountLink',
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  },
)

export type GoogleCloudRetailV2betaMerchantCenterAccountLink = Static<
  typeof GoogleCloudRetailV2betaMerchantCenterAccountLinkSchema
>

export const GoogleCloudRetailV2betaModelServingConfigListSchema = Type.Object(
  {
    servingConfigIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaModelServingConfigList',
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  },
)

export type GoogleCloudRetailV2betaModelServingConfigList = Static<
  typeof GoogleCloudRetailV2betaModelServingConfigListSchema
>

export const GoogleCloudRetailV2betaModelSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      }),
    ),
    dataState: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_STATE_UNSPECIFIED'),
          Type.Literal('DATA_OK'),
          Type.Literal('DATA_ERROR'),
        ],
        {
          description:
            'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
          readOnly: true,
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      }),
    ),
    filteringOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_DISABLED'),
          Type.Literal('RECOMMENDATIONS_FILTERING_ENABLED'),
        ],
        {
          description:
            'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
        },
      ),
    ),
    lastTuneTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      }),
    ),
    optimizationObjective: Type.Optional(
      Type.String({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    periodicTuningState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERIODIC_TUNING_STATE_UNSPECIFIED'),
          Type.Literal('PERIODIC_TUNING_DISABLED'),
          Type.Literal('ALL_TUNING_DISABLED'),
          Type.Literal('PERIODIC_TUNING_ENABLED'),
        ],
        {
          description:
            'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
        },
      ),
    ),
    servingConfigLists: Type.Optional(
      Type.Array(GoogleCloudRetailV2betaModelServingConfigListSchema, {
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      }),
    ),
    servingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SERVING_STATE_UNSPECIFIED'),
          Type.Literal('INACTIVE'),
          Type.Literal('ACTIVE'),
          Type.Literal('TUNED'),
        ],
        {
          description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
          readOnly: true,
        },
      ),
    ),
    trainingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAINING_STATE_UNSPECIFIED'),
          Type.Literal('PAUSED'),
          Type.Literal('TRAINING'),
        ],
        {
          description:
            'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
        },
      ),
    ),
    tuningOperation: Type.Optional(
      Type.String({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaModel',
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  },
)

export type GoogleCloudRetailV2betaModel = Static<typeof GoogleCloudRetailV2betaModelSchema>

export const GoogleCloudRetailV2betaPurgeMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaPurgeMetadata',
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudRetailV2betaPurgeMetadata = Static<
  typeof GoogleCloudRetailV2betaPurgeMetadataSchema
>

export const GoogleCloudRetailV2betaPurgeUserEventsResponseSchema = Type.Object(
  {
    purgedEventsCount: Type.Optional(
      Type.String({
        description: 'The total count of events purged as a result of the operation.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaPurgeUserEventsResponse',
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  },
)

export type GoogleCloudRetailV2betaPurgeUserEventsResponse = Static<
  typeof GoogleCloudRetailV2betaPurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaRejoinUserEventsMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaRejoinUserEventsMetadata',
    description: 'Metadata for `RejoinUserEvents` method.',
  },
)

export type GoogleCloudRetailV2betaRejoinUserEventsMetadata = Static<
  typeof GoogleCloudRetailV2betaRejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2betaRejoinUserEventsResponseSchema = Type.Object(
  {
    rejoinedUserEventsCount: Type.Optional(
      Type.String({
        description: 'Number of user events that were joined with latest product catalog.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaRejoinUserEventsResponse',
    description: 'Response message for `RejoinUserEvents` method.',
  },
)

export type GoogleCloudRetailV2betaRejoinUserEventsResponse = Static<
  typeof GoogleCloudRetailV2betaRejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadata',
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadata = Static<
  typeof GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponse',
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  },
)

export type GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponse = Static<
  typeof GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2betaRemoveLocalInventoriesMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaRemoveLocalInventoriesMetadata',
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  },
)

export type GoogleCloudRetailV2betaRemoveLocalInventoriesMetadata = Static<
  typeof GoogleCloudRetailV2betaRemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2betaRemoveLocalInventoriesResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaRemoveLocalInventoriesResponse',
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  },
)

export type GoogleCloudRetailV2betaRemoveLocalInventoriesResponse = Static<
  typeof GoogleCloudRetailV2betaRemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2betaSetInventoryMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaSetInventoryMetadata',
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  },
)

export type GoogleCloudRetailV2betaSetInventoryMetadata = Static<
  typeof GoogleCloudRetailV2betaSetInventoryMetadataSchema
>

export const GoogleCloudRetailV2betaSetInventoryResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaSetInventoryResponse',
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  },
)

export type GoogleCloudRetailV2betaSetInventoryResponse = Static<
  typeof GoogleCloudRetailV2betaSetInventoryResponseSchema
>

export const GoogleCloudRetailV2betaTuneModelMetadataSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRetailV2betaTuneModelMetadata',
    description: 'Metadata associated with a tune operation.',
  },
)

export type GoogleCloudRetailV2betaTuneModelMetadata = Static<
  typeof GoogleCloudRetailV2betaTuneModelMetadataSchema
>

export const GoogleCloudRetailV2betaTuneModelResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRetailV2betaTuneModelResponse',
    description: 'Response associated with a tune operation.',
  },
)

export type GoogleCloudRetailV2betaTuneModelResponse = Static<
  typeof GoogleCloudRetailV2betaTuneModelResponseSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
