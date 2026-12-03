import { t } from 'elysia'

export const GcsSourceSchema = t.Object(
  {
    inputUri: t.Optional(
      t.String({
        description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location for the input content.' },
)

export const BatchDocumentInputConfigSchema = t.Object(
  { gcsSource: t.Optional(GcsSourceSchema) },
  { description: 'Input configuration for BatchTranslateDocument request.' },
)

export const GcsDestinationSchema = t.Object(
  {
    outputUriPrefix: t.Optional(
      t.String({
        description:
          'Required. There must be no files under \'output_uri_prefix\'. \'output_uri_prefix\' must end with "/" and start with "gs://", otherwise an INVALID_ARGUMENT (400) error is returned.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location for the output content.' },
)

export const BatchDocumentOutputConfigSchema = t.Object(
  { gcsDestination: t.Optional(GcsDestinationSchema) },
  { description: 'Output configuration for BatchTranslateDocument request.' },
)

export const TranslateTextGlossaryConfigSchema = t.Object(
  {
    glossary: t.Optional(
      t.String({
        description:
          'Required. Specifies the glossary used for this translation. Use this format: projects/*/locations/*/glossaries/*',
      }),
    ),
    ignoreCase: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates match is case-insensitive. Default value is false if missing.',
      }),
    ),
  },
  {
    description:
      'Configures which glossary should be used for a specific target language, and defines options for applying that glossary.',
  },
)

export const BatchTranslateDocumentRequestSchema = t.Object(
  {
    customizedAttribution: t.Optional(
      t.String({
        description:
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
      }),
    ),
    enableShadowRemovalNativePdf: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      }),
    ),
    formatConversions: t.Optional(t.Record(t.String(), t.String(), { description: 'Optional.' })),
    glossaries: t.Optional(
      t.Record(t.String(), TranslateTextGlossaryConfigSchema, {
        description: "Optional. Glossaries to be applied. It's keyed by target language code.",
      }),
    ),
    inputConfigs: t.Optional(
      t.Array(BatchDocumentInputConfigSchema, {
        description:
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size to translate should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
      }),
    ),
    models: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Optional. The models to use for translation. Map's key is target language code. Map's value is the model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
      }),
    ),
    outputConfig: t.Optional(BatchDocumentOutputConfigSchema),
    sourceLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The BCP-47 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
      }),
    ),
    targetLanguageCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The BCP-47 language code to use for translation of the input document. Specify up to 10 language codes here.',
      }),
    ),
  },
  { description: 'The BatchTranslateDocument request.' },
)

export const InputConfigSchema = t.Object(
  {
    gcsSource: t.Optional(GcsSourceSchema),
    mimeType: t.Optional(
      t.String({
        description:
          'Optional. Can be "text/plain" or "text/html". For `.tsv`, "text/html" is used if mime_type is missing. For `.html`, this field must be "text/html" or empty. For `.txt`, this field must be "text/plain" or empty.',
      }),
    ),
  },
  { description: 'Input configuration for BatchTranslateText request.' },
)

export const OutputConfigSchema = t.Object(
  { gcsDestination: t.Optional(GcsDestinationSchema) },
  { description: 'Output configuration for BatchTranslateText request.' },
)

export const BatchTranslateTextRequestSchema = t.Object(
  {
    glossaries: t.Optional(
      t.Record(t.String(), TranslateTextGlossaryConfigSchema, {
        description:
          "Optional. Glossaries to be applied for translation. It's keyed by target language code.",
      }),
    ),
    inputConfigs: t.Optional(
      t.Array(InputConfigSchema, {
        description:
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/labels for more information.',
      }),
    ),
    models: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Optional. The models to use for translation. Map's key is target language code. Map's value is model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
      }),
    ),
    outputConfig: t.Optional(OutputConfigSchema),
    sourceLanguageCode: t.Optional(t.String({ description: 'Required. Source language code.' })),
    targetLanguageCodes: t.Optional(
      t.Array(t.String(), { description: 'Required. Specify up to 10 language codes here.' }),
    ),
  },
  { description: 'The batch translation request.' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const DetectLanguageRequestSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'The content of the input stored as a string.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/labels for more information.',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Optional. The language detection model to be used. Format: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/{model-id}` Only one language detection model is currently supported: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/default`. If not specified, the default model is used.',
      }),
    ),
  },
  { description: 'The request message for language detection.' },
)

export const DetectedLanguageSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'The confidence of the detection result for this language.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code of source content in the request, detected automatically.',
      }),
    ),
  },
  { description: 'The response message for language detection.' },
)

export const DetectLanguageResponseSchema = t.Object(
  {
    languages: t.Optional(
      t.Array(DetectedLanguageSchema, {
        description:
          'A list of detected languages sorted by detection confidence in descending order. The most probable language first.',
      }),
    ),
  },
  { description: 'The response message for language detection.' },
)

export const DocumentInputConfigSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description: "Document's content represented as a stream of bytes.",
      }),
    ),
    gcsSource: t.Optional(GcsSourceSchema),
    mimeType: t.Optional(
      t.String({
        description:
          "Specifies the input document's mime_type. If not specified it will be determined using the file extension for gcs_source provided files. For a file provided through bytes content the mime_type must be provided. Currently supported mime types are: - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    ),
  },
  { description: 'A document translation request input config.' },
)

export const DocumentOutputConfigSchema = t.Object(
  {
    gcsDestination: t.Optional(GcsDestinationSchema),
    mimeType: t.Optional(
      t.String({
        description:
          "Optional. Specifies the translated document's mime_type. If not specified, the translated file's mime type will be the same as the input file's mime type. Currently only support the output mime type to be the same as input mime type. - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    ),
  },
  { description: 'A document translation request output config.' },
)

export const DocumentTranslationSchema = t.Object(
  {
    byteStreamOutputs: t.Optional(
      t.Array(t.String({ format: 'byte' }), {
        description:
          'The array of translated documents. It is expected to be size 1 for now. We may produce multiple translated documents in the future for other type of file formats.',
      }),
    ),
    detectedLanguageCode: t.Optional(
      t.String({
        description:
          'The detected language for the input document. If the user did not provide the source language for the input document, this field will have the language code automatically detected. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      }),
    ),
    mimeType: t.Optional(t.String({ description: "The translated document's mime type." })),
  },
  { description: 'A translated document message.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GlossaryInputConfigSchema = t.Object(
  { gcsSource: t.Optional(GcsSourceSchema) },
  { description: 'Input configuration for glossaries.' },
)

export const LanguageCodesSetSchema = t.Object(
  {
    languageCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'The BCP-47 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
  },
  { description: 'Used with equivalent term set glossaries.' },
)

export const LanguageCodePairSchema = t.Object(
  {
    sourceLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The BCP-47 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
    targetLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The BCP-47 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
  },
  { description: 'Used with unidirectional glossaries.' },
)

export const GlossarySchema = t.Object(
  {
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. When the glossary creation was finished.',
        readOnly: true,
      }),
    ),
    entryCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of entries defined in the glossary.',
        readOnly: true,
      }),
    ),
    inputConfig: t.Optional(GlossaryInputConfigSchema),
    languageCodesSet: t.Optional(LanguageCodesSetSchema),
    languagePair: t.Optional(LanguageCodePairSchema),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the glossary. Glossary names have the form `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`.',
      }),
    ),
    submitTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. When CreateGlossary was called.', readOnly: true }),
    ),
  },
  { description: 'Represents a glossary built from user provided data.' },
)

export const ListGlossariesResponseSchema = t.Object(
  {
    glossaries: t.Optional(
      t.Array(GlossarySchema, { description: 'The list of glossaries for a project.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve a page of results. Pass this value in the [ListGlossariesRequest.page_token] field in the subsequent call to `ListGlossaries` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'Response message for ListGlossaries.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const StatusSchema = t.Object(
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

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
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

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const SupportedLanguageSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Human readable name of the language localized in the display language specified in the request.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, BCP-47 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN')",
      }),
    ),
    supportSource: t.Optional(t.Boolean({ description: 'Can be used as source language.' })),
    supportTarget: t.Optional(t.Boolean({ description: 'Can be used as target language.' })),
  },
  {
    description:
      'A single supported language response corresponds to information related to one supported language.',
  },
)

export const SupportedLanguagesSchema = t.Object(
  {
    languages: t.Optional(
      t.Array(SupportedLanguageSchema, {
        description:
          'A list of supported language responses. This list contains an entry for each language the Translation API supports.',
      }),
    ),
  },
  { description: 'The response message for discovering supported languages.' },
)

export const TranslateDocumentRequestSchema = t.Object(
  {
    customizedAttribution: t.Optional(
      t.String({
        description:
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
      }),
    ),
    documentInputConfig: t.Optional(DocumentInputConfigSchema),
    documentOutputConfig: t.Optional(DocumentOutputConfigSchema),
    enableRotationCorrection: t.Optional(
      t.Boolean({ description: 'Optional. If true, enable auto rotation correction in DVS.' }),
    ),
    enableShadowRemovalNativePdf: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      }),
    ),
    glossaryConfig: t.Optional(TranslateTextGlossaryConfigSchema),
    isTranslateNativePdfOnly: t.Optional(
      t.Boolean({
        description:
          'Optional. is_translate_native_pdf_only field for external customers. If true, the page limit of online native pdf translation is 300 and only native pdf pages will be translated.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If not provided, the default Google model (NMT) will be used for translation.',
      }),
    ),
    sourceLanguageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP-47 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
      }),
    ),
    targetLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The BCP-47 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
      }),
    ),
  },
  { description: 'A document translation request.' },
)

export const TranslateDocumentResponseSchema = t.Object(
  {
    documentTranslation: t.Optional(DocumentTranslationSchema),
    glossaryConfig: t.Optional(TranslateTextGlossaryConfigSchema),
    glossaryDocumentTranslation: t.Optional(DocumentTranslationSchema),
    model: t.Optional(
      t.String({
        description:
          "Only present when 'model' is present in the request. 'model' is normalized to have a project number. For example: If the 'model' field in TranslateDocumentRequest is: `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.",
      }),
    ),
  },
  { description: 'A translated document response message.' },
)

export const TranslateTextRequestSchema = t.Object(
  {
    contents: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The content of the input in string format. We recommend the total content be less than 30k codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
      }),
    ),
    glossaryConfig: t.Optional(TranslateTextGlossaryConfigSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/labels for more information.',
      }),
    ),
    mimeType: t.Optional(
      t.String({
        description:
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, For global (non-regionalized) requests, use `location-id` `global`. For example, `projects/{project-number-or-id}/locations/global/models/general/nmt`. If not provided, the default Google model (NMT) will be used',
      }),
    ),
    sourceLanguageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP-47 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
      }),
    ),
    targetLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The BCP-47 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
      }),
    ),
  },
  { description: 'The request message for synchronous translation.' },
)

export const TranslationSchema = t.Object(
  {
    detectedLanguageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      }),
    ),
    glossaryConfig: t.Optional(TranslateTextGlossaryConfigSchema),
    model: t.Optional(
      t.String({
        description:
          'Only present when `model` is present in the request. `model` here is normalized to have project number. For example: If the `model` requested in TranslationTextRequest is `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.',
      }),
    ),
    translatedText: t.Optional(
      t.String({
        description:
          'Text translated into the target language. If an error occurs during translation, this field might be excluded from the response.',
      }),
    ),
  },
  { description: 'A single translation response.' },
)

export const TranslateTextResponseSchema = t.Object({
  glossaryTranslations: t.Optional(
    t.Array(TranslationSchema, {
      description:
        'Text translation responses if a glossary is provided in the request. This can be the same as `translations` if no terms apply. This field has the same length as `contents`.',
    }),
  ),
  translations: t.Optional(
    t.Array(TranslationSchema, {
      description:
        'Text translation responses with no glossary applied. This field has the same length as `contents`.',
    }),
  ),
})

export const WaitOperationRequestSchema = t.Object(
  {
    timeout: t.Optional(
      t.String({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      }),
    ),
  },
  { description: 'The request message for Operations.WaitOperation.' },
)
