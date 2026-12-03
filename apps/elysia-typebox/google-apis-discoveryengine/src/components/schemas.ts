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

export const GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema = t.Object(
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

export const GoogleCloudDiscoveryengineLoggingSourceLocationSchema = t.Object(
  {
    functionName: t.Optional(
      t.String({
        description:
          'Human-readable name of a function or method—for example, `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend`.',
      }),
    ),
  },
  {
    description:
      'Indicates a location in the source code of the service for which errors are reported.',
  },
)

export const GoogleCloudDiscoveryengineLoggingErrorContextSchema = t.Object(
  {
    httpRequest: t.Optional(GoogleCloudDiscoveryengineLoggingHttpRequestContextSchema),
    reportLocation: t.Optional(GoogleCloudDiscoveryengineLoggingSourceLocationSchema),
  },
  { description: 'A description of the context in which an error occurred.' },
)

export const GoogleCloudDiscoveryengineLoggingImportErrorContextSchema = t.Object(
  {
    document: t.Optional(
      t.String({
        description: 'The detailed content which caused the error on importing a document.',
      }),
    ),
    gcsPath: t.Optional(
      t.String({
        description:
          'Google Cloud Storage file path of the import source. Can be set for batch operation error.',
      }),
    ),
    lineNumber: t.Optional(
      t.String({
        description:
          'Line number of the content in file. Should be empty for permission or batch operation error.',
      }),
    ),
    operation: t.Optional(t.String({ description: 'The operation resource name of the LRO.' })),
    userEvent: t.Optional(
      t.String({
        description: 'The detailed content which caused the error on importing a user event.',
      }),
    ),
  },
  {
    description:
      'The error payload that is populated on LRO import APIs, including the following: * `google.cloud.discoveryengine.v1alpha.DocumentService.ImportDocuments` * `google.cloud.discoveryengine.v1alpha.UserEventService.ImportUserEvents`',
  },
)

export const GoogleCloudDiscoveryengineLoggingServiceContextSchema = t.Object(
  {
    service: t.Optional(
      t.String({
        description: 'An identifier of the service—for example, `discoveryengine.googleapis.com`.',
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

export const GoogleCloudDiscoveryengineLoggingErrorLogSchema = t.Object(
  {
    context: t.Optional(GoogleCloudDiscoveryengineLoggingErrorContextSchema),
    importPayload: t.Optional(GoogleCloudDiscoveryengineLoggingImportErrorContextSchema),
    message: t.Optional(t.String({ description: 'A message describing the error.' })),
    requestPayload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The API request payload, represented as a protocol buffer. Most API request types are supported—for example: * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.DocumentService.CreateDocumentRequest` * `type.googleapis.com/google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEventRequest`',
      }),
    ),
    responsePayload: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The API response payload, represented as a protocol buffer. This is used to log some "soft errors", where the response is valid but we consider there are some quality issues like unjoined events. The following API responses are supported, and no PII is included: * `google.cloud.discoveryengine.v1alpha.RecommendationService.Recommend` * `google.cloud.discoveryengine.v1alpha.UserEventService.WriteUserEvent` * `google.cloud.discoveryengine.v1alpha.UserEventService.CollectUserEvent`',
      }),
    ),
    serviceContext: t.Optional(GoogleCloudDiscoveryengineLoggingServiceContextSchema),
    status: t.Optional(GoogleRpcStatusSchema),
  },
  { description: 'An error log which is reported to the Error Reporting system.' },
)

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
      'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema = t.Object(
  {
    gcsPrefix: t.Optional(
      t.String({
        description:
          'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  { description: 'Configuration of destination for Import related errors.' },
)

export const GoogleCloudDiscoveryengineV1alphaImportDocumentsResponseSchema = t.Object(
  {
    errorConfig: t.Optional(GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema),
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    description:
      'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
      'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudDiscoveryengineV1alphaImportUserEventsResponseSchema = t.Object(
  {
    errorConfig: t.Optional(GoogleCloudDiscoveryengineV1alphaImportErrorConfigSchema),
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    joinedEventsCount: t.Optional(
      t.String({ description: 'Count of user events imported with complete existing Documents.' }),
    ),
    unjoinedEventsCount: t.Optional(
      t.String({
        description:
          'Count of user events imported, but with Document information not found in the existing Branch.',
      }),
    ),
  },
  {
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudDiscoveryengineV1alphaSchemaSchema = t.Object(
  {
    jsonSchema: t.Optional(t.String({ description: 'The JSON representation of the schema.' })),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
      }),
    ),
    structSchema: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The structured representation of the schema.',
      }),
    ),
  },
  { description: 'Defines the structure and layout of a type of document data.' },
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

export const GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema = t.Object(
  {
    dataSchema: t.Optional(
      t.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for user event imports: * `user_event` (default): One UserEvent per row. Supported values for document imports: * `document` (default): One Document format per row. Each document must have a valid Document.id and one of Document.json_data or Document.struct_data. * `custom`: One custom data per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical.',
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

export const GoogleCloudDiscoveryengineV1betaCompletionInfoSchema = t.Object(
  {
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

export const GoogleCloudDiscoveryengineV1betaCustomAttributeSchema = t.Object(
  {
    numbers: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description:
          'The numerical values of this custom attribute. For example, `[2.3, 15.4]` when the key is "lengths_cm". Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    text: t.Optional(
      t.Array(t.String(), {
        description:
          'The textual values of this custom attribute. For example, `["yellow", "green"]` when the key is "color". Empty string is not allowed. Otherwise, an INVALID_ARGUMENT error is returned. Exactly one of text or numbers should be set. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
  },
  {
    description: 'A custom attribute that is not explicitly modeled in a resource, e.g. UserEvent.',
  },
)

export const GoogleCloudDiscoveryengineV1betaDocumentSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'Immutable. The identifier of the document. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
      }),
    ),
    jsonData: t.Optional(
      t.String({
        description:
          'The JSON string representation of the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The full resource name of the document. Format: `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/branches/{branch}/documents/{document_id}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
      }),
    ),
    parentDocumentId: t.Optional(
      t.String({
        description:
          'The identifier of the parent document. Currently supports at most two level document hierarchy. Id should conform to [RFC-1034](https://tools.ietf.org/html/rfc1034) standard with a length limit of 63 characters.',
      }),
    ),
    schemaId: t.Optional(
      t.String({ description: 'The identifier of the schema located in the same data store.' }),
    ),
    structData: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The structured JSON data for the document. It should conform to the registered schema or an INVALID_ARGUMENT error is thrown.',
      }),
    ),
  },
  {
    description:
      'Document captures all raw metadata information of items to be recommended or searched.',
  },
)

export const GoogleCloudDiscoveryengineV1betaDocumentInfoSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Required. The Document resource ID.' })),
    name: t.Optional(
      t.String({
        description:
          'Required. The Document resource full name, of the form: projects/{project\\_id}/locations/{location}/collections/{collection\\_id}/dataStores/{data\\_store\\_id}/branches/{branch\\_id}/documents/{document\\_id}',
      }),
    ),
    promotionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The promotion IDs associated with this Document. Currently, this field is restricted to at most one ID.',
      }),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Quantity of the Document associated with the user event. Defaults to 1. For example, this field will be 2 if two quantities of the same Document are involved in a `add-to-cart` event. Required for events of the following event types: * `add-to-cart` * `purchase`',
      }),
    ),
  },
  { description: 'Detailed document information associated with a user event.' },
)

export const GoogleCloudDiscoveryengineV1betaGcsSourceSchema = t.Object(
  {
    dataSchema: t.Optional(
      t.String({
        description:
          'The schema to use when parsing the data from the source. Supported values for document imports: * `document` (default): One JSON Document per line. Each document must have a valid Document.id. * `content`: Unstructured data (e.g. PDF, HTML). Each file matched by `input_uris` will become a document, with the ID set to the first 128 bits of SHA256(URI) encoded as a hex string. * `custom`: One custom data JSON per row in arbitrary format that conforms the defined Schema of the data store. This can only be used by the GENERIC Data Store vertical. Supported values for user even imports: * `user_event` (default): One JSON UserEvent per line.',
      }),
    ),
    inputUris: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. Cloud Storage URIs to input files. URI can be up to 2000 characters long. URIs can match the full object path (for example, `gs://bucket/directory/object.json`) or a pattern matching one or more files, such as `gs://bucket/directory/*.json`. A request can contain at most 100 files (or 100,000 files if `data_schema` is `content`). Each file can be up to 2 GB (or 100 MB if `data_schema` is `content`).',
      }),
    ),
  },
  { description: 'Cloud Storage location for input content.' },
)

export const GoogleCloudDiscoveryengineV1betaImportDocumentsMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
      'Metadata related to the progress of the ImportDocuments operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema = t.Object(
  {
    gcsPrefix: t.Optional(
      t.String({
        description:
          'Cloud Storage prefix for import errors. This must be an empty, existing Cloud Storage directory. Import errors will be written to sharded files in this directory, one per line, as a JSON-encoded `google.rpc.Status` message.',
      }),
    ),
  },
  { description: 'Configuration of destination for Import related errors.' },
)

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema = t.Object(
  {
    documents: t.Optional(
      t.Array(GoogleCloudDiscoveryengineV1betaDocumentSchema, {
        description:
          'Required. A list of documents to update/create. Each document must have a valid Document.id. Recommended max of 100 items.',
      }),
    ),
  },
  { description: 'The inline source for the input config for ImportDocuments method.' },
)

export const GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema = t.Object(
  {
    bigquerySource: t.Optional(GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema),
    errorConfig: t.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    gcsSource: t.Optional(GoogleCloudDiscoveryengineV1betaGcsSourceSchema),
    inlineSource: t.Optional(
      GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema,
    ),
    reconciliationMode: t.Optional(
      t.UnionEnum(['RECONCILIATION_MODE_UNSPECIFIED', 'INCREMENTAL', 'FULL'], {
        description:
          'The mode of reconciliation between existing documents and the documents to be imported. Defaults to ReconciliationMode.INCREMENTAL.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request message for Import methods.' },
)

export const GoogleCloudDiscoveryengineV1betaImportDocumentsResponseSchema = t.Object(
  {
    errorConfig: t.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
  },
  {
    description:
      'Response of the ImportDocumentsRequest. If the long running operation is done, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudDiscoveryengineV1betaImportUserEventsMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Operation create time.' })),
    failureCount: t.Optional(
      t.String({ description: 'Count of entries that encountered errors while processing.' }),
    ),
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
      'Metadata related to the progress of the Import operation. This will be returned by the google.longrunning.Operation.metadata field.',
  },
)

export const GoogleCloudDiscoveryengineV1betaMediaInfoSchema = t.Object(
  {
    mediaProgressDuration: t.Optional(
      t.String({
        description:
          'The media progress time in seconds, if applicable. For example, if the end user has finished 90 seconds of a playback video, then MediaInfo.media_progress_duration.seconds should be set to 90.',
      }),
    ),
    mediaProgressPercentage: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Media progress should be computed using only the media_progress_duration relative to the media total length. This value must be between [0, 1.0] inclusive. If this is not a playback or the progress cannot be computed (e.g. ongoing livestream), this field should be unset.',
      }),
    ),
  },
  { description: 'Media-specific user event information.' },
)

export const GoogleCloudDiscoveryengineV1betaPageInfoSchema = t.Object(
  {
    pageCategory: t.Optional(
      t.String({
        description:
          'The most specific category associated with a category page. To represent full path of category, use \'>\' sign to separate different hierarchies. If \'>\' is part of the category name, please replace it with other character(s). Category pages include special pages such as sales or promotions. For instance, a special sale page may have the category hierarchy: "pageCategory" : "Sales > 2017 Black Friday Deals". Required for `view-category-page` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    pageviewId: t.Optional(
      t.String({
        description:
          'A unique ID of a web page view. This should be kept the same for all user events triggered from the same pageview. For example, an item detail page view could trigger multiple events as the user is browsing the page. The `pageViewId` property should be kept the same for all these events so that they can be grouped together properly. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically.',
      }),
    ),
    referrerUri: t.Optional(
      t.String({
        description:
          'The referrer URL of the current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. However, some browser privacy restrictions may cause this field to be empty.',
      }),
    ),
    uri: t.Optional(
      t.String({
        description:
          "Complete URL (window.location.href) of the user's current page. When using the client side event reporting with JavaScript pixel and Google Tag Manager, this value is filled in automatically. Maximum length 5,000 characters.",
      }),
    ),
  },
  { description: 'Detailed page information.' },
)

export const GoogleCloudDiscoveryengineV1betaPanelInfoSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The display name of the panel.' })),
    panelId: t.Optional(t.String({ description: 'Required. The panel ID.' })),
    panelPosition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The ordered position of the panel, if shown to the user with other panels. If set, then total_panels must also be set.',
      }),
    ),
    totalPanels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of panels, including this one, shown to the user. Must be set if panel_position is set.',
      }),
    ),
  },
  { description: 'Detailed panel information associated with a user event.' },
)

export const GoogleCloudDiscoveryengineV1betaSearchInfoSchema = t.Object(
  {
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
          'The order in which products are returned, if applicable. See SearchRequest.order_by for definition and syntax. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. This can only be set for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    searchQuery: t.Optional(
      t.String({
        description:
          "The user's search query. See SearchRequest.query for definition. The value must be a UTF-8 encoded string with a length limit of 5,000 characters. Otherwise, an INVALID_ARGUMENT error is returned. At least one of search_query or page_categories is required for `search` events. Other event types should not set this field. Otherwise, an INVALID_ARGUMENT error is returned.",
      }),
    ),
  },
  { description: 'Detailed search information.' },
)

export const GoogleCloudDiscoveryengineV1betaTransactionInfoSchema = t.Object(
  {
    cost: t.Optional(
      t.Number({
        format: 'float',
        description:
          'All the costs associated with the products. These can be manufacturing costs, shipping expenses not borne by the end user, or any other costs, such that: * Profit = value - tax - cost',
      }),
    ),
    currency: t.Optional(
      t.String({ description: 'Required. Currency code. Use three-character ISO-4217 code.' }),
    ),
    discountValue: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The total discount(s) value applied to this transaction. This figure should be excluded from TransactionInfo.value For example, if a user paid TransactionInfo.value amount, then nominal (pre-discount) value of the transaction is the sum of TransactionInfo.value and TransactionInfo.discount_value This means that profit is calculated the same way, regardless of the discount value, and that TransactionInfo.discount_value can be larger than TransactionInfo.value: * Profit = value - tax - cost',
      }),
    ),
    tax: t.Optional(
      t.Number({ format: 'float', description: 'All the taxes associated with the transaction.' }),
    ),
    transactionId: t.Optional(
      t.String({ description: 'The transaction ID with a length limit of 128 characters.' }),
    ),
    value: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Required. Total non-zero value associated with the transaction. This value may include shipping, tax, or other adjustments to the total value that you want to include.',
      }),
    ),
  },
  { description: 'A transaction represents the entire purchase transaction.' },
)

export const GoogleCloudDiscoveryengineV1betaUserInfoSchema = t.Object(
  {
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

export const GoogleCloudDiscoveryengineV1betaUserEventSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), GoogleCloudDiscoveryengineV1betaCustomAttributeSchema, {
        description:
          'Extra user event features to include in the recommendation model. These attributes must NOT contain data that needs to be parsed or processed further, e.g. JSON or other encodings. If you provide custom attributes for ingested user events, also include them in the user events that you associate with prediction requests. Custom attribute formatting must be consistent between imported events and events provided with prediction requests. This lets the Discovery Engine API use those custom attributes when training models and serving predictions, which helps improve recommendation quality. This field needs to pass all below criteria, otherwise an INVALID_ARGUMENT error is returned: * The key must be a UTF-8 encoded string with a length limit of 5,000 characters. * For text attributes, at most 400 values are allowed. Empty values are not allowed. Each value must be a UTF-8 encoded string with a length limit of 256 characters. * For number attributes, at most 400 values are allowed. For product recommendations, an example of extra user information is traffic_channel, which is how a user arrives at the site. Users can arrive at the site by coming to the site directly, coming through Google search, or in other ways.',
      }),
    ),
    attributionToken: t.Optional(
      t.String({
        description:
          "Token to attribute an API response to user action(s) to trigger the event. Highly recommended for user events that are the result of PredictionService.Predict. This field enables accurate attribution of recommendation model performance. The value must be one of: * PredictResponse.attribution_token for events that are the result of PredictionService.Predict. * SearchResponse.attribution_token for events that are the result of SearchService.Search. * CompleteQueryResponse.attribution_token for events that are the result of SearchService.CompleteQuery. This token enables us to accurately attribute page view or conversion completion back to the event and the particular predict response containing this clicked/purchased product. If user clicks on product K in the recommendation results, pass PredictResponse.attribution_token as a URL parameter to product K's page. When recording events on product K's page, log the PredictResponse.attribution_token to this field.",
      }),
    ),
    completionInfo: t.Optional(GoogleCloudDiscoveryengineV1betaCompletionInfoSchema),
    directUserRequest: t.Optional(
      t.Boolean({
        description:
          'Should set to true if the request is made directly from the end user, in which case the UserEvent.user_info.user_agent can be populated from the HTTP request. This flag should be set only if the API request is made directly from the end user such as a mobile app (and not if a gateway or a server is processing and pushing the user events). This should not be set when using the JavaScript tag in UserEventService.CollectUserEvent.',
      }),
    ),
    documents: t.Optional(
      t.Array(GoogleCloudDiscoveryengineV1betaDocumentInfoSchema, {
        description:
          'List of Documents associated with this user event. This field is optional except for the following event types: * `view-item` * `add-to-cart` * `purchase` * `media-play` * `media-complete` In a `search` event, this field represents the documents returned to the end user on the current page (the end user may have not finished browsing the whole page yet). When a new page is returned to the end user, after pagination/filtering/ordering even for the same query, a new `search` event with different UserEvent.documents is desired.',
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
          'Required. User event type. Allowed values are: Generic values: * `search`: Search for Documents. * `view-item`: Detailed page view of a Document. * `view-item-list`: View of a panel or ordered list of Documents. * `view-home-page`: View of the home page. * `view-category-page`: View of a category page, e.g. Home > Men > Jeans Retail-related values: * `add-to-cart`: Add an item(s) to cart, e.g. in Retail online shopping * `purchase`: Purchase an item(s) Media-related values: * `media-play`: Start/resume watching a video, playing a song, etc. * `media-complete`: Finished or stopped midway through a video, song, etc.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'The filter syntax consists of an expression language for constructing a predicate from one or more fields of the documents being filtered. One example is for `search` events, the associated SearchService.SearchRequest may contain a filter expression in SearchService.SearchRequest.filter conforming to https://google.aip.dev/160#filtering. Similarly, for `view-item-list` events that are generated from a PredictionService.PredictRequest, this field may be populated directly from PredictionService.PredictRequest.filter conforming to https://google.aip.dev/160#filtering. The value must be a UTF-8 encoded string with a length limit of 1,000 characters. Otherwise, an INVALID_ARGUMENT error is returned.',
      }),
    ),
    mediaInfo: t.Optional(GoogleCloudDiscoveryengineV1betaMediaInfoSchema),
    pageInfo: t.Optional(GoogleCloudDiscoveryengineV1betaPageInfoSchema),
    panel: t.Optional(GoogleCloudDiscoveryengineV1betaPanelInfoSchema),
    promotionIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The promotion IDs if this is an event associated with promotions. Currently, this field is restricted to at most one ID.',
      }),
    ),
    searchInfo: t.Optional(GoogleCloudDiscoveryengineV1betaSearchInfoSchema),
    sessionId: t.Optional(
      t.String({
        description:
          'A unique identifier for tracking a visitor session with a length limit of 128 bytes. A session is an aggregation of an end user behavior in a time span. A general guideline to populate the session_id: 1. If user has no activity for 30 min, a new session_id should be assigned. 2. The session_id should be unique across users, suggest use uuid or add UserEvent.user_pseudo_id as prefix.',
      }),
    ),
    tagIds: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of identifiers for the independent experiment groups this user event belongs to. This is used to distinguish between user events associated with different experiment setups on the customer end.',
      }),
    ),
    transactionInfo: t.Optional(GoogleCloudDiscoveryengineV1betaTransactionInfoSchema),
    userInfo: t.Optional(GoogleCloudDiscoveryengineV1betaUserInfoSchema),
    userPseudoId: t.Optional(
      t.String({
        description:
          'Required. A unique identifier for tracking visitors. For example, this could be implemented with an HTTP cookie, which should be able to uniquely identify a visitor on a single device. This unique identifier should not change if the visitor log in/out of the website. Do not set the field to the same fixed ID for different users. This mixes the event history of those users together, which results in degraded model quality. The field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned. The field should not contain PII or user-data. We recommend to use Google Analytics [Client ID](https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference#clientId) for this field.',
      }),
    ),
  },
  {
    description:
      "UserEvent captures all metadata information Discovery Engine API needs to know about how end users interact with customers' website.",
  },
)

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema = t.Object(
  {
    userEvents: t.Optional(
      t.Array(GoogleCloudDiscoveryengineV1betaUserEventSchema, {
        description: 'Required. A list of user events to import. Recommended max of 10k items.',
      }),
    ),
  },
  { description: 'The inline source for the input config for ImportUserEvents method.' },
)

export const GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema = t.Object(
  {
    bigquerySource: t.Optional(GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema),
    errorConfig: t.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    gcsSource: t.Optional(GoogleCloudDiscoveryengineV1betaGcsSourceSchema),
    inlineSource: t.Optional(
      GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema,
    ),
  },
  { description: 'Request message for the ImportUserEvents request.' },
)

export const GoogleCloudDiscoveryengineV1betaImportUserEventsResponseSchema = t.Object(
  {
    errorConfig: t.Optional(GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema),
    errorSamples: t.Optional(
      t.Array(GoogleRpcStatusSchema, {
        description: 'A sample of errors encountered while processing the request.',
      }),
    ),
    joinedEventsCount: t.Optional(
      t.String({ description: 'Count of user events imported with complete existing Documents.' }),
    ),
    unjoinedEventsCount: t.Optional(
      t.String({
        description:
          'Count of user events imported, but with Document information not found in the existing Branch.',
      }),
    ),
  },
  {
    description:
      'Response of the ImportUserEventsRequest. If the long running operation was successful, then this message is returned by the google.longrunning.Operations.response field if the operation was successful.',
  },
)

export const GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema = t.Object(
  {
    documents: t.Optional(
      t.Array(GoogleCloudDiscoveryengineV1betaDocumentSchema, { description: 'The Documents.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as ListDocumentsRequest.page_token to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'Response message for DocumentService.ListDocuments method.' },
)

export const GoogleCloudDiscoveryengineV1betaRecommendRequestSchema = t.Object(
  {
    filter: t.Optional(
      t.String({
        description:
          'Filter for restricting recommendation results with a length limit of 5,000 characters. Currently, only filter expressions on the `filter_tags` attribute is supported. Examples: * (filter_tags: ANY("Red", "Blue") OR filter_tags: ANY("Hot", "Cold")) * (filter_tags: ANY("Red", "Blue")) AND NOT (filter_tags: ANY("Green")) If your filter blocks all results, the API will return generic (unfiltered) popular Documents. If you only want results strictly matching the filters, set `strictFiltering` to True in RecommendRequest.params to receive empty results instead. Note that the API will never return Documents with storageStatus of "EXPIRED" or "DELETED" regardless of filter choices.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of results to return. Set this property to the number of recommendation results needed. If zero, the service will choose a reasonable default. The maximum allowed value is 100. Values above 100 will be coerced to 100.',
      }),
    ),
    params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Additional domain specific parameters for the recommendations. Allowed values: * `returnDocument`: Boolean. If set to true, the associated Document object will be returned in RecommendResponse.results.document. * `returnScore`: Boolean. If set to true, the recommendation 'score' corresponding to each returned Document will be set in RecommendResponse.results.metadata. The given 'score' indicates the probability of a Document conversion given the user's context and history. * `strictFiltering`: Boolean. True by default. If set to false, the service will return generic (unfiltered) popular Documents instead of empty if your filter blocks all recommendation results. * `diversityLevel`: String. Default empty. If set to be non-empty, then it needs to be one of: * 'no-diversity' * 'low-diversity' * 'medium-diversity' * 'high-diversity' * 'auto-diversity' This gives request-level control and adjusts recommendation results based on Document category.",
      }),
    ),
    userEvent: t.Optional(GoogleCloudDiscoveryengineV1betaUserEventSchema),
    userLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The user labels applied to a resource must meet the following requirements: * Each resource can have multiple labels, up to a maximum of 64. * Each label must be a key-value pair. * Keys have a minimum length of 1 character and a maximum length of 63 characters and cannot be empty. Values can be empty and have a maximum length of 63 characters. * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. All characters must use UTF-8 encoding, and international characters are allowed. * The key portion of a label must be unique. However, you can use the same key with multiple resources. * Keys must start with a lowercase letter or international character. See [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements) for more details.',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'Use validate only mode for this recommendation query. If set to true, a fake model will be used that returns arbitrary Document IDs. Note that the validate only mode should only be used for testing the API, or if the model is not ready.',
      }),
    ),
  },
  { description: 'Request message for Recommend method.' },
)

export const GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema = t.Object(
  {
    document: t.Optional(GoogleCloudDiscoveryengineV1betaDocumentSchema),
    id: t.Optional(t.String({ description: 'Resource ID of the recommended Document.' })),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Additional Document metadata / annotations. Possible values: * `score`: Recommendation score in double value. Is set if `returnScore` is set to true in RecommendRequest.params.',
      }),
    ),
  },
  {
    description:
      'RecommendationResult represents a generic recommendation result with associated metadata.',
  },
)

export const GoogleCloudDiscoveryengineV1betaRecommendResponseSchema = t.Object(
  {
    attributionToken: t.Optional(
      t.String({
        description:
          'A unique attribution token. This should be included in the UserEvent logs resulting from this recommendation, which enables accurate attribution of recommendation model performance.',
      }),
    ),
    missingIds: t.Optional(
      t.Array(t.String(), {
        description:
          'IDs of documents in the request that were missing from the default Branch associated with the requested ServingConfig.',
      }),
    ),
    results: t.Optional(
      t.Array(GoogleCloudDiscoveryengineV1betaRecommendResponseRecommendationResultSchema, {
        description:
          'A list of recommended Documents. The order represents the ranking (from the most relevant Document to the least).',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({ description: 'True if RecommendRequest.validate_only was set.' }),
    ),
  },
  { description: 'Response message for Recommend method.' },
)

export const GoogleCloudDiscoveryengineV1betaSchemaSchema = t.Object(
  {
    jsonSchema: t.Optional(t.String({ description: 'The JSON representation of the schema.' })),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The full resource name of the schema, in the format of `projects/{project}/locations/{location}/collections/{collection}/dataStores/{data_store}/schemas/{schema}`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.',
      }),
    ),
    structSchema: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The structured representation of the schema.',
      }),
    ),
  },
  { description: 'Defines the structure and layout of a type of document data.' },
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
