import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleApiHttpBodySchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The HTTP request/response body as raw binary.' })
      .exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })

export type GoogleApiHttpBody = z.infer<typeof GoogleApiHttpBodySchema>

export const GoogleCloudRetailLoggingHttpRequestContextSchema = z
  .object({
    responseStatusCode: z
      .int32()
      .meta({ description: 'The HTTP response status code for the request.' })
      .exactOptional(),
  })
  .meta({ description: 'HTTP request data that is related to a reported error.' })

export type GoogleCloudRetailLoggingHttpRequestContext = z.infer<
  typeof GoogleCloudRetailLoggingHttpRequestContextSchema
>

export const GoogleCloudRetailLoggingSourceLocationSchema = z
  .object({
    functionName: z
      .string()
      .meta({
        description:
          'Human-readable name of a function or method. For example, "google.cloud.retail.v2.UserEventService.ImportUserEvents".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates a location in the source code of the service for which errors are reported.',
  })

export type GoogleCloudRetailLoggingSourceLocation = z.infer<
  typeof GoogleCloudRetailLoggingSourceLocationSchema
>

export const GoogleCloudRetailLoggingErrorContextSchema = z
  .object({
    httpRequest: GoogleCloudRetailLoggingHttpRequestContextSchema.meta({
      description: 'The HTTP request which was processed when the error was triggered.',
    }).exactOptional(),
    reportLocation: GoogleCloudRetailLoggingSourceLocationSchema.meta({
      description:
        'The location in the source code where the decision was made to report the error, usually the place where it was logged.',
    }).exactOptional(),
  })
  .meta({ description: 'A description of the context in which an error occurred.' })

export type GoogleCloudRetailLoggingErrorContext = z.infer<
  typeof GoogleCloudRetailLoggingErrorContextSchema
>

export const GoogleCloudRetailLoggingImportErrorContextSchema = z
  .object({
    catalogItem: z
      .string()
      .meta({
        description: 'The detailed content which caused the error on importing a catalog item.',
      })
      .exactOptional(),
    gcsPath: z
      .string()
      .meta({
        description:
          'Cloud Storage file path of the import source. Can be set for batch operation error.',
      })
      .exactOptional(),
    lineNumber: z
      .string()
      .meta({
        description:
          'Line number of the content in file. Should be empty for permission or batch operation error.',
      })
      .exactOptional(),
    operationName: z
      .string()
      .meta({ description: 'The operation resource name of the LRO.' })
      .exactOptional(),
    product: z
      .string()
      .meta({ description: 'The detailed content which caused the error on importing a product.' })
      .exactOptional(),
    userEvent: z
      .string()
      .meta({
        description: 'The detailed content which caused the error on importing a user event.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The error payload that is populated on LRO import APIs, including "google.cloud.retail.v2.ProductService.ImportProducts" and "google.cloud.retail.v2.EventService.ImportUserEvents".',
  })

export type GoogleCloudRetailLoggingImportErrorContext = z.infer<
  typeof GoogleCloudRetailLoggingImportErrorContextSchema
>

export const GoogleCloudRetailLoggingServiceContextSchema = z
  .object({
    service: z
      .string()
      .meta({ description: 'An identifier of the service. For example, "retail.googleapis.com".' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a running service that sends errors.' })

export type GoogleCloudRetailLoggingServiceContext = z.infer<
  typeof GoogleCloudRetailLoggingServiceContextSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudRetailLoggingErrorLogSchema = z
  .object({
    context: GoogleCloudRetailLoggingErrorContextSchema.meta({
      description: 'A description of the context in which the error occurred.',
    }).exactOptional(),
    importPayload: GoogleCloudRetailLoggingImportErrorContextSchema.meta({
      description: 'The error payload that is populated on LRO import APIs.',
    }).exactOptional(),
    message: z.string().meta({ description: 'A message describing the error.' }).exactOptional(),
    requestPayload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The API request payload, represented as a protocol buffer. Most API request types are supported. For example: "type.googleapis.com/google.cloud.retail.v2.ProductService.CreateProductRequest" "type.googleapis.com/google.cloud.retail.v2.UserEventService.WriteUserEventRequest"',
      })
      .exactOptional(),
    responsePayload: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported and no PII is included: "google.cloud.retail.v2.PredictionService.Predict" "google.cloud.retail.v2.UserEventService.WriteUserEvent" "google.cloud.retail.v2.UserEventService.CollectUserEvent"',
      })
      .exactOptional(),
    serviceContext: GoogleCloudRetailLoggingServiceContextSchema.meta({
      description: 'The service context in which this error has occurred.',
    }).exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description: 'The RPC status associated with the error log.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An error log which is reported to the Error Reporting system. This proto a superset of google.devtools.clouderrorreporting.v1beta1.ReportedErrorEvent.',
  })

export type GoogleCloudRetailLoggingErrorLog = z.infer<
  typeof GoogleCloudRetailLoggingErrorLogSchema
>

export const GoogleCloudRetailV2AddFulfillmentPlacesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2AddFulfillmentPlacesMetadata = z.infer<
  typeof GoogleCloudRetailV2AddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2AddFulfillmentPlacesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2AddFulfillmentPlacesResponse = z.infer<
  typeof GoogleCloudRetailV2AddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2AddLocalInventoriesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  })

export type GoogleCloudRetailV2AddLocalInventoriesMetadata = z.infer<
  typeof GoogleCloudRetailV2AddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2AddLocalInventoriesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  })

export type GoogleCloudRetailV2AddLocalInventoriesResponse = z.infer<
  typeof GoogleCloudRetailV2AddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2CreateModelMetadataSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a create operation.' })

export type GoogleCloudRetailV2CreateModelMetadata = z.infer<
  typeof GoogleCloudRetailV2CreateModelMetadataSchema
>

export const GoogleCloudRetailV2ImportCompletionDataResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  })

export type GoogleCloudRetailV2ImportCompletionDataResponse = z.infer<
  typeof GoogleCloudRetailV2ImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2ImportErrorsConfigSchema = z
  .object({
    gcsPrefix: z
      .string()
      .meta({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of destination for Import related errors.' })

export type GoogleCloudRetailV2ImportErrorsConfig = z.infer<
  typeof GoogleCloudRetailV2ImportErrorsConfigSchema
>

export const GoogleCloudRetailV2ImportMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    failureCount: z
      .string()
      .meta({ description: 'Count of entries that encountered errors while processing.' })
      .exactOptional(),
    notificationPubsubTopic: z
      .string()
      .meta({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Deprecated. This field is never set.' })
      .exactOptional(),
    successCount: z
      .string()
      .meta({ description: 'Count of entries that were processed successfully.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2ImportMetadata = z.infer<
  typeof GoogleCloudRetailV2ImportMetadataSchema
>

export const GoogleCloudRetailV2ImportProductsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2ImportErrorsConfigSchema.meta({
      description: 'Echoes the destination for the complete errors in the request if set.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2ImportProductsResponse = z.infer<
  typeof GoogleCloudRetailV2ImportProductsResponseSchema
>

export const GoogleCloudRetailV2UserEventImportSummarySchema = z
  .object({
    joinedEventsCount: z
      .string()
      .meta({
        description: 'Count of user events imported with complete existing catalog information.',
      })
      .exactOptional(),
    unjoinedEventsCount: z
      .string()
      .meta({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  })

export type GoogleCloudRetailV2UserEventImportSummary = z.infer<
  typeof GoogleCloudRetailV2UserEventImportSummarySchema
>

export const GoogleCloudRetailV2ImportUserEventsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2ImportErrorsConfigSchema.meta({
      description:
        'Echoes the destination for the complete errors if this field was set in the request.',
    }).exactOptional(),
    importSummary: GoogleCloudRetailV2UserEventImportSummarySchema.meta({
      description: 'Aggregated statistics of user event import status.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2ImportUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2ImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2ModelServingConfigListSchema = z
  .object({
    servingConfigIds: z
      .array(z.string())
      .meta({
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  })

export type GoogleCloudRetailV2ModelServingConfigList = z.infer<
  typeof GoogleCloudRetailV2ModelServingConfigListSchema
>

export const GoogleCloudRetailV2ModelSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      })
      .exactOptional(),
    dataState: z
      .enum(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR'])
      .meta({
        description:
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      })
      .exactOptional(),
    filteringOption: z
      .enum([
        'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
        'RECOMMENDATIONS_FILTERING_DISABLED',
        'RECOMMENDATIONS_FILTERING_ENABLED',
      ])
      .meta({
        description:
          'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
      })
      .exactOptional(),
    lastTuneTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      })
      .exactOptional(),
    optimizationObjective: z
      .string()
      .meta({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      })
      .exactOptional(),
    periodicTuningState: z
      .enum([
        'PERIODIC_TUNING_STATE_UNSPECIFIED',
        'PERIODIC_TUNING_DISABLED',
        'ALL_TUNING_DISABLED',
        'PERIODIC_TUNING_ENABLED',
      ])
      .meta({
        description:
          'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
      })
      .exactOptional(),
    servingConfigLists: z
      .array(GoogleCloudRetailV2ModelServingConfigListSchema)
      .meta({
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      })
      .exactOptional(),
    servingState: z
      .enum(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED'])
      .meta({
        description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
        readOnly: true,
      })
      .exactOptional(),
    trainingState: z
      .enum(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING'])
      .meta({
        description:
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
      })
      .exactOptional(),
    tuningOperation: z
      .string()
      .meta({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  })

export type GoogleCloudRetailV2Model = z.infer<typeof GoogleCloudRetailV2ModelSchema>

export const GoogleCloudRetailV2PurgeMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2PurgeMetadata = z.infer<
  typeof GoogleCloudRetailV2PurgeMetadataSchema
>

export const GoogleCloudRetailV2PurgeUserEventsResponseSchema = z
  .object({
    purgedEventsCount: z
      .string()
      .meta({ description: 'The total count of events purged as a result of the operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  })

export type GoogleCloudRetailV2PurgeUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2PurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2RejoinUserEventsMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for `RejoinUserEvents` method.' })

export type GoogleCloudRetailV2RejoinUserEventsMetadata = z.infer<
  typeof GoogleCloudRetailV2RejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2RejoinUserEventsResponseSchema = z
  .object({
    rejoinedUserEventsCount: z
      .string()
      .meta({ description: 'Number of user events that were joined with latest product catalog.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `RejoinUserEvents` method.' })

export type GoogleCloudRetailV2RejoinUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2RejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2RemoveFulfillmentPlacesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2RemoveFulfillmentPlacesMetadata = z.infer<
  typeof GoogleCloudRetailV2RemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2RemoveFulfillmentPlacesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2RemoveFulfillmentPlacesResponse = z.infer<
  typeof GoogleCloudRetailV2RemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2RemoveLocalInventoriesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  })

export type GoogleCloudRetailV2RemoveLocalInventoriesMetadata = z.infer<
  typeof GoogleCloudRetailV2RemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2RemoveLocalInventoriesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  })

export type GoogleCloudRetailV2RemoveLocalInventoriesResponse = z.infer<
  typeof GoogleCloudRetailV2RemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2SetInventoryMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  })

export type GoogleCloudRetailV2SetInventoryMetadata = z.infer<
  typeof GoogleCloudRetailV2SetInventoryMetadataSchema
>

export const GoogleCloudRetailV2SetInventoryResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  })

export type GoogleCloudRetailV2SetInventoryResponse = z.infer<
  typeof GoogleCloudRetailV2SetInventoryResponseSchema
>

export const GoogleCloudRetailV2TuneModelMetadataSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a tune operation.' })

export type GoogleCloudRetailV2TuneModelMetadata = z.infer<
  typeof GoogleCloudRetailV2TuneModelMetadataSchema
>

export const GoogleCloudRetailV2TuneModelResponseSchema = z
  .object({})
  .meta({ description: 'Response associated with a tune operation.' })

export type GoogleCloudRetailV2TuneModelResponse = z.infer<
  typeof GoogleCloudRetailV2TuneModelResponseSchema
>

export const GoogleCloudRetailV2alphaCatalogAttributeSchema = z
  .object({
    dynamicFacetableOption: z
      .enum([
        'DYNAMIC_FACETABLE_OPTION_UNSPECIFIED',
        'DYNAMIC_FACETABLE_ENABLED',
        'DYNAMIC_FACETABLE_DISABLED',
      ])
      .meta({
        description:
          'If DYNAMIC_FACETABLE_ENABLED, attribute values are available for dynamic facet. Could only be DYNAMIC_FACETABLE_DISABLED if CatalogAttribute.indexable_option is INDEXABLE_DISABLED. Otherwise, an INVALID_ARGUMENT error is returned. Must be specified, otherwise throws INVALID_FORMAT error.',
      })
      .exactOptional(),
    exactSearchableOption: z
      .enum([
        'EXACT_SEARCHABLE_OPTION_UNSPECIFIED',
        'EXACT_SEARCHABLE_ENABLED',
        'EXACT_SEARCHABLE_DISABLED',
      ])
      .meta({
        description:
          'If EXACT_SEARCHABLE_ENABLED, attribute values will be exact searchable. This property only applies to textual custom attributes and requires indexable set to enabled to enable exact-searchable. If unset, the server behavior defaults to EXACT_SEARCHABLE_DISABLED.',
      })
      .exactOptional(),
    inUse: z
      .boolean()
      .meta({
        description:
          'Output only. Indicates whether this attribute has been used by any products. `True` if at least one Product is using this attribute in Product.attributes. Otherwise, this field is `False`. CatalogAttribute can be pre-loaded by using CatalogService.AddCatalogAttribute, CatalogService.ImportCatalogAttributes, or CatalogService.UpdateAttributesConfig APIs. This field is `False` for pre-loaded CatalogAttributes. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request. After catalog changes, it takes about 10 minutes for this field to update.',
        readOnly: true,
      })
      .exactOptional(),
    indexableOption: z
      .enum(['INDEXABLE_OPTION_UNSPECIFIED', 'INDEXABLE_ENABLED', 'INDEXABLE_DISABLED'])
      .meta({
        description:
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if INDEXABLE_ENABLED attribute values are indexed so that it can be filtered, faceted, or boosted in SearchService.Search. Must be specified, otherwise throws INVALID_FORMAT error.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Required. Attribute name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. To be indexable, the attribute name can contain only alpha-numeric characters and underscores. For example, an attribute named `attributes.abc_xyz` can be indexed, but an attribute named `attributes.abc-xyz` cannot be indexed. If the attribute key starts with `attributes.`, then the attribute is a custom attribute. Attributes such as `brands`, `patterns`, and `title` are built-in and called system attributes.',
      })
      .exactOptional(),
    recommendationsFilteringOption: z
      .enum([
        'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
        'RECOMMENDATIONS_FILTERING_DISABLED',
        'RECOMMENDATIONS_FILTERING_ENABLED',
      ])
      .meta({
        description:
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if RECOMMENDATIONS_FILTERING_ENABLED, attribute values are filterable for recommendations. This option works for categorical features only, does not work for numerical features, inventory filtering.',
      })
      .exactOptional(),
    retrievableOption: z
      .enum(['RETRIEVABLE_OPTION_UNSPECIFIED', 'RETRIEVABLE_ENABLED', 'RETRIEVABLE_DISABLED'])
      .meta({
        description:
          'If RETRIEVABLE_ENABLED, attribute values are retrievable in the search results. If unset, the server behavior defaults to RETRIEVABLE_DISABLED.',
      })
      .exactOptional(),
    searchableOption: z
      .enum(['SEARCHABLE_OPTION_UNSPECIFIED', 'SEARCHABLE_ENABLED', 'SEARCHABLE_DISABLED'])
      .meta({
        description:
          'When AttributesConfig.attribute_config_level is CATALOG_LEVEL_ATTRIBUTE_CONFIG, if SEARCHABLE_ENABLED, attribute values are searchable by text queries in SearchService.Search. If SEARCHABLE_ENABLED but attribute type is numerical, attribute values will not be searchable by text queries in SearchService.Search, as there are no text values associated to numerical attributes. Must be specified, otherwise throws INVALID_FORMAT error.',
      })
      .exactOptional(),
    type: z
      .enum(['UNKNOWN', 'TEXTUAL', 'NUMERICAL'])
      .meta({
        description:
          'Output only. The type of this attribute. This is derived from the attribute in Product.attributes.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Catalog level attribute config for an attribute. For example, if customers want to enable/disable facet for a specific attribute.',
  })

export type GoogleCloudRetailV2alphaCatalogAttribute = z.infer<
  typeof GoogleCloudRetailV2alphaCatalogAttributeSchema
>

export const GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema = z
  .object({
    catalogAttribute: GoogleCloudRetailV2alphaCatalogAttributeSchema.meta({
      description: 'Required. The CatalogAttribute to add.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for CatalogService.AddCatalogAttribute method.' })

export type GoogleCloudRetailV2alphaAddCatalogAttributeRequest = z.infer<
  typeof GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaAddControlRequestSchema = z
  .object({
    controlId: z
      .string()
      .meta({
        description:
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config - if id is not found a NOT_FOUND error is returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for AddControl method.' })

export type GoogleCloudRetailV2alphaAddControlRequest = z.infer<
  typeof GoogleCloudRetailV2alphaAddControlRequestSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema = z
  .object({
    addTime: z
      .string()
      .meta({
        description:
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
      })
      .exactOptional(),
    allowMissing: z
      .boolean()
      .meta({
        description:
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      })
      .exactOptional(),
    placeIds: z
      .array(z.string())
      .meta({
        description:
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery" to be added for this type. Duplicate IDs will be automatically ignored. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned. If the total number of place IDs exceeds 2000 for this type after adding, then the update will be rejected.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ProductService.AddFulfillmentPlaces method.' })

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesRequest = z.infer<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema
>

export const GoogleCloudRetailV2alphaAddFulfillmentPlacesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2alphaAddFulfillmentPlacesResponse = z.infer<
  typeof GoogleCloudRetailV2alphaAddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  })

export type GoogleCloudRetailV2alphaAddLocalInventoriesMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2alphaCustomAttributeSchema = z
  .object({
    indexable: z
      .boolean()
      .meta({
        description:
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are indexed, so that they can be filtered, faceted or boosted in SearchService.Search. This field is ignored in a UserEvent. See SearchRequest.filter, SearchRequest.facet_specs and SearchRequest.boost_spec for more details.",
      })
      .exactOptional(),
    numbers: z
      .array(z.number())
      .meta({
        description:
          'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    searchable: z
      .boolean()
      .meta({
        description:
          "This field is normally ignored unless AttributesConfig.attribute_config_level of the Catalog is set to the deprecated 'PRODUCT_LEVEL_ATTRIBUTE_CONFIG' mode. For information about product-level attribute configuration, see [Configuration modes](https://cloud.google.com/retail/docs/attribute-config#config-modes). If true, custom attribute values are searchable by text queries in SearchService.Search. This field is ignored in a UserEvent. Only set if type text is set. Otherwise, a INVALID_ARGUMENT error is returned.",
      })
      .exactOptional(),
    text: z
      .array(z.string())
      .meta({
        description:
          'The textual values of this custom attribute. For example, `["yellow", "green"]` when the key is "color". Empty string is not allowed. Otherwise, an INVALID_ARGUMENT error is returned. Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A custom attribute that is not explicitly modeled in Product.' })

export type GoogleCloudRetailV2alphaCustomAttribute = z.infer<
  typeof GoogleCloudRetailV2alphaCustomAttributeSchema
>

export const GoogleCloudRetailV2alphaIntervalSchema = z
  .object({
    exclusiveMaximum: z.number().meta({ description: 'Exclusive upper bound.' }).exactOptional(),
    exclusiveMinimum: z.number().meta({ description: 'Exclusive lower bound.' }).exactOptional(),
    maximum: z.number().meta({ description: 'Inclusive upper bound.' }).exactOptional(),
    minimum: z.number().meta({ description: 'Inclusive lower bound.' }).exactOptional(),
  })
  .meta({ description: 'A floating point interval.' })

export type GoogleCloudRetailV2alphaInterval = z.infer<
  typeof GoogleCloudRetailV2alphaIntervalSchema
>

export const GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema = z
  .object({
    originalPrice: GoogleCloudRetailV2alphaIntervalSchema.meta({
      description:
        'The inclusive Product.pricing_info.original_price internal of all variant Product having the same Product.primary_product_id.',
    }).exactOptional(),
    price: GoogleCloudRetailV2alphaIntervalSchema.meta({
      description:
        'The inclusive Product.pricing_info.price interval of all variant Product having the same Product.primary_product_id.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The price range of all variant Product having the same Product.primary_product_id.',
  })

export type GoogleCloudRetailV2alphaPriceInfoPriceRange = z.infer<
  typeof GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema
>

export const GoogleCloudRetailV2alphaPriceInfoSchema = z
  .object({
    cost: z
      .float32()
      .meta({
        description:
          'The costs associated with the sale of a particular product. Used for gross profit reporting. * Profit = price - cost Google Merchant Center property [cost_of_goods_sold](https://support.google.com/merchants/answer/9017895).',
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          'The 3-letter currency code defined in [ISO 4217](https://www.iso.org/iso-4217-currency-codes.html). If this field is an unrecognizable currency code, an INVALID_ARGUMENT error is returned. The Product.Type.VARIANT Products with the same Product.primary_product_id must share the same currency_code. Otherwise, a FAILED_PRECONDITION error is returned.',
      })
      .exactOptional(),
    originalPrice: z
      .float32()
      .meta({
        description:
          'Price of the product without any discount. If zero, by default set to be the price. If set, original_price should be greater than or equal to price, otherwise an INVALID_ARGUMENT error is thrown.',
      })
      .exactOptional(),
    price: z
      .float32()
      .meta({
        description:
          'Price of the product. Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371). Schema.org property [Offer.price](https://schema.org/price).',
      })
      .exactOptional(),
    priceEffectiveTime: z
      .string()
      .meta({
        description:
          'The timestamp when the price starts to be effective. This can be set as a future timestamp, and the price is only used for search after price_effective_time. If so, the original_price must be set and original_price is used before price_effective_time. Do not set if price is always effective because it will cause additional latency during search.',
      })
      .exactOptional(),
    priceExpireTime: z
      .string()
      .meta({
        description:
          'The timestamp when the price stops to be effective. The price is used for search before price_expire_time. If this field is set, the original_price must be set and original_price is used after price_expire_time. Do not set if price is always effective because it will cause additional latency during search.',
      })
      .exactOptional(),
    priceRange: GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema.meta({
      description:
        'Output only. The price range of all the child Product.Type.VARIANT Products grouped together on the Product.Type.PRIMARY Product. Only populated for Product.Type.PRIMARY Products. Note: This field is OUTPUT_ONLY for ProductService.GetProduct. Do not set this field in API requests.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The price information of a Product.' })

export type GoogleCloudRetailV2alphaPriceInfo = z.infer<
  typeof GoogleCloudRetailV2alphaPriceInfoSchema
>

export const GoogleCloudRetailV2alphaLocalInventorySchema = z
  .object({
    attributes: z
      .record(z.string(), GoogleCloudRetailV2alphaCustomAttributeSchema)
      .meta({
        description:
          'Additional local inventory attributes, for example, store name, promotion tags, etc. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * At most 30 attributes are allowed. * The key must be a UTF-8 encoded string with a length limit of 32 characters. * The key must match the pattern: `a-zA-Z0-9*`. For example, key0LikeThis or KEY_1_LIKE_THIS. * The attribute values must be of the same type (text or number). * Only 1 value is allowed for each attribute. * For text values, the length limit is 256 UTF-8 characters. * The attribute does not support search. The `searchable` field should be unset or set to false. * The max summed total bytes of custom attribute keys and values per product is 5MiB.',
      })
      .exactOptional(),
    fulfillmentTypes: z
      .array(z.string())
      .meta({
        description:
          'Input only. Supported fulfillment types. Valid fulfillment type values include commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. All the elements must be distinct. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    placeId: z
      .string()
      .meta({ description: 'The place ID for the current set of inventory information.' })
      .exactOptional(),
    priceInfo: GoogleCloudRetailV2alphaPriceInfoSchema.meta({
      description:
        'Product price and cost information. Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371).',
    }).exactOptional(),
  })
  .meta({
    description: 'The inventory information at a place (e.g. a store) identified by a place ID.',
  })

export type GoogleCloudRetailV2alphaLocalInventory = z.infer<
  typeof GoogleCloudRetailV2alphaLocalInventorySchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema = z
  .object({
    addMask: z
      .string()
      .meta({
        description:
          'Indicates which inventory fields in the provided list of LocalInventory to update. The field is updated to the provided value. If a field is set while the place does not have a previous local inventory, the local inventory at that store is created. If a field is set while the value of that field is not provided, the original field value, if it exists, is deleted. If the mask is not set or set with empty paths, all inventory fields will be updated. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
      })
      .exactOptional(),
    addTime: z
      .string()
      .meta({
        description:
          'The time when the inventory updates are issued. Used to prevent out-of-order updates on local inventory fields. If not provided, the internal system time will be used.',
      })
      .exactOptional(),
    allowMissing: z
      .boolean()
      .meta({
        description:
          'If set to true, and the Product is not found, the local inventory will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      })
      .exactOptional(),
    localInventories: z
      .array(GoogleCloudRetailV2alphaLocalInventorySchema)
      .meta({
        description:
          'Required. A list of inventory information at difference places. Each place is identified by its place ID. At most 3000 inventories are allowed per request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ProductService.AddLocalInventories method.' })

export type GoogleCloudRetailV2alphaAddLocalInventoriesRequest = z.infer<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema
>

export const GoogleCloudRetailV2alphaAddLocalInventoriesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  })

export type GoogleCloudRetailV2alphaAddLocalInventoriesResponse = z.infer<
  typeof GoogleCloudRetailV2alphaAddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2alphaAttributesConfigSchema = z
  .object({
    attributeConfigLevel: z
      .enum([
        'ATTRIBUTE_CONFIG_LEVEL_UNSPECIFIED',
        'PRODUCT_LEVEL_ATTRIBUTE_CONFIG',
        'CATALOG_LEVEL_ATTRIBUTE_CONFIG',
      ])
      .meta({
        description: 'Output only. The AttributeConfigLevel used for this catalog.',
        readOnly: true,
      })
      .exactOptional(),
    catalogAttributes: z
      .record(z.string(), GoogleCloudRetailV2alphaCatalogAttributeSchema)
      .meta({
        description:
          "Enable attribute(s) config at catalog level. For example, indexable, dynamic_facetable, or searchable for each attribute. The key is catalog attribute's name. For example: `color`, `brands`, `attributes.custom_attribute`, such as `attributes.xyz`. The maximum number of catalog attributes allowed in a request is 1000.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Immutable. The fully qualified resource name of the attribute config. Format: `projects/*/locations/*/catalogs/*/attributesConfig`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Catalog level attribute config.' })

export type GoogleCloudRetailV2alphaAttributesConfig = z.infer<
  typeof GoogleCloudRetailV2alphaAttributesConfigSchema
>

export const GoogleCloudRetailV2alphaAudienceSchema = z
  .object({
    ageGroups: z
      .array(z.string())
      .meta({
        description:
          'The age groups of the audience. Strongly encouraged to use the standard values: "newborn" (up to 3 months old), "infant" (3–12 months old), "toddler" (1–5 years old), "kids" (5–13 years old), "adult" (typically teens or older). At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [age_group](https://support.google.com/merchants/answer/6324463). Schema.org property [Product.audience.suggestedMinAge](https://schema.org/suggestedMinAge) and [Product.audience.suggestedMaxAge](https://schema.org/suggestedMaxAge).',
      })
      .exactOptional(),
    genders: z
      .array(z.string())
      .meta({
        description:
          'The genders of the audience. Strongly encouraged to use the standard values: "male", "female", "unisex". At most 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [gender](https://support.google.com/merchants/answer/6324479). Schema.org property [Product.audience.suggestedGender](https://schema.org/suggestedGender).',
      })
      .exactOptional(),
  })
  .meta({ description: "An intended audience of the Product for whom it's sold." })

export type GoogleCloudRetailV2alphaAudience = z.infer<
  typeof GoogleCloudRetailV2alphaAudienceSchema
>

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema = z
  .object({
    attributeKeys: z
      .array(z.string())
      .meta({
        description:
          'Required. The attribute name keys of the CatalogAttributes to delete. A maximum of 1000 catalog attributes can be deleted in a batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for CatalogService.BatchRemoveCatalogAttributes method.' })

export type GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequest = z.infer<
  typeof GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema
>

export const GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema = z
  .object({
    deletedCatalogAttributes: z
      .array(z.string())
      .meta({
        description:
          'Catalog attributes that were deleted. Only pre-loaded catalog attributes that are neither in use by products nor predefined can be deleted.',
      })
      .exactOptional(),
    resetCatalogAttributes: z
      .array(z.string())
      .meta({
        description:
          'Catalog attributes that were reset. Catalog attributes that are either in use by products or are predefined attributes cannot be deleted; however, their configuration properties will reset to default values upon removal request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response of the CatalogService.BatchRemoveCatalogAttributes.' })

export type GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponse = z.infer<
  typeof GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema
>

export const GoogleCloudRetailV2alphaBigQueryOutputResultSchema = z
  .object({
    datasetId: z.string().meta({ description: 'The ID of a BigQuery Dataset.' }).exactOptional(),
    tableId: z.string().meta({ description: 'The ID of a BigQuery Table.' }).exactOptional(),
  })
  .meta({ description: 'A BigQuery output result.' })

export type GoogleCloudRetailV2alphaBigQueryOutputResult = z.infer<
  typeof GoogleCloudRetailV2alphaBigQueryOutputResultSchema
>

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const GoogleCloudRetailV2alphaBigQuerySourceSchema = z
  .object({
    dataSchema: z
      .string()
      .meta({
        description:
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: The schema is available here: https://support.google.com/analytics/answer/3437719. * `user_event_ga4`: The schema is available here: https://support.google.com/analytics/answer/7029846. Supported values for autocomplete imports: * `suggestions` (default): One JSON completion suggestion per line. * `denylist`: One JSON deny suggestion per line. * `allowlist`: One JSON allow suggestion per line.',
      })
      .exactOptional(),
    datasetId: z
      .string()
      .meta({
        description:
          'Required. The BigQuery data set to copy the data from with a length limit of 1,024 characters.',
      })
      .exactOptional(),
    gcsStagingDir: z
      .string()
      .meta({
        description:
          'Intermediate Cloud Storage directory used for the import with a length limit of 2,000 characters. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
      })
      .exactOptional(),
    partitionDate: GoogleTypeDateSchema.meta({
      description:
        "BigQuery time partitioned table's _PARTITIONDATE in YYYY-MM-DD format. Only supported in ImportProductsRequest.",
    }).exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'The project ID (can be project # or ID) that the BigQuery source is in with a length limit of 128 characters. If not specified, inherits the project ID from the parent request.',
      })
      .exactOptional(),
    tableId: z
      .string()
      .meta({
        description:
          'Required. The BigQuery table to copy the data from with a length limit of 1,024 characters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'BigQuery source import data from.' })

export type GoogleCloudRetailV2alphaBigQuerySource = z.infer<
  typeof GoogleCloudRetailV2alphaBigQuerySourceSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema = z
  .object({
    primaryFeedId: z
      .string()
      .meta({ description: 'Merchant Center primary feed ID.' })
      .exactOptional(),
    primaryFeedName: z
      .string()
      .meta({
        description:
          'Merchant Center primary feed name. The name is used for the display purposes only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Merchant Center Feed filter criterion.' })

export type GoogleCloudRetailV2alphaMerchantCenterFeedFilter = z.infer<
  typeof GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterLinkSchema = z
  .object({
    branchId: z
      .string()
      .meta({
        description:
          "The branch ID (e.g. 0/1/2) within this catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch ID can only have one linked merchant center account ID.",
      })
      .exactOptional(),
    destinations: z
      .array(z.string())
      .meta({
        description:
          'String representing the destination to import for, all if left empty. List of possible values is given in [Included destination](https://support.google.com/merchants/answer/7501026). List of allowed string values: "Shopping_ads", "Buy_on_google_listings", "Display_ads", "Local_inventory _ads", "Free_listings", "Free_local_listings" NOTE: The string values are case sensitive.',
      })
      .exactOptional(),
    feeds: z
      .array(GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema)
      .meta({
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty no language filtering will be performed. Example value: `en`.',
      })
      .exactOptional(),
    merchantCenterAccountId: z
      .string()
      .meta({
        description:
          'Required. The linked [Merchant center account ID](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Region code of offers to accept. 2-letter Uppercase ISO 3166-1 alpha-2 code. List of values can be found [here](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry) under the `region` tag. If left blank no region filtering will be performed. Example value: `US`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  })

export type GoogleCloudRetailV2alphaMerchantCenterLink = z.infer<
  typeof GoogleCloudRetailV2alphaMerchantCenterLinkSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema = z
  .object({
    links: z
      .array(GoogleCloudRetailV2alphaMerchantCenterLinkSchema)
      .meta({ description: 'Links between Merchant Center accounts and branches.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures Merchant Center linking. Links contained in the config will be used to sync data from a Merchant Center account to a Cloud Retail branch.',
  })

export type GoogleCloudRetailV2alphaMerchantCenterLinkingConfig = z.infer<
  typeof GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema
>

export const GoogleCloudRetailV2alphaProductLevelConfigSchema = z
  .object({
    ingestionProductType: z
      .string()
      .meta({
        description:
          'The type of Products allowed to be ingested into the catalog. Acceptable values are: * `primary` (default): You can ingest Products of all types. When ingesting a Product, its type will default to Product.Type.PRIMARY if unset. * `variant` (incompatible with Retail Search): You can only ingest Product.Type.VARIANT Products. This means Product.primary_product_id cannot be empty. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `variant` and merchant_center_product_id_field is `itemGroupId`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
      })
      .exactOptional(),
    merchantCenterProductIdField: z
      .string()
      .meta({
        description:
          'Which field of [Merchant Center Product](/bigquery-transfer/docs/merchant-center-products-schema) should be imported as Product.id. Acceptable values are: * `offerId` (default): Import `offerId` as the product ID. * `itemGroupId`: Import `itemGroupId` as the product ID. Notice that Retail API will choose one item from the ones with the same `itemGroupId`, and use it to represent the item group. If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. If this field is `itemGroupId` and ingestion_product_type is `variant`, an INVALID_ARGUMENT error is returned. See [Product levels](https://cloud.google.com/retail/docs/catalog#product-levels) for more details.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures what level the product should be uploaded with regards to how users will be send events and how predictions will be made.',
  })

export type GoogleCloudRetailV2alphaProductLevelConfig = z.infer<
  typeof GoogleCloudRetailV2alphaProductLevelConfigSchema
>

export const GoogleCloudRetailV2alphaCatalogSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Required. Immutable. The catalog display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    merchantCenterLinkingConfig: GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema.meta({
      description:
        'The Merchant Center linking configuration. Once a link is added, the data stream from Merchant Center to Cloud Retail will be enabled automatically. The requester must have access to the merchant center account in order to make changes to this field.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Required. Immutable. The fully qualified resource name of the catalog.',
      })
      .exactOptional(),
    productLevelConfig: GoogleCloudRetailV2alphaProductLevelConfigSchema.meta({
      description: 'Required. The product level configuration.',
    }).exactOptional(),
  })
  .meta({ description: 'The catalog configuration.' })

export type GoogleCloudRetailV2alphaCatalog = z.infer<typeof GoogleCloudRetailV2alphaCatalogSchema>

export const GoogleCloudRetailV2alphaColorInfoSchema = z
  .object({
    colorFamilies: z
      .array(z.string())
      .meta({
        description:
          'The standard color families. Strongly recommended to use the following standard color groups: "Red", "Pink", "Orange", "Yellow", "Purple", "Green", "Cyan", "Blue", "Brown", "White", "Gray", "Black" and "Mixed". Normally it is expected to have only 1 color family. May consider using single "Mixed" instead of multiple values. A maximum of 5 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
      })
      .exactOptional(),
    colors: z
      .array(z.string())
      .meta({
        description:
          'The color display names, which may be different from standard color family names, such as the color aliases used in the website frontend. Normally it is expected to have only 1 color. May consider using single "Mixed" instead of multiple values. A maximum of 75 colors are allowed. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The color information of a Product.' })

export type GoogleCloudRetailV2alphaColorInfo = z.infer<
  typeof GoogleCloudRetailV2alphaColorInfoSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema = z
  .object({
    suggestions: z
      .array(z.string())
      .meta({ description: 'The list of suggestions for the attribute.' })
      .exactOptional(),
  })
  .meta({ description: 'Resource that represents attribute results.' })

export type GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResult = z.infer<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema
>

export const GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'Number of items that have this facet value.' })
      .exactOptional(),
    interval: GoogleCloudRetailV2alphaIntervalSchema.meta({
      description: 'Interval value for a facet, such as [10, 20) for facet "price".',
    }).exactOptional(),
    maxValue: z
      .number()
      .meta({
        description:
          'The maximum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
      })
      .exactOptional(),
    minValue: z
      .number()
      .meta({
        description:
          'The minimum value in the FacetValue.interval. Only supported on numerical facets and returned if SearchRequest.FacetSpec.FacetKey.return_min_max is true.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Text value of a facet, such as "Black" for facet "colorFamilies".' })
      .exactOptional(),
  })
  .meta({ description: 'A facet value which contains value names and their count.' })

export type GoogleCloudRetailV2alphaSearchResponseFacetFacetValue = z.infer<
  typeof GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema
>

export const GoogleCloudRetailV2alphaSearchResponseFacetSchema = z
  .object({
    dynamicFacet: z
      .boolean()
      .meta({ description: 'Whether the facet is dynamically generated.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key for this facet. E.g., "colorFamilies" or "price" or "attributes.attr1".',
      })
      .exactOptional(),
    values: z
      .array(GoogleCloudRetailV2alphaSearchResponseFacetFacetValueSchema)
      .meta({ description: 'The facet values for this field.' })
      .exactOptional(),
  })
  .meta({ description: 'A facet result.' })

export type GoogleCloudRetailV2alphaSearchResponseFacet = z.infer<
  typeof GoogleCloudRetailV2alphaSearchResponseFacetSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema = z
  .object({
    attributes: z
      .record(z.string(), GoogleCloudRetailV2alphaCustomAttributeSchema)
      .meta({
        description:
          'Custom attributes for the suggestion term. * For "user-data", the attributes are additional custom attributes ingested through BigQuery. * For "cloud-retail", the attributes are product attributes generated by Cloud Retail. It requires UserEvent.product_details is imported properly.',
      })
      .exactOptional(),
    facets: z
      .array(GoogleCloudRetailV2alphaSearchResponseFacetSchema)
      .meta({
        description:
          'Facet information for the suggestion term. Gives the number of items resulting from a search with this suggestion term for each facet. This is an experimental feature for limited customers. If you want to receive this facet information, reach out to the Retail support team.',
      })
      .exactOptional(),
    suggestion: z.string().meta({ description: 'The suggestion for the query.' }).exactOptional(),
    totalProductCount: z
      .int32()
      .meta({
        description:
          'Total number of products associated with a search with this suggestion. This is an experimental feature for limited customers. If you want to receive this product count information, reach out to the Retail support team.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource that represents completion results.' })

export type GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResult = z.infer<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema = z
  .object({
    recentSearch: z.string().meta({ description: 'The recent search query.' }).exactOptional(),
  })
  .meta({ description: 'Recent search of this user.' })

export type GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResult = z.infer<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema
>

export const GoogleCloudRetailV2alphaCompleteQueryResponseSchema = z
  .object({
    attributeResults: z
      .record(z.string(), GoogleCloudRetailV2alphaCompleteQueryResponseAttributeResultSchema)
      .meta({
        description:
          'A map of matched attribute suggestions. This field is only available for "cloud-retail" dataset. Current supported keys: * `brands` * `categories`',
      })
      .exactOptional(),
    attributionToken: z
      .string()
      .meta({
        description:
          'A unique complete token. This should be included in the UserEvent.completion_detail for search events resulting from this completion, which enables accurate attribution of complete model performance.',
      })
      .exactOptional(),
    completionResults: z
      .array(GoogleCloudRetailV2alphaCompleteQueryResponseCompletionResultSchema)
      .meta({
        description:
          'Results of the matching suggestions. The result list is ordered and the first result is top suggestion.',
      })
      .exactOptional(),
    recentSearchResults: z
      .array(GoogleCloudRetailV2alphaCompleteQueryResponseRecentSearchResultSchema)
      .meta({
        description:
          'Matched recent searches of this user. The maximum number of recent searches is 10. This field is a restricted feature. Contact Retail Search support team if you are interested in enabling it. This feature is only available when CompleteQueryRequest.visitor_id field is set and UserEvent is imported. The recent searches satisfy the follow rules: * They are ordered from latest to oldest. * They are matched with CompleteQueryRequest.query case insensitively. * They are transformed to lower case. * They are UTF-8 safe. Recent searches are deduplicated. More recent searches will be reserved when duplication happens.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response of the autocomplete query.' })

export type GoogleCloudRetailV2alphaCompleteQueryResponse = z.infer<
  typeof GoogleCloudRetailV2alphaCompleteQueryResponseSchema
>

export const GoogleCloudRetailV2alphaCompletionDataInputConfigSchema = z
  .object({
    bigQuerySource: GoogleCloudRetailV2alphaBigQuerySourceSchema.meta({
      description:
        'Required. BigQuery input source. Add the IAM permission "BigQuery Data Viewer" for cloud-retail-customer-data-access@system.gserviceaccount.com before using this feature otherwise an error is thrown.',
    }).exactOptional(),
  })
  .meta({ description: 'The input config source for completion data.' })

export type GoogleCloudRetailV2alphaCompletionDataInputConfig = z.infer<
  typeof GoogleCloudRetailV2alphaCompletionDataInputConfigSchema
>

export const GoogleCloudRetailV2alphaCompletionConfigSchema = z
  .object({
    allowlistInputConfig: GoogleCloudRetailV2alphaCompletionDataInputConfigSchema.meta({
      description:
        'Output only. The source data for the latest import of the autocomplete allowlist phrases.',
      readOnly: true,
    }).exactOptional(),
    autoLearning: z
      .boolean()
      .meta({
        description:
          'If set to true, the auto learning function is enabled. Auto learning uses user data to generate suggestions using ML techniques. Default value is false. Only after enabling auto learning can users use `cloud-retail` data in CompleteQueryRequest.',
      })
      .exactOptional(),
    denylistInputConfig: GoogleCloudRetailV2alphaCompletionDataInputConfigSchema.meta({
      description:
        'Output only. The source data for the latest import of the autocomplete denylist phrases.',
      readOnly: true,
    }).exactOptional(),
    lastAllowlistImportOperation: z
      .string()
      .meta({
        description:
          'Output only. Name of the LRO corresponding to the latest allowlist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      })
      .exactOptional(),
    lastDenylistImportOperation: z
      .string()
      .meta({
        description:
          'Output only. Name of the LRO corresponding to the latest denylist import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      })
      .exactOptional(),
    lastSuggestionsImportOperation: z
      .string()
      .meta({
        description:
          'Output only. Name of the LRO corresponding to the latest suggestion terms list import. Can use GetOperation API to retrieve the latest state of the Long Running Operation.',
        readOnly: true,
      })
      .exactOptional(),
    matchingOrder: z
      .string()
      .meta({
        description:
          "Specifies the matching order for autocomplete suggestions, e.g., a query consisting of 'sh' with 'out-of-order' specified would suggest \"women's shoes\", whereas a query of 'red s' with 'exact-prefix' specified would suggest \"red shoes\". Currently supported values: * 'out-of-order' * 'exact-prefix' Default value: 'exact-prefix'.",
      })
      .exactOptional(),
    maxSuggestions: z
      .int32()
      .meta({
        description:
          'The maximum number of autocomplete suggestions returned per term. Default value is 20. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
      })
      .exactOptional(),
    minPrefixLength: z
      .int32()
      .meta({
        description:
          'The minimum number of characters needed to be typed in order to get suggestions. Default value is 2. If left unset or set to 0, then will fallback to default value. Value range is 1 to 20.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Immutable. Fully qualified name `projects/*/locations/*/catalogs/*/completionConfig`',
      })
      .exactOptional(),
    suggestionsInputConfig: GoogleCloudRetailV2alphaCompletionDataInputConfigSchema.meta({
      description:
        'Output only. The source data for the latest import of the autocomplete suggestion phrases.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      "Catalog level autocomplete config for customers to customize autocomplete feature's settings.",
  })

export type GoogleCloudRetailV2alphaCompletionConfig = z.infer<
  typeof GoogleCloudRetailV2alphaCompletionConfigSchema
>

export const GoogleCloudRetailV2alphaCompletionDetailSchema = z
  .object({
    completionAttributionToken: z
      .string()
      .meta({
        description: 'Completion attribution token in CompleteQueryResponse.attribution_token.',
      })
      .exactOptional(),
    selectedPosition: z
      .int32()
      .meta({
        description:
          'End user selected CompleteQueryResponse.CompletionResult.suggestion position, starting from 0.',
      })
      .exactOptional(),
    selectedSuggestion: z
      .string()
      .meta({ description: 'End user selected CompleteQueryResponse.CompletionResult.suggestion.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed completion information including completion attribution token and clicked completion info.',
  })

export type GoogleCloudRetailV2alphaCompletionDetail = z.infer<
  typeof GoogleCloudRetailV2alphaCompletionDetailSchema
>

export const GoogleCloudRetailV2alphaConditionTimeRangeSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'End of time range. Range is inclusive.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Start of time range. Range is inclusive.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Used for time-dependent conditions. Example: Want to have rule applied for week long sale.',
  })

export type GoogleCloudRetailV2alphaConditionTimeRange = z.infer<
  typeof GoogleCloudRetailV2alphaConditionTimeRangeSchema
>

export const GoogleCloudRetailV2alphaConditionQueryTermSchema = z
  .object({
    fullMatch: z
      .boolean()
      .meta({ description: 'Whether this is supposed to be a full or partial match.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the term to match on. Value cannot be empty. Value can have at most 3 terms if specified as a partial match. Each space separated string is considered as one term. For example, "a b c" is 3 terms and allowed, but " a b c d" is 4 terms and not allowed for a partial match.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Query terms that we want to match on.' })

export type GoogleCloudRetailV2alphaConditionQueryTerm = z.infer<
  typeof GoogleCloudRetailV2alphaConditionQueryTermSchema
>

export const GoogleCloudRetailV2alphaConditionSchema = z
  .object({
    activeTimeRange: z
      .array(GoogleCloudRetailV2alphaConditionTimeRangeSchema)
      .meta({
        description:
          'Range of time(s) specifying when Condition is active. Condition true if any time range matches.',
      })
      .exactOptional(),
    queryTerms: z
      .array(GoogleCloudRetailV2alphaConditionQueryTermSchema)
      .meta({
        description:
          'A list (up to 10 entries) of terms to match the query on. If not specified, match all queries. If many query terms are specified, the condition is matched if any of the terms is a match (i.e. using the OR operator).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Metadata that is used to define a condition that triggers an action. A valid condition must specify at least one of 'query_terms' or 'products_filter'. If multiple fields are specified, the condition is met if all the fields are satisfied e.g. if a set of query terms and product_filter are set, then only items matching the product_filter for requests with a query matching the query terms wil get boosted.",
  })

export type GoogleCloudRetailV2alphaCondition = z.infer<
  typeof GoogleCloudRetailV2alphaConditionSchema
>

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema = z
  .object({
    caseInsensitive: z
      .boolean()
      .meta({
        description:
          'True to make facet keys case insensitive when getting faceting values with prefixes or contains; false otherwise.',
      })
      .exactOptional(),
    contains: z
      .array(z.string())
      .meta({
        description:
          'Only get facet values that contains the given strings. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "contains" to "Shoe", the "categories" facet will give only "Women > Shoe" and "Men > Shoe". Only supported on textual fields. Maximum is 10.',
      })
      .exactOptional(),
    intervals: z
      .array(GoogleCloudRetailV2alphaIntervalSchema)
      .meta({
        description:
          'Set only if values should be bucketized into intervals. Must be set for facets with numerical values. Must not be set for facet with text values. Maximum number of intervals is 40. For all numerical facet keys that appear in the list of products from the catalog, the percentiles 0, 10, 30, 50, 70, 90 and 100 are computed from their distribution weekly. If the model assigns a high score to a numerical facet key and its intervals are not specified in the search request, these percentiles will become the bounds for its intervals and will be returned in the response. If the facet key intervals are specified in the request, then the specified intervals will be returned instead.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'Required. Supported textual and numerical facet keys in Product object, over which the facet values are computed. Facet key is case-sensitive. Allowed facet keys when FacetKey.query is not specified: * textual_field = * "brands" * "categories" * "genders" * "ageGroups" * "availability" * "colorFamilies" * "colors" * "sizes" * "materials" * "patterns" * "conditions" * "attributes.key" * "pickupInStore" * "shipToStore" * "sameDayDelivery" * "nextDayDelivery" * "customFulfillment1" * "customFulfillment2" * "customFulfillment3" * "customFulfillment4" * "customFulfillment5" * "inventory(place_id,attributes.key)" * numerical_field = * "price" * "discount" * "rating" * "ratingCount" * "attributes.key" * "inventory(place_id,price)" * "inventory(place_id,original_price)" * "inventory(place_id,attributes.key)"',
      })
      .exactOptional(),
    orderBy: z
      .string()
      .meta({
        description:
          'The order in which SearchResponse.Facet.values are returned. Allowed values are: * "count desc", which means order by SearchResponse.Facet.values.count descending. * "value desc", which means order by SearchResponse.Facet.values.value descending. Only applies to textual facets. If not set, textual values are sorted in [natural order](https://en.wikipedia.org/wiki/Natural_sort_order); numerical intervals are sorted in the order given by FacetSpec.FacetKey.intervals; FulfillmentInfo.place_ids are sorted in the order given by FacetSpec.FacetKey.restricted_values.',
      })
      .exactOptional(),
    prefixes: z
      .array(z.string())
      .meta({
        description:
          'Only get facet values that start with the given string prefix. For example, suppose "categories" has three values "Women > Shoe", "Women > Dress" and "Men > Shoe". If set "prefixes" to "Women", the "categories" facet will give only "Women > Shoe" and "Women > Dress". Only supported on textual fields. Maximum is 10.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'The query that is used to compute facet for the given facet key. When provided, it will override the default behavior of facet computation. The query syntax is the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Notice that there is no limitation on FacetKey.key when query is specified. In the response, SearchResponse.Facet.values.value will be always "1" and SearchResponse.Facet.values.count will be the number of results that match the query. For example, you can set a customized facet for "shipToStore", where FacetKey.key is "customizedShipToStore", and FacetKey.query is "availability: ANY(\\"IN_STOCK\\") AND shipToStore: ANY(\\"123\\")". Then the facet will count the products that are both in stock and ship to store "123".',
      })
      .exactOptional(),
    restrictedValues: z
      .array(z.string())
      .meta({
        description:
          'Only get facet for the given restricted values. For example, when using "pickupInStore" as key and set restricted values to ["store123", "store456"], only facets for "store123" and "store456" are returned. Only supported on predefined textual fields, custom textual attributes and fulfillments. Maximum is 20. Must be set for the fulfillment facet keys: * pickupInStore * shipToStore * sameDayDelivery * nextDayDelivery * customFulfillment1 * customFulfillment2 * customFulfillment3 * customFulfillment4 * customFulfillment5',
      })
      .exactOptional(),
    returnMinMax: z
      .boolean()
      .meta({
        description:
          'Returns the min and max value for each numerical facet intervals. Ignored for textual facets.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies how a facet is computed.' })

export type GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKey = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema
>

export const GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema = z
  .object({
    enableDynamicPosition: z
      .boolean()
      .meta({
        description:
          'Enables dynamic position for this facet. If set to true, the position of this facet among all facets in the response is determined by Google Retail Search. It will be ordered together with dynamic facets if dynamic facets is enabled. If set to false, the position of this facet in the response will be the same as in the request, and it will be ranked before the facets with dynamic position enable and all dynamic facets. For example, you may always want to have rating facet returned in the response, but it\'s not necessarily to always display the rating facet at the top. In that case, you can set enable_dynamic_position to true so that the position of rating facet in response will be determined by Google Retail Search. Another example, assuming you have the following facets in the request: * "rating", enable_dynamic_position = true * "price", enable_dynamic_position = false * "brands", enable_dynamic_position = false And also you have a dynamic facets enable, which will generate a facet \'gender\'. Then the final order of the facets in the response can be ("price", "brands", "rating", "gender") or ("price", "brands", "gender", "rating") depends on how Google Retail Search orders "gender" and "rating" facets. However, notice that "price" and "brands" will always be ranked at 1st and 2nd position since their enable_dynamic_position are false.',
      })
      .exactOptional(),
    excludedFilterKeys: z
      .array(z.string())
      .meta({
        description:
          'List of keys to exclude when faceting. By default, FacetKey.key is not excluded from the filter unless it is listed in this field. Listing a facet key in this field allows its values to appear as facet results, even when they are filtered out of search results. Using this field does not affect what search results are returned. For example, suppose there are 100 products with the color facet "Red" and 200 products with the color facet "Blue". A query containing the filter "colorFamilies:ANY("Red")" and having "colorFamilies" as FacetKey.key would by default return only "Red" products in the search results, and also return "Red" with count 100 as the only color facet. Although there are also blue products available, "Blue" would not be shown as an available facet value. If "colorFamilies" is listed in "excludedFilterKeys", then the query returns the facet values "Red" with count 100 and "Blue" with count 200, because the "colorFamilies" key is now excluded from the filter. Because this field doesn\'t affect search results, the search results are still correctly filtered to return only "Red" products. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    facetKey: GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema.meta({
      description: 'Required. The facet key specification.',
    }).exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'Maximum of facet values that should be returned for this facet. If unspecified, defaults to 50. The maximum allowed value is 300. Values above 300 will be coerced to 300. If this field is negative, an INVALID_ARGUMENT is returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A facet specification to perform faceted search.' })

export type GoogleCloudRetailV2alphaSearchRequestFacetSpec = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema
>

export const GoogleCloudRetailV2alphaRuleBoostActionSchema = z
  .object({
    boost: z
      .float32()
      .meta({
        description:
          'Strength of the condition boost, which must be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
      })
      .exactOptional(),
    productsFilter: z
      .string()
      .meta({
        description:
          'The filter can have a max size of 5000 characters. An expression which specifies which products to apply an action to. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
      })
      .exactOptional(),
  })
  .meta({ description: 'A boost action to apply to results matching condition specified above.' })

export type GoogleCloudRetailV2alphaRuleBoostAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleBoostActionSchema
>

export const GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema = z
  .object({
    doNotAssociateTerms: z
      .array(z.string())
      .meta({
        description: 'Cannot contain duplicates or the query term. Can specify up to 100 terms.',
      })
      .exactOptional(),
    queryTerms: z
      .array(z.string())
      .meta({
        description:
          'Terms from the search query. Will not consider do_not_associate_terms for search if in search query. Can specify up to 100 terms.',
      })
      .exactOptional(),
    terms: z
      .array(z.string())
      .meta({ description: 'Will be [deprecated = true] post migration;' })
      .exactOptional(),
  })
  .meta({
    description:
      'Prevents `query_term` from being associated with specified terms during search. Example: Don\'t associate "gShoe" and "cheap".',
  })

export type GoogleCloudRetailV2alphaRuleDoNotAssociateAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema
>

export const GoogleCloudRetailV2alphaRuleFilterActionSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'A filter to apply on the matching condition results. Supported features: * filter must be set. * Filter syntax is identical to SearchRequest.filter. See more details at the Retail Search [user guide](/retail/search/docs/filter-and-order#filter). * To filter products with product ID "product_1" or "product_2", and color "Red" or "Blue": *(id: ANY("product_1", "product_2")) * *AND * *(colorFamilies: ANY("Red", "Blue")) *',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "* Rule Condition: - No Condition.query_terms provided is a global match. - 1 or more Condition.query_terms provided are combined with OR operator. * Action Input: The request query and filter that are applied to the retrieved products, in addition to any filters already provided with the SearchRequest. The AND operator is used to combine the query's existing filters with the filter rule(s). NOTE: May result in 0 results when filters conflict. * Action Result: Filters the returned objects to be ONLY those that passed the filter.",
  })

export type GoogleCloudRetailV2alphaRuleFilterAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleFilterActionSchema
>

export const GoogleCloudRetailV2alphaRuleIgnoreActionSchema = z
  .object({
    ignoreTerms: z
      .array(z.string())
      .meta({ description: 'Terms to ignore in the search query.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Prevents a term in the query from being used in search. Example: Don\'t search for "shoddy".',
  })

export type GoogleCloudRetailV2alphaRuleIgnoreAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleIgnoreActionSchema
>

export const GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema = z
  .object({
    onewayTerms: z
      .array(z.string())
      .meta({ description: 'Will be [deprecated = true] post migration;' })
      .exactOptional(),
    queryTerms: z
      .array(z.string())
      .meta({
        description:
          'Terms from the search query. Will treat synonyms as their synonyms. Not themselves synonyms of the synonyms. Can specify up to 100 terms.',
      })
      .exactOptional(),
    synonyms: z
      .array(z.string())
      .meta({
        description:
          'Defines a set of synonyms. Cannot contain duplicates. Can specify up to 100 synonyms.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Maps a set of terms to a set of synonyms. Set of synonyms will be treated as synonyms of each query term only. `query_terms` will not be treated as synonyms of each other. Example: "sneakers" will use a synonym of "shoes". "shoes" will not use a synonym of "sneakers".',
  })

export type GoogleCloudRetailV2alphaRuleOnewaySynonymsAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema
>

export const GoogleCloudRetailV2alphaRuleRedirectActionSchema = z
  .object({
    redirectUri: z
      .string()
      .meta({ description: 'URL must have length equal or less than 2000 characters.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Redirects a shopper to a specific page. * Rule Condition: - Must specify Condition.query_terms. * Action Input: Request Query * Action Result: Redirects shopper to provided uri.',
  })

export type GoogleCloudRetailV2alphaRuleRedirectAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleRedirectActionSchema
>

export const GoogleCloudRetailV2alphaRuleReplacementActionSchema = z
  .object({
    queryTerms: z
      .array(z.string())
      .meta({
        description:
          'Terms from the search query. Will be replaced by replacement term. Can specify up to 100 terms.',
      })
      .exactOptional(),
    replacementTerm: z
      .string()
      .meta({ description: 'Term that will be used for replacement.' })
      .exactOptional(),
    term: z
      .string()
      .meta({ description: 'Will be [deprecated = true] post migration;' })
      .exactOptional(),
  })
  .meta({
    description:
      'Replaces a term in the query. Multiple replacement candidates can be specified. All `query_terms` will be replaced with the replacement term. Example: Replace "gShoe" with "google shoe".',
  })

export type GoogleCloudRetailV2alphaRuleReplacementAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleReplacementActionSchema
>

export const GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema = z
  .object({
    synonyms: z
      .array(z.string())
      .meta({
        description:
          'Defines a set of synonyms. Can specify up to 100 synonyms. Must specify at least 2 synonyms.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Creates a set of terms that will be treated as synonyms of each other. Example: synonyms of "sneakers" and "shoes": * "sneakers" will use a synonym of "shoes". * "shoes" will use a synonym of "sneakers".',
  })

export type GoogleCloudRetailV2alphaRuleTwowaySynonymsAction = z.infer<
  typeof GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema
>

export const GoogleCloudRetailV2alphaRuleSchema = z
  .object({
    boostAction: GoogleCloudRetailV2alphaRuleBoostActionSchema.meta({
      description: 'A boost action.',
    }).exactOptional(),
    condition: GoogleCloudRetailV2alphaConditionSchema.meta({
      description:
        'Required. The condition that triggers the rule. If the condition is empty, the rule will always apply.',
    }).exactOptional(),
    doNotAssociateAction: GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema.meta({
      description: 'Prevents term from being associated with other terms.',
    }).exactOptional(),
    filterAction: GoogleCloudRetailV2alphaRuleFilterActionSchema.meta({
      description: 'Filters results.',
    }).exactOptional(),
    ignoreAction: GoogleCloudRetailV2alphaRuleIgnoreActionSchema.meta({
      description: 'Ignores specific terms from query during search.',
    }).exactOptional(),
    onewaySynonymsAction: GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema.meta({
      description:
        'Treats specific term as a synonym with a group of terms. Group of terms will not be treated as synonyms with the specific term.',
    }).exactOptional(),
    redirectAction: GoogleCloudRetailV2alphaRuleRedirectActionSchema.meta({
      description: 'Redirects a shopper to a specific page.',
    }).exactOptional(),
    replacementAction: GoogleCloudRetailV2alphaRuleReplacementActionSchema.meta({
      description: 'Replaces specific terms in the query.',
    }).exactOptional(),
    twowaySynonymsAction: GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema.meta({
      description: 'Treats a set of terms as synonyms of one another.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A rule is a condition-action pair * A condition defines when a rule is to be triggered. * An action specifies what occurs on that trigger. Currently rules only work for controls with SOLUTION_TYPE_SEARCH.',
  })

export type GoogleCloudRetailV2alphaRule = z.infer<typeof GoogleCloudRetailV2alphaRuleSchema>

export const GoogleCloudRetailV2alphaControlSchema = z
  .object({
    associatedServingConfigIds: z
      .array(z.string())
      .meta({
        description:
          'Output only. List of serving config ids that are associated with this control in the same Catalog. Note the association is managed via the ServingConfig, this is an output only denormalized view.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human readable control display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is thrown.',
      })
      .exactOptional(),
    facetSpec: GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema.meta({
      description:
        'A facet specification to perform faceted search. Note that this field is deprecated and will throw NOT_IMPLEMENTED if used for creating a control.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/controls/*`',
      })
      .exactOptional(),
    rule: GoogleCloudRetailV2alphaRuleSchema.meta({
      description:
        'A rule control - a condition-action pair. Enacts a set action when the condition is triggered. For example: Boost "gShoe" when query full matches "Running Shoes".',
    }).exactOptional(),
    searchSolutionUseCase: z
      .array(
        z.enum([
          'SEARCH_SOLUTION_USE_CASE_UNSPECIFIED',
          'SEARCH_SOLUTION_USE_CASE_SEARCH',
          'SEARCH_SOLUTION_USE_CASE_BROWSE',
        ]),
      )
      .meta({
        description:
          'Specifies the use case for the control. Affects what condition fields can be set. Only settable by search controls. Will default to SEARCH_SOLUTION_USE_CASE_SEARCH if not specified. Currently only allow one search_solution_use_case per control.',
      })
      .exactOptional(),
    solutionTypes: z
      .array(
        z.enum([
          'SOLUTION_TYPE_UNSPECIFIED',
          'SOLUTION_TYPE_RECOMMENDATION',
          'SOLUTION_TYPE_SEARCH',
        ]),
      )
      .meta({
        description:
          'Required. Immutable. The solution types that the control is used for. Currently we support setting only one type of solution at creation time. Only `SOLUTION_TYPE_SEARCH` value is supported at the moment. If no solution type is provided at creation time, will default to SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures dynamic metadata that can be linked to a ServingConfig and affect search or recommendation results at serving time.',
  })

export type GoogleCloudRetailV2alphaControl = z.infer<typeof GoogleCloudRetailV2alphaControlSchema>

export const GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Common metadata related to the progress of the operations.' })

export type GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaCreateMerchantCenterAccountLinkMetadataSchema
>

export const GoogleCloudRetailV2alphaCreateModelMetadataSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a create operation.' })

export type GoogleCloudRetailV2alphaCreateModelMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaCreateModelMetadataSchema
>

export const GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema = z
  .object({
    experimentServingConfig: z
      .string()
      .meta({
        description:
          'The fully qualified resource name of the serving config VariantArm.serving_config_id responsible for generating the search response. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
      })
      .exactOptional(),
    originalServingConfig: z
      .string()
      .meta({
        description:
          'The fully qualified resource name of the original SearchRequest.placement in the search request prior to reassignment by experiment API. For example: `projects/*/locations/*/catalogs/*/servingConfigs/*`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for active serving config A/B tests.' })

export type GoogleCloudRetailV2alphaExperimentInfoServingConfigExperiment = z.infer<
  typeof GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema
>

export const GoogleCloudRetailV2alphaExperimentInfoSchema = z
  .object({
    experiment: z
      .string()
      .meta({
        description:
          'The fully qualified resource name of the experiment that provides the serving config under test, should an active experiment exist. For example: `projects/*/locations/global/catalogs/default_catalog/experiments/experiment_id`',
      })
      .exactOptional(),
    servingConfigExperiment:
      GoogleCloudRetailV2alphaExperimentInfoServingConfigExperimentSchema.meta({
        description: 'A/B test between existing Cloud Retail Search ServingConfigs.',
      }).exactOptional(),
  })
  .meta({ description: 'Metadata for active A/B testing Experiments.' })

export type GoogleCloudRetailV2alphaExperimentInfo = z.infer<
  typeof GoogleCloudRetailV2alphaExperimentInfoSchema
>

export const GoogleCloudRetailV2alphaExportErrorsConfigSchema = z
  .object({
    gcsPrefix: z
      .string()
      .meta({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of destination for Export related errors.' })

export type GoogleCloudRetailV2alphaExportErrorsConfig = z.infer<
  typeof GoogleCloudRetailV2alphaExportErrorsConfigSchema
>

export const GoogleCloudRetailV2alphaExportMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2alphaExportMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaExportMetadataSchema
>

export const GoogleCloudRetailV2alphaGcsOutputResultSchema = z
  .object({ outputUri: z.string().meta({ description: 'The uri of Gcs output' }).exactOptional() })
  .meta({ description: 'A Gcs output result.' })

export type GoogleCloudRetailV2alphaGcsOutputResult = z.infer<
  typeof GoogleCloudRetailV2alphaGcsOutputResultSchema
>

export const GoogleCloudRetailV2alphaOutputResultSchema = z
  .object({
    bigqueryResult: z
      .array(GoogleCloudRetailV2alphaBigQueryOutputResultSchema)
      .meta({ description: 'The BigQuery location where the result is stored.' })
      .exactOptional(),
    gcsResult: z
      .array(GoogleCloudRetailV2alphaGcsOutputResultSchema)
      .meta({ description: 'The Google Cloud Storage location where the result is stored.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Output result that stores the information about where the exported data is stored.',
  })

export type GoogleCloudRetailV2alphaOutputResult = z.infer<
  typeof GoogleCloudRetailV2alphaOutputResultSchema
>

export const GoogleCloudRetailV2alphaExportProductsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2alphaExportErrorsConfigSchema.meta({
      description: 'This field is never set.',
    }).exactOptional(),
    outputResult: GoogleCloudRetailV2alphaOutputResultSchema.meta({
      description: 'Output result indicating where the data were exported to.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2alphaExportProductsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaExportProductsResponseSchema
>

export const GoogleCloudRetailV2alphaExportUserEventsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2alphaExportErrorsConfigSchema.meta({
      description: 'This field is never set.',
    }).exactOptional(),
    outputResult: GoogleCloudRetailV2alphaOutputResultSchema.meta({
      description: 'Output result indicating where the data were exported to.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2alphaExportUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaExportUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaFulfillmentInfoSchema = z
  .object({
    placeIds: z
      .array(z.string())
      .meta({
        description:
          'The IDs for this type, such as the store IDs for FulfillmentInfo.type.pickup-in-store or the region IDs for FulfillmentInfo.type.same-day-delivery. A maximum of 3000 values are allowed. Each value must be a string with a length limit of 30 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Customers have to map custom types to their display names before rendering UI. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods.',
  })

export type GoogleCloudRetailV2alphaFulfillmentInfo = z.infer<
  typeof GoogleCloudRetailV2alphaFulfillmentInfoSchema
>

export const GoogleCloudRetailV2alphaGcsSourceSchema = z
  .object({
    dataSchema: z
      .string()
      .meta({
        description:
          'The schema to use when parsing the data from the source. Supported values for product imports: * `product` (default): One JSON Product per line. Each product must have a valid Product.id. * `product_merchant_center`: See [Importing catalog data from Merchant Center](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog#mc). Supported values for user events imports: * `user_event` (default): One JSON UserEvent per line. * `user_event_ga360`: Using https://support.google.com/analytics/answer/3437719. Supported values for control imports: * `control` (default): One JSON Control per line. Supported values for catalog attribute imports: * `catalog_attribute` (default): One CSV CatalogAttribute per line.',
      })
      .exactOptional(),
    inputUris: z
      .array(z.string())
      .meta({
        description:
          'Required. Google Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files, and each file can be up to 2 GB. See [Importing product information](https://cloud.google.com/retail/recommendations-ai/docs/upload-catalog) for the expected file format and setup instructions.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Google Cloud Storage location for input content.' })

export type GoogleCloudRetailV2alphaGcsSource = z.infer<
  typeof GoogleCloudRetailV2alphaGcsSourceSchema
>

export const GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema = z
  .object({
    branch: z
      .string()
      .meta({ description: 'Full resource name of the branch id currently set as default branch.' })
      .exactOptional(),
    note: z
      .string()
      .meta({
        description:
          'This corresponds to SetDefaultBranchRequest.note field, when this branch was set as default.',
      })
      .exactOptional(),
    setTime: z
      .string()
      .meta({ description: 'The time when this branch is set to default.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message of CatalogService.GetDefaultBranch.' })

export type GoogleCloudRetailV2alphaGetDefaultBranchResponse = z.infer<
  typeof GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema
>

export const GoogleCloudRetailV2alphaImageSchema = z
  .object({
    height: z
      .int32()
      .meta({
        description:
          'Height of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. URI of the image. This field must be a valid UTF-8 encoded URI with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
      })
      .exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'Width of the image in number of pixels. This field must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Product image. Recommendations AI and Retail Search do not use product images to improve prediction and search results. However, product images can be returned in results, and are shown in prediction or search previews in the console.',
  })

export type GoogleCloudRetailV2alphaImage = z.infer<typeof GoogleCloudRetailV2alphaImageSchema>

export const GoogleCloudRetailV2alphaImportCompletionDataRequestSchema = z
  .object({
    inputConfig: GoogleCloudRetailV2alphaCompletionDataInputConfigSchema.meta({
      description: 'Required. The desired input location of the data.',
    }).exactOptional(),
    notificationPubsubTopic: z
      .string()
      .meta({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ImportCompletionData methods.' })

export type GoogleCloudRetailV2alphaImportCompletionDataRequest = z.infer<
  typeof GoogleCloudRetailV2alphaImportCompletionDataRequestSchema
>

export const GoogleCloudRetailV2alphaImportCompletionDataResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  })

export type GoogleCloudRetailV2alphaImportCompletionDataResponse = z.infer<
  typeof GoogleCloudRetailV2alphaImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2alphaImportErrorsConfigSchema = z
  .object({
    gcsPrefix: z
      .string()
      .meta({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of destination for Import related errors.' })

export type GoogleCloudRetailV2alphaImportErrorsConfig = z.infer<
  typeof GoogleCloudRetailV2alphaImportErrorsConfigSchema
>

export const GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema = z
  .object({
    sourceEventsCount: z
      .string()
      .meta({ description: 'Count of entries in the source user events BigQuery table.' })
      .exactOptional(),
    transformedEventsCount: z
      .string()
      .meta({
        description:
          'Count of entries in the transformed user events BigQuery table, which could be different from the actually imported number of user events.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata related to transform user events operation.' })

export type GoogleCloudRetailV2alphaTransformedUserEventsMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema
>

export const GoogleCloudRetailV2alphaImportMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    failureCount: z
      .string()
      .meta({ description: 'Count of entries that encountered errors while processing.' })
      .exactOptional(),
    notificationPubsubTopic: z
      .string()
      .meta({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Deprecated. This field is never set.' })
      .exactOptional(),
    successCount: z
      .string()
      .meta({ description: 'Count of entries that were processed successfully.' })
      .exactOptional(),
    transformedUserEventsMetadata: GoogleCloudRetailV2alphaTransformedUserEventsMetadataSchema.meta(
      { description: 'Metadata related to transform user events.' },
    ).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2alphaImportMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaImportMetadataSchema
>

export const GoogleCloudRetailV2alphaPromotionSchema = z
  .object({
    promotionId: z
      .string()
      .meta({
        description:
          'Promotion identifier, which is the final component of name. For example, this field is "free_gift", if name is `projects/*/locations/global/catalogs/default_catalog/promotions/free_gift`. The value must be a UTF-8 encoded string with a length limit of 128 characters, and match the pattern: `a-zA-Z*`. For example, id0LikeThis or ID_1_LIKE_THIS. Otherwise, an INVALID_ARGUMENT error is returned. Corresponds to Google Merchant Center property [promotion_id](https://support.google.com/merchants/answer/7050148).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Promotion specification.' })

export type GoogleCloudRetailV2alphaPromotion = z.infer<
  typeof GoogleCloudRetailV2alphaPromotionSchema
>

export const GoogleCloudRetailV2alphaRatingSchema = z
  .object({
    averageRating: z
      .float32()
      .meta({
        description:
          'The average rating of the Product. The rating is scaled at 1-5. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    ratingCount: z
      .int32()
      .meta({
        description:
          'The total number of ratings. This value is independent of the value of rating_histogram. This value must be nonnegative. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    ratingHistogram: z
      .array(z.int32())
      .meta({
        description:
          'List of rating counts per rating value (index = rating - 1). The list is empty if there is no rating. If the list is non-empty, its size is always 5. Otherwise, an INVALID_ARGUMENT error is returned. For example, [41, 14, 13, 47, 303]. It means that the Product got 41 ratings with 1 star, 14 ratings with 2 star, and so on.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The rating of a Product.' })

export type GoogleCloudRetailV2alphaRating = z.infer<typeof GoogleCloudRetailV2alphaRatingSchema>

type GoogleCloudRetailV2alphaProductType = {
  attributes?: { [key: string]: z.infer<typeof GoogleCloudRetailV2alphaCustomAttributeSchema> }
  audience?: z.infer<typeof GoogleCloudRetailV2alphaAudienceSchema>
  availability?: 'AVAILABILITY_UNSPECIFIED' | 'IN_STOCK' | 'OUT_OF_STOCK' | 'PREORDER' | 'BACKORDER'
  availableQuantity?: number
  availableTime?: string
  brands?: string[]
  categories?: string[]
  collectionMemberIds?: string[]
  colorInfo?: z.infer<typeof GoogleCloudRetailV2alphaColorInfoSchema>
  conditions?: string[]
  description?: string
  expireTime?: string
  fulfillmentInfo?: z.infer<typeof GoogleCloudRetailV2alphaFulfillmentInfoSchema>[]
  gtin?: string
  id?: string
  images?: z.infer<typeof GoogleCloudRetailV2alphaImageSchema>[]
  languageCode?: string
  localInventories?: z.infer<typeof GoogleCloudRetailV2alphaLocalInventorySchema>[]
  materials?: string[]
  name?: string
  patterns?: string[]
  priceInfo?: z.infer<typeof GoogleCloudRetailV2alphaPriceInfoSchema>
  primaryProductId?: string
  promotions?: z.infer<typeof GoogleCloudRetailV2alphaPromotionSchema>[]
  publishTime?: string
  rating?: z.infer<typeof GoogleCloudRetailV2alphaRatingSchema>
  retrievableFields?: string
  sizes?: string[]
  tags?: string[]
  title?: string
  ttl?: string
  type?: 'TYPE_UNSPECIFIED' | 'PRIMARY' | 'VARIANT' | 'COLLECTION'
  uri?: string
  variants?: GoogleCloudRetailV2alphaProductType[]
}

export const GoogleCloudRetailV2alphaProductSchema: z.ZodType<GoogleCloudRetailV2alphaProductType> =
  z
    .object({
      attributes: z
        .record(z.string(), GoogleCloudRetailV2alphaCustomAttributeSchema)
        .meta({
          description:
            'Highly encouraged. Extra product attributes to be included. For example, for products, this could include the store name, vendor, style, color, etc. These are very strong signals for recommendation model, thus we highly recommend providing the attributes here. Features that can take on one of a limited number of possible values. Two types of features can be set are: Textual features. some examples would be the brand/maker of a product, or country of a customer. Numerical features. Some examples would be the height/weight of a product, or age of a customer. For example: `{ "vendor": {"text": ["vendor123", "vendor456"]}, "lengths_cm": {"numbers":[2.3, 15.4]}, "heights_cm": {"numbers":[8.1, 6.4]} }`. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * Max entries count: 200. * The key must be a UTF-8 encoded string with a length limit of 128 characters. * For indexable attribute, the key must match the pattern: `a-zA-Z0-9*`. For example, `key0LikeThis` or `KEY_1_LIKE_THIS`. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a non-empty UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed.',
        })
        .exactOptional(),
      audience: GoogleCloudRetailV2alphaAudienceSchema.meta({
        description:
          'The target group associated with a given audience (e.g. male, veterans, car owners, musicians, etc.) of the product.',
      }).exactOptional(),
      availability: z
        .enum(['AVAILABILITY_UNSPECIFIED', 'IN_STOCK', 'OUT_OF_STOCK', 'PREORDER', 'BACKORDER'])
        .meta({
          description:
            'The online availability of the Product. Default to Availability.IN_STOCK. Corresponding properties: Google Merchant Center property [availability](https://support.google.com/merchants/answer/6324448). Schema.org property [Offer.availability](https://schema.org/availability).',
        })
        .exactOptional(),
      availableQuantity: z
        .int32()
        .meta({ description: 'The available quantity of the item.' })
        .exactOptional(),
      availableTime: z
        .string()
        .meta({
          description:
            'The timestamp when this Product becomes available for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT.',
        })
        .exactOptional(),
      brands: z
        .array(z.string())
        .meta({
          description:
            'The brands of the product. A maximum of 30 brands are allowed. Each brand must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [brand](https://support.google.com/merchants/answer/6324351). Schema.org property [Product.brand](https://schema.org/brand).',
        })
        .exactOptional(),
      categories: z
        .array(z.string())
        .meta({
          description:
            'Product categories. This field is repeated for supporting one product belonging to several parallel categories. Strongly recommended using the full path for better search / recommendation quality. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). For example, if a shoes product belongs to both ["Shoes & Accessories" -> "Shoes"] and ["Sports & Fitness" -> "Athletic Clothing" -> "Shoes"], it could be represented as: "categories": [ "Shoes & Accessories > Shoes", "Sports & Fitness > Athletic Clothing > Shoes" ] Must be set for Type.PRIMARY Product otherwise an INVALID_ARGUMENT error is returned. At most 250 values are allowed per Product. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property google_product_category. Schema.org property [Product.category] (https://schema.org/category). [mc_google_product_category]: https://support.google.com/merchants/answer/6324436',
        })
        .exactOptional(),
      collectionMemberIds: z
        .array(z.string())
        .meta({
          description:
            'The id of the collection members when type is Type.COLLECTION. Non-existent product ids are allowed. The type of the members must be either Type.PRIMARY or Type.VARIANT otherwise an INVALID_ARGUMENT error is thrown. Should not set it for other types. A maximum of 1000 values are allowed. Otherwise, an INVALID_ARGUMENT error is return.',
        })
        .exactOptional(),
      colorInfo: GoogleCloudRetailV2alphaColorInfoSchema.meta({
        description:
          'The color of the product. Corresponding properties: Google Merchant Center property [color](https://support.google.com/merchants/answer/6324487). Schema.org property [Product.color](https://schema.org/color).',
      }).exactOptional(),
      conditions: z
        .array(z.string())
        .meta({
          description:
            'The condition of the product. Strongly encouraged to use the standard values: "new", "refurbished", "used". A maximum of 1 value is allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [condition](https://support.google.com/merchants/answer/6324469). Schema.org property [Offer.itemCondition](https://schema.org/itemCondition).',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'Product description. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [description](https://support.google.com/merchants/answer/6324468). Schema.org property [Product.description](https://schema.org/description).',
        })
        .exactOptional(),
      expireTime: z
        .string()
        .meta({
          description:
            'The timestamp when this product becomes unavailable for SearchService.Search. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, the Product is not available for SearchService.Search after expire_time. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts. expire_time must be later than available_time and publish_time, otherwise an INVALID_ARGUMENT error is thrown. Corresponding properties: Google Merchant Center property [expiration_date](https://support.google.com/merchants/answer/6324499).',
        })
        .exactOptional(),
      fulfillmentInfo: z
        .array(GoogleCloudRetailV2alphaFulfillmentInfoSchema)
        .meta({
          description:
            'Fulfillment information, such as the store IDs for in-store pickup or region IDs for different shipping methods. All the elements must have distinct FulfillmentInfo.type. Otherwise, an INVALID_ARGUMENT error is returned.',
        })
        .exactOptional(),
      gtin: z
        .string()
        .meta({
          description:
            'The Global Trade Item Number (GTIN) of the product. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. This field must be a Unigram. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [gtin](https://support.google.com/merchants/answer/6324461). Schema.org property [Product.isbn](https://schema.org/isbn), [Product.gtin8](https://schema.org/gtin8), [Product.gtin12](https://schema.org/gtin12), [Product.gtin13](https://schema.org/gtin13), or [Product.gtin14](https://schema.org/gtin14). If the value is not a valid GTIN, an INVALID_ARGUMENT error is returned.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Immutable. Product identifier, which is the final component of name. For example, this field is "id_1", if name is `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/id_1`. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [id](https://support.google.com/merchants/answer/6324405). Schema.org property [Product.sku](https://schema.org/sku).',
        })
        .exactOptional(),
      images: z
        .array(GoogleCloudRetailV2alphaImageSchema)
        .meta({
          description:
            'Product images for the product. We highly recommend putting the main image first. A maximum of 300 images are allowed. Corresponding properties: Google Merchant Center property [image_link](https://support.google.com/merchants/answer/6324350). Schema.org property [Product.image](https://schema.org/image).',
        })
        .exactOptional(),
      languageCode: z
        .string()
        .meta({
          description:
            'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). For product prediction, this field is ignored and the model automatically detects the text language. The Product can include text in different languages, but duplicating Products to provide text in multiple languages can result in degraded model performance. For product search this field is in use. It defaults to "en-US" if unset.',
        })
        .exactOptional(),
      localInventories: z
        .array(GoogleCloudRetailV2alphaLocalInventorySchema)
        .meta({
          description:
            'Output only. A list of local inventories specific to different places. This field can be managed by ProductService.AddLocalInventories and ProductService.RemoveLocalInventories APIs if fine-grained, high-volume updates are necessary.',
          readOnly: true,
        })
        .exactOptional(),
      materials: z
        .array(z.string())
        .meta({
          description:
            'The material of the product. For example, "leather", "wooden". A maximum of 20 values are allowed. Each value must be a UTF-8 encoded string with a length limit of 200 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [material](https://support.google.com/merchants/answer/6324410). Schema.org property [Product.material](https://schema.org/material).',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Immutable. Full resource name of the product, such as `projects/*/locations/global/catalogs/default_catalog/branches/default_branch/products/product_id`.',
        })
        .exactOptional(),
      patterns: z
        .array(z.string())
        .meta({
          description:
            'The pattern or graphic print of the product. For example, "striped", "polka dot", "paisley". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [pattern](https://support.google.com/merchants/answer/6324483). Schema.org property [Product.pattern](https://schema.org/pattern).',
        })
        .exactOptional(),
      priceInfo: GoogleCloudRetailV2alphaPriceInfoSchema.meta({
        description:
          'Product price and cost information. Corresponding properties: Google Merchant Center property [price](https://support.google.com/merchants/answer/6324371).',
      }).exactOptional(),
      primaryProductId: z
        .string()
        .meta({
          description:
            'Variant group identifier. Must be an id, with the same parent branch with this product. Otherwise, an error is thrown. For Type.PRIMARY Products, this field can only be empty or set to the same value as id. For VARIANT Products, this field cannot be empty. A maximum of 2,000 products are allowed to share the same Type.PRIMARY Product. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [item_group_id](https://support.google.com/merchants/answer/6324507). Schema.org property [Product.inProductGroupWithID](https://schema.org/inProductGroupWithID).',
        })
        .exactOptional(),
      promotions: z
        .array(GoogleCloudRetailV2alphaPromotionSchema)
        .meta({
          description:
            'The promotions applied to the product. A maximum of 10 values are allowed per Product. Only Promotion.promotion_id will be used, other fields will be ignored if set.',
        })
        .exactOptional(),
      publishTime: z
        .string()
        .meta({
          description:
            'The timestamp when the product is published by the retailer for the first time, which indicates the freshness of the products. Note that this field is different from available_time, given it purely describes product freshness regardless of when it is available on search and recommendation.',
        })
        .exactOptional(),
      rating: GoogleCloudRetailV2alphaRatingSchema.meta({
        description: 'The rating of this product.',
      }).exactOptional(),
      retrievableFields: z
        .string()
        .meta({
          description:
            'Indicates which fields in the Products are returned in SearchResponse. Supported fields for all types: * audience * availability * brands * color_info * conditions * gtin * materials * name * patterns * price_info * rating * sizes * title * uri Supported fields only for Type.PRIMARY and Type.COLLECTION: * categories * description * images Supported fields only for Type.VARIANT: * Only the first image in images To mark attributes as retrievable, include paths of the form "attributes.key" where "key" is the key of a custom attribute, as specified in attributes. For Type.PRIMARY and Type.COLLECTION, the following fields are always returned in SearchResponse by default: * name For Type.VARIANT, the following fields are always returned in by default: * name * color_info The maximum number of paths is 30. Otherwise, an INVALID_ARGUMENT error is returned. Note: Returning more fields in SearchResponse can increase response payload size and serving latency. This field is deprecated. Use the retrievable site-wide control instead.',
        })
        .exactOptional(),
      sizes: z
        .array(z.string())
        .meta({
          description:
            'The size of the product. To represent different size systems or size types, consider using this format: [[[size_system:]size_type:]size_value]. For example, in "US:MENS:M", "US" represents size system; "MENS" represents size type; "M" represents size value. In "GIRLS:27", size system is empty; "GIRLS" represents size type; "27" represents size value. In "32 inches", both size system and size type are empty, while size value is "32 inches". A maximum of 20 values are allowed per Product. Each value must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [size](https://support.google.com/merchants/answer/6324492), [size_type](https://support.google.com/merchants/answer/6324497), and [size_system](https://support.google.com/merchants/answer/6324502). Schema.org property [Product.size](https://schema.org/size).',
        })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({
          description:
            'Custom tags associated with the product. At most 250 values are allowed per Product. This value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This tag can be used for filtering recommendation results by passing the tag as part of the PredictRequest.filter. Corresponding properties: Google Merchant Center property [custom_label_0–4](https://support.google.com/merchants/answer/6324473).',
        })
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'Required. Product title. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [title](https://support.google.com/merchants/answer/6324415). Schema.org property [Product.name](https://schema.org/name).',
        })
        .exactOptional(),
      ttl: z
        .string()
        .meta({
          description:
            'Input only. The TTL (time to live) of the product. Note that this is only applicable to Type.PRIMARY and Type.COLLECTION, and ignored for Type.VARIANT. In general, we suggest the users to delete the stale products explicitly, instead of using this field to determine staleness. If it is set, it must be a non-negative value, and expire_time is set as current timestamp plus ttl. The derived expire_time is returned in the output and ttl is left blank when retrieving the Product. If it is set, the product is not available for SearchService.Search after current timestamp plus ttl. However, the product can still be retrieved by ProductService.GetProduct and ProductService.ListProducts.',
        })
        .exactOptional(),
      type: z
        .enum(['TYPE_UNSPECIFIED', 'PRIMARY', 'VARIANT', 'COLLECTION'])
        .meta({
          description:
            'Immutable. The type of the product. Default to Catalog.product_level_config.ingestion_product_type if unset.',
        })
        .exactOptional(),
      uri: z
        .string()
        .meta({
          description:
            'Canonical URL directly linking to the product detail page. It is strongly recommended to provide a valid uri for the product, otherwise the service performance could be significantly degraded. This field must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. Corresponding properties: Google Merchant Center property [link](https://support.google.com/merchants/answer/6324416). Schema.org property [Offer.url](https://schema.org/url).',
        })
        .exactOptional(),
      variants: z
        .array(z.lazy(() => GoogleCloudRetailV2alphaProductSchema))
        .meta({
          description:
            "Output only. Product variants grouped together on primary product which share similar product attributes. It's automatically grouped by primary_product_id for all the product variants. Only populated for Type.PRIMARY Products. Note: This field is OUTPUT_ONLY for ProductService.GetProduct. Do not set this field in API requests.",
          readOnly: true,
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Product captures all metadata information of items to be recommended or searched.',
    })

export type GoogleCloudRetailV2alphaProduct = z.infer<typeof GoogleCloudRetailV2alphaProductSchema>

export const GoogleCloudRetailV2alphaProductInlineSourceSchema = z
  .object({
    products: z
      .array(GoogleCloudRetailV2alphaProductSchema)
      .meta({
        description:
          'Required. A list of products to update/create. Each product must have a valid Product.id. Recommended max of 100 items.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The inline source for the input config for ImportProducts method.' })

export type GoogleCloudRetailV2alphaProductInlineSource = z.infer<
  typeof GoogleCloudRetailV2alphaProductInlineSourceSchema
>

export const GoogleCloudRetailV2alphaProductInputConfigSchema = z
  .object({
    bigQuerySource: GoogleCloudRetailV2alphaBigQuerySourceSchema.meta({
      description: 'BigQuery input source.',
    }).exactOptional(),
    gcsSource: GoogleCloudRetailV2alphaGcsSourceSchema.meta({
      description: 'Google Cloud Storage location for the input content.',
    }).exactOptional(),
    productInlineSource: GoogleCloudRetailV2alphaProductInlineSourceSchema.meta({
      description: 'The Inline source for the input content for products.',
    }).exactOptional(),
  })
  .meta({ description: 'The input config source for products.' })

export type GoogleCloudRetailV2alphaProductInputConfig = z.infer<
  typeof GoogleCloudRetailV2alphaProductInputConfigSchema
>

export const GoogleCloudRetailV2alphaImportProductsRequestSchema = z
  .object({
    errorsConfig: GoogleCloudRetailV2alphaImportErrorsConfigSchema.meta({
      description: 'The desired location of errors incurred during the Import.',
    }).exactOptional(),
    inputConfig: GoogleCloudRetailV2alphaProductInputConfigSchema.meta({
      description: 'Required. The desired input location of the data.',
    }).exactOptional(),
    notificationPubsubTopic: z
      .string()
      .meta({
        description:
          'Full Pub/Sub topic name for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`. It has to be within the same project as ImportProductsRequest.parent. Make sure that `service-@gcp-sa-retail.iam.gserviceaccount.com` has the `pubsub.topics.publish` IAM permission on the topic.',
      })
      .exactOptional(),
    reconciliationMode: z
      .enum(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL'])
      .meta({
        description:
          'The mode of reconciliation between existing products and the products to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    skipDefaultBranchProtection: z
      .boolean()
      .meta({
        description:
          'If true, this performs the FULL import even if it would delete a large proportion of the products in the default branch, which could potentially cause outages if you have live predict/search traffic. Only supported when ImportProductsRequest.reconciliation_mode is set to `FULL`.',
      })
      .exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Indicates which fields in the provided imported `products` to update. If not set, all fields are updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Import methods.' })

export type GoogleCloudRetailV2alphaImportProductsRequest = z.infer<
  typeof GoogleCloudRetailV2alphaImportProductsRequestSchema
>

export const GoogleCloudRetailV2alphaImportProductsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2alphaImportErrorsConfigSchema.meta({
      description: 'Echoes the destination for the complete errors in the request if set.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2alphaImportProductsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaImportProductsResponseSchema
>

export const GoogleCloudRetailV2alphaProductDetailSchema = z
  .object({
    product: GoogleCloudRetailV2alphaProductSchema.meta({
      description:
        'Required. Product information. Required field(s): * Product.id Optional override field(s): * Product.price_info If any supported optional fields are provided, we will treat them as a full override when looking up product information from the catalog. Thus, it is important to ensure that the overriding fields are accurate and complete. All other product fields are ignored and instead populated via catalog lookup after event ingestion.',
    }).exactOptional(),
    quantity: z
      .int32()
      .meta({
        description:
          'Quantity of the product associated with the user event. For example, this field will be 2 if two products are added to the shopping cart for `purchase-complete` event. Required for `add-to-cart` and `purchase-complete` event types.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Detailed product information associated with a user event.' })

export type GoogleCloudRetailV2alphaProductDetail = z.infer<
  typeof GoogleCloudRetailV2alphaProductDetailSchema
>

export const GoogleCloudRetailV2alphaPurchaseTransactionSchema = z
  .object({
    cost: z
      .float32()
      .meta({
        description:
          'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = revenue - tax - cost',
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({ description: 'Required. Currency code. Use three-character ISO-4217 code.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The transaction ID with a length limit of 128 characters.' })
      .exactOptional(),
    revenue: z
      .float32()
      .meta({
        description:
          'Required. Total non-zero revenue or grand total associated with the transaction. This value include shipping, tax, or other adjustments to total revenue that you want to include as part of your revenue calculations.',
      })
      .exactOptional(),
    tax: z
      .float32()
      .meta({ description: 'All the taxes associated with the transaction.' })
      .exactOptional(),
  })
  .meta({ description: 'A transaction represents the entire purchase transaction.' })

export type GoogleCloudRetailV2alphaPurchaseTransaction = z.infer<
  typeof GoogleCloudRetailV2alphaPurchaseTransactionSchema
>

export const GoogleCloudRetailV2alphaUserInfoSchema = z
  .object({
    directUserRequest: z
      .boolean()
      .meta({
        description:
          'True if the request is made directly from the end user, in which case the ip_address and user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
      })
      .exactOptional(),
    ipAddress: z
      .string()
      .meta({
        description:
          'The end user\'s IP address. This field is used to extract location information for personalization. This field must be either an IPv4 address (e.g. "104.133.9.80") or an IPv6 address (e.g. "2001:0db8:85a3:0000:0000:8a2e:0370:7334"). Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when: * setting SearchRequest.user_info. * using the JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
      })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({
        description:
          'User agent as included in the HTTP header. Required for getting SearchResponse.sponsored_results. The field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when using the client side event reporting with GTM or JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          "Highly recommended for logged-in users. Unique identifier for logged-in user, such as a user name. Don't set for anonymous users. Always use a hashed value for this ID. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Information of an end user.' })

export type GoogleCloudRetailV2alphaUserInfo = z.infer<
  typeof GoogleCloudRetailV2alphaUserInfoSchema
>

export const GoogleCloudRetailV2alphaUserEventSchema = z
  .object({
    attributes: z
      .record(z.string(), GoogleCloudRetailV2alphaCustomAttributeSchema)
      .meta({
        description:
          'Extra user event features to include in the recommendation model. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Retail API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
      })
      .exactOptional(),
    attributionToken: z
      .string()
      .meta({
        description:
          "Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be a valid PredictResponse.attribution_token for user events that are the result of PredictionService.Predict. The value must be a valid SearchResponse.attribution_token for user events that are the result of SearchService.Search. This token enables us to accurately attribute page view or purchase back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
      })
      .exactOptional(),
    cartId: z
      .string()
      .meta({
        description:
          'The ID or name of the associated shopping cart. This ID is used to associate multiple items added or present in the cart before purchase. This can only be set for `add-to-cart`, `purchase-complete`, or `shopping-cart-page-view` events.',
      })
      .exactOptional(),
    completionDetail: GoogleCloudRetailV2alphaCompletionDetailSchema.meta({
      description:
        'The main auto-completion details related to the event. This field should be set for `search` event when autocomplete function is enabled and the user clicks a suggestion for search.',
    }).exactOptional(),
    entity: z
      .string()
      .meta({
        description:
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. It is recommended to set this field to get better per-entity search, completion and prediction results.',
      })
      .exactOptional(),
    eventTime: z
      .string()
      .meta({
        description:
          'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
      })
      .exactOptional(),
    eventType: z
      .string()
      .meta({
        description:
          'Required. User event type. Allowed values are: * `add-to-cart`: Products being added to cart. * `category-page-view`: Special pages such as sale or promotion pages viewed. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed. * `promotion-offered`: Promotion is offered to a user. * `promotion-not-offered`: Promotion is not offered to a user. * `purchase-complete`: User finishing a purchase. * `search`: Product search. * `shopping-cart-page-view`: User viewing a shopping cart.',
      })
      .exactOptional(),
    experimentIds: z
      .array(z.string())
      .meta({
        description:
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups (e.g. using Retail API, using different recommendation models).',
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. See SearchRequest.filter for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    orderBy: z
      .string()
      .meta({
        description:
          'The order in which products are returned. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    pageCategories: z
      .array(z.string())
      .meta({
        description:
          'The categories associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"]. Required for `category-page-view` events. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    pageViewId: z
      .string()
      .meta({
        description:
          'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      })
      .exactOptional(),
    productDetails: z
      .array(GoogleCloudRetailV2alphaProductDetailSchema)
      .meta({
        description:
          'The main product details related to the event. This field is optional except for the following event types: * `add-to-cart` * `detail-page-view` * `purchase-complete` In a `search` event, this field represents the products returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different product_details is desired. The end user may have not finished browsing the whole page yet.',
      })
      .exactOptional(),
    purchaseTransaction: GoogleCloudRetailV2alphaPurchaseTransactionSchema.meta({
      description:
        'A transaction represents the entire purchase transaction. Required for `purchase-complete` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
    }).exactOptional(),
    referrerUri: z
      .string()
      .meta({
        description:
          'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      })
      .exactOptional(),
    searchQuery: z
      .string()
      .meta({
        description:
          "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
      })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({
        description:
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the sesion_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add visitor_id as prefix.',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
      })
      .exactOptional(),
    userInfo: GoogleCloudRetailV2alphaUserInfoSchema.meta({
      description: 'User information.',
    }).exactOptional(),
    visitorId: z
      .string()
      .meta({
        description:
          "Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "UserEvent captures all metadata information Retail API needs to know about how end users interact with customers' website.",
  })

export type GoogleCloudRetailV2alphaUserEvent = z.infer<
  typeof GoogleCloudRetailV2alphaUserEventSchema
>

export const GoogleCloudRetailV2alphaUserEventInlineSourceSchema = z
  .object({
    userEvents: z
      .array(GoogleCloudRetailV2alphaUserEventSchema)
      .meta({
        description: 'Required. A list of user events to import. Recommended max of 10k items.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The inline source for the input config for ImportUserEvents method.' })

export type GoogleCloudRetailV2alphaUserEventInlineSource = z.infer<
  typeof GoogleCloudRetailV2alphaUserEventInlineSourceSchema
>

export const GoogleCloudRetailV2alphaUserEventInputConfigSchema = z
  .object({
    bigQuerySource: GoogleCloudRetailV2alphaBigQuerySourceSchema.meta({
      description: 'Required. BigQuery input source.',
    }).exactOptional(),
    gcsSource: GoogleCloudRetailV2alphaGcsSourceSchema.meta({
      description: 'Required. Google Cloud Storage location for the input content.',
    }).exactOptional(),
    userEventInlineSource: GoogleCloudRetailV2alphaUserEventInlineSourceSchema.meta({
      description: 'Required. The Inline source for the input content for UserEvents.',
    }).exactOptional(),
  })
  .meta({ description: 'The input config source for user events.' })

export type GoogleCloudRetailV2alphaUserEventInputConfig = z.infer<
  typeof GoogleCloudRetailV2alphaUserEventInputConfigSchema
>

export const GoogleCloudRetailV2alphaImportUserEventsRequestSchema = z
  .object({
    errorsConfig: GoogleCloudRetailV2alphaImportErrorsConfigSchema.meta({
      description:
        'The desired location of errors incurred during the Import. Cannot be set for inline user event imports.',
    }).exactOptional(),
    inputConfig: GoogleCloudRetailV2alphaUserEventInputConfigSchema.meta({
      description: 'Required. The desired input location of the data.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for the ImportUserEvents request.' })

export type GoogleCloudRetailV2alphaImportUserEventsRequest = z.infer<
  typeof GoogleCloudRetailV2alphaImportUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaUserEventImportSummarySchema = z
  .object({
    joinedEventsCount: z
      .string()
      .meta({
        description: 'Count of user events imported with complete existing catalog information.',
      })
      .exactOptional(),
    unjoinedEventsCount: z
      .string()
      .meta({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  })

export type GoogleCloudRetailV2alphaUserEventImportSummary = z.infer<
  typeof GoogleCloudRetailV2alphaUserEventImportSummarySchema
>

export const GoogleCloudRetailV2alphaImportUserEventsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2alphaImportErrorsConfigSchema.meta({
      description:
        'Echoes the destination for the complete errors if this field was set in the request.',
    }).exactOptional(),
    importSummary: GoogleCloudRetailV2alphaUserEventImportSummarySchema.meta({
      description: 'Aggregated statistics of user event import status.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2alphaImportUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaListCatalogsResponseSchema = z
  .object({
    catalogs: z
      .array(GoogleCloudRetailV2alphaCatalogSchema)
      .meta({ description: "All the customer's Catalogs." })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as ListCatalogsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for CatalogService.ListCatalogs method.' })

export type GoogleCloudRetailV2alphaListCatalogsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaListCatalogsResponseSchema
>

export const GoogleCloudRetailV2alphaListControlsResponseSchema = z
  .object({
    controls: z
      .array(GoogleCloudRetailV2alphaControlSchema)
      .meta({ description: 'All the Controls for a given catalog.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token, if not returned indicates the last page.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListControls method.' })

export type GoogleCloudRetailV2alphaListControlsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaListControlsResponseSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema = z
  .object({
    primaryFeedId: z
      .string()
      .meta({ description: 'Merchant Center primary feed ID.' })
      .exactOptional(),
    primaryFeedName: z
      .string()
      .meta({
        description:
          'Merchant Center primary feed name. The name is used for the display purposes only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Merchant Center Feed filter criterion.' })

export type GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilter = z.infer<
  typeof GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema
>

export const GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema = z
  .object({
    branchId: z
      .string()
      .meta({
        description:
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
      })
      .exactOptional(),
    feedFilters: z
      .array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema)
      .meta({
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      })
      .exactOptional(),
    feedLabel: z
      .string()
      .meta({
        description:
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
      })
      .exactOptional(),
    merchantCenterAccountId: z
      .string()
      .meta({
        description:
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        readOnly: true,
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Output only. Google Cloud project ID.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'])
      .meta({ description: 'Output only. Represents the state of the link.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  })

export type GoogleCloudRetailV2alphaMerchantCenterAccountLink = z.infer<
  typeof GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema
>

export const GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema = z
  .object({
    merchantCenterAccountLinks: z
      .array(GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema)
      .meta({ description: 'The links.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response for MerchantCenterAccountLinkService.ListMerchantCenterAccountLinks method.',
  })

export type GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponse = z.infer<
  typeof GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema = z
  .object({
    servingConfigId: z
      .string()
      .meta({
        description:
          'This has to be a valid ServingConfig identifier. For example, for a ServingConfig with full name: `projects/*/locations/global/catalogs/default_catalog/servingConfigs/my_candidate_config`, this would be `my_candidate_config`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A candidate to consider for a given panel. Currently only ServingConfig are valid candidates.',
  })

export type GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidate = z.infer<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema = z
  .object({
    candidates: z
      .array(GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema)
      .meta({ description: 'Required. The candidates to consider on the panel.' })
      .exactOptional(),
    defaultCandidate: GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema.meta({
      description:
        'Required. The default candidate. If the model fails at serving time, we fall back to the default.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Optional. The name to display for the panel.' })
      .exactOptional(),
  })
  .meta({ description: 'An individual panel with a list of ServingConfigs to consider for it.' })

export type GoogleCloudRetailV2alphaModelPageOptimizationConfigPanel = z.infer<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema
>

export const GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema = z
  .object({
    pageOptimizationEventType: z
      .string()
      .meta({
        description:
          'Required. The type of UserEvent this page optimization is shown for. Each page has an associated event type - this will be the corresponding event type for the page that the page optimization model is used on. Supported types: * `add-to-cart`: Products being added to cart. * `detail-page-view`: Products detail page viewed. * `home-page-view`: Homepage viewed * `category-page-view`: Homepage viewed * `shopping-cart-page-view`: User viewing a shopping cart. `home-page-view` only allows models with type `recommended-for-you`. All other page_optimization_event_type allow all Model.types.',
      })
      .exactOptional(),
    panels: z
      .array(GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema)
      .meta({ description: 'Required. A list of panel configurations. Limit = 5.' })
      .exactOptional(),
    restriction: z
      .enum([
        'RESTRICTION_UNSPECIFIED',
        'NO_RESTRICTION',
        'UNIQUE_SERVING_CONFIG_RESTRICTION',
        'UNIQUE_MODEL_RESTRICTION',
        'UNIQUE_MODEL_TYPE_RESTRICTION',
      ])
      .meta({
        description:
          'Optional. How to restrict results across panels e.g. can the same ServingConfig be shown on multiple panels at once. If unspecified, default to `UNIQUE_MODEL_RESTRICTION`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PageOptimizationConfig for model training. This determines how many panels to optimize for, and which serving configs to consider for each panel. The purpose of this model is to optimize which ServingConfig to show on which panels in way that optimizes the visitors shopping journey.',
  })

export type GoogleCloudRetailV2alphaModelPageOptimizationConfig = z.infer<
  typeof GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema
>

export const GoogleCloudRetailV2alphaModelServingConfigListSchema = z
  .object({
    servingConfigIds: z
      .array(z.string())
      .meta({
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  })

export type GoogleCloudRetailV2alphaModelServingConfigList = z.infer<
  typeof GoogleCloudRetailV2alphaModelServingConfigListSchema
>

export const GoogleCloudRetailV2alphaModelSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      })
      .exactOptional(),
    dataState: z
      .enum(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR'])
      .meta({
        description:
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      })
      .exactOptional(),
    filteringOption: z
      .enum([
        'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
        'RECOMMENDATIONS_FILTERING_DISABLED',
        'RECOMMENDATIONS_FILTERING_ENABLED',
      ])
      .meta({
        description:
          'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
      })
      .exactOptional(),
    lastTuneTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      })
      .exactOptional(),
    optimizationObjective: z
      .string()
      .meta({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      })
      .exactOptional(),
    pageOptimizationConfig: GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema.meta({
      description: 'Optional. The page optimization config.',
    }).exactOptional(),
    periodicTuningState: z
      .enum([
        'PERIODIC_TUNING_STATE_UNSPECIFIED',
        'PERIODIC_TUNING_DISABLED',
        'ALL_TUNING_DISABLED',
        'PERIODIC_TUNING_ENABLED',
      ])
      .meta({
        description:
          'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
      })
      .exactOptional(),
    servingConfigLists: z
      .array(GoogleCloudRetailV2alphaModelServingConfigListSchema)
      .meta({
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      })
      .exactOptional(),
    servingState: z
      .enum(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED'])
      .meta({
        description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
        readOnly: true,
      })
      .exactOptional(),
    trainingState: z
      .enum(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING'])
      .meta({
        description:
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
      })
      .exactOptional(),
    tuningOperation: z
      .string()
      .meta({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  })

export type GoogleCloudRetailV2alphaModel = z.infer<typeof GoogleCloudRetailV2alphaModelSchema>

export const GoogleCloudRetailV2alphaListModelsResponseSchema = z
  .object({
    models: z
      .array(GoogleCloudRetailV2alphaModelSchema)
      .meta({ description: 'List of Models.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token, if not returned indicates the last page.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a ListModelRequest.' })

export type GoogleCloudRetailV2alphaListModelsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaListModelsResponseSchema
>

export const GoogleCloudRetailV2alphaListProductsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as ListProductsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    products: z
      .array(GoogleCloudRetailV2alphaProductSchema)
      .meta({ description: 'The Products.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description:
          'The total count of matched Products irrespective of pagination. The total number of Products returned by pagination may be less than the total_size that matches. This field is ignored if ListProductsRequest.require_total_size is not set or ListProductsRequest.page_token is not empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ProductService.ListProducts method.' })

export type GoogleCloudRetailV2alphaListProductsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaListProductsResponseSchema
>

export const GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema = z
  .object({
    mode: z
      .enum(['MODE_UNSPECIFIED', 'DISABLED', 'ENABLED'])
      .meta({
        description: "Mode of the DynamicFacet feature. Defaults to Mode.DISABLED if it's unset.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The specifications of dynamically generated facets.' })

export type GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpec = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema = z
  .object({
    mode: z
      .enum(['MODE_UNSPECIFIED', 'AUTO', 'DISABLED'])
      .meta({ description: 'Defaults to Mode.AUTO.' })
      .exactOptional(),
  })
  .meta({ description: 'The specification for personalization.' })

export type GoogleCloudRetailV2alphaSearchRequestPersonalizationSpec = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema
>

export const GoogleCloudRetailV2alphaServingConfigSchema = z
  .object({
    boostControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition boost specifications. If a product matches multiple conditions in the specifications, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 100. Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The human readable serving config display name. Used in Retail UI. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    diversityLevel: z
      .string()
      .meta({
        description:
          'How much diversity to use in recommendation model results e.g. `medium-diversity` or `high-diversity`. Currently supported values: * `no-diversity` * `low-diversity` * `medium-diversity` * `high-diversity` * `auto-diversity` If not specified, we choose default based on recommendation model type. Default value: `no-diversity`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      })
      .exactOptional(),
    diversityType: z
      .enum(['DIVERSITY_TYPE_UNSPECIFIED', 'RULE_BASED_DIVERSITY', 'DATA_DRIVEN_DIVERSITY'])
      .meta({
        description:
          'What kind of diversity to use - data driven or rule based. If unset, the server behavior defaults to RULE_BASED_DIVERSITY.',
      })
      .exactOptional(),
    doNotAssociateControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition do not associate specifications. If multiple do not associate conditions match, all matching do not associate controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    dynamicFacetSpec: GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema.meta({
      description:
        'The specification for dynamically generated facets. Notice that only textual facets can be dynamically generated. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
    }).exactOptional(),
    enableCategoryFilterLevel: z
      .string()
      .meta({
        description:
          "Whether to add additional category filters on the `similar-items` model. If not specified, we enable it by default. Allowed values are: * `no-category-match`: No additional filtering of original results from the model and the customer's filters. * `relaxed-category-match`: Only keep results with categories that match at least one item categories in the PredictRequests's context item. * If customer also sends filters in the PredictRequest, then the results will satisfy both conditions (user given and category match). Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.",
      })
      .exactOptional(),
    facetControlIds: z
      .array(z.string())
      .meta({
        description:
          'Facet specifications for faceted search. If empty, no facets are returned. The ids refer to the ids of Control resources with only the Facet control set. These controls are assumed to be in the same Catalog as the ServingConfig. A maximum of 100 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    filterControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition filter specifications. If a product matches multiple conditions in the specifications, filters from these specifications are all applied and combined via the AND operator. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    ignoreControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition ignore specifications. If multiple ignore conditions match, all matching ignore controls in the list will execute. - Order does not matter. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    modelId: z
      .string()
      .meta({
        description:
          'The id of the model in the same Catalog to use at serving time. Currently only RecommendationModels are supported: https://cloud.google.com/retail/recommendations-ai/docs/create-models Can be changed but only to a compatible model (e.g. others-you-may-like CTR to others-you-may-like CVR). Required when solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Fully qualified name `projects/*/locations/global/catalogs/*/servingConfig/*`',
      })
      .exactOptional(),
    onewaySynonymsControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition oneway synonyms specifications. If multiple oneway synonyms conditions match, all matching oneway synonyms controls in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    personalizationSpec: GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema.meta({
      description:
        'The specification for personalization spec. Can only be set if solution_types is SOLUTION_TYPE_SEARCH. Notice that if both ServingConfig.personalization_spec and SearchRequest.personalization_spec are set. SearchRequest.personalization_spec will override ServingConfig.personalization_spec.',
    }).exactOptional(),
    priceRerankingLevel: z
      .string()
      .meta({
        description:
          'How much price ranking we want in serving results. Price reranking causes product items with a similar recommendation probability to be ordered by price, with the highest-priced items first. This setting could result in a decrease in click-through and conversion rates. Allowed values are: * `no-price-reranking` * `low-price-reranking` * `medium-price-reranking` * `high-price-reranking` If not specified, we choose default based on model type. Default value: `no-price-reranking`. Can only be set if solution_types is SOLUTION_TYPE_RECOMMENDATION.',
      })
      .exactOptional(),
    redirectControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition redirect specifications. Only the first triggered redirect action is applied, even if multiple apply. Maximum number of specifications is 1000. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    replacementControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition replacement specifications. - Applied according to the order in the list. - A previously replaced term can not be re-replaced. - Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
    solutionTypes: z
      .array(
        z.enum([
          'SOLUTION_TYPE_UNSPECIFIED',
          'SOLUTION_TYPE_RECOMMENDATION',
          'SOLUTION_TYPE_SEARCH',
        ]),
      )
      .meta({
        description:
          'Required. Immutable. Specifies the solution types that a serving config can be associated with. Currently we support setting only one type of solution.',
      })
      .exactOptional(),
    twowaySynonymsControlIds: z
      .array(z.string())
      .meta({
        description:
          'Condition synonyms specifications. If multiple syonyms conditions match, all matching synonyms control in the list will execute. Order of controls in the list will not matter. Maximum number of specifications is 100. Can only be set if solution_types is SOLUTION_TYPE_SEARCH.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures metadata that is used to generate serving time results (e.g. search results or recommendation predictions).',
  })

export type GoogleCloudRetailV2alphaServingConfig = z.infer<
  typeof GoogleCloudRetailV2alphaServingConfigSchema
>

export const GoogleCloudRetailV2alphaListServingConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token, if not returned indicates the last page.' })
      .exactOptional(),
    servingConfigs: z
      .array(GoogleCloudRetailV2alphaServingConfigSchema)
      .meta({ description: 'All the ServingConfigs for a given catalog.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListServingConfigs method.' })

export type GoogleCloudRetailV2alphaListServingConfigsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaListServingConfigsResponseSchema
>

export const GoogleCloudRetailV2alphaPauseModelRequestSchema = z
  .object({})
  .meta({ description: 'Request for pausing training of a model.' })

export type GoogleCloudRetailV2alphaPauseModelRequest = z.infer<
  typeof GoogleCloudRetailV2alphaPauseModelRequestSchema
>

export const GoogleCloudRetailV2alphaPredictRequestSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'Filter for restricting prediction results with a length limit of 5,000 characters. Accepts values for tags and the `filterOutOfStockItems` flag. * Tag expressions. Restricts predictions to products that match all of the specified tags. Boolean operators `OR` and `NOT` are supported if the expression is enclosed in parentheses, and must be separated from the tag values by a space. `-"tagA"` is also supported and is equivalent to `NOT "tagA"`. Tag values must be double quoted UTF-8 encoded strings with a size limit of 1,000 characters. Note: "Recently viewed" models don\'t support tag filtering at the moment. * filterOutOfStockItems. Restricts predictions to products that do not have a stockState value of OUT_OF_STOCK. Examples: * tag=("Red" OR "Blue") tag="New-Arrival" tag=(NOT "promotional") * filterOutOfStockItems tag=(-"promotional") * filterOutOfStockItems If your filter blocks all prediction results, the API will return *no* results. If instead you want empty result sets to return generic (unfiltered) popular products, set `strictFiltering` to False in `PredictRequest.params`. Note that the API will never return items with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices. If `filterSyntaxV2` is set to true under the `params` field, then attribute-based expressions are expected instead of the above described tag-based syntax. Examples: * (colors: ANY("Red", "Blue")) AND NOT (categories: ANY("Phones")) * (availability: ANY("IN_STOCK")) AND (colors: ANY("Red") OR categories: ANY("Phones")) For more information, see [Filter recommendations](https://cloud.google.com/retail/docs/filter-recs).',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Maximum number of results to return. Set this property to the number of prediction results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ description: 'This field is not used; leave it unset.' })
      .exactOptional(),
    params: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Additional domain specific parameters for the predictions. Allowed values: * `returnProduct`: Boolean. If set to true, the associated product object will be returned in the `results.metadata` field in the prediction response. * `returnScore`: Boolean. If set to true, the prediction 'score' corresponding to each returned product will be set in the `results.metadata` field in the prediction response. The given 'score' indicates the probability of a product being clicked/purchased given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular products instead of empty if your filter blocks all prediction results. * `priceRerankLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-price-reranking', 'low-price-reranking', 'medium-price-reranking', 'high-price-reranking'}. This gives request-level control and adjusts prediction results based on product price. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of {'no-diversity', 'low-diversity', 'medium-diversity', 'high-diversity', 'auto-diversity'}. This gives request-level control and adjusts prediction results based on product category. * `filterSyntaxV2`: Boolean. False by default. If set to true, the `filter` field is interpreteted according to the new, attribute-based syntax.",
      })
      .exactOptional(),
    userEvent: GoogleCloudRetailV2alphaUserEventSchema.meta({
      description:
        "Required. Context about the user, what they are looking at and what action they took to trigger the predict request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserEvent.visitor_id or UserInfo.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserEvent.visitor_id to a random unique ID and leave UserInfo.user_id unset.",
    }).exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'Use validate only mode for this prediction query. If set to true, a dummy model will be used that returns arbitrary products. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for Predict method.' })

export type GoogleCloudRetailV2alphaPredictRequest = z.infer<
  typeof GoogleCloudRetailV2alphaPredictRequestSchema
>

export const GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the recommended product' }).exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Additional product metadata / annotations. Possible values: * `product`: JSON representation of the product. Is set if `returnProduct` is set to true in `PredictRequest.params`. * `score`: Prediction score in double value. Is set if `returnScore` is set to true in `PredictRequest.params`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'PredictionResult represents the recommendation prediction results.' })

export type GoogleCloudRetailV2alphaPredictResponsePredictionResult = z.infer<
  typeof GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema
>

export const GoogleCloudRetailV2alphaPredictResponseSchema = z
  .object({
    attributionToken: z
      .string()
      .meta({
        description:
          'A unique attribution token. This should be included in the UserEvent logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
      })
      .exactOptional(),
    missingIds: z
      .array(z.string())
      .meta({ description: 'IDs of products in the request that were missing from the inventory.' })
      .exactOptional(),
    results: z
      .array(GoogleCloudRetailV2alphaPredictResponsePredictionResultSchema)
      .meta({
        description:
          'A list of recommended products. The order represents the ranking (from the most relevant product to the least).',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({ description: 'True if the validateOnly property was set in the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for predict method.' })

export type GoogleCloudRetailV2alphaPredictResponse = z.infer<
  typeof GoogleCloudRetailV2alphaPredictResponseSchema
>

export const GoogleCloudRetailV2alphaPurgeMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2alphaPurgeMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaPurgeMetadataSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    failureCount: z
      .string()
      .meta({ description: 'Count of entries that encountered errors while processing.' })
      .exactOptional(),
    successCount: z
      .string()
      .meta({ description: 'Count of entries that were deleted successfully.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the PurgeProducts operation. This will be returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2alphaPurgeProductsMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaPurgeProductsMetadataSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsRequestSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'Required. The filter string to specify the products to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. "*" implies delete all items in a branch. The eligible fields for filtering are: * `availability`: Double quoted Product.availability string. * `create_time` : in ISO 8601 "zulu" format. Supported syntax: * Comparators (">", "<", ">=", "<=", "="). Examples: * create_time <= "2015-02-13T17:05:46Z" * availability = "IN_STOCK" * Conjunctions ("AND") Examples: * create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER" * Disjunctions ("OR") Examples: * create_time <= "2015-02-13T17:05:46Z" OR availability = "IN_STOCK" * Can support nested queries. Examples: * (create_time <= "2015-02-13T17:05:46Z" AND availability = "PREORDER") OR (create_time >= "2015-02-14T13:03:32Z" AND availability = "IN_STOCK") * Filter Limits: * Filter should not contain more than 6 conditions. * Max nesting depth should not exceed 2 levels. Examples queries: * Delete back order products created before a timestamp. create_time <= "2015-02-13T17:05:46Z" OR availability = "BACKORDER"',
      })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any products.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for PurgeProducts method.' })

export type GoogleCloudRetailV2alphaPurgeProductsRequest = z.infer<
  typeof GoogleCloudRetailV2alphaPurgeProductsRequestSchema
>

export const GoogleCloudRetailV2alphaPurgeProductsResponseSchema = z
  .object({
    purgeCount: z
      .string()
      .meta({ description: 'The total count of products purged as a result of the operation.' })
      .exactOptional(),
    purgeSample: z
      .array(z.string())
      .meta({
        description:
          'A sample of the product names that will be deleted. Only populated if `force` is set to false. A max of 100 names will be returned and the names are chosen at random.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the PurgeProductsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  })

export type GoogleCloudRetailV2alphaPurgeProductsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaPurgeProductsResponseSchema
>

export const GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema = z
  .object({
    filter: z
      .string()
      .meta({
        description:
          'Required. The filter string to specify the events to be deleted with a length limit of 5,000 characters. Empty string filter is not allowed. The eligible fields for filtering are: * `eventType`: Double quoted UserEvent.event_type string. * `eventTime`: in ISO 8601 "zulu" format. * `visitorId`: Double quoted string. Specifying this will delete all events associated with a visitor. * `userId`: Double quoted string. Specifying this will delete all events associated with a user. Examples: * Deleting all events in a time range: `eventTime > "2012-04-23T18:25:43.511Z" eventTime < "2012-04-23T18:30:43.511Z"` * Deleting specific eventType in time range: `eventTime > "2012-04-23T18:25:43.511Z" eventType = "detail-page-view"` * Deleting all events for a specific visitor: `visitorId = "visitor1024"` The filtering fields are assumed to have an implicit AND.',
      })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'Actually perform the purge. If `force` is set to false, the method will return the expected purge count without deleting any user events.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for PurgeUserEvents method.' })

export type GoogleCloudRetailV2alphaPurgeUserEventsRequest = z.infer<
  typeof GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaPurgeUserEventsResponseSchema = z
  .object({
    purgedEventsCount: z
      .string()
      .meta({ description: 'The total count of events purged as a result of the operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  })

export type GoogleCloudRetailV2alphaPurgeUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaPurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for `RejoinUserEvents` method.' })

export type GoogleCloudRetailV2alphaRejoinUserEventsMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema = z
  .object({
    userEventRejoinScope: z
      .enum(['USER_EVENT_REJOIN_SCOPE_UNSPECIFIED', 'JOINED_EVENTS', 'UNJOINED_EVENTS'])
      .meta({
        description:
          'The type of the user event rejoin to define the scope and range of the user events to be rejoined with the latest product catalog. Defaults to `USER_EVENT_REJOIN_SCOPE_UNSPECIFIED` if this field is not set, or set to an invalid integer value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for RejoinUserEvents method.' })

export type GoogleCloudRetailV2alphaRejoinUserEventsRequest = z.infer<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema
>

export const GoogleCloudRetailV2alphaRejoinUserEventsResponseSchema = z
  .object({
    rejoinedUserEventsCount: z
      .string()
      .meta({ description: 'Number of user events that were joined with latest product catalog.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `RejoinUserEvents` method.' })

export type GoogleCloudRetailV2alphaRejoinUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2alphaRejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'Required. The attribute name key of the CatalogAttribute to remove.' })
      .exactOptional(),
  })
  .meta({ description: 'Request for CatalogService.RemoveCatalogAttribute method.' })

export type GoogleCloudRetailV2alphaRemoveCatalogAttributeRequest = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveControlRequestSchema = z
  .object({
    controlId: z
      .string()
      .meta({
        description:
          'Required. The id of the control to apply. Assumed to be in the same catalog as the serving config.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for RemoveControl method.' })

export type GoogleCloudRetailV2alphaRemoveControlRequest = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveControlRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema = z
  .object({
    allowMissing: z
      .boolean()
      .meta({
        description:
          'If set to true, and the Product is not found, the fulfillment information will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      })
      .exactOptional(),
    placeIds: z
      .array(z.string())
      .meta({
        description:
          'Required. The IDs for this type, such as the store IDs for "pickup-in-store" or the region IDs for "same-day-delivery", to be removed for this type. At least 1 value is required, and a maximum of 2000 values are allowed. Each value must be a string with a length limit of 10 characters, matching the pattern `[a-zA-Z0-9_-]+`, such as "store1" or "REGION-2". Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    removeTime: z
      .string()
      .meta({
        description:
          'The time when the fulfillment updates are issued, used to prevent out-of-order updates on fulfillment information. If not provided, the internal system time will be used.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The fulfillment type, including commonly used types (such as pickup in store and same day delivery), and custom types. Supported values: * "pickup-in-store" * "ship-to-store" * "same-day-delivery" * "next-day-delivery" * "custom-type-1" * "custom-type-2" * "custom-type-3" * "custom-type-4" * "custom-type-5" If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned. This field directly corresponds to Product.fulfillment_info.type.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ProductService.RemoveFulfillmentPlaces method.' })

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequest = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponse = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  })

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema = z
  .object({
    allowMissing: z
      .boolean()
      .meta({
        description:
          'If set to true, and the Product is not found, the local inventory removal request will still be processed and retained for at most 1 day and processed once the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      })
      .exactOptional(),
    placeIds: z
      .array(z.string())
      .meta({
        description:
          'Required. A list of place IDs to have their inventory deleted. At most 3000 place IDs are allowed per request.',
      })
      .exactOptional(),
    removeTime: z
      .string()
      .meta({
        description:
          'The time when the inventory deletions are issued. Used to prevent out-of-order updates and deletions on local inventory fields. If not provided, the internal system time will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ProductService.RemoveLocalInventories method.' })

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesRequest = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema
>

export const GoogleCloudRetailV2alphaRemoveLocalInventoriesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  })

export type GoogleCloudRetailV2alphaRemoveLocalInventoriesResponse = z.infer<
  typeof GoogleCloudRetailV2alphaRemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema = z
  .object({
    catalogAttribute: GoogleCloudRetailV2alphaCatalogAttributeSchema.meta({
      description: 'Required. The updated CatalogAttribute.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Indicates which fields in the provided CatalogAttribute to update. The following are NOT supported: * CatalogAttribute.key If not set, all supported fields are updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for CatalogService.ReplaceCatalogAttribute method.' })

export type GoogleCloudRetailV2alphaReplaceCatalogAttributeRequest = z.infer<
  typeof GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema
>

export const GoogleCloudRetailV2alphaResumeModelRequestSchema = z
  .object({})
  .meta({ description: 'Request for resuming training of a model.' })

export type GoogleCloudRetailV2alphaResumeModelRequest = z.infer<
  typeof GoogleCloudRetailV2alphaResumeModelRequestSchema
>

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema = z
  .object({
    boost: z
      .float32()
      .meta({
        description:
          'Strength of the condition boost, which should be in [-1, 1]. Negative boost means demotion. Default is 0.0. Setting to 1.0 gives the item a big promotion. However, it does not necessarily mean that the boosted item will be the top result at all times, nor that other items will be excluded. Results could still be shown even when none of them matches the condition. And results that are significantly more relevant to the search query can still trump your heavily favored but irrelevant items. Setting to -1.0 gives the item a big demotion. However, results that are deeply relevant might still be shown. The item will have an upstream battle to get a fairly high ranking, but it is not blocked out completely. Setting to 0.0 means no boost applied. The boosting condition is ignored.',
      })
      .exactOptional(),
    condition: z
      .string()
      .meta({
        description:
          'An expression which specifies a boost condition. The syntax and supported fields are the same as a filter expression. See SearchRequest.filter for detail syntax and limitations. Examples: * To boost products with product ID "product_1" or "product_2", and color "Red" or "Blue": * (id: ANY("product_1", "product_2")) AND (colorFamilies: ANY("Red","Blue"))',
      })
      .exactOptional(),
  })
  .meta({ description: 'Boost applies to products which match a condition.' })

export type GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpec = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema = z
  .object({
    conditionBoostSpecs: z
      .array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema)
      .meta({
        description:
          'Condition boost specifications. If a product matches multiple conditions in the specifictions, boost scores from these specifications are all applied and combined in a non-linear way. Maximum number of specifications is 20.',
      })
      .exactOptional(),
    skipBoostSpecValidation: z
      .boolean()
      .meta({
        description:
          'Whether to skip boostspec validation. If this field is set to true, invalid BoostSpec.condition_boost_specs will be ignored and valid BoostSpec.condition_boost_specs will still be applied.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Boost specification to boost certain items.' })

export type GoogleCloudRetailV2alphaSearchRequestBoostSpec = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema = z
  .object({
    condition: z
      .enum(['CONDITION_UNSPECIFIED', 'DISABLED', 'AUTO'])
      .meta({
        description:
          'The condition under which query expansion should occur. Default to Condition.DISABLED.',
      })
      .exactOptional(),
    pinUnexpandedResults: z
      .boolean()
      .meta({
        description:
          'Whether to pin unexpanded results. If this field is set to true, unexpanded products are always at the top of the search results, followed by the expanded results.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specification to determine under which conditions query expansion should occur.',
  })

export type GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpec = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema = z
  .object({
    mode: z
      .enum(['MODE_UNSPECIFIED', 'SUGGESTION_ONLY', 'AUTO'])
      .meta({
        description:
          'The mode under which spell correction should take effect to replace the original search query. Default to Mode.AUTO.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The specification for query spell correction.' })

export type GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpec = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema
>

export const GoogleCloudRetailV2alphaSearchRequestSchema = z
  .object({
    boostSpec: GoogleCloudRetailV2alphaSearchRequestBoostSpecSchema.meta({
      description:
        'Boost specification to boost certain products. See more details at this [user guide](https://cloud.google.com/retail/docs/boosting). Notice that if both ServingConfig.boost_control_ids and SearchRequest.boost_spec are set, the boost conditions from both places are evaluated. If a search request matches multiple boost conditions, the final boost score is equal to the sum of the boost scores from all matched boost conditions.',
    }).exactOptional(),
    branch: z
      .string()
      .meta({
        description:
          'The branch resource name, such as `projects/*/locations/global/catalogs/default_catalog/branches/0`. Use "default_branch" as the branch ID or leave this field empty, to search products under the default branch.',
      })
      .exactOptional(),
    canonicalFilter: z
      .string()
      .meta({
        description:
          'The default filter that is applied when a user performs a search without checking any filters on the search page. The filter applied to every search request when quality improvement such as query expansion is needed. For example, if a query does not have enough results, an expanded query with SearchRequest.canonical_filter will be returned as a supplement of the original query. This field is strongly recommended to achieve high search quality. See SearchRequest.filter for more details about filter syntax.',
      })
      .exactOptional(),
    dynamicFacetSpec: GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema.meta({
      description:
        'Deprecated. Refer to https://cloud.google.com/retail/docs/configs#dynamic to enable dynamic facets. Do not set this field. The specification for dynamically generated facets. Notice that only textual facets can be dynamically generated.',
    }).exactOptional(),
    entity: z
      .string()
      .meta({
        description:
          'The entity for customers that may run multiple different entities, domains, sites or regions, for example, `Google US`, `Google Ads`, `Waymo`, `google.com`, `youtube.com`, etc. If this is set, it should be exactly matched with UserEvent.entity to get search results boosted by entity.',
      })
      .exactOptional(),
    facetSpecs: z
      .array(GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema)
      .meta({
        description:
          'Facet specifications for faceted search. If empty, no facets are returned. A maximum of 200 values are allowed. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the products being filtered. Filter expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#filter). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Google Cloud Document](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'A 0-indexed integer that specifies the current offset (that is, starting result location, amongst the Products deemed by the API as relevant) in search results. This field is only considered if page_token is unset. If this field is negative, an INVALID_ARGUMENT is returned.',
      })
      .exactOptional(),
    orderBy: z
      .string()
      .meta({
        description:
          'The order in which products are returned. Products can be ordered by a field in an Product object. Leave it unset if ordered by relevance. OrderBy expression is case-sensitive. See more details at this [user guide](https://cloud.google.com/retail/docs/filter-and-order#order). If this field is unrecognizable, an INVALID_ARGUMENT is returned.',
      })
      .exactOptional(),
    pageCategories: z
      .array(z.string())
      .meta({
        description:
          'The categories associated with a category page. Must be set for category navigation queries to achieve good search quality. The format should be the same as UserEvent.page_categories; To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategories" : ["Sales > 2017 Black Friday Deals"].',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Maximum number of Products to return. If unspecified, defaults to a reasonable value. The maximum allowed value is 120. Values above 120 will be coerced to 120. If this field is negative, an INVALID_ARGUMENT is returned.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'A page token SearchResponse.next_page_token, received from a previous SearchService.Search call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to SearchService.Search must match the call that provided the page token. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    personalizationSpec: GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema.meta({
      description:
        'The specification for personalization. Notice that if both ServingConfig.personalization_spec and SearchRequest.personalization_spec are set. SearchRequest.personalization_spec will override ServingConfig.personalization_spec.',
    }).exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Raw search query. If this field is empty, the request is considered a category browsing request and returned results are based on filter and page_categories.',
      })
      .exactOptional(),
    queryExpansionSpec: GoogleCloudRetailV2alphaSearchRequestQueryExpansionSpecSchema.meta({
      description:
        'The query expansion specification that specifies the conditions under which query expansion will occur. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#query_expansion).',
    }).exactOptional(),
    relevanceThreshold: z
      .enum(['RELEVANCE_THRESHOLD_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'LOWEST'])
      .meta({
        description:
          'The relevance threshold of the search results. Defaults to RelevanceThreshold.HIGH, which means only the most relevant results are shown, and the least number of results are returned. See more details at this [user guide](https://cloud.google.com/retail/docs/result-size#relevance_thresholding).',
      })
      .exactOptional(),
    searchMode: z
      .enum(['SEARCH_MODE_UNSPECIFIED', 'PRODUCT_SEARCH_ONLY', 'FACETED_SEARCH_ONLY'])
      .meta({
        description:
          'The search mode of the search request. If not specified, a single search request triggers both product search and faceted search.',
      })
      .exactOptional(),
    spellCorrectionSpec: GoogleCloudRetailV2alphaSearchRequestSpellCorrectionSpecSchema.meta({
      description:
        'The spell correction specification that specifies the mode under which spell correction will take effect.',
    }).exactOptional(),
    userInfo: GoogleCloudRetailV2alphaUserInfoSchema.meta({
      description: 'User information.',
    }).exactOptional(),
    variantRollupKeys: z
      .array(z.string())
      .meta({
        description:
          'The keys to fetch and rollup the matching variant Products attributes, FulfillmentInfo or LocalInventorys attributes. The attributes from all the matching variant Products or LocalInventorys are merged and de-duplicated. Notice that rollup attributes will lead to extra query latency. Maximum number of keys is 30. For FulfillmentInfo, a fulfillment type and a fulfillment ID must be provided in the format of "fulfillmentType.fulfillmentId". E.g., in "pickupInStore.store123", "pickupInStore" is fulfillment type and "store123" is the store ID. Supported keys are: * colorFamilies * price * originalPrice * discount * variantId * inventory(place_id,price) * inventory(place_id,original_price) * inventory(place_id,attributes.key), where key is any key in the Product.local_inventories.attributes map. * attributes.key, where key is any key in the Product.attributes map. * pickupInStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "pickup-in-store". * shipToStore.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "ship-to-store". * sameDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "same-day-delivery". * nextDayDelivery.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "next-day-delivery". * customFulfillment1.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-1". * customFulfillment2.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-2". * customFulfillment3.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-3". * customFulfillment4.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-4". * customFulfillment5.id, where id is any FulfillmentInfo.place_ids for FulfillmentInfo.type "custom-type-5". If this field is set to an invalid value other than these, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
    visitorId: z
      .string()
      .meta({
        description:
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor logs in or out of the website. This should be the same identifier as UserEvent.visitor_id. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for SearchService.Search method.' })

export type GoogleCloudRetailV2alphaSearchRequest = z.infer<
  typeof GoogleCloudRetailV2alphaSearchRequestSchema
>

export const GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema = z
  .object({
    expandedQuery: z
      .boolean()
      .meta({ description: 'Bool describing whether query expansion has occurred.' })
      .exactOptional(),
    pinnedResultCount: z
      .string()
      .meta({
        description:
          'Number of pinned results. This field will only be set when expansion happens and SearchRequest.QueryExpansionSpec.pin_unexpanded_results is set to true.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Information describing query expansion including whether expansion has occurred.',
  })

export type GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfo = z.infer<
  typeof GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema
>

export const GoogleCloudRetailV2alphaSearchResponseSearchResultSchema = z
  .object({
    id: z.string().meta({ description: 'Product.id of the searched Product.' }).exactOptional(),
    matchingVariantCount: z
      .int32()
      .meta({ description: 'The count of matched variant Products.' })
      .exactOptional(),
    matchingVariantFields: z
      .record(z.string(), z.string())
      .meta({
        description:
          'If a variant Product matches the search query, this map indicates which Product fields are matched. The key is the Product.name, the value is a field mask of the matched Product fields. If matched attributes cannot be determined, this map will be empty. For example, a key "sku1" with field mask "products.color_info" indicates there is a match between "sku1" ColorInfo and the query.',
      })
      .exactOptional(),
    personalLabels: z
      .array(z.string())
      .meta({
        description:
          'Specifies previous events related to this product for this user based on UserEvent with same SearchRequest.visitor_id or UserInfo.user_id. This is set only when SearchRequest.PersonalizationSpec.mode is SearchRequest.PersonalizationSpec.Mode.AUTO. Possible values: * `purchased`: Indicates that this product has been purchased before.',
      })
      .exactOptional(),
    product: GoogleCloudRetailV2alphaProductSchema.meta({
      description:
        'The product data snippet in the search response. Only Product.name is guaranteed to be populated. Product.variants contains the product variants that match the search query. If there are multiple product variants matching the query, top 5 most relevant product variants are returned and ordered by relevancy. If relevancy can be deternmined, use matching_variant_fields to look up matched product variants fields. If relevancy cannot be determined, e.g. when searching "shoe" all products in a shoe product can be a match, 5 product variants are returned but order is meaningless.',
    }).exactOptional(),
    variantRollupValues: z
      .record(z.string(), z.any())
      .meta({
        description:
          'The rollup matching variant Product attributes. The key is one of the SearchRequest.variant_rollup_keys. The values are the merged and de-duplicated Product attributes. Notice that the rollup values are respect filter. For example, when filtering by "colorFamilies:ANY(\\"red\\")" and rollup "colorFamilies", only "red" is returned. For textual and numerical attributes, the rollup values is a list of string or double values with type google.protobuf.ListValue. For example, if there are two variants with colors "red" and "blue", the rollup values are { key: "colorFamilies" value { list_value { values { string_value: "red" } values { string_value: "blue" } } } } For FulfillmentInfo, the rollup values is a double value with type google.protobuf.Value. For example, `{key: "pickupInStore.store1" value { number_value: 10 }}` means a there are 10 variants in this product are available in the store "store1".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the search results.' })

export type GoogleCloudRetailV2alphaSearchResponseSearchResult = z.infer<
  typeof GoogleCloudRetailV2alphaSearchResponseSearchResultSchema
>

export const GoogleCloudRetailV2alphaSearchResponseSchema = z
  .object({
    appliedControls: z
      .array(z.string())
      .meta({
        description:
          'The fully qualified resource name of applied [controls](https://cloud.google.com/retail/docs/serving-control-rules).',
      })
      .exactOptional(),
    attributionToken: z
      .string()
      .meta({
        description:
          'A unique search token. This should be included in the UserEvent logs resulting from this search, which enables accurate attribution of search model performance.',
      })
      .exactOptional(),
    correctedQuery: z
      .string()
      .meta({
        description:
          'Contains the spell corrected query, if found. If the spell correction type is AUTOMATIC, then the search results are based on corrected_query. Otherwise the original query is used for search.',
      })
      .exactOptional(),
    experimentInfo: z
      .array(GoogleCloudRetailV2alphaExperimentInfoSchema)
      .meta({
        description:
          'Metadata related to A/B testing Experiment associated with this response. Only exists when an experiment is triggered.',
      })
      .exactOptional(),
    facets: z
      .array(GoogleCloudRetailV2alphaSearchResponseFacetSchema)
      .meta({ description: 'Results of facets requested by user.' })
      .exactOptional(),
    invalidConditionBoostSpecs: z
      .array(GoogleCloudRetailV2alphaSearchRequestBoostSpecConditionBoostSpecSchema)
      .meta({
        description:
          'The invalid SearchRequest.BoostSpec.condition_boost_specs that are not applied during serving.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as SearchRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    queryExpansionInfo: GoogleCloudRetailV2alphaSearchResponseQueryExpansionInfoSchema.meta({
      description: 'Query expansion information for the returned results.',
    }).exactOptional(),
    redirectUri: z
      .string()
      .meta({
        description:
          'The URI of a customer-defined redirect page. If redirect action is triggered, no search is performed, and only redirect_uri and attribution_token are set in the response.',
      })
      .exactOptional(),
    results: z
      .array(GoogleCloudRetailV2alphaSearchResponseSearchResultSchema)
      .meta({ description: 'A list of matched items. The order represents the ranking.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description:
          'The estimated total count of matched items irrespective of pagination. The count of results returned by pagination may be less than the total_size that matches.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for SearchService.Search method.' })

export type GoogleCloudRetailV2alphaSearchResponse = z.infer<
  typeof GoogleCloudRetailV2alphaSearchResponseSchema
>

export const GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema = z
  .object({
    branchId: z
      .string()
      .meta({
        description:
          'The final component of the resource name of a branch. This field must be one of "0", "1" or "2". Otherwise, an INVALID_ARGUMENT error is returned. If there are no sufficient active products in the targeted branch and force is not set, a FAILED_PRECONDITION error is returned.',
      })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          'If set to true, it permits switching to a branch with branch_id even if it has no sufficient active products.',
      })
      .exactOptional(),
    note: z
      .string()
      .meta({
        description:
          'Some note on this request, this can be retrieved by CatalogService.GetDefaultBranch before next valid default branch set occurs. This field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message to set a specified branch as new default_branch.' })

export type GoogleCloudRetailV2alphaSetDefaultBranchRequest = z.infer<
  typeof GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema
>

export const GoogleCloudRetailV2alphaSetInventoryMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  })

export type GoogleCloudRetailV2alphaSetInventoryMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaSetInventoryMetadataSchema
>

export const GoogleCloudRetailV2alphaSetInventoryRequestSchema = z
  .object({
    allowMissing: z
      .boolean()
      .meta({
        description:
          'If set to true, and the Product with name Product.name is not found, the inventory update will still be processed and retained for at most 1 day until the Product is created. If set to false, a NOT_FOUND error is returned if the Product is not found.',
      })
      .exactOptional(),
    inventory: GoogleCloudRetailV2alphaProductSchema.meta({
      description:
        'Required. The inventory information to update. The allowable fields to update are: * Product.price_info * Product.availability * Product.available_quantity * Product.fulfillment_info The updated inventory fields must be specified in SetInventoryRequest.set_mask. If SetInventoryRequest.inventory.name is empty or invalid, an INVALID_ARGUMENT error is returned. If the caller does not have permission to update the Product named in Product.name, regardless of whether or not it exists, a PERMISSION_DENIED error is returned. If the Product to update does not have existing inventory information, the provided inventory information will be inserted. If the Product to update has existing inventory information, the provided inventory information will be merged while respecting the last update time for each inventory field, using the provided or default value for SetInventoryRequest.set_time. The caller can replace place IDs for a subset of fulfillment types in the following ways: * Adds "fulfillment_info" in SetInventoryRequest.set_mask * Specifies only the desired fulfillment types and corresponding place IDs to update in SetInventoryRequest.inventory.fulfillment_info The caller can clear all place IDs from a subset of fulfillment types in the following ways: * Adds "fulfillment_info" in SetInventoryRequest.set_mask * Specifies only the desired fulfillment types to clear in SetInventoryRequest.inventory.fulfillment_info * Checks that only the desired fulfillment info types have empty SetInventoryRequest.inventory.fulfillment_info.place_ids The last update time is recorded for the following inventory fields: * Product.price_info * Product.availability * Product.available_quantity * Product.fulfillment_info If a full overwrite of inventory information while ignoring timestamps is needed, ProductService.UpdateProduct should be invoked instead.',
    }).exactOptional(),
    setMask: z
      .string()
      .meta({
        description:
          'Indicates which inventory fields in the provided Product to update. At least one field must be provided. If an unsupported or unknown field is provided, an INVALID_ARGUMENT error is returned and the entire update will be ignored.',
      })
      .exactOptional(),
    setTime: z
      .string()
      .meta({
        description:
          'The time when the request is issued, used to prevent out-of-order updates on inventory fields with the last update time recorded. If not provided, the internal system time will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ProductService.SetInventory method.' })

export type GoogleCloudRetailV2alphaSetInventoryRequest = z.infer<
  typeof GoogleCloudRetailV2alphaSetInventoryRequestSchema
>

export const GoogleCloudRetailV2alphaSetInventoryResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  })

export type GoogleCloudRetailV2alphaSetInventoryResponse = z.infer<
  typeof GoogleCloudRetailV2alphaSetInventoryResponseSchema
>

export const GoogleCloudRetailV2alphaTuneModelMetadataSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a tune operation.' })

export type GoogleCloudRetailV2alphaTuneModelMetadata = z.infer<
  typeof GoogleCloudRetailV2alphaTuneModelMetadataSchema
>

export const GoogleCloudRetailV2alphaTuneModelRequestSchema = z
  .object({})
  .meta({
    description:
      'Request to manually start a tuning process now (instead of waiting for the periodically scheduled tuning to happen).',
  })

export type GoogleCloudRetailV2alphaTuneModelRequest = z.infer<
  typeof GoogleCloudRetailV2alphaTuneModelRequestSchema
>

export const GoogleCloudRetailV2alphaTuneModelResponseSchema = z
  .object({})
  .meta({ description: 'Response associated with a tune operation.' })

export type GoogleCloudRetailV2alphaTuneModelResponse = z.infer<
  typeof GoogleCloudRetailV2alphaTuneModelResponseSchema
>

export const GoogleCloudRetailV2betaAddFulfillmentPlacesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the AddFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2betaAddFulfillmentPlacesMetadata = z.infer<
  typeof GoogleCloudRetailV2betaAddFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2betaAddFulfillmentPlacesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the AddFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.AddFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2betaAddFulfillmentPlacesResponse = z.infer<
  typeof GoogleCloudRetailV2betaAddFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2betaAddLocalInventoriesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the AddLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.AddLocalInventories method.',
  })

export type GoogleCloudRetailV2betaAddLocalInventoriesMetadata = z.infer<
  typeof GoogleCloudRetailV2betaAddLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2betaAddLocalInventoriesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the ProductService.AddLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.AddLocalInventories method.',
  })

export type GoogleCloudRetailV2betaAddLocalInventoriesResponse = z.infer<
  typeof GoogleCloudRetailV2betaAddLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2betaBigQueryOutputResultSchema = z
  .object({
    datasetId: z.string().meta({ description: 'The ID of a BigQuery Dataset.' }).exactOptional(),
    tableId: z.string().meta({ description: 'The ID of a BigQuery Table.' }).exactOptional(),
  })
  .meta({ description: 'A BigQuery output result.' })

export type GoogleCloudRetailV2betaBigQueryOutputResult = z.infer<
  typeof GoogleCloudRetailV2betaBigQueryOutputResultSchema
>

export const GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Common metadata related to the progress of the operations.' })

export type GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadata = z.infer<
  typeof GoogleCloudRetailV2betaCreateMerchantCenterAccountLinkMetadataSchema
>

export const GoogleCloudRetailV2betaCreateModelMetadataSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The resource name of the model that this create applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a create operation.' })

export type GoogleCloudRetailV2betaCreateModelMetadata = z.infer<
  typeof GoogleCloudRetailV2betaCreateModelMetadataSchema
>

export const GoogleCloudRetailV2betaExportErrorsConfigSchema = z
  .object({
    gcsPrefix: z
      .string()
      .meta({
        description:
          'Google Cloud Storage path for import errors. This must be an empty, existing Cloud Storage bucket. Export errors will be written to a file in this bucket, one per line, as a JSON-encoded `google.rpc.Status` message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of destination for Export related errors.' })

export type GoogleCloudRetailV2betaExportErrorsConfig = z.infer<
  typeof GoogleCloudRetailV2betaExportErrorsConfigSchema
>

export const GoogleCloudRetailV2betaExportMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the Export operation. This is returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2betaExportMetadata = z.infer<
  typeof GoogleCloudRetailV2betaExportMetadataSchema
>

export const GoogleCloudRetailV2betaGcsOutputResultSchema = z
  .object({ outputUri: z.string().meta({ description: 'The uri of Gcs output' }).exactOptional() })
  .meta({ description: 'A Gcs output result.' })

export type GoogleCloudRetailV2betaGcsOutputResult = z.infer<
  typeof GoogleCloudRetailV2betaGcsOutputResultSchema
>

export const GoogleCloudRetailV2betaOutputResultSchema = z
  .object({
    bigqueryResult: z
      .array(GoogleCloudRetailV2betaBigQueryOutputResultSchema)
      .meta({ description: 'The BigQuery location where the result is stored.' })
      .exactOptional(),
    gcsResult: z
      .array(GoogleCloudRetailV2betaGcsOutputResultSchema)
      .meta({ description: 'The Google Cloud Storage location where the result is stored.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Output result that stores the information about where the exported data is stored.',
  })

export type GoogleCloudRetailV2betaOutputResult = z.infer<
  typeof GoogleCloudRetailV2betaOutputResultSchema
>

export const GoogleCloudRetailV2betaExportProductsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2betaExportErrorsConfigSchema.meta({
      description: 'This field is never set.',
    }).exactOptional(),
    outputResult: GoogleCloudRetailV2betaOutputResultSchema.meta({
      description: 'Output result indicating where the data were exported to.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ExportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2betaExportProductsResponse = z.infer<
  typeof GoogleCloudRetailV2betaExportProductsResponseSchema
>

export const GoogleCloudRetailV2betaExportUserEventsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2betaExportErrorsConfigSchema.meta({
      description: 'This field is never set.',
    }).exactOptional(),
    outputResult: GoogleCloudRetailV2betaOutputResultSchema.meta({
      description: 'Output result indicating where the data were exported to.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ExportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2betaExportUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2betaExportUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaImportCompletionDataResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportCompletionDataRequest. If the long running operation is done, this message is returned by the google.longrunning.Operations.response field if the operation is successful.',
  })

export type GoogleCloudRetailV2betaImportCompletionDataResponse = z.infer<
  typeof GoogleCloudRetailV2betaImportCompletionDataResponseSchema
>

export const GoogleCloudRetailV2betaImportErrorsConfigSchema = z
  .object({
    gcsPrefix: z
      .string()
      .meta({
        description:
          'Google Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors are written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of destination for Import related errors.' })

export type GoogleCloudRetailV2betaImportErrorsConfig = z.infer<
  typeof GoogleCloudRetailV2betaImportErrorsConfigSchema
>

export const GoogleCloudRetailV2betaImportMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'Operation create time.' }).exactOptional(),
    failureCount: z
      .string()
      .meta({ description: 'Count of entries that encountered errors while processing.' })
      .exactOptional(),
    notificationPubsubTopic: z
      .string()
      .meta({
        description:
          'Pub/Sub topic for receiving notification. If this field is set, when the import is finished, a notification is sent to specified Pub/Sub topic. The message data is JSON string of a Operation. Format of the Pub/Sub topic is `projects/{project}/topics/{topic}`.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'Deprecated. This field is never set.' })
      .exactOptional(),
    successCount: z
      .string()
      .meta({ description: 'Count of entries that were processed successfully.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Operation last update time. If the operation is done, this is also the finish time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata related to the progress of the Import operation. This is returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2betaImportMetadata = z.infer<
  typeof GoogleCloudRetailV2betaImportMetadataSchema
>

export const GoogleCloudRetailV2betaImportProductsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2betaImportErrorsConfigSchema.meta({
      description: 'Echoes the destination for the complete errors in the request if set.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportProductsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2betaImportProductsResponse = z.infer<
  typeof GoogleCloudRetailV2betaImportProductsResponseSchema
>

export const GoogleCloudRetailV2betaUserEventImportSummarySchema = z
  .object({
    joinedEventsCount: z
      .string()
      .meta({
        description: 'Count of user events imported with complete existing catalog information.',
      })
      .exactOptional(),
    unjoinedEventsCount: z
      .string()
      .meta({
        description:
          'Count of user events imported, but with catalog information not found in the imported catalog.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of import result. The UserEventImportSummary summarizes the import status for user events.',
  })

export type GoogleCloudRetailV2betaUserEventImportSummary = z.infer<
  typeof GoogleCloudRetailV2betaUserEventImportSummarySchema
>

export const GoogleCloudRetailV2betaImportUserEventsResponseSchema = z
  .object({
    errorSamples: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'A sample of errors encountered while processing the request.' })
      .exactOptional(),
    errorsConfig: GoogleCloudRetailV2betaImportErrorsConfigSchema.meta({
      description:
        'Echoes the destination for the complete errors if this field was set in the request.',
    }).exactOptional(),
    importSummary: GoogleCloudRetailV2betaUserEventImportSummarySchema.meta({
      description: 'Aggregated statistics of user event import status.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  })

export type GoogleCloudRetailV2betaImportUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2betaImportUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema = z
  .object({
    primaryFeedId: z
      .string()
      .meta({ description: 'Merchant Center primary feed ID.' })
      .exactOptional(),
    primaryFeedName: z
      .string()
      .meta({
        description:
          'Merchant Center primary feed name. The name is used for the display purposes only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Merchant Center Feed filter criterion.' })

export type GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilter = z.infer<
  typeof GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema
>

export const GoogleCloudRetailV2betaMerchantCenterAccountLinkSchema = z
  .object({
    branchId: z
      .string()
      .meta({
        description:
          "Required. The branch id (e.g. 0/1/2) within the catalog that products from merchant_center_account_id are streamed to. When updating this field, an empty value will use the currently configured default branch. However, changing the default branch later on won't change the linked branch here. A single branch id can only have one linked merchant center account id.",
      })
      .exactOptional(),
    feedFilters: z
      .array(GoogleCloudRetailV2betaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema)
      .meta({
        description:
          'Criteria for the Merchant Center feeds to be ingested via the link. All offers will be ingested if the list is empty. Otherwise the offers will be ingested from selected feeds.',
      })
      .exactOptional(),
    feedLabel: z
      .string()
      .meta({
        description:
          'The FeedLabel used to perform filtering. Note: this replaces [region_id](https://developers.google.com/shopping-content/reference/rest/v2.1/products#Product.FIELDS.feed_label). Example value: `US`. Example value: `FeedLabel1`.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Output only. Immutable. MerchantCenterAccountLink identifier, which is the final component of name. This field is auto generated and follows the convention: `BranchId_MerchantCenterAccountId`. `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/id_1`.',
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Language of the title/description and other string attributes. Use language tags defined by [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). ISO 639-1. This specifies the language of offers in Merchant Center that will be accepted. If empty, no language filtering will be performed. Example value: `en`.',
      })
      .exactOptional(),
    merchantCenterAccountId: z
      .string()
      .meta({
        description:
          'Required. The linked [Merchant center account id](https://developers.google.com/shopping-content/guides/accountstatuses). The account must be a standalone account or a sub-account of a MCA.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Immutable. Full resource name of the Merchant Center Account Link, such as `projects/*/locations/global/catalogs/default_catalog/merchantCenterAccountLinks/merchant_center_account_link`.',
        readOnly: true,
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Output only. Google Cloud project ID.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'ACTIVE', 'FAILED'])
      .meta({ description: 'Output only. Represents the state of the link.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a link between a Merchant Center account and a branch. Once a link is established, products from the linked merchant center account will be streamed to the linked branch.',
  })

export type GoogleCloudRetailV2betaMerchantCenterAccountLink = z.infer<
  typeof GoogleCloudRetailV2betaMerchantCenterAccountLinkSchema
>

export const GoogleCloudRetailV2betaModelServingConfigListSchema = z
  .object({
    servingConfigIds: z
      .array(z.string())
      .meta({
        description:
          'Optional. A set of valid serving configs that may be used for `PAGE_OPTIMIZATION`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an ordered combination of valid serving configs, which can be used for `PAGE_OPTIMIZATION` recommendations.',
  })

export type GoogleCloudRetailV2betaModelServingConfigList = z.infer<
  typeof GoogleCloudRetailV2betaModelServingConfigListSchema
>

export const GoogleCloudRetailV2betaModelSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp the Recommendation Model was created at.',
        readOnly: true,
      })
      .exactOptional(),
    dataState: z
      .enum(['DATA_STATE_UNSPECIFIED', 'DATA_OK', 'DATA_ERROR'])
      .meta({
        description:
          'Output only. The state of data requirements for this model: `DATA_OK` and `DATA_ERROR`. Recommendation model cannot be trained if the data is in `DATA_ERROR` state. Recommendation model can have `DATA_ERROR` state even if serving state is `ACTIVE`: models were trained successfully before, but cannot be refreshed because model no longer has sufficient data for training.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name of the model. Should be human readable, used to display Recommendation Models in the Retail Cloud Console Dashboard. UTF-8 encoded string with limit of 1024 characters.',
      })
      .exactOptional(),
    filteringOption: z
      .enum([
        'RECOMMENDATIONS_FILTERING_OPTION_UNSPECIFIED',
        'RECOMMENDATIONS_FILTERING_DISABLED',
        'RECOMMENDATIONS_FILTERING_ENABLED',
      ])
      .meta({
        description:
          'Optional. If `RECOMMENDATIONS_FILTERING_ENABLED`, recommendation filtering by attributes is enabled for the model.',
      })
      .exactOptional(),
    lastTuneTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the latest successful tune finished.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The fully qualified resource name of the model. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}` catalog_id has char limit of 50. recommendation_model_id has char limit of 40.',
      })
      .exactOptional(),
    optimizationObjective: z
      .string()
      .meta({
        description:
          'Optional. The optimization objective e.g. `cvr`. Currently supported values: `ctr`, `cvr`, `revenue-per-order`. If not specified, we choose default based on model type. Default depends on type of recommendation: `recommended-for-you` => `ctr` `others-you-may-like` => `ctr` `frequently-bought-together` => `revenue_per_order` This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      })
      .exactOptional(),
    periodicTuningState: z
      .enum([
        'PERIODIC_TUNING_STATE_UNSPECIFIED',
        'PERIODIC_TUNING_DISABLED',
        'ALL_TUNING_DISABLED',
        'PERIODIC_TUNING_ENABLED',
      ])
      .meta({
        description:
          'Optional. The state of periodic tuning. The period we use is 3 months - to do a one-off tune earlier use the `TuneModel` method. Default value is `PERIODIC_TUNING_ENABLED`.',
      })
      .exactOptional(),
    servingConfigLists: z
      .array(GoogleCloudRetailV2betaModelServingConfigListSchema)
      .meta({
        description:
          'Output only. The list of valid serving configs associated with the PageOptimizationConfig.',
        readOnly: true,
      })
      .exactOptional(),
    servingState: z
      .enum(['SERVING_STATE_UNSPECIFIED', 'INACTIVE', 'ACTIVE', 'TUNED'])
      .meta({
        description: 'Output only. The serving state of the model: `ACTIVE`, `NOT_ACTIVE`.',
        readOnly: true,
      })
      .exactOptional(),
    trainingState: z
      .enum(['TRAINING_STATE_UNSPECIFIED', 'PAUSED', 'TRAINING'])
      .meta({
        description:
          'Optional. The training state that the model is in (e.g. `TRAINING` or `PAUSED`). Since part of the cost of running the service is frequency of training - this can be used to determine when to train model in order to control cost. If not specified: the default value for `CreateModel` method is `TRAINING`. The default value for `UpdateModel` method is to keep the state the same as before.',
      })
      .exactOptional(),
    tuningOperation: z
      .string()
      .meta({
        description:
          'Output only. The tune operation associated with the model. Can be used to determine if there is an ongoing tune for this recommendation. Empty field implies no tune is goig on.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Required. The type of model e.g. `home-page`. Currently supported values: `recommended-for-you`, `others-you-may-like`, `frequently-bought-together`, `page-optimization`, `similar-items`, `buy-it-again`, `on-sale-items`, and `recently-viewed`(readonly value). This field together with optimization_objective describe model metadata to use to control model training and serving. See https://cloud.google.com/retail/docs/models for more details on what the model metadata control and which combination of parameters are valid. For invalid combinations of parameters (e.g. type = `frequently-bought-together` and optimization_objective = `ctr`), you receive an error 400 if you try to create/update a recommendation with this set of knobs.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp the Recommendation Model was last updated. E.g. if a Recommendation Model was paused - this would be the time the pause was initiated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata that describes the training and serving parameters of a Model. A Model can be associated with a ServingConfig and then queried through the Predict API.',
  })

export type GoogleCloudRetailV2betaModel = z.infer<typeof GoogleCloudRetailV2betaModelSchema>

export const GoogleCloudRetailV2betaPurgeMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the Purge operation. This will be returned by the google.longrunning.Operation.metadata field.',
  })

export type GoogleCloudRetailV2betaPurgeMetadata = z.infer<
  typeof GoogleCloudRetailV2betaPurgeMetadataSchema
>

export const GoogleCloudRetailV2betaPurgeUserEventsResponseSchema = z
  .object({
    purgedEventsCount: z
      .string()
      .meta({ description: 'The total count of events purged as a result of the operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response of the PurgeUserEventsRequest. If the long running operation is successfully done, then this message is returned by the google.longrunning.Operations.response field.',
  })

export type GoogleCloudRetailV2betaPurgeUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2betaPurgeUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaRejoinUserEventsMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata for `RejoinUserEvents` method.' })

export type GoogleCloudRetailV2betaRejoinUserEventsMetadata = z.infer<
  typeof GoogleCloudRetailV2betaRejoinUserEventsMetadataSchema
>

export const GoogleCloudRetailV2betaRejoinUserEventsResponseSchema = z
  .object({
    rejoinedUserEventsCount: z
      .string()
      .meta({ description: 'Number of user events that were joined with latest product catalog.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `RejoinUserEvents` method.' })

export type GoogleCloudRetailV2betaRejoinUserEventsResponse = z.infer<
  typeof GoogleCloudRetailV2betaRejoinUserEventsResponseSchema
>

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the RemoveFulfillmentPlaces operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadata = z.infer<
  typeof GoogleCloudRetailV2betaRemoveFulfillmentPlacesMetadataSchema
>

export const GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the RemoveFulfillmentPlacesRequest. Currently empty because there is no meaningful response populated from the ProductService.RemoveFulfillmentPlaces method.',
  })

export type GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponse = z.infer<
  typeof GoogleCloudRetailV2betaRemoveFulfillmentPlacesResponseSchema
>

export const GoogleCloudRetailV2betaRemoveLocalInventoriesMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the RemoveLocalInventories operation. Currently empty because there is no meaningful metadata populated from the ProductService.RemoveLocalInventories method.',
  })

export type GoogleCloudRetailV2betaRemoveLocalInventoriesMetadata = z.infer<
  typeof GoogleCloudRetailV2betaRemoveLocalInventoriesMetadataSchema
>

export const GoogleCloudRetailV2betaRemoveLocalInventoriesResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the ProductService.RemoveLocalInventories API. Currently empty because there is no meaningful response populated from the ProductService.RemoveLocalInventories method.',
  })

export type GoogleCloudRetailV2betaRemoveLocalInventoriesResponse = z.infer<
  typeof GoogleCloudRetailV2betaRemoveLocalInventoriesResponseSchema
>

export const GoogleCloudRetailV2betaSetInventoryMetadataSchema = z
  .object({})
  .meta({
    description:
      'Metadata related to the progress of the SetInventory operation. Currently empty because there is no meaningful metadata populated from the ProductService.SetInventory method.',
  })

export type GoogleCloudRetailV2betaSetInventoryMetadata = z.infer<
  typeof GoogleCloudRetailV2betaSetInventoryMetadataSchema
>

export const GoogleCloudRetailV2betaSetInventoryResponseSchema = z
  .object({})
  .meta({
    description:
      'Response of the SetInventoryRequest. Currently empty because there is no meaningful response populated from the ProductService.SetInventory method.',
  })

export type GoogleCloudRetailV2betaSetInventoryResponse = z.infer<
  typeof GoogleCloudRetailV2betaSetInventoryResponseSchema
>

export const GoogleCloudRetailV2betaTuneModelMetadataSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'The resource name of the model that this tune applies to. Format: `projects/{project_number}/locations/{location_id}/catalogs/{catalog_id}/models/{model_id}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with a tune operation.' })

export type GoogleCloudRetailV2betaTuneModelMetadata = z.infer<
  typeof GoogleCloudRetailV2betaTuneModelMetadataSchema
>

export const GoogleCloudRetailV2betaTuneModelResponseSchema = z
  .object({})
  .meta({ description: 'Response associated with a tune operation.' })

export type GoogleCloudRetailV2betaTuneModelResponse = z.infer<
  typeof GoogleCloudRetailV2betaTuneModelResponseSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ attributesConfig: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaAddCatalogAttributeRequestSchema,
  response: GoogleCloudRetailV2alphaAttributesConfigSchema,
})

export const postV2alphaAttributesConfigBatchRemoveCatalogAttributesHandler = defineHandler({
  param: z.object({ attributesConfig: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesRequestSchema,
  response: GoogleCloudRetailV2alphaBatchRemoveCatalogAttributesResponseSchema,
})

export const postV2alphaAttributesConfigRemoveCatalogAttributeHandler = defineHandler({
  param: z.object({ attributesConfig: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaRemoveCatalogAttributeRequestSchema,
  response: GoogleCloudRetailV2alphaAttributesConfigSchema,
})

export const postV2alphaAttributesConfigReplaceCatalogAttributeHandler = defineHandler({
  param: z.object({ attributesConfig: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaReplaceCatalogAttributeRequestSchema,
  response: GoogleCloudRetailV2alphaAttributesConfigSchema,
})

export const getV2alphaCatalogCompleteQueryHandler = defineHandler({
  param: z.object({ catalog: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dataset: z.string().exactOptional(),
    deviceType: z.string().exactOptional(),
    enableAttributeSuggestions: z.stringbool().exactOptional(),
    entity: z.string().exactOptional(),
    languageCodes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxSuggestions: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    visitorId: z.string().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaCompleteQueryResponseSchema,
})

export const getV2alphaCatalogGetDefaultBranchHandler = defineHandler({
  param: z.object({ catalog: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaGetDefaultBranchResponseSchema,
})

export const postV2alphaCatalogSetDefaultBranchHandler = defineHandler({
  param: z.object({ catalog: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaSetDefaultBranchRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV2alphaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    parent: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema,
  response: GoogleLongrunningOperationSchema,
})

export const deleteV2alphaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV2alphaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaServingConfigSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})

export const getV2alphaNameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV2alphaNamePauseHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaPauseModelRequestSchema,
  response: GoogleCloudRetailV2alphaModelSchema,
})

export const postV2alphaNameResumeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaResumeModelRequestSchema,
  response: GoogleCloudRetailV2alphaModelSchema,
})

export const postV2alphaNameSetInventoryHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaSetInventoryRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaNameTuneHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaTuneModelRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentCatalogsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaListCatalogsResponseSchema,
})

export const postV2alphaParentCompletionDataImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaImportCompletionDataRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentControlsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaListControlsResponseSchema,
})

export const postV2alphaParentControlsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    controlId: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaControlSchema,
  response: GoogleCloudRetailV2alphaControlSchema,
})

export const getV2alphaParentMerchantCenterAccountLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema,
})

export const getV2alphaParentModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaListModelsResponseSchema,
})

export const postV2alphaParentModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dryRun: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaModelSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentProductsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
    requireTotalSize: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaListProductsResponseSchema,
})

export const postV2alphaParentProductsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    productId: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaProductSchema,
  response: GoogleCloudRetailV2alphaProductSchema,
})

export const postV2alphaParentProductsImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaImportProductsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentProductsPurgeHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaPurgeProductsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2alphaParentServingConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudRetailV2alphaListServingConfigsResponseSchema,
})

export const postV2alphaParentServingConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    servingConfigId: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaServingConfigSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})

export const getV2alphaParentUserEventsCollectHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    ets: z.string().exactOptional(),
    prebuiltRule: z.string().exactOptional(),
    rawJson: z.string().exactOptional(),
    uri: z.string().exactOptional(),
    userEvent: z.string().exactOptional(),
  }),
  response: GoogleApiHttpBodySchema,
})

export const postV2alphaParentUserEventsImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaImportUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentUserEventsPurgeHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentUserEventsRejoinHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaParentUserEventsWriteHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    writeAsync: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaUserEventSchema,
  response: GoogleCloudRetailV2alphaUserEventSchema,
})

export const postV2alphaPlacementPredictHandler = defineHandler({
  param: z.object({ placement: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaPredictRequestSchema,
  response: GoogleCloudRetailV2alphaPredictResponseSchema,
})

export const postV2alphaPlacementSearchHandler = defineHandler({
  param: z.object({ placement: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaSearchRequestSchema,
  response: GoogleCloudRetailV2alphaSearchResponseSchema,
})

export const postV2alphaProductAddFulfillmentPlacesHandler = defineHandler({
  param: z.object({ product: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaAddFulfillmentPlacesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaProductAddLocalInventoriesHandler = defineHandler({
  param: z.object({ product: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaAddLocalInventoriesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaProductRemoveFulfillmentPlacesHandler = defineHandler({
  param: z.object({ product: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaRemoveFulfillmentPlacesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaProductRemoveLocalInventoriesHandler = defineHandler({
  param: z.object({ product: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaRemoveLocalInventoriesRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2alphaServingConfigAddControlHandler = defineHandler({
  param: z.object({ servingConfig: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaAddControlRequestSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})

export const postV2alphaServingConfigRemoveControlHandler = defineHandler({
  param: z.object({ servingConfig: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudRetailV2alphaRemoveControlRequestSchema,
  response: GoogleCloudRetailV2alphaServingConfigSchema,
})
