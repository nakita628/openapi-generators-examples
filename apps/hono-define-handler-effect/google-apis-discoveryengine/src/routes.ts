import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleApiHttpBodySchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP Content-Type header value specifying the content type of the body.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Application specific response metadata. Must be set in the first response for streaming APIs.',
    }),
  ),
}).annotate({
  description:
    "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
})

export type GoogleApiHttpBody = Schema.Schema.Type<typeof GoogleApiHttpBodySchema>

export const GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema = Schema.Struct({
  responseStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP response status code for the request.',
    }),
  ),
}).annotate({ description: 'HTTP request data that is related to a reported error.' })

export type GoogleCloudDiscoveryengineLoggingHttpRequestContext = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema
>

export const GoogleCloudDiscoveryengineLoggingSourceLocationSchema = Schema.Struct({
  functionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable name of a function or method—for example, `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend`.',
    }),
  ),
}).annotate({
  description:
    'Indicates a location in the source code of the service for which errors are reported.',
})

export type GoogleCloudDiscoveryengineLoggingSourceLocation = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineLoggingSourceLocationSchema
>

export const GoogleCloudDiscoveryengineLoggingErrorContextSchema = Schema.Struct({
  httpRequest: Schema.optionalKey(
    GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema.annotate({
      description: 'The HTTP request which was processed when the error was triggered.',
    }),
  ),
  reportLocation: Schema.optionalKey(
    GoogleCloudDiscoveryengineLoggingSourceLocationSchema.annotate({
      description:
        'The location in the source code where the decision was made to report the error, usually the place where it was logged.',
    }),
  ),
}).annotate({ description: 'A description of the context in which an error occurred.' })

export type GoogleCloudDiscoveryengineLoggingErrorContext = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineLoggingErrorContextSchema
>

export const GoogleCloudDiscoveryengineLoggingImportErrorContextSchema = Schema.Struct({
  document: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The detailed content which caused the error on importing a document.',
    }),
  ),
  gcsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage file path of the import source. Can be set for batch operation error.',
    }),
  ),
  lineNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Line number of the content in file. Should be empty for permission or batch operation error.',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The operation resource name of the LRO.' }),
  ),
  userEvent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The detailed content which caused the error on importing a user event.',
    }),
  ),
}).annotate({
  description:
    'The error payload that is populated on LRO import APIs, including the following: * `google.cloud.discoveryengine.v1alpha.DocumentService.ImportDocuments` * `google.cloud.discoveryengine.v1alpha.UserEventService.ImportUserEvents`',
})

export type GoogleCloudDiscoveryengineLoggingImportErrorContext = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineLoggingImportErrorContextSchema
>

export const GoogleCloudDiscoveryengineLoggingServiceContextSchema = Schema.Struct({
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier of the service—for example, `discoveryengine.googleapis.com`.',
    }),
  ),
}).annotate({ description: 'Describes a running service that sends errors.' })

export type GoogleCloudDiscoveryengineLoggingServiceContext = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineLoggingServiceContextSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudDiscoveryengineLoggingErrorLogSchema = Schema.Struct({
  context: Schema.optionalKey(
    GoogleCloudDiscoveryengineLoggingErrorContextSchema.annotate({
      description: 'A description of the context in which the error occurred.',
    }),
  ),
  importPayload: Schema.optionalKey(
    GoogleCloudDiscoveryengineLoggingImportErrorContextSchema.annotate({
      description: 'The error payload that is populated on LRO import APIs.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A message describing the error.' }),
  ),
  requestPayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The API request payload, represented as a protocol buffer. Most API request types are supported—for example: * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.DocumentService.CreateDocumentRequest` * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEventRequest`',
    }),
  ),
  responsePayload: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported, and no PII is included: * `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend` * `google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEvent` * `google.cloud.discoveryengine.v1alpha.UserEventService.CollectUserEvent`',
    }),
  ),
  serviceContext: Schema.optionalKey(
    GoogleCloudDiscoveryengineLoggingServiceContextSchema.annotate({
      description: 'The service context in which this error has occurred.',
    }),
  ),
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The RPC status associated with the error log.',
    }),
  ),
}).annotate({ description: 'An error log which is reported to the Error Reporting system.' })

export type GoogleCloudDiscoveryengineLoggingErrorLog = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineLoggingErrorLogSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Operation create time.' })),
  failureCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of entries that encountered errors while processing.',
    }),
  ),
  successCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of entries that were processed successfully.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation last update time. If the operation is done, this is also the finish time.',
    }),
  ),
}).annotate({
  description:
    'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
})

export type GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema = Schema.Struct({
  gcsPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
    }),
  ),
}).annotate({ description: 'Configuration of destination for Import related errors.' })

export type GoogleCloudDiscoveryengineV1alphaImportErrorConfig = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsResponseSchema = Schema.Struct({
  errorConfig: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema.annotate({
      description: 'Echoes the destination for the complete errors in the request if set.',
    }),
  ),
  errorSamples: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'A sample of errors encountered while processing the request.',
    }),
  ),
}).annotate({
  description:
    'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
})

export type GoogleCloudDiscoveryengineV1alphaImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1alphaImportDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Operation create time.' })),
  failureCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of entries that encountered errors while processing.',
    }),
  ),
  successCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of entries that were processed successfully.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation last update time. If the operation is done, this is also the finish time.',
    }),
  ),
}).annotate({
  description:
    'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
})

export type GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsResponseSchema = Schema.Struct({
  errorConfig: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema.annotate({
      description:
        'Echoes the destination for the complete errors if this field was set in the request.',
    }),
  ),
  errorSamples: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'A sample of errors encountered while processing the request.',
    }),
  ),
  joinedEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of user events imported with complete existing Documents.',
    }),
  ),
  unjoinedEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of user events imported, but with Document information not found in the existing Branch.',
    }),
  ),
}).annotate({
  description:
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
})

export type GoogleCloudDiscoveryengineV1alphaImportUserEventsResponse = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1alphaImportUserEventsResponseSchema
>

export const GoogleCloudDiscoveryengineV1alphaSchemaSchema = Schema.Struct({
  jsonSchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JSON representation of the schema.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
    }),
  ),
  structSchema: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The structured representation of the schema.' }),
  ),
}).annotate({ description: 'Defines the structure and layout of a type of document data.' })

export type GoogleCloudDiscoveryengineV1alphaSchema = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1alphaSchemaSchema
>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema = Schema.Struct({
  dataSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The schema to use when parsing the data from the source. Supported values for user event imports: * `user_event` (default): One UserEvent per row. Supported values for document imports: * `document` (default): One Document format per row. Each document must have a valid Document.id and one of Document.json_data or Document.struct_data. * `custom`: One custom data per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical.',
    }),
  ),
  datasetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The BigQuery data set to copy the data from with a length limit of 1,024 characters.',
    }),
  ),
  gcsStagingDir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Intermediate Cloud Storage directory used for the import with a length limit of 2,000 characters. Can be specified if one wants to have the BigQuery export to a specific Cloud Storage directory.',
    }),
  ),
  partitionDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description: "BigQuery time partitioned table's _PARTITIONDATE in YYYY-MM-DD format.",
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project ID (can be project # or ID) that the BigQuery source is in with a length limit of 128 characters. If not specified, inherits the project ID from the parent request.',
    }),
  ),
  tableId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The BigQuery table to copy the data from with a length limit of 1,024 characters.',
    }),
  ),
}).annotate({ description: 'BigQuery source import data from.' })

export type GoogleCloudDiscoveryengineV1betaBigQuerySource = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema
>

export const GoogleCloudDiscoveryengineV1betaCompletionInfoSchema = Schema.Struct({
  selectedPosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'End user selected CompleteQueryResponse.CompletionResult.suggestion position, starting from 0.',
    }),
  ),
  selectedSuggestion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'End user selected CompleteQueryResponse.CompletionResult.suggestion.',
    }),
  ),
}).annotate({
  description:
    'Detailed completion information including completion attribution token and clicked completion info.',
})

export type GoogleCloudDiscoveryengineV1betaCompletionInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaCompletionInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaCustomAttributeSchema = Schema.Struct({
  numbers: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The textual values of this custom attribute. For example, `["yellow", "green"]` when the key is "color". Empty string is not allowed. Otherwise, an INVALID_ARGUMENT error is returned. Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
    }),
  ),
}).annotate({
  description: 'A custom attribute that is not explicitly modeled in a resource, e.g. UserEvent.',
})

export type GoogleCloudDiscoveryengineV1betaCustomAttribute = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaCustomAttributeSchema
>

export const GoogleCloudDiscoveryengineV1betaDocumentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The identifier of the document. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
    }),
  ),
  jsonData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The JSON string representation of the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The full resource name of the document. Format: `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/branches/{branch}/documents/{document_id}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
    }),
  ),
  parentDocumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the parent document. Currently supports at most two level document hierarchy. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
    }),
  ),
  schemaId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the schema located in the same data store.',
    }),
  ),
  structData: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The structured JSON data for the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
    }),
  ),
}).annotate({
  description:
    'Document captures all raw metadata information of items to be recommended or searched.',
})

export type GoogleCloudDiscoveryengineV1betaDocument = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaDocumentSchema
>

export const GoogleCloudDiscoveryengineV1betaDocumentInfoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The Document resource ID.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The Document resource full name, of the form: projects/{project\\_id}/locations/{location}/collections/{collection\\_id}/dataStores/{data\\_store\\_id}/branches/{branch\\_id}/documents/{document\\_id}',
    }),
  ),
  promotionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The promotion IDs associated with this Document. Currently, this field is restricted to at most one ID.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Quantity of the Document associated with the user event. Defaults to 1. For example, this field will be 2 if two quantities of the same Document are involved in a `add-to-cart` event. Required for events of the following event types: * `add-to-cart` * `purchase`',
    }),
  ),
}).annotate({ description: 'Detailed document information associated with a user event.' })

export type GoogleCloudDiscoveryengineV1betaDocumentInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaDocumentInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaGcsSourceSchema = Schema.Struct({
  dataSchema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The schema to use when parsing the data from the source. Supported values for document imports: * `document` (default): One JSON Document per line. Each document must have a valid Document.id. * `content`: Unstructured data (e.g. PDF, HTML). Each file matched by `input_uris` will become a document, with the ID set to the first 128 bits of SHA256(URI) encoded as a hex string. * `custom`: One custom data JSON per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical. Supported values for user even imports: * `user_event` (default): One JSON UserEvent per line.',
    }),
  ),
  inputUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files (or 100,000 files if `data_schema` is `content`). Each file can be up to 2 GB (or 100 MB if `data_schema` is `content`).',
    }),
  ),
}).annotate({ description: 'Cloud Storage location for input content.' })

export type GoogleCloudDiscoveryengineV1betaGcsSource = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaGcsSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Operation create time.' })),
  failureCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of entries that encountered errors while processing.',
    }),
  ),
  successCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of entries that were processed successfully.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation last update time. If the operation is done, this is also the finish time.',
    }),
  ),
}).annotate({
  description:
    'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
})

export type GoogleCloudDiscoveryengineV1betaImportDocumentsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema = Schema.Struct({
  gcsPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
    }),
  ),
}).annotate({ description: 'Configuration of destination for Import related errors.' })

export type GoogleCloudDiscoveryengineV1betaImportErrorConfig = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema =
  Schema.Struct({
    documents: Schema.optionalKey(
      Schema.Array(GoogleCloudDiscoveryengineV1betaDocumentSchema).annotate({
        description:
          'Required. A list of documents to update/create. Each document must have a valid Document.id. Recommended max of 100 items.',
      }),
    ),
  }).annotate({ description: 'The inline source for the input config for ImportDocuments method.' })

export type GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSource = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema = Schema.Struct({
  bigquerySource: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema.annotate({
      description: 'BigQuery input source.',
    }),
  ),
  errorConfig: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema.annotate({
      description: 'The desired location of errors incurred during the Import.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaGcsSourceSchema.annotate({
      description: 'Cloud Storage location for the input content.',
    }),
  ),
  inlineSource: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema.annotate({
      description: 'The Inline source for the input content for documents.',
    }),
  ),
  reconciliationMode: Schema.optionalKey(
    Schema.Literals(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL']).annotate({
      description:
        'The mode of reconciliation between existing documents and the documents to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
    }),
  ),
}).annotate({ description: 'Request message for Import methods.' })

export type GoogleCloudDiscoveryengineV1betaImportDocumentsRequest = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsResponseSchema = Schema.Struct({
  errorConfig: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema.annotate({
      description: 'Echoes the destination for the complete errors in the request if set.',
    }),
  ),
  errorSamples: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'A sample of errors encountered while processing the request.',
    }),
  ),
}).annotate({
  description:
    'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
})

export type GoogleCloudDiscoveryengineV1betaImportDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Operation create time.' })),
  failureCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of entries that encountered errors while processing.',
    }),
  ),
  successCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of entries that were processed successfully.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation last update time. If the operation is done, this is also the finish time.',
    }),
  ),
}).annotate({
  description:
    'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
})

export type GoogleCloudDiscoveryengineV1betaImportUserEventsMetadata = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1betaMediaInfoSchema = Schema.Struct({
  mediaProgressDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The media progress time in seconds, if applicable. For example, if the end user has finished 90 seconds of a playback video, then MediaInfo.media_progress_duration.seconds should be set to 90.',
    }),
  ),
  mediaProgressPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Media progress should be computed using only the media_progress_duration relative to the media total length. This value must be between [0, 1.0] inclusive. If this is not a playback or the progress cannot be computed (e.g. ongoing livestream), this field should be unset.',
    }),
  ),
}).annotate({ description: 'Media-specific user event information.' })

export type GoogleCloudDiscoveryengineV1betaMediaInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaMediaInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaPageInfoSchema = Schema.Struct({
  pageCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The most specific category associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, please replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategory" : "Sales > 2017 Black Friday Deals". Required for `view-category-page` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
    }),
  ),
  pageviewId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
    }),
  ),
  referrerUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. However, some browser privacy restrictions may cause this field to be empty.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
    }),
  ),
}).annotate({ description: 'Detailed page information.' })

export type GoogleCloudDiscoveryengineV1betaPageInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaPageInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaPanelInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the panel.' }),
  ),
  panelId: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The panel ID.' })),
  panelPosition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The ordered position of the panel, if shown to the user with other panels. If set, then total_panels must also be set.',
    }),
  ),
  totalPanels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of panels, including this one, shown to the user. Must be set if panel_position is set.',
    }),
  ),
}).annotate({ description: 'Detailed panel information associated with a user event.' })

export type GoogleCloudDiscoveryengineV1betaPanelInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaPanelInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaSearchInfoSchema = Schema.Struct({
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
    }),
  ),
  orderBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order in which products are returned, if applicable. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
    }),
  ),
  searchQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
    }),
  ),
}).annotate({ description: 'Detailed search information.' })

export type GoogleCloudDiscoveryengineV1betaSearchInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaSearchInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaTransactionInfoSchema = Schema.Struct({
  cost: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = value - tax - cost',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Currency code. Use three-character ISO-4217 code.',
    }),
  ),
  discountValue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The total discount(s) value applied to this transaction. This figure should be excluded from TransactionInfo.value For example, if a user paid TransactionInfo.value amount, then nominal (pre-discount) value of the transaction is the sum of TransactionInfo.value and TransactionInfo.discount_value This means that profit is calculated the same way, regardless of the discount value, and that TransactionInfo.discount_value can be larger than TransactionInfo.value: * Profit = value - tax - cost',
    }),
  ),
  tax: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'All the taxes associated with the transaction.' }),
  ),
  transactionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transaction ID with a length limit of 128 characters.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Required. Total non-zero value associated with the transaction. This value may include shipping, tax, or other adjustments to the total value that you want to include.',
    }),
  ),
}).annotate({ description: 'A transaction represents the entire purchase transaction.' })

export type GoogleCloudDiscoveryengineV1betaTransactionInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaTransactionInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaUserInfoSchema = Schema.Struct({
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User agent as included in the HTTP header. Required for getting SearchResponse.sponsored_results. The field must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This should not be set when using the client side event reporting with GTM or JavaScript tag in UserEventService.CollectUserEvent or if direct_user_request is set.',
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Highly recommended for logged-in users. Unique identifier for logged-in user, such as a user name. Don't set for anonymous users. Always use a hashed value for this ID. Don't set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.",
    }),
  ),
}).annotate({ description: 'Information of an end user.' })

export type GoogleCloudDiscoveryengineV1betaUserInfo = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaUserInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaUserEventSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDiscoveryengineV1betaCustomAttributeSchema).annotate({
      description:
        'Extra user event features to include in the recommendation model. These attributes must NOT contain data that needs to be parsed or processed further, e.g. JSON or other encodings. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Discovery Engine API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
    }),
  ),
  attributionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Token to attribute an API response to user action(s) to trigger the event. Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be one of: * PredictResponse.attribution_token for events that are the result of PredictionService.Predict. * SearchResponse.attribution_token for events that are the result of SearchService.Search. * CompleteQueryResponse.attribution_token for events that are the result of SearchService.CompleteQuery. This token enables us to accurately attribute page view or conversion completion back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
    }),
  ),
  completionInfo: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaCompletionInfoSchema.annotate({
      description:
        'CompleteQuery API details related to the event. This field should be set for `search` event when autocomplete function is enabled and the user clicks a suggestion for search.',
    }),
  ),
  directUserRequest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Should set to true if the request is made directly from the end user, in which case the UserEvent.user_info.user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(GoogleCloudDiscoveryengineV1betaDocumentInfoSchema).annotate({
      description:
        'List of Documents associated with this user event. This field is optional except for the following event types: * `view-item` * `add-to-cart` * `purchase` * `media-play` * `media-complete` In a `search` event, this field represents the documents returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different UserEvent.documents is desired.',
    }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only required for UserEventService.ImportUserEvents method. Timestamp of when the user event happened.',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. User event type. Allowed values are: Generic values: * `search`: Search for Documents. * `view-item`: Detailed page view of a Document. * `view-item-list`: View of a panel or ordered list of Documents. * `view-home-page`: View of the home page. * `view-category-page`: View of a category page, e.g. Home > Men > Jeans Retail-related values: * `add-to-cart`: Add an item(s) to cart, e.g. in Retail online shopping * `purchase`: Purchase an item(s) Media-related values: * `media-play`: Start/resume watching a video, playing a song, etc. * `media-complete`: Finished or stopped midway through a video, song, etc.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the documents being filtered. One example is for `search` events, the associated SearchService.SearchRequest may contain a filter expression in SearchService.SearchRequest.filter conforming to https://google.aip.dev/160#filtering. Similarly, for `view-item-list` events that are generated from a PredictionService.PredictRequest, this field may be populated directly from PredictionService.PredictRequest.filter conforming to https://google.aip.dev/160#filtering. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
    }),
  ),
  mediaInfo: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaMediaInfoSchema.annotate({
      description: 'Media-specific info.',
    }),
  ),
  pageInfo: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaPageInfoSchema.annotate({
      description:
        'Page metadata such as categories and other critical information for certain event types such as `view-category-page`.',
    }),
  ),
  panel: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaPanelInfoSchema.annotate({
      description: 'Panel metadata associated with this user event.',
    }),
  ),
  promotionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The promotion IDs if this is an event associated with promotions. Currently, this field is restricted to at most one ID.',
    }),
  ),
  searchInfo: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaSearchInfoSchema.annotate({
      description:
        'Search API details related to the event. This field should be set for `search` event.',
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the session_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add UserEvent.user_pseudo_id as prefix.',
    }),
  ),
  tagIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups on the customer end.',
    }),
  ),
  transactionInfo: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaTransactionInfoSchema.annotate({
      description: 'The transaction metadata (if any) associated with this user event.',
    }),
  ),
  userInfo: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaUserInfoSchema.annotate({
      description: 'Information about the end user.',
    }),
  ),
  userPseudoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Do not set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.',
    }),
  ),
}).annotate({
  description:
    "UserEvent captures all metadata information Discovery Engine API needs to know about how end users interact with customers' website.",
})

export type GoogleCloudDiscoveryengineV1betaUserEvent = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaUserEventSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema =
  Schema.Struct({
    userEvents: Schema.optionalKey(
      Schema.Array(GoogleCloudDiscoveryengineV1betaUserEventSchema).annotate({
        description: 'Required. A list of user events to import. Recommended max of 10k items.',
      }),
    ),
  }).annotate({
    description: 'The inline source for the input config for ImportUserEvents method.',
  })

export type GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSource =
  Schema.Schema.Type<
    typeof GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema
  >

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema = Schema.Struct({
  bigquerySource: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema.annotate({
      description: 'Required. BigQuery input source.',
    }),
  ),
  errorConfig: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema.annotate({
      description:
        'The desired location of errors incurred during the Import. Cannot be set for inline user event imports.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaGcsSourceSchema.annotate({
      description: 'Required. Cloud Storage location for the input content.',
    }),
  ),
  inlineSource: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema.annotate({
      description: 'Required. The Inline source for the input content for UserEvents.',
    }),
  ),
}).annotate({ description: 'Request message for the ImportUserEvents request.' })

export type GoogleCloudDiscoveryengineV1betaImportUserEventsRequest = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsResponseSchema = Schema.Struct({
  errorConfig: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema.annotate({
      description:
        'Echoes the destination for the complete errors if this field was set in the request.',
    }),
  ),
  errorSamples: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'A sample of errors encountered while processing the request.',
    }),
  ),
  joinedEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of user events imported with complete existing Documents.',
    }),
  ),
  unjoinedEventsCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Count of user events imported, but with Document information not found in the existing Branch.',
    }),
  ),
}).annotate({
  description:
    'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
})

export type GoogleCloudDiscoveryengineV1betaImportUserEventsResponse = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema = Schema.Struct({
  documents: Schema.optionalKey(
    Schema.Array(GoogleCloudDiscoveryengineV1betaDocumentSchema).annotate({
      description: 'The Documents.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as ListDocumentsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'Response message for DocumentService.ListDocuments method.' })

export type GoogleCloudDiscoveryengineV1betaListDocumentsResponse = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendRequestSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter for restricting recommendation results with a length limit of 5,000 characters. Currently, only filter expressions on the `filter_tags` attribute is supported. Examples: * (filter_tags: ANY("Red", "Blue") OR filter_tags: ANY("Hot", "Cold")) * (filter_tags: ANY("Red", "Blue")) AND NOT (filter_tags: ANY("Green")) If your filter blocks all results, the API will return generic (unfiltered) popular Documents. If you only want results strictly matching the filters, set `strictFiltering` to True in RecommendRequest.params to receive empty results instead. Note that the API will never return Documents with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of results to return. Set this property to the number of recommendation results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
    }),
  ),
  params: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Additional domain specific parameters for the recommendations. Allowed values: * `returnDocument`: Boolean. If set to true, the associated Document object will be returned in RecommendResponse.results.document. * `returnScore`: Boolean. If set to true, the recommendation 'score' corresponding to each returned Document will be set in RecommendResponse.results.metadata. The given 'score' indicates the probability of a Document conversion given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular Documents instead of empty if your filter blocks all recommendation results. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of: * 'no-diversity' * 'low-diversity' * 'medium-diversity' * 'high-diversity' * 'auto-diversity' This gives request-level control and adjusts recommendation results based on Document category.",
    }),
  ),
  userEvent: Schema.optionalKey(
    GoogleCloudDiscoveryengineV1betaUserEventSchema.annotate({
      description:
        "Required. Context about the user, what they are looking at and what action they took to trigger the Recommend request. Note that this user event detail won't be ingested to userEvent logs. Thus, a separate userEvent write request is required for event logging. Don't set UserEvent.user_pseudo_id or UserEvent.user_info.user_id to the same fixed ID for different users. If you are trying to receive non-personalized recommendations (not recommended; this can negatively impact model performance), instead set UserEvent.user_pseudo_id to a random unique ID and leave UserEvent.user_info.user_id unset.",
    }),
  ),
  userLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The user labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use validate only mode for this recommendation query. If set to true, a fake model will be used that returns arbitrary Document IDs. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
    }),
  ),
}).annotate({ description: 'Request message for Recommend method.' })

export type GoogleCloudDiscoveryengineV1betaRecommendRequest = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaRecommendRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema =
  Schema.Struct({
    document: Schema.optionalKey(
      GoogleCloudDiscoveryengineV1betaDocumentSchema.annotate({
        description: 'Set if `returnDocument` is set to true in RecommendRequest.params.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Resource ID of the recommended Document.' }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description:
          'Additional Document metadata / annotations. Possible values: * `score`: Recommendation score in double value. Is set if `returnScore` is set to true in RecommendRequest.params.',
      }),
    ),
  }).annotate({
    description:
      'RecommendationResult represents a generic recommendation result with associated metadata.',
  })

export type GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResult =
  Schema.Schema.Type<
    typeof GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema
  >

export const GoogleCloudDiscoveryengineV1betaRecommendResponseSchema = Schema.Struct({
  attributionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique attribution token. This should be included in the UserEvent logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
    }),
  ),
  missingIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'IDs of documents in the request that were missing from the default Branch associated with the requested ServingConfig.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(
      GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema,
    ).annotate({
      description:
        'A list of recommended Documents. The order represents the ranking (from the most relevant Document to the least).',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if RecommendRequest.validate_only was set.' }),
  ),
}).annotate({ description: 'Response message for Recommend method.' })

export type GoogleCloudDiscoveryengineV1betaRecommendResponse = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaRecommendResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaSchemaSchema = Schema.Struct({
  jsonSchema: Schema.optionalKey(
    Schema.String.annotate({ description: 'The JSON representation of the schema.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
    }),
  ),
  structSchema: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'The structured representation of the schema.' }),
  ),
}).annotate({ description: 'Defines the structure and layout of a type of document data.' })

export type GoogleCloudDiscoveryengineV1betaSchema = Schema.Schema.Type<
  typeof GoogleCloudDiscoveryengineV1betaSchemaSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const deleteV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowMissing: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaDocumentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaDocumentSchema),
})

export const getV1betaNameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const getV1betaParentDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema),
})

export const postV1betaParentDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      documentId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaDocumentSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaDocumentSchema),
})

export const postV1betaParentDocumentsImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1betaParentUserEventsCollectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      ets: Schema.optionalKey(Schema.String),
      uri: Schema.optionalKey(Schema.String),
      userEvent: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const postV1betaParentUserEventsImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1betaParentUserEventsWriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaUserEventSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaUserEventSchema),
})

export const postV1betaServingConfigRecommendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ servingConfig: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaRecommendRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDiscoveryengineV1betaRecommendResponseSchema),
})
