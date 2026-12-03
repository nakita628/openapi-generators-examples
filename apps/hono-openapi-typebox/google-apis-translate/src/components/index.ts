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

export const GcsSourceSchema = Type.Object(
  {
    inputUri: Type.Optional(
      Type.String({
        description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
      }),
    ),
  },
  { ref: 'GcsSource', description: 'The Google Cloud Storage location for the input content.' },
)

export type GcsSource = Static<typeof GcsSourceSchema>

export const BatchDocumentInputConfigSchema = Type.Object(
  { gcsSource: Type.Optional(GcsSourceSchema) },
  {
    ref: 'BatchDocumentInputConfig',
    description: 'Input configuration for BatchTranslateDocument request.',
  },
)

export type BatchDocumentInputConfig = Static<typeof BatchDocumentInputConfigSchema>

export const GcsDestinationSchema = Type.Object(
  {
    outputUriPrefix: Type.Optional(
      Type.String({
        description:
          'Required. There must be no files under \'output_uri_prefix\'. \'output_uri_prefix\' must end with "/" and start with "gs://", otherwise an INVALID_ARGUMENT (400) error is returned.',
      }),
    ),
  },
  {
    ref: 'GcsDestination',
    description: 'The Google Cloud Storage location for the output content.',
  },
)

export type GcsDestination = Static<typeof GcsDestinationSchema>

export const BatchDocumentOutputConfigSchema = Type.Object(
  { gcsDestination: Type.Optional(GcsDestinationSchema) },
  {
    ref: 'BatchDocumentOutputConfig',
    description: 'Output configuration for BatchTranslateDocument request.',
  },
)

export type BatchDocumentOutputConfig = Static<typeof BatchDocumentOutputConfigSchema>

export const TranslateTextGlossaryConfigSchema = Type.Object(
  {
    glossary: Type.Optional(
      Type.String({
        description:
          'Required. Specifies the glossary used for this translation. Use this format: projects/*/locations/*/glossaries/*',
      }),
    ),
    ignoreCase: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates match is case-insensitive. Default value is false if missing.',
      }),
    ),
  },
  {
    ref: 'TranslateTextGlossaryConfig',
    description:
      'Configures which glossary should be used for a specific target language, and defines options for applying that glossary.',
  },
)

export type TranslateTextGlossaryConfig = Static<typeof TranslateTextGlossaryConfigSchema>

export const BatchTranslateDocumentRequestSchema = Type.Object(
  {
    customizedAttribution: Type.Optional(
      Type.String({
        description:
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
      }),
    ),
    enableShadowRemovalNativePdf: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      }),
    ),
    formatConversions: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Optional.' }),
    ),
    glossaries: Type.Optional(
      Type.Record(Type.String(), TranslateTextGlossaryConfigSchema, {
        description: "Optional. Glossaries to be applied. It's keyed by target language code.",
      }),
    ),
    inputConfigs: Type.Optional(
      Type.Array(BatchDocumentInputConfigSchema, {
        description:
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size to translate should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
      }),
    ),
    models: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Optional. The models to use for translation. Map's key is target language code. Map's value is the model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
      }),
    ),
    outputConfig: Type.Optional(BatchDocumentOutputConfigSchema),
    sourceLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The BCP-47 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
      }),
    ),
    targetLanguageCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The BCP-47 language code to use for translation of the input document. Specify up to 10 language codes here.',
      }),
    ),
  },
  { ref: 'BatchTranslateDocumentRequest', description: 'The BatchTranslateDocument request.' },
)

export type BatchTranslateDocumentRequest = Static<typeof BatchTranslateDocumentRequestSchema>

export const InputConfigSchema = Type.Object(
  {
    gcsSource: Type.Optional(GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Optional. Can be "text/plain" or "text/html". For `.tsv`, "text/html" is used if mime_type is missing. For `.html`, this field must be "text/html" or empty. For `.txt`, this field must be "text/plain" or empty.',
      }),
    ),
  },
  { ref: 'InputConfig', description: 'Input configuration for BatchTranslateText request.' },
)

export type InputConfig = Static<typeof InputConfigSchema>

export const OutputConfigSchema = Type.Object(
  { gcsDestination: Type.Optional(GcsDestinationSchema) },
  { ref: 'OutputConfig', description: 'Output configuration for BatchTranslateText request.' },
)

export type OutputConfig = Static<typeof OutputConfigSchema>

export const BatchTranslateTextRequestSchema = Type.Object(
  {
    glossaries: Type.Optional(
      Type.Record(Type.String(), TranslateTextGlossaryConfigSchema, {
        description:
          "Optional. Glossaries to be applied for translation. It's keyed by target language code.",
      }),
    ),
    inputConfigs: Type.Optional(
      Type.Array(InputConfigSchema, {
        description:
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/labels for more information.',
      }),
    ),
    models: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Optional. The models to use for translation. Map's key is target language code. Map's value is model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
      }),
    ),
    outputConfig: Type.Optional(OutputConfigSchema),
    sourceLanguageCode: Type.Optional(
      Type.String({ description: 'Required. Source language code.' }),
    ),
    targetLanguageCodes: Type.Optional(
      Type.Array(Type.String(), { description: 'Required. Specify up to 10 language codes here.' }),
    ),
  },
  { ref: 'BatchTranslateTextRequest', description: 'The batch translation request.' },
)

export type BatchTranslateTextRequest = Static<typeof BatchTranslateTextRequestSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const DetectLanguageRequestSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the input stored as a string.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/labels for more information.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Optional. The language detection model to be used. Format: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/{model-id}` Only one language detection model is currently supported: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/default`. If not specified, the default model is used.',
      }),
    ),
  },
  { ref: 'DetectLanguageRequest', description: 'The request message for language detection.' },
)

export type DetectLanguageRequest = Static<typeof DetectLanguageRequestSchema>

export const DetectedLanguageSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'The confidence of the detection result for this language.' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code of source content in the request, detected automatically.',
      }),
    ),
  },
  { ref: 'DetectedLanguage', description: 'The response message for language detection.' },
)

export type DetectedLanguage = Static<typeof DetectedLanguageSchema>

export const DetectLanguageResponseSchema = Type.Object(
  {
    languages: Type.Optional(
      Type.Array(DetectedLanguageSchema, {
        description:
          'A list of detected languages sorted by detection confidence in descending order. The most probable language first.',
      }),
    ),
  },
  { ref: 'DetectLanguageResponse', description: 'The response message for language detection.' },
)

export type DetectLanguageResponse = Static<typeof DetectLanguageResponseSchema>

export const DocumentInputConfigSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: "Document's content represented as a stream of bytes." }),
    ),
    gcsSource: Type.Optional(GcsSourceSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          "Specifies the input document's mime_type. If not specified it will be determined using the file extension for gcs_source provided files. For a file provided through bytes content the mime_type must be provided. Currently supported mime types are: - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    ),
  },
  { ref: 'DocumentInputConfig', description: 'A document translation request input config.' },
)

export type DocumentInputConfig = Static<typeof DocumentInputConfigSchema>

export const DocumentOutputConfigSchema = Type.Object(
  {
    gcsDestination: Type.Optional(GcsDestinationSchema),
    mimeType: Type.Optional(
      Type.String({
        description:
          "Optional. Specifies the translated document's mime_type. If not specified, the translated file's mime type will be the same as the input file's mime type. Currently only support the output mime type to be the same as input mime type. - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
    ),
  },
  { ref: 'DocumentOutputConfig', description: 'A document translation request output config.' },
)

export type DocumentOutputConfig = Static<typeof DocumentOutputConfigSchema>

export const DocumentTranslationSchema = Type.Object(
  {
    byteStreamOutputs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The array of translated documents. It is expected to be size 1 for now. We may produce multiple translated documents in the future for other type of file formats.',
      }),
    ),
    detectedLanguageCode: Type.Optional(
      Type.String({
        description:
          'The detected language for the input document. If the user did not provide the source language for the input document, this field will have the language code automatically detected. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: "The translated document's mime type." })),
  },
  { ref: 'DocumentTranslation', description: 'A translated document message.' },
)

export type DocumentTranslation = Static<typeof DocumentTranslationSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GlossaryInputConfigSchema = Type.Object(
  { gcsSource: Type.Optional(GcsSourceSchema) },
  { ref: 'GlossaryInputConfig', description: 'Input configuration for glossaries.' },
)

export type GlossaryInputConfig = Static<typeof GlossaryInputConfigSchema>

export const LanguageCodesSetSchema = Type.Object(
  {
    languageCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The BCP-47 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
  },
  { ref: 'LanguageCodesSet', description: 'Used with equivalent term set glossaries.' },
)

export type LanguageCodesSet = Static<typeof LanguageCodesSetSchema>

export const LanguageCodePairSchema = Type.Object(
  {
    sourceLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The BCP-47 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The BCP-47 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
  },
  { ref: 'LanguageCodePair', description: 'Used with unidirectional glossaries.' },
)

export type LanguageCodePair = Static<typeof LanguageCodePairSchema>

export const GlossarySchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. When the glossary creation was finished.',
        readOnly: true,
      }),
    ),
    entryCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of entries defined in the glossary.',
        readOnly: true,
      }),
    ),
    inputConfig: Type.Optional(GlossaryInputConfigSchema),
    languageCodesSet: Type.Optional(LanguageCodesSetSchema),
    languagePair: Type.Optional(LanguageCodePairSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the glossary. Glossary names have the form `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`.',
      }),
    ),
    submitTime: Type.Optional(
      Type.String({ description: 'Output only. When CreateGlossary was called.', readOnly: true }),
    ),
  },
  { ref: 'Glossary', description: 'Represents a glossary built from user provided data.' },
)

export type Glossary = Static<typeof GlossarySchema>

export const ListGlossariesResponseSchema = Type.Object(
  {
    glossaries: Type.Optional(
      Type.Array(GlossarySchema, { description: 'The list of glossaries for a project.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve a page of results. Pass this value in the [ListGlossariesRequest.page_token] field in the subsequent call to `ListGlossaries` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListGlossariesResponse', description: 'Response message for ListGlossaries.' },
)

export type ListGlossariesResponse = Static<typeof ListGlossariesResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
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
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const SupportedLanguageSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Human readable name of the language localized in the display language specified in the request.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, BCP-47 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN')",
      }),
    ),
    supportSource: Type.Optional(Type.Boolean({ description: 'Can be used as source language.' })),
    supportTarget: Type.Optional(Type.Boolean({ description: 'Can be used as target language.' })),
  },
  {
    ref: 'SupportedLanguage',
    description:
      'A single supported language response corresponds to information related to one supported language.',
  },
)

export type SupportedLanguage = Static<typeof SupportedLanguageSchema>

export const SupportedLanguagesSchema = Type.Object(
  {
    languages: Type.Optional(
      Type.Array(SupportedLanguageSchema, {
        description:
          'A list of supported language responses. This list contains an entry for each language the Translation API supports.',
      }),
    ),
  },
  {
    ref: 'SupportedLanguages',
    description: 'The response message for discovering supported languages.',
  },
)

export type SupportedLanguages = Static<typeof SupportedLanguagesSchema>

export const TranslateDocumentRequestSchema = Type.Object(
  {
    customizedAttribution: Type.Optional(
      Type.String({
        description:
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
      }),
    ),
    documentInputConfig: Type.Optional(DocumentInputConfigSchema),
    documentOutputConfig: Type.Optional(DocumentOutputConfigSchema),
    enableRotationCorrection: Type.Optional(
      Type.Boolean({ description: 'Optional. If true, enable auto rotation correction in DVS.' }),
    ),
    enableShadowRemovalNativePdf: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      }),
    ),
    glossaryConfig: Type.Optional(TranslateTextGlossaryConfigSchema),
    isTranslateNativePdfOnly: Type.Optional(
      Type.Boolean({
        description:
          'Optional. is_translate_native_pdf_only field for external customers. If true, the page limit of online native pdf translation is 300 and only native pdf pages will be translated.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If not provided, the default Google model (NMT) will be used for translation.',
      }),
    ),
    sourceLanguageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP-47 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
      }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The BCP-47 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
      }),
    ),
  },
  { ref: 'TranslateDocumentRequest', description: 'A document translation request.' },
)

export type TranslateDocumentRequest = Static<typeof TranslateDocumentRequestSchema>

export const TranslateDocumentResponseSchema = Type.Object(
  {
    documentTranslation: Type.Optional(DocumentTranslationSchema),
    glossaryConfig: Type.Optional(TranslateTextGlossaryConfigSchema),
    glossaryDocumentTranslation: Type.Optional(DocumentTranslationSchema),
    model: Type.Optional(
      Type.String({
        description:
          "Only present when 'model' is present in the request. 'model' is normalized to have a project number. For example: If the 'model' field in TranslateDocumentRequest is: `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.",
      }),
    ),
  },
  { ref: 'TranslateDocumentResponse', description: 'A translated document response message.' },
)

export type TranslateDocumentResponse = Static<typeof TranslateDocumentResponseSchema>

export const TranslateTextRequestSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The content of the input in string format. We recommend the total content be less than 30k codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
      }),
    ),
    glossaryConfig: Type.Optional(TranslateTextGlossaryConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/labels for more information.',
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description:
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, For global (non-regionalized) requests, use `location-id` `global`. For example, `projects/{project-number-or-id}/locations/global/models/general/nmt`. If not provided, the default Google model (NMT) will be used',
      }),
    ),
    sourceLanguageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP-47 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
      }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The BCP-47 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
      }),
    ),
  },
  { ref: 'TranslateTextRequest', description: 'The request message for synchronous translation.' },
)

export type TranslateTextRequest = Static<typeof TranslateTextRequestSchema>

export const TranslationSchema = Type.Object(
  {
    detectedLanguageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      }),
    ),
    glossaryConfig: Type.Optional(TranslateTextGlossaryConfigSchema),
    model: Type.Optional(
      Type.String({
        description:
          'Only present when `model` is present in the request. `model` here is normalized to have project number. For example: If the `model` requested in TranslationTextRequest is `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.',
      }),
    ),
    translatedText: Type.Optional(
      Type.String({
        description:
          'Text translated into the target language. If an error occurs during translation, this field might be excluded from the response.',
      }),
    ),
  },
  { ref: 'Translation', description: 'A single translation response.' },
)

export type Translation = Static<typeof TranslationSchema>

export const TranslateTextResponseSchema = Type.Object(
  {
    glossaryTranslations: Type.Optional(
      Type.Array(TranslationSchema, {
        description:
          'Text translation responses if a glossary is provided in the request. This can be the same as `translations` if no terms apply. This field has the same length as `contents`.',
      }),
    ),
    translations: Type.Optional(
      Type.Array(TranslationSchema, {
        description:
          'Text translation responses with no glossary applied. This field has the same length as `contents`.',
      }),
    ),
  },
  { ref: 'TranslateTextResponse' },
)

export type TranslateTextResponse = Static<typeof TranslateTextResponseSchema>

export const WaitOperationRequestSchema = Type.Object(
  {
    timeout: Type.Optional(
      Type.String({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      }),
    ),
  },
  { ref: 'WaitOperationRequest', description: 'The request message for Operations.WaitOperation.' },
)

export type WaitOperationRequest = Static<typeof WaitOperationRequestSchema>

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
        'https://www.googleapis.com/auth/cloud-translation':
          'Translate text from one language to another using Google Translate',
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
        'https://www.googleapis.com/auth/cloud-translation':
          'Translate text from one language to another using Google Translate',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
