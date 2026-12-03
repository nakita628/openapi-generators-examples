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

export const GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema = Type.Object(
  {
    responseStatusCode: Type.Optional(
      Type.Integer({ description: 'The HTTP response status code for the request.' }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineLoggingHttpRequestContext',
    description: 'HTTP request data that is related to a reported error.',
  },
)

export type GoogleCloudDiscoveryengineLoggingHttpRequestContext = Static<
  typeof GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema
>

export const GoogleCloudDiscoveryengineLoggingSourceLocationSchema = Type.Object(
  {
    functionName: Type.Optional(
      Type.String({
        description:
          'Human-readable name of a function or method—for example, `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineLoggingSourceLocation',
    description:
      'Indicates a location in the source code of the service for which errors are reported.',
  },
)

export type GoogleCloudDiscoveryengineLoggingSourceLocation = Static<
  typeof GoogleCloudDiscoveryengineLoggingSourceLocationSchema
>

export const GoogleCloudDiscoveryengineLoggingErrorContextSchema = Type.Object(
  {
    httpRequest: Type.Optional(GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema),
    reportLocation: Type.Optional(GoogleCloudDiscoveryengineLoggingSourceLocationSchema),
  },
  {
    ref: 'GoogleCloudDiscoveryengineLoggingErrorContext',
    description: 'A description of the context in which an error occurred.',
  },
)

export type GoogleCloudDiscoveryengineLoggingErrorContext = Static<
  typeof GoogleCloudDiscoveryengineLoggingErrorContextSchema
>

export const GoogleCloudDiscoveryengineLoggingImportErrorContextSchema = Type.Object(
  {
    document: Type.Optional(
      Type.String({
        description: 'The detailed content which caused the error on importing a document.',
      }),
    ),
    gcsPath: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage file path of the import source. Can be set for batch operation error.',
      }),
    ),
    lineNumber: Type.Optional(
      Type.String({
        description:
          'Line number of the content in file. Should be empty for permission or batch operation error.',
      }),
    ),
    operation: Type.Optional(
      Type.String({ description: 'The operation resource name of the LRO.' }),
    ),
    userEvent: Type.Optional(
      Type.String({
        description: 'The detailed content which caused the error on importing a user event.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineLoggingImportErrorContext',
    description:
      'The error payload that is populated on LRO import APIs, including the following: * `google.cloud.discoveryengine.v1alpha.DocumentService.ImportDocuments` * `google.cloud.discoveryengine.v1alpha.UserEventService.ImportUserEvents`',
  },
)

export type GoogleCloudDiscoveryengineLoggingImportErrorContext = Static<
  typeof GoogleCloudDiscoveryengineLoggingImportErrorContextSchema
>

export const GoogleCloudDiscoveryengineLoggingServiceContextSchema = Type.Object(
  {
    service: Type.Optional(
      Type.String({
        description: 'An identifier of the service—for example, `discoveryengine.googleapis.com`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineLoggingServiceContext',
    description: 'Describes a running service that sends errors.',
  },
)

export type GoogleCloudDiscoveryengineLoggingServiceContext = Static<
  typeof GoogleCloudDiscoveryengineLoggingServiceContextSchema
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

export const GoogleCloudDiscoveryengineLoggingErrorLogSchema = Type.Object(
  {
    context: Type.Optional(GoogleCloudDiscoveryengineLoggingErrorContextSchema),
    importPayload: Type.Optional(GoogleCloudDiscoveryengineLoggingImportErrorContextSchema),
    message: Type.Optional(Type.String({ description: 'A message describing the error.' })),
    requestPayload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The API request payload, represented as a protocol buffer. Most API request types are supported—for example: * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.DocumentService.CreateDocumentRequest` * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEventRequest`',
      }),
    ),
    responsePayload: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported, and no PII is included: * `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend` * `google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEvent` * `google.cloud.discoveryengine.v1alpha.UserEventService.CollectUserEvent`',
      }),
    ),
    serviceContext: Type.Optional(GoogleCloudDiscoveryengineLoggingServiceContextSchema),
    status: Type.Optional(GoogleRpcStatusSchema),
  },
  {
    ref: 'GoogleCloudDiscoveryengineLoggingErrorLog',
    description: 'An error log which is reported to the Error Reporting system.',
  },
)

export type GoogleCloudDiscoveryengineLoggingErrorLog = Static<
  typeof GoogleCloudDiscoveryengineLoggingErrorLogSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
    ref: 'GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadata',
    description:
      'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadata = Static<
  typeof GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1alphaImportErrorConfig',
    description: 'Configuration of destination for Import related errors.',
  },
)

export type GoogleCloudDiscoveryengineV1alphaImportErrorConfig = Static<
  typeof GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsResponseSchema = Type.Object(
  {
    errorConfig: Type.Optional(GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema),
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1alphaImportDocumentsResponse',
    description:
      'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudDiscoveryengineV1alphaImportDocumentsResponse = Static<
  typeof GoogleCloudDiscoveryengineV1alphaImportDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
    ref: 'GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadata',
    description:
      'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadata = Static<
  typeof GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsResponseSchema = Type.Object(
  {
    errorConfig: Type.Optional(GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema),
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    joinedEventsCount: Type.Optional(
      Type.String({
        description: 'Count of user events imported with complete existing Documents.',
      }),
    ),
    unjoinedEventsCount: Type.Optional(
      Type.String({
        description:
          'Count of user events imported, but with Document information not found in the existing Branch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1alphaImportUserEventsResponse',
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudDiscoveryengineV1alphaImportUserEventsResponse = Static<
  typeof GoogleCloudDiscoveryengineV1alphaImportUserEventsResponseSchema
>

export const GoogleCloudDiscoveryengineV1alphaSchemaSchema = Type.Object(
  {
    jsonSchema: Type.Optional(
      Type.String({ description: 'The JSON representation of the schema.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
      }),
    ),
    structSchema: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The structured representation of the schema.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1alphaSchema',
    description: 'Defines the structure and layout of a type of document data.',
  },
)

export type GoogleCloudDiscoveryengineV1alphaSchema = Static<
  typeof GoogleCloudDiscoveryengineV1alphaSchemaSchema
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

export const GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema = Type.Object(
  {
    dataSchema: Type.Optional(
      Type.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for user event imports: * `user_event` (default): One UserEvent per row. Supported values for document imports: * `document` (default): One Document format per row. Each document must have a valid Document.id and one of Document.json_data or Document.struct_data. * `custom`: One custom data per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical.',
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
    ref: 'GoogleCloudDiscoveryengineV1betaBigQuerySource',
    description: 'BigQuery source import data from.',
  },
)

export type GoogleCloudDiscoveryengineV1betaBigQuerySource = Static<
  typeof GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema
>

export const GoogleCloudDiscoveryengineV1betaCompletionInfoSchema = Type.Object(
  {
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
    ref: 'GoogleCloudDiscoveryengineV1betaCompletionInfo',
    description:
      'Detailed completion information including completion attribution token and clicked completion info.',
  },
)

export type GoogleCloudDiscoveryengineV1betaCompletionInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaCompletionInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaCustomAttributeSchema = Type.Object(
  {
    numbers: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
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
    ref: 'GoogleCloudDiscoveryengineV1betaCustomAttribute',
    description: 'A custom attribute that is not explicitly modeled in a resource, e.g. UserEvent.',
  },
)

export type GoogleCloudDiscoveryengineV1betaCustomAttribute = Static<
  typeof GoogleCloudDiscoveryengineV1betaCustomAttributeSchema
>

export const GoogleCloudDiscoveryengineV1betaDocumentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Immutable. The identifier of the document. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
      }),
    ),
    jsonData: Type.Optional(
      Type.String({
        description:
          'The JSON string representation of the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The full resource name of the document. Format: `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/branches/{branch}/documents/{document_id}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
      }),
    ),
    parentDocumentId: Type.Optional(
      Type.String({
        description:
          'The identifier of the parent document. Currently supports at most two level document hierarchy. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
      }),
    ),
    schemaId: Type.Optional(
      Type.String({ description: 'The identifier of the schema located in the same data store.' }),
    ),
    structData: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The structured JSON data for the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaDocument',
    description:
      'Document captures all raw metadata information of items to be recommended or searched.',
  },
)

export type GoogleCloudDiscoveryengineV1betaDocument = Static<
  typeof GoogleCloudDiscoveryengineV1betaDocumentSchema
>

export const GoogleCloudDiscoveryengineV1betaDocumentInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Required. The Document resource ID.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The Document resource full name, of the form: projects/{project\\_id}/locations/{location}/collections/{collection\\_id}/dataStores/{data\\_store\\_id}/branches/{branch\\_id}/documents/{document\\_id}',
      }),
    ),
    promotionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The promotion IDs associated with this Document. Currently, this field is restricted to at most one ID.',
      }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'Quantity of the Document associated with the user event. Defaults to 1. For example, this field will be 2 if two quantities of the same Document are involved in a `add-to-cart` event. Required for events of the following event types: * `add-to-cart` * `purchase`',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaDocumentInfo',
    description: 'Detailed document information associated with a user event.',
  },
)

export type GoogleCloudDiscoveryengineV1betaDocumentInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaDocumentInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaGcsSourceSchema = Type.Object(
  {
    dataSchema: Type.Optional(
      Type.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for document imports: * `document` (default): One JSON Document per line. Each document must have a valid Document.id. * `content`: Unstructured data (e.g. PDF, HTML). Each file matched by `input_uris` will become a document, with the ID set to the first 128 bits of SHA256(URI) encoded as a hex string. * `custom`: One custom data JSON per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical. Supported values for user even imports: * `user_event` (default): One JSON UserEvent per line.',
      }),
    ),
    inputUris: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files (or 100,000 files if `data_schema` is `content`). Each file can be up to 2 GB (or 100 MB if `data_schema` is `content`).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaGcsSource',
    description: 'Cloud Storage location for input content.',
  },
)

export type GoogleCloudDiscoveryengineV1betaGcsSource = Static<
  typeof GoogleCloudDiscoveryengineV1betaGcsSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
    ref: 'GoogleCloudDiscoveryengineV1betaImportDocumentsMetadata',
    description:
      'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsMetadata = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema = Type.Object(
  {
    gcsPrefix: Type.Optional(
      Type.String({
        description:
          'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaImportErrorConfig',
    description: 'Configuration of destination for Import related errors.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportErrorConfig = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(GoogleCloudDiscoveryengineV1betaDocumentSchema, {
        description:
          'Required. A list of documents to update/create. Each document must have a valid Document.id. Recommended max of 100 items.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSource',
    description: 'The inline source for the input config for ImportDocuments method.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSource = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema = Type.Object(
  {
    bigquerySource: Type.Optional(GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema),
    errorConfig: Type.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    gcsSource: Type.Optional(GoogleCloudDiscoveryengineV1betaGcsSourceSchema),
    inlineSource: Type.Optional(
      GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema,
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
            'The mode of reconciliation between existing documents and the documents to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaImportDocumentsRequest',
    description: 'Request message for Import methods.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsRequest = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaImportDocumentsResponseSchema = Type.Object(
  {
    errorConfig: Type.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaImportDocumentsResponse',
    description:
      'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportDocumentsResponse = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Operation create time.' })),
    failureCount: Type.Optional(
      Type.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
    ref: 'GoogleCloudDiscoveryengineV1betaImportUserEventsMetadata',
    description:
      'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportUserEventsMetadata = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsMetadataSchema
>

export const GoogleCloudDiscoveryengineV1betaMediaInfoSchema = Type.Object(
  {
    mediaProgressDuration: Type.Optional(
      Type.String({
        description:
          'The media progress time in seconds, if applicable. For example, if the end user has finished 90 seconds of a playback video, then MediaInfo.media_progress_duration.seconds should be set to 90.',
      }),
    ),
    mediaProgressPercentage: Type.Optional(
      Type.Number({
        description:
          'Media progress should be computed using only the media_progress_duration relative to the media total length. This value must be between [0, 1.0] inclusive. If this is not a playback or the progress cannot be computed (e.g. ongoing livestream), this field should be unset.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaMediaInfo',
    description: 'Media-specific user event information.',
  },
)

export type GoogleCloudDiscoveryengineV1betaMediaInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaMediaInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaPageInfoSchema = Type.Object(
  {
    pageCategory: Type.Optional(
      Type.String({
        description:
          'The most specific category associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, please replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategory" : "Sales > 2017 Black Friday Deals". Required for `view-category-page` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    pageviewId: Type.Optional(
      Type.String({
        description:
          'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      }),
    ),
    referrerUri: Type.Optional(
      Type.String({
        description:
          'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. However, some browser privacy restrictions may cause this field to be empty.',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
      }),
    ),
  },
  { ref: 'GoogleCloudDiscoveryengineV1betaPageInfo', description: 'Detailed page information.' },
)

export type GoogleCloudDiscoveryengineV1betaPageInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaPageInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaPanelInfoSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String({ description: 'The display name of the panel.' })),
    panelId: Type.Optional(Type.String({ description: 'Required. The panel ID.' })),
    panelPosition: Type.Optional(
      Type.Integer({
        description:
          'The ordered position of the panel, if shown to the user with other panels. If set, then total_panels must also be set.',
      }),
    ),
    totalPanels: Type.Optional(
      Type.Integer({
        description:
          'The total number of panels, including this one, shown to the user. Must be set if panel_position is set.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaPanelInfo',
    description: 'Detailed panel information associated with a user event.',
  },
)

export type GoogleCloudDiscoveryengineV1betaPanelInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaPanelInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaSearchInfoSchema = Type.Object(
  {
    offset: Type.Optional(
      Type.Integer({
        description:
          'An integer that specifies the current offset for pagination (the 0-indexed starting location, amongst the products deemed by the API as relevant). See SearchRequest.offset for definition. If this field is negative, an INVALID_ARGUMENT is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    orderBy: Type.Optional(
      Type.String({
        description:
          'The order in which products are returned, if applicable. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    searchQuery: Type.Optional(
      Type.String({
        description:
          "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaSearchInfo',
    description: 'Detailed search information.',
  },
)

export type GoogleCloudDiscoveryengineV1betaSearchInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaSearchInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaTransactionInfoSchema = Type.Object(
  {
    cost: Type.Optional(
      Type.Number({
        description:
          'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = value - tax - cost',
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Required. Currency code. Use three-character ISO-4217 code.' }),
    ),
    discountValue: Type.Optional(
      Type.Number({
        description:
          'The total discount(s) value applied to this transaction. This figure should be excluded from TransactionInfo.value For example, if a user paid TransactionInfo.value amount, then nominal (pre-discount) value of the transaction is the sum of TransactionInfo.value and TransactionInfo.discount_value This means that profit is calculated the same way, regardless of the discount value, and that TransactionInfo.discount_value can be larger than TransactionInfo.value: * Profit = value - tax - cost',
      }),
    ),
    tax: Type.Optional(
      Type.Number({ description: 'All the taxes associated with the transaction.' }),
    ),
    transactionId: Type.Optional(
      Type.String({ description: 'The transaction ID with a length limit of 128 characters.' }),
    ),
    value: Type.Optional(
      Type.Number({
        description:
          'Required. Total non-zero value associated with the transaction. This value may include shipping, tax, or other adjustments to the total value that you want to include.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaTransactionInfo',
    description: 'A transaction represents the entire purchase transaction.',
  },
)

export type GoogleCloudDiscoveryengineV1betaTransactionInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaTransactionInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaUserInfoSchema = Type.Object(
  {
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
  { ref: 'GoogleCloudDiscoveryengineV1betaUserInfo', description: 'Information of an end user.' },
)

export type GoogleCloudDiscoveryengineV1betaUserInfo = Static<
  typeof GoogleCloudDiscoveryengineV1betaUserInfoSchema
>

export const GoogleCloudDiscoveryengineV1betaUserEventSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), GoogleCloudDiscoveryengineV1betaCustomAttributeSchema, {
        description:
          'Extra user event features to include in the recommendation model. These attributes must NOT contain data that needs to be parsed or processed further, e.g. JSON or other encodings. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Discovery Engine API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
      }),
    ),
    attributionToken: Type.Optional(
      Type.String({
        description:
          "Token to attribute an API response to user action(s) to trigger the event. Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be one of: * PredictResponse.attribution_token for events that are the result of PredictionService.Predict. * SearchResponse.attribution_token for events that are the result of SearchService.Search. * CompleteQueryResponse.attribution_token for events that are the result of SearchService.CompleteQuery. This token enables us to accurately attribute page view or conversion completion back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
      }),
    ),
    completionInfo: Type.Optional(GoogleCloudDiscoveryengineV1betaCompletionInfoSchema),
    directUserRequest: Type.Optional(
      Type.Boolean({
        description:
          'Should set to true if the request is made directly from the end user, in which case the UserEvent.user_info.user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
      }),
    ),
    documents: Type.Optional(
      Type.Array(GoogleCloudDiscoveryengineV1betaDocumentInfoSchema, {
        description:
          'List of Documents associated with this user event. This field is optional except for the following event types: * `view-item` * `add-to-cart` * `purchase` * `media-play` * `media-complete` In a `search` event, this field represents the documents returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different UserEvent.documents is desired.',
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
          'Required. User event type. Allowed values are: Generic values: * `search`: Search for Documents. * `view-item`: Detailed page view of a Document. * `view-item-list`: View of a panel or ordered list of Documents. * `view-home-page`: View of the home page. * `view-category-page`: View of a category page, e.g. Home > Men > Jeans Retail-related values: * `add-to-cart`: Add an item(s) to cart, e.g. in Retail online shopping * `purchase`: Purchase an item(s) Media-related values: * `media-play`: Start/resume watching a video, playing a song, etc. * `media-complete`: Finished or stopped midway through a video, song, etc.',
      }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the documents being filtered. One example is for `search` events, the associated SearchService.SearchRequest may contain a filter expression in SearchService.SearchRequest.filter conforming to https://google.aip.dev/160#filtering. Similarly, for `view-item-list` events that are generated from a PredictionService.PredictRequest, this field may be populated directly from PredictionService.PredictRequest.filter conforming to https://google.aip.dev/160#filtering. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    mediaInfo: Type.Optional(GoogleCloudDiscoveryengineV1betaMediaInfoSchema),
    pageInfo: Type.Optional(GoogleCloudDiscoveryengineV1betaPageInfoSchema),
    panel: Type.Optional(GoogleCloudDiscoveryengineV1betaPanelInfoSchema),
    promotionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The promotion IDs if this is an event associated with promotions. Currently, this field is restricted to at most one ID.',
      }),
    ),
    searchInfo: Type.Optional(GoogleCloudDiscoveryengineV1betaSearchInfoSchema),
    sessionId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the session_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add UserEvent.user_pseudo_id as prefix.',
      }),
    ),
    tagIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups on the customer end.',
      }),
    ),
    transactionInfo: Type.Optional(GoogleCloudDiscoveryengineV1betaTransactionInfoSchema),
    userInfo: Type.Optional(GoogleCloudDiscoveryengineV1betaUserInfoSchema),
    userPseudoId: Type.Optional(
      Type.String({
        description:
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Do not set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaUserEvent',
    description:
      "UserEvent captures all metadata information Discovery Engine API needs to know about how end users interact with customers' website.",
  },
)

export type GoogleCloudDiscoveryengineV1betaUserEvent = Static<
  typeof GoogleCloudDiscoveryengineV1betaUserEventSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema =
  Type.Object(
    {
      userEvents: Type.Optional(
        Type.Array(GoogleCloudDiscoveryengineV1betaUserEventSchema, {
          description: 'Required. A list of user events to import. Recommended max of 10k items.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSource',
      description: 'The inline source for the input config for ImportUserEvents method.',
    },
  )

export type GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSource = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema = Type.Object(
  {
    bigquerySource: Type.Optional(GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema),
    errorConfig: Type.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    gcsSource: Type.Optional(GoogleCloudDiscoveryengineV1betaGcsSourceSchema),
    inlineSource: Type.Optional(
      GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema,
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaImportUserEventsRequest',
    description: 'Request message for the ImportUserEvents request.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportUserEventsRequest = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaImportUserEventsResponseSchema = Type.Object(
  {
    errorConfig: Type.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    errorSamples: Type.Optional(
      Type.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    joinedEventsCount: Type.Optional(
      Type.String({
        description: 'Count of user events imported with complete existing Documents.',
      }),
    ),
    unjoinedEventsCount: Type.Optional(
      Type.String({
        description:
          'Count of user events imported, but with Document information not found in the existing Branch.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaImportUserEventsResponse',
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export type GoogleCloudDiscoveryengineV1betaImportUserEventsResponse = Static<
  typeof GoogleCloudDiscoveryengineV1betaImportUserEventsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(GoogleCloudDiscoveryengineV1betaDocumentSchema, { description: 'The Documents.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as ListDocumentsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaListDocumentsResponse',
    description: 'Response message for DocumentService.ListDocuments method.',
  },
)

export type GoogleCloudDiscoveryengineV1betaListDocumentsResponse = Static<
  typeof GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.String({
        description:
          'Filter for restricting recommendation results with a length limit of 5,000 characters. Currently, only filter expressions on the `filter_tags` attribute is supported. Examples: * (filter_tags: ANY("Red", "Blue") OR filter_tags: ANY("Hot", "Cold")) * (filter_tags: ANY("Red", "Blue")) AND NOT (filter_tags: ANY("Green")) If your filter blocks all results, the API will return generic (unfiltered) popular Documents. If you only want results strictly matching the filters, set `strictFiltering` to True in RecommendRequest.params to receive empty results instead. Note that the API will never return Documents with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of results to return. Set this property to the number of recommendation results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
      }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Additional domain specific parameters for the recommendations. Allowed values: * `returnDocument`: Boolean. If set to true, the associated Document object will be returned in RecommendResponse.results.document. * `returnScore`: Boolean. If set to true, the recommendation 'score' corresponding to each returned Document will be set in RecommendResponse.results.metadata. The given 'score' indicates the probability of a Document conversion given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular Documents instead of empty if your filter blocks all recommendation results. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of: * 'no-diversity' * 'low-diversity' * 'medium-diversity' * 'high-diversity' * 'auto-diversity' This gives request-level control and adjusts recommendation results based on Document category.",
      }),
    ),
    userEvent: Type.Optional(GoogleCloudDiscoveryengineV1betaUserEventSchema),
    userLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The user labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'Use validate only mode for this recommendation query. If set to true, a fake model will be used that returns arbitrary Document IDs. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaRecommendRequest',
    description: 'Request message for Recommend method.',
  },
)

export type GoogleCloudDiscoveryengineV1betaRecommendRequest = Static<
  typeof GoogleCloudDiscoveryengineV1betaRecommendRequestSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema =
  Type.Object(
    {
      document: Type.Optional(GoogleCloudDiscoveryengineV1betaDocumentSchema),
      id: Type.Optional(Type.String({ description: 'Resource ID of the recommended Document.' })),
      metadata: Type.Optional(
        Type.Record(Type.String(), Type.Any(), {
          description:
            'Additional Document metadata / annotations. Possible values: * `score`: Recommendation score in double value. Is set if `returnScore` is set to true in RecommendRequest.params.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResult',
      description:
        'RecommendationResult represents a generic recommendation result with associated metadata.',
    },
  )

export type GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResult = Static<
  typeof GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema
>

export const GoogleCloudDiscoveryengineV1betaRecommendResponseSchema = Type.Object(
  {
    attributionToken: Type.Optional(
      Type.String({
        description:
          'A unique attribution token. This should be included in the UserEvent logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
      }),
    ),
    missingIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IDs of documents in the request that were missing from the default Branch associated with the requested ServingConfig.',
      }),
    ),
    results: Type.Optional(
      Type.Array(GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema, {
        description:
          'A list of recommended Documents. The order represents the ranking (from the most relevant Document to the least).',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({ description: 'True if RecommendRequest.validate_only was set.' }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaRecommendResponse',
    description: 'Response message for Recommend method.',
  },
)

export type GoogleCloudDiscoveryengineV1betaRecommendResponse = Static<
  typeof GoogleCloudDiscoveryengineV1betaRecommendResponseSchema
>

export const GoogleCloudDiscoveryengineV1betaSchemaSchema = Type.Object(
  {
    jsonSchema: Type.Optional(
      Type.String({ description: 'The JSON representation of the schema.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
      }),
    ),
    structSchema: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'The structured representation of the schema.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudDiscoveryengineV1betaSchema',
    description: 'Defines the structure and layout of a type of document data.',
  },
)

export type GoogleCloudDiscoveryengineV1betaSchema = Static<
  typeof GoogleCloudDiscoveryengineV1betaSchemaSchema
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
