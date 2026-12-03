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

export const GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema = v.pipe(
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

export type GoogleCloudDiscoveryengineLoggingHttpRequestContext = v.InferOutput<
  typeof GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema
>

export const GoogleCloudDiscoveryengineLoggingSourceLocationSchema = v.pipe(
  v.partial(
    v.object({
      functionName: v.pipe(
        v.string(),
        v.description(
          'Human-readable name of a function or method—for example, `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend`.',
        ),
      ),
    }),
  ),
  v.description(
    'Indicates a location in the source code of the service for which errors are reported.',
  ),
)

export type GoogleCloudDiscoveryengineLoggingSourceLocation = v.InferOutput<
  typeof GoogleCloudDiscoveryengineLoggingSourceLocationSchema
>

export const GoogleCloudDiscoveryengineLoggingErrorContextSchema = v.pipe(
  v.partial(
    v.object({
      httpRequest: v.pipe(
        GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema,
        v.description('The HTTP request which was processed when the error was triggered.'),
      ),
      reportLocation: v.pipe(
        GoogleCloudDiscoveryengineLoggingSourceLocationSchema,
        v.description(
          'The location in the source code where the decision was made to report the error, usually the place where it was logged.',
        ),
      ),
    }),
  ),
  v.description('A description of the context in which an error occurred.'),
)

export type GoogleCloudDiscoveryengineLoggingErrorContext = v.InferOutput<
  typeof GoogleCloudDiscoveryengineLoggingErrorContextSchema
>

export const GoogleCloudDiscoveryengineLoggingImportErrorContextSchema = v.pipe(
  v.partial(
    v.object({
      document: v.pipe(
        v.string(),
        v.description('The detailed content which caused the error on importing a document.'),
      ),
      gcsPath: v.pipe(
        v.string(),
        v.description(
          'Google Cloud Storage file path of the import source. Can be set for batch operation error.',
        ),
      ),
      lineNumber: v.pipe(
        v.string(),
        v.description(
          'Line number of the content in file. Should be empty for permission or batch operation error.',
        ),
      ),
      operation: v.pipe(v.string(), v.description('The operation resource name of the LRO.')),
      userEvent: v.pipe(
        v.string(),
        v.description('The detailed content which caused the error on importing a user event.'),
      ),
    }),
  ),
  v.description(
    'The error payload that is populated on LRO import APIs, including the following: * `google.cloud.discoveryengine.v1alpha.DocumentService.ImportDocuments` * `google.cloud.discoveryengine.v1alpha.UserEventService.ImportUserEvents`',
  ),
)

export type GoogleCloudDiscoveryengineLoggingImportErrorContext = v.InferOutput<
  typeof GoogleCloudDiscoveryengineLoggingImportErrorContextSchema
>

export const GoogleCloudDiscoveryengineLoggingServiceContextSchema = v.pipe(
  v.partial(
    v.object({
      service: v.pipe(
        v.string(),
        v.description(
          'An identifier of the service—for example, `discoveryengine.googleapis.com`.',
        ),
      ),
    }),
  ),
  v.description('Describes a running service that sends errors.'),
)

export type GoogleCloudDiscoveryengineLoggingServiceContext = v.InferOutput<
  typeof GoogleCloudDiscoveryengineLoggingServiceContextSchema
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

export const GoogleCloudDiscoveryengineLoggingErrorLogSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        GoogleCloudDiscoveryengineLoggingErrorContextSchema,
        v.description('A description of the context in which the error occurred.'),
      ),
      importPayload: v.pipe(
        GoogleCloudDiscoveryengineLoggingImportErrorContextSchema,
        v.description('The error payload that is populated on LRO import APIs.'),
      ),
      message: v.pipe(v.string(), v.description('A message describing the error.')),
      requestPayload: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The API request payload, represented as a protocol buffer. Most API request types are supported—for example: * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.DocumentService.CreateDocumentRequest` * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEventRequest`',
        ),
      ),
      responsePayload: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported, and no PII is included: * `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend` * `google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEvent` * `google.cloud.discoveryengine.v1alpha.UserEventService.CollectUserEvent`',
        ),
      ),
      serviceContext: v.pipe(
        GoogleCloudDiscoveryengineLoggingServiceContextSchema,
        v.description('The service context in which this error has occurred.'),
      ),
      status: v.pipe(
        GoogleRpcStatusSchema,
        v.description('The RPC status associated with the error log.'),
      ),
    }),
  ),
  v.description('An error log which is reported to the Error Reporting system.'),
)

export type GoogleCloudDiscoveryengineLoggingErrorLog = v.InferOutput<
  typeof GoogleCloudDiscoveryengineLoggingErrorLogSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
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
    'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadata = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
        ),
      ),
    }),
  ),
  v.description('Configuration of destination for Import related errors.'),
)

export type GoogleCloudDiscoveryengineV1alphaImportErrorConfig = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorConfig: v.pipe(
        GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema,
        v.description('Echoes the destination for the complete errors in the request if set.'),
      ),
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudDiscoveryengineV1alphaImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1alphaImportDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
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
    'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadata = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorConfig: v.pipe(
        GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema,
        v.description(
          'Echoes the destination for the complete errors if this field was set in the request.',
        ),
      ),
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      joinedEventsCount: v.pipe(
        v.string(),
        v.description('Count of user events imported with complete existing Documents.'),
      ),
      unjoinedEventsCount: v.pipe(
        v.string(),
        v.description(
          'Count of user events imported, but with Document information not found in the existing Branch.',
        ),
      ),
    }),
  ),
  v.description(
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudDiscoveryengineV1alphaImportUserEventsResponse = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1alphaImportUserEventsResponseSchema
>

export const GoogleCloudDiscoveryengineV1alphaSchemaSchema = v.pipe(
  v.partial(
    v.object({
      jsonSchema: v.pipe(v.string(), v.description('The JSON representation of the schema.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
        ),
      ),
      structSchema: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The structured representation of the schema.'),
      ),
    }),
  ),
  v.description('Defines the structure and layout of a type of document data.'),
)

export type GoogleCloudDiscoveryengineV1alphaSchema = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1alphaSchemaSchema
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

export const GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema = v.pipe(
  v.partial(
    v.object({
      dataSchema: v.pipe(
        v.string(),
        v.description(
          'The schema to use when parsing the data from the source. Supported values for user event imports: * `user_event` (default): One UserEvent per row. Supported values for document imports: * `document` (default): One Document format per row. Each document must have a valid Document.id and one of Document.json_data or Document.struct_data. * `custom`: One custom data per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical.',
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
        v.description("BigQuery time partitioned table's _PARTITIONDATE in YYYY-MM-DD format."),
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

export type GoogleCloudDiscoveryengineV1betaBigQuerySource = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema
>

export const GoogleCloudDiscoveryengineV1betaCompletionInfoSchema = v.pipe(
  v.partial(
    v.object({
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

export type GoogleCloudDiscoveryengineV1betaCompletionInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaCompletionInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaCustomAttributeSchema = v.pipe(
  v.partial(
    v.object({
      numbers: v.pipe(
        v.array(v.number()),
        v.description(
          'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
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
  v.description('A custom attribute that is not explicitly modeled in a resource, e.g. UserEvent.'),
)

export type GoogleCloudDiscoveryengineV1betaCustomAttribute = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaCustomAttributeSchema
>

export const GoogleCloudDiscoveryengineV1betaDocumentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Immutable. The identifier of the document. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
        ),
      ),
      jsonData: v.pipe(
        v.string(),
        v.description(
          'The JSON string representation of the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The full resource name of the document. Format: `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/branches/{branch}/documents/{document_id}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
        ),
      ),
      parentDocumentId: v.pipe(
        v.string(),
        v.description(
          'The identifier of the parent document. Currently supports at most two level document hierarchy. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
        ),
      ),
      schemaId: v.pipe(
        v.string(),
        v.description('The identifier of the schema located in the same data store.'),
      ),
      structData: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The structured JSON data for the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
        ),
      ),
    }),
  ),
  v.description(
    'Document captures all raw metadata information of items to be recommended or searched.',
  ),
)

export type GoogleCloudDiscoveryengineV1betaDocument = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaDocumentSchema
>

export const GoogleCloudDiscoveryengineV1betaDocumentInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Required. The Document resource ID.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The Document resource full name, of the form: projects/{project\\_id}/locations/{location}/collections/{collection\\_id}/dataStores/{data\\_store\\_id}/branches/{branch\\_id}/documents/{document\\_id}',
        ),
      ),
      promotionIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The promotion IDs associated with this Document. Currently, this field is restricted to at most one ID.',
        ),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Quantity of the Document associated with the user event. Defaults to 1. For example, this field will be 2 if two quantities of the same Document are involved in a `add-to-cart` event. Required for events of the following event types: * `add-to-cart` * `purchase`',
        ),
      ),
    }),
  ),
  v.description('Detailed document information associated with a user event.'),
)

export type GoogleCloudDiscoveryengineV1betaDocumentInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaDocumentInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaGcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      dataSchema: v.pipe(
        v.string(),
        v.description(
          'The schema to use when parsing the data from the source. Supported values for document imports: * `document` (default): One JSON Document per line. Each document must have a valid Document.id. * `content`: Unstructured data (e.g. PDF, HTML). Each file matched by `input_uris` will become a document, with the ID set to the first 128 bits of SHA256(URI) encoded as a hex string. * `custom`: One custom data JSON per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical. Supported values for user even imports: * `user_event` (default): One JSON UserEvent per line.',
        ),
      ),
      inputUris: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files (or 100,000 files if `data_schema` is `content`). Each file can be up to 2 GB (or 100 MB if `data_schema` is `content`).',
        ),
      ),
    }),
  ),
  v.description('Cloud Storage location for input content.'),
)

export type GoogleCloudDiscoveryengineV1betaGcsSource = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaGcsSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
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
    'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsMetadata = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsPrefix: v.pipe(
        v.string(),
        v.description(
          'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
        ),
      ),
    }),
  ),
  v.description('Configuration of destination for Import related errors.'),
)

export type GoogleCloudDiscoveryengineV1betaImportErrorConfig = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema = v.pipe(
  v.partial(
    v.object({
      documents: v.pipe(
        v.array(GoogleCloudDiscoveryengineV1betaDocumentSchema),
        v.description(
          'Required. A list of documents to update/create. Each document must have a valid Document.id. Recommended max of 100 items.',
        ),
      ),
    }),
  ),
  v.description('The inline source for the input config for ImportDocuments method.'),
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSource = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      bigquerySource: v.pipe(
        GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema,
        v.description('BigQuery input source.'),
      ),
      errorConfig: v.pipe(
        GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema,
        v.description('The desired location of errors incurred during the Import.'),
      ),
      gcsSource: v.pipe(
        GoogleCloudDiscoveryengineV1betaGcsSourceSchema,
        v.description('Cloud Storage location for the input content.'),
      ),
      inlineSource: v.pipe(
        GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema,
        v.description('The Inline source for the input content for documents.'),
      ),
      reconciliationMode: v.pipe(
        v.picklist(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL']),
        v.description(
          'The mode of reconciliation between existing documents and the documents to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
        ),
      ),
    }),
  ),
  v.description('Request message for Import methods.'),
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsRequest = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorConfig: v.pipe(
        GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema,
        v.description('Echoes the destination for the complete errors in the request if set.'),
      ),
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
    }),
  ),
  v.description(
    'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Operation create time.')),
      failureCount: v.pipe(
        v.string(),
        v.description('Count of entries that encountered errors while processing.'),
      ),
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
    'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  ),
)

export type GoogleCloudDiscoveryengineV1betaImportUserEventsMetadata = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1betaMediaInfoSchema = v.pipe(
  v.partial(
    v.object({
      mediaProgressDuration: v.pipe(
        v.string(),
        v.description(
          'The media progress time in seconds, if applicable. For example, if the end user has finished 90 seconds of a playback video, then MediaInfo.media_progress_duration.seconds should be set to 90.',
        ),
      ),
      mediaProgressPercentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Media progress should be computed using only the media_progress_duration relative to the media total length. This value must be between [0, 1.0] inclusive. If this is not a playback or the progress cannot be computed (e.g. ongoing livestream), this field should be unset.',
        ),
      ),
    }),
  ),
  v.description('Media-specific user event information.'),
)

export type GoogleCloudDiscoveryengineV1betaMediaInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaMediaInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaPageInfoSchema = v.pipe(
  v.partial(
    v.object({
      pageCategory: v.pipe(
        v.string(),
        v.description(
          'The most specific category associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, please replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategory" : "Sales > 2017 Black Friday Deals". Required for `view-category-page` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      pageviewId: v.pipe(
        v.string(),
        v.description(
          'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
        ),
      ),
      referrerUri: v.pipe(
        v.string(),
        v.description(
          'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. However, some browser privacy restrictions may cause this field to be empty.',
        ),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
        ),
      ),
    }),
  ),
  v.description('Detailed page information.'),
)

export type GoogleCloudDiscoveryengineV1betaPageInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaPageInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaPanelInfoSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('The display name of the panel.')),
      panelId: v.pipe(v.string(), v.description('Required. The panel ID.')),
      panelPosition: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The ordered position of the panel, if shown to the user with other panels. If set, then total_panels must also be set.',
        ),
      ),
      totalPanels: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of panels, including this one, shown to the user. Must be set if panel_position is set.',
        ),
      ),
    }),
  ),
  v.description('Detailed panel information associated with a user event.'),
)

export type GoogleCloudDiscoveryengineV1betaPanelInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaPanelInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaSearchInfoSchema = v.pipe(
  v.partial(
    v.object({
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      orderBy: v.pipe(
        v.string(),
        v.description(
          'The order in which products are returned, if applicable. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      searchQuery: v.pipe(
        v.string(),
        v.description(
          "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
        ),
      ),
    }),
  ),
  v.description('Detailed search information.'),
)

export type GoogleCloudDiscoveryengineV1betaSearchInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaSearchInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaTransactionInfoSchema = v.pipe(
  v.partial(
    v.object({
      cost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = value - tax - cost',
        ),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Required. Currency code. Use three-character ISO-4217 code.'),
      ),
      discountValue: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The total discount(s) value applied to this transaction. This figure should be excluded from TransactionInfo.value For example, if a user paid TransactionInfo.value amount, then nominal (pre-discount) value of the transaction is the sum of TransactionInfo.value and TransactionInfo.discount_value This means that profit is calculated the same way, regardless of the discount value, and that TransactionInfo.discount_value can be larger than TransactionInfo.value: * Profit = value - tax - cost',
        ),
      ),
      tax: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('All the taxes associated with the transaction.'),
      ),
      transactionId: v.pipe(
        v.string(),
        v.description('The transaction ID with a length limit of 128 characters.'),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Required. Total non-zero value associated with the transaction. This value may include shipping, tax, or other adjustments to the total value that you want to include.',
        ),
      ),
    }),
  ),
  v.description('A transaction represents the entire purchase transaction.'),
)

export type GoogleCloudDiscoveryengineV1betaTransactionInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaTransactionInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaUserInfoSchema = v.pipe(
  v.partial(
    v.object({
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

export type GoogleCloudDiscoveryengineV1betaUserInfo = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaUserInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaUserEventSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), GoogleCloudDiscoveryengineV1betaCustomAttributeSchema),
        v.description(
          'Extra user event features to include in the recommendation model. These attributes must NOT contain data that needs to be parsed or processed further, e.g. JSON or other encodings. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Discovery Engine API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
        ),
      ),
      attributionToken: v.pipe(
        v.string(),
        v.description(
          "Token to attribute an API response to user action(s) to trigger the event. Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be one of: * PredictResponse.attribution_token for events that are the result of PredictionService.Predict. * SearchResponse.attribution_token for events that are the result of SearchService.Search. * CompleteQueryResponse.attribution_token for events that are the result of SearchService.CompleteQuery. This token enables us to accurately attribute page view or conversion completion back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
        ),
      ),
      completionInfo: v.pipe(
        GoogleCloudDiscoveryengineV1betaCompletionInfoSchema,
        v.description(
          'CompleteQuery API details related to the event. This field should be set for `search` event when autocomplete function is enabled and the user clicks a suggestion for search.',
        ),
      ),
      directUserRequest: v.pipe(
        v.boolean(),
        v.description(
          'Should set to true if the request is made directly from the end user, in which case the UserEvent.user_info.user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
        ),
      ),
      documents: v.pipe(
        v.array(GoogleCloudDiscoveryengineV1betaDocumentInfoSchema),
        v.description(
          'List of Documents associated with this user event. This field is optional except for the following event types: * `view-item` * `add-to-cart` * `purchase` * `media-play` * `media-complete` In a `search` event, this field represents the documents returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different UserEvent.documents is desired.',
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
          'Required. User event type. Allowed values are: Generic values: * `search`: Search for Documents. * `view-item`: Detailed page view of a Document. * `view-item-list`: View of a panel or ordered list of Documents. * `view-home-page`: View of the home page. * `view-category-page`: View of a category page, e.g. Home > Men > Jeans Retail-related values: * `add-to-cart`: Add an item(s) to cart, e.g. in Retail online shopping * `purchase`: Purchase an item(s) Media-related values: * `media-play`: Start/resume watching a video, playing a song, etc. * `media-complete`: Finished or stopped midway through a video, song, etc.',
        ),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the documents being filtered. One example is for `search` events, the associated SearchService.SearchRequest may contain a filter expression in SearchService.SearchRequest.filter conforming to https://google.aip.dev/160#filtering. Similarly, for `view-item-list` events that are generated from a PredictionService.PredictRequest, this field may be populated directly from PredictionService.PredictRequest.filter conforming to https://google.aip.dev/160#filtering. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
        ),
      ),
      mediaInfo: v.pipe(
        GoogleCloudDiscoveryengineV1betaMediaInfoSchema,
        v.description('Media-specific info.'),
      ),
      pageInfo: v.pipe(
        GoogleCloudDiscoveryengineV1betaPageInfoSchema,
        v.description(
          'Page metadata such as categories and other critical information for certain event types such as `view-category-page`.',
        ),
      ),
      panel: v.pipe(
        GoogleCloudDiscoveryengineV1betaPanelInfoSchema,
        v.description('Panel metadata associated with this user event.'),
      ),
      promotionIds: v.pipe(
        v.array(v.string()),
        v.description(
          'The promotion IDs if this is an event associated with promotions. Currently, this field is restricted to at most one ID.',
        ),
      ),
      searchInfo: v.pipe(
        GoogleCloudDiscoveryengineV1betaSearchInfoSchema,
        v.description(
          'Search API details related to the event. This field should be set for `search` event.',
        ),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the session_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add UserEvent.user_pseudo_id as prefix.',
        ),
      ),
      tagIds: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups on the customer end.',
        ),
      ),
      transactionInfo: v.pipe(
        GoogleCloudDiscoveryengineV1betaTransactionInfoSchema,
        v.description('The transaction metadata (if any) associated with this user event.'),
      ),
      userInfo: v.pipe(
        GoogleCloudDiscoveryengineV1betaUserInfoSchema,
        v.description('Information about the end user.'),
      ),
      userPseudoId: v.pipe(
        v.string(),
        v.description(
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Do not set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.',
        ),
      ),
    }),
  ),
  v.description(
    "UserEvent captures all metadata information Discovery Engine API needs to know about how end users interact with customers' website.",
  ),
)

export type GoogleCloudDiscoveryengineV1betaUserEvent = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaUserEventSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema = v.pipe(
  v.partial(
    v.object({
      userEvents: v.pipe(
        v.array(GoogleCloudDiscoveryengineV1betaUserEventSchema),
        v.description('Required. A list of user events to import. Recommended max of 10k items.'),
      ),
    }),
  ),
  v.description('The inline source for the input config for ImportUserEvents method.'),
)

export type GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSource = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema = v.pipe(
  v.partial(
    v.object({
      bigquerySource: v.pipe(
        GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema,
        v.description('Required. BigQuery input source.'),
      ),
      errorConfig: v.pipe(
        GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema,
        v.description(
          'The desired location of errors incurred during the Import. Cannot be set for inline user event imports.',
        ),
      ),
      gcsSource: v.pipe(
        GoogleCloudDiscoveryengineV1betaGcsSourceSchema,
        v.description('Required. Cloud Storage location for the input content.'),
      ),
      inlineSource: v.pipe(
        GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema,
        v.description('Required. The Inline source for the input content for UserEvents.'),
      ),
    }),
  ),
  v.description('Request message for the ImportUserEvents request.'),
)

export type GoogleCloudDiscoveryengineV1betaImportUserEventsRequest = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorConfig: v.pipe(
        GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema,
        v.description(
          'Echoes the destination for the complete errors if this field was set in the request.',
        ),
      ),
      errorSamples: v.pipe(
        v.array(GoogleRpcStatusSchema),
        v.description('A sample of errors encountered while processing the request.'),
      ),
      joinedEventsCount: v.pipe(
        v.string(),
        v.description('Count of user events imported with complete existing Documents.'),
      ),
      unjoinedEventsCount: v.pipe(
        v.string(),
        v.description(
          'Count of user events imported, but with Document information not found in the existing Branch.',
        ),
      ),
    }),
  ),
  v.description(
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  ),
)

export type GoogleCloudDiscoveryengineV1betaImportUserEventsResponse = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      documents: v.pipe(
        v.array(GoogleCloudDiscoveryengineV1betaDocumentSchema),
        v.description('The Documents.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as ListDocumentsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('Response message for DocumentService.ListDocuments method.'),
)

export type GoogleCloudDiscoveryengineV1betaListDocumentsResponse = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendRequestSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.pipe(
        v.string(),
        v.description(
          'Filter for restricting recommendation results with a length limit of 5,000 characters. Currently, only filter expressions on the `filter_tags` attribute is supported. Examples: * (filter_tags: ANY("Red", "Blue") OR filter_tags: ANY("Hot", "Cold")) * (filter_tags: ANY("Red", "Blue")) AND NOT (filter_tags: ANY("Green")) If your filter blocks all results, the API will return generic (unfiltered) popular Documents. If you only want results strictly matching the filters, set `strictFiltering` to True in RecommendRequest.params to receive empty results instead. Note that the API will never return Documents with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of results to return. Set this property to the number of recommendation results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
        ),
      ),
      params: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Additional domain specific parameters for the recommendations. Allowed values: * `returnDocument`: Boolean. If set to true, the associated Document object will be returned in RecommendResponse.results.document. * `returnScore`: Boolean. If set to true, the recommendation 'score' corresponding to each returned Document will be set in RecommendResponse.results.metadata. The given 'score' indicates the probability of a Document conversion given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular Documents instead of empty if your filter blocks all recommendation results. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of: * 'no-diversity' * 'low-diversity' * 'medium-diversity' * 'high-diversity' * 'auto-diversity' This gives request-level control and adjusts recommendation results based on Document category.",
        ),
      ),
      userEvent: v.pipe(
        GoogleCloudDiscoveryengineV1betaUserEventSchema,
        v.description(
          "Required. Context about the user, what they are looking at and what action they took to trigger the Recommend request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserEvent.user_pseudo_id or UserEvent.user_info.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserEvent.user_pseudo_id to a random unique ID and leave UserEvent.user_info.user_id unset.",
        ),
      ),
      userLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The user labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'Use validate only mode for this recommendation query. If set to true, a fake model will be used that returns arbitrary Document IDs. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
        ),
      ),
    }),
  ),
  v.description('Request message for Recommend method.'),
)

export type GoogleCloudDiscoveryengineV1betaRecommendRequest = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaRecommendRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema = v.pipe(
  v.partial(
    v.object({
      document: v.pipe(
        GoogleCloudDiscoveryengineV1betaDocumentSchema,
        v.description('Set if `returnDocument` is set to true in RecommendRequest.params.'),
      ),
      id: v.pipe(v.string(), v.description('Resource ID of the recommended Document.')),
      metadata: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Additional Document metadata / annotations. Possible values: * `score`: Recommendation score in double value. Is set if `returnScore` is set to true in RecommendRequest.params.',
        ),
      ),
    }),
  ),
  v.description(
    'RecommendationResult represents a generic recommendation result with associated metadata.',
  ),
)

export type GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResult = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendResponseSchema = v.pipe(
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
        v.description(
          'IDs of documents in the request that were missing from the default Branch associated with the requested ServingConfig.',
        ),
      ),
      results: v.pipe(
        v.array(GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema),
        v.description(
          'A list of recommended Documents. The order represents the ranking (from the most relevant Document to the least).',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description('True if RecommendRequest.validate_only was set.'),
      ),
    }),
  ),
  v.description('Response message for Recommend method.'),
)

export type GoogleCloudDiscoveryengineV1betaRecommendResponse = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaRecommendResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaSchemaSchema = v.pipe(
  v.partial(
    v.object({
      jsonSchema: v.pipe(v.string(), v.description('The JSON representation of the schema.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
        ),
      ),
      structSchema: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The structured representation of the schema.'),
      ),
    }),
  ),
  v.description('Defines the structure and layout of a type of document data.'),
)

export type GoogleCloudDiscoveryengineV1betaSchema = v.InferOutput<
  typeof GoogleCloudDiscoveryengineV1betaSchemaSchema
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

export const getV1betaNameHandler = defineHandler({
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

export const deleteV1betaNameHandler = defineHandler({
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
  response: GoogleProtobufEmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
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
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: GoogleCloudDiscoveryengineV1betaDocumentSchema,
  response: GoogleCloudDiscoveryengineV1betaDocumentSchema,
})

export const getV1betaNameOperationsHandler = defineHandler({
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

export const getV1betaParentDocumentsHandler = defineHandler({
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
  response: GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema,
})

export const postV1betaParentDocumentsHandler = defineHandler({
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
      documentId: v.string(),
    }),
  ),
  json: GoogleCloudDiscoveryengineV1betaDocumentSchema,
  response: GoogleCloudDiscoveryengineV1betaDocumentSchema,
})

export const postV1betaParentDocumentsImportHandler = defineHandler({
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
  json: GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1betaParentUserEventsCollectHandler = defineHandler({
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
      uri: v.string(),
      userEvent: v.string(),
    }),
  ),
  response: GoogleApiHttpBodySchema,
})

export const postV1betaParentUserEventsImportHandler = defineHandler({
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
  json: GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1betaParentUserEventsWriteHandler = defineHandler({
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
  json: GoogleCloudDiscoveryengineV1betaUserEventSchema,
  response: GoogleCloudDiscoveryengineV1betaUserEventSchema,
})

export const postV1betaServingConfigRecommendHandler = defineHandler({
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
  json: GoogleCloudDiscoveryengineV1betaRecommendRequestSchema,
  response: GoogleCloudDiscoveryengineV1betaRecommendResponseSchema,
})
