import { t } from 'elysia'

export const AdaptiveMtDatasetSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this dataset was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      }),
    ),
    exampleCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of examples in the dataset.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset_id}`',
      }),
    ),
    sourceLanguageCode: t.Optional(
      t.String({ description: 'The BCP-47 language code of the source language.' }),
    ),
    targetLanguageCode: t.Optional(
      t.String({ description: 'The BCP-47 language code of the target language.' }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this dataset was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An Adaptive MT Dataset.' },
)

export const AdaptiveMtFileSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this file was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(t.String({ description: "The file's display name." })),
    entryCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of entries that the file contains.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}`',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this file was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An AdaptiveMtFile.' },
)

export const AdaptiveMtSentenceSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this sentence was created.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}/adaptiveMtSentences/{sentence}`',
      }),
    ),
    sourceSentence: t.Optional(t.String({ description: 'Required. The source sentence.' })),
    targetSentence: t.Optional(t.String({ description: 'Required. The target sentence.' })),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this sentence was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An AdaptiveMt sentence entry.' },
)

export const AdaptiveMtTranslateRequestSchema = t.Object(
  {
    content: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The content of the input in string format. For now only one sentence per request is supported.',
      }),
    ),
    dataset: t.Optional(
      t.String({
        description:
          'Required. The resource name for the dataset to use for adaptive MT. `projects/{project}/locations/{location-id}/adaptiveMtDatasets/{dataset}`',
      }),
    ),
  },
  { description: 'The request for sending an AdaptiveMt translation query.' },
)

export const AdaptiveMtTranslationSchema = t.Object(
  {
    translatedText: t.ReadonlyOptional(
      t.String({ description: 'Output only. The translated text.', readOnly: true }),
    ),
  },
  { description: 'An AdaptiveMt translation.' },
)

export const AdaptiveMtTranslateResponseSchema = t.Object(
  {
    languageCode: t.ReadonlyOptional(
      t.String({ description: "Output only. The translation's language code.", readOnly: true }),
    ),
    translations: t.ReadonlyOptional(
      t.Array(AdaptiveMtTranslationSchema, {
        description: 'Output only. The translation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An AdaptiveMtTranslate response.' },
)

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
          "Required. The bucket used in 'output_uri_prefix' must exist and there must be no files under 'output_uri_prefix'. 'output_uri_prefix' must end with \"/\" and start with \"gs://\". One 'output_uri_prefix' can only be used by one batch translation job at a time. Otherwise an INVALID_ARGUMENT (400) error is returned.",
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
          'Required. The `glossary` to be applied for this translation. The format depends on the glossary: - User-provided custom glossary: `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`',
      }),
    ),
    ignoreCase: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates match is case insensitive. The default value is `false` if missing.',
      }),
    ),
  },
  {
    description:
      'Configures which glossary is used for a specific target language and defines options for applying that glossary.',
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
    enableRotationCorrection: t.Optional(
      t.Boolean({ description: 'Optional. If true, enable auto rotation correction in DVS.' }),
    ),
    enableShadowRemovalNativePdf: t.Optional(
      t.Boolean({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      }),
    ),
    formatConversions: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The file format conversion map that is applied to all input files. The map key is the original mime_type. The map value is the target mime_type of translated documents. Supported file format conversion includes: - `application/pdf` to `application/vnd.openxmlformats-officedocument.wordprocessingml.document` If nothing specified, output files will be in the same format as the original file.',
      }),
    ),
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
          'Required. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
      }),
    ),
    targetLanguageCodes: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The ISO-639 language code to use for translation of the input document. Specify up to 10 language codes here.',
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
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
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

export const DatasetSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this dataset was created.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      }),
    ),
    exampleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of examples in the dataset.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
      }),
    ),
    sourceLanguageCode: t.Optional(
      t.String({ description: 'The BCP-47 language code of the source language.' }),
    ),
    targetLanguageCode: t.Optional(
      t.String({ description: 'The BCP-47 language code of the target language.' }),
    ),
    testExampleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of test examples (sentence pairs).',
        readOnly: true,
      }),
    ),
    trainExampleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of training examples (sentence pairs).',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this dataset was last updated.',
        readOnly: true,
      }),
    ),
    validateExampleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of validation examples (sentence pairs).',
        readOnly: true,
      }),
    ),
  },
  {
    description: 'A dataset that hosts the examples (sentence pairs) used for translation models.',
  },
)

export const GcsInputSourceSchema = t.Object(
  {
    inputUri: t.Optional(
      t.String({
        description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
      }),
    ),
  },
  { description: 'The Google Cloud Storage location for the input content.' },
)

export const InputFileSchema = t.Object(
  {
    gcsSource: t.Optional(GcsInputSourceSchema),
    usage: t.Optional(
      t.String({
        description:
          'Optional. Usage of the file contents. Options are TRAIN|VALIDATION|TEST, or UNASSIGNED (by default) for auto split.',
      }),
    ),
  },
  { description: 'An input file.' },
)

export const DatasetInputConfigSchema = t.Object(
  {
    inputFiles: t.Optional(
      t.Array(InputFileSchema, {
        description: 'Files containing the sentence pairs to be imported to the dataset.',
      }),
    ),
  },
  { description: 'Input configuration for datasets.' },
)

export const GcsOutputDestinationSchema = t.Object(
  {
    outputUriPrefix: t.Optional(
      t.String({
        description:
          "Required. Google Cloud Storage URI to output directory. For example, `gs://bucket/directory`. The requesting user must have write permission to the bucket. The directory will be created if it doesn't exist.",
      }),
    ),
  },
  { description: 'The Google Cloud Storage location for the output content.' },
)

export const DatasetOutputConfigSchema = t.Object(
  { gcsDestination: t.Optional(GcsOutputDestinationSchema) },
  { description: 'Output configuration for datasets.' },
)

export const DetectLanguageRequestSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'The content of the input stored as a string.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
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
          'The ISO-639 language code of the source content in the request, detected automatically.',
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
          'The most probable language detected by the Translation API. For each request, the Translation API will always return only one result.',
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

export const ExampleSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The resource name of the example, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}/examples/{example_id}'",
        readOnly: true,
      }),
    ),
    sourceText: t.Optional(t.String({ description: 'Sentence in source language.' })),
    targetText: t.Optional(t.String({ description: 'Sentence in target language.' })),
    usage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Usage of the sentence pair. Options are TRAIN|VALIDATION|TEST.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A sentence pair.' },
)

export const ExportDataRequestSchema = t.Object(
  { outputConfig: t.Optional(DatasetOutputConfigSchema) },
  { description: 'Request message for ExportData.' },
)

export const FileInputSourceSchema = t.Object(
  {
    content: t.Optional(
      t.String({ format: 'byte', description: "Required. The file's byte contents." }),
    ),
    displayName: t.Optional(t.String({ description: "Required. The file's display name." })),
    mimeType: t.Optional(t.String({ description: "Required. The file's mime type." })),
  },
  { description: 'An inlined file.' },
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
          'The ISO-639 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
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
          'Required. The ISO-639 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
    targetLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The ISO-639 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
  },
  { description: 'Used with unidirectional glossaries.' },
)

export const GlossarySchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'Optional. The display name of the glossary.' }),
    ),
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
  { description: 'Represents a glossary built from user-provided data.' },
)

export const GlossaryTermSchema = t.Object(
  {
    languageCode: t.Optional(t.String({ description: 'The language for this glossary term.' })),
    text: t.Optional(t.String({ description: 'The text for the glossary term.' })),
  },
  { description: 'Represents a single glossary term' },
)

export const GlossaryTermsPairSchema = t.Object(
  { sourceTerm: t.Optional(GlossaryTermSchema), targetTerm: t.Optional(GlossaryTermSchema) },
  { description: 'Represents a single entry for an unidirectional glossary.' },
)

export const GlossaryTermsSetSchema = t.Object(
  {
    terms: t.Optional(
      t.Array(GlossaryTermSchema, {
        description:
          'Each term in the set represents a term that can be replaced by the other terms.',
      }),
    ),
  },
  {
    description:
      'Represents a single entry for an equivalent term set glossary. This is used for equivalent term sets where each term can be replaced by the other terms in the set.',
  },
)

export const GlossaryEntrySchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Describes the glossary entry.' })),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the entry. Format: "projects/*/locations/*/glossaries/*/glossaryEntries/*"',
      }),
    ),
    termsPair: t.Optional(GlossaryTermsPairSchema),
    termsSet: t.Optional(GlossaryTermsSetSchema),
  },
  { description: 'Represents a single entry in a glossary.' },
)

export const ImportAdaptiveMtFileRequestSchema = t.Object(
  {
    fileInputSource: t.Optional(FileInputSourceSchema),
    gcsInputSource: t.Optional(GcsInputSourceSchema),
  },
  { description: 'The request for importing an AdaptiveMt file along with its sentences.' },
)

export const ImportAdaptiveMtFileResponseSchema = t.Object(
  { adaptiveMtFile: t.ReadonlyOptional(AdaptiveMtFileSchema) },
  { description: 'The response for importing an AdaptiveMtFile' },
)

export const ImportDataRequestSchema = t.Object(
  { inputConfig: t.Optional(DatasetInputConfigSchema) },
  { description: 'Request message for ImportData.' },
)

export const ListAdaptiveMtDatasetsResponseSchema = t.Object(
  {
    adaptiveMtDatasets: t.ReadonlyOptional(
      t.Array(AdaptiveMtDatasetSchema, {
        description: 'Output only. A list of Adaptive MT datasets.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the [ListAdaptiveMtDatasetsRequest.page_token] field in the subsequent call to `ListAdaptiveMtDatasets` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'A list of AdaptiveMtDatasets.' },
)

export const ListAdaptiveMtFilesResponseSchema = t.Object(
  {
    adaptiveMtFiles: t.ReadonlyOptional(
      t.Array(AdaptiveMtFileSchema, {
        description: 'Output only. The Adaptive MT files.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the ListAdaptiveMtFilesRequest.page_token field in the subsequent call to `ListAdaptiveMtFiles` method to retrieve the next page of results.',
      }),
    ),
  },
  { description: 'The response for listing all AdaptiveMt files under a given dataset.' },
)

export const ListAdaptiveMtSentencesResponseSchema = t.Object(
  {
    adaptiveMtSentences: t.ReadonlyOptional(
      t.Array(AdaptiveMtSentenceSchema, {
        description: 'Output only. The list of AdaptiveMtSentences.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'Optional. ' })),
  },
  { description: 'List AdaptiveMt sentences response.' },
)

export const ListDatasetsResponseSchema = t.Object(
  {
    datasets: t.Optional(t.Array(DatasetSchema, { description: 'The datasets read.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListDatasetsRequest to obtain the corresponding page.',
      }),
    ),
  },
  { description: 'Response message for ListDatasets.' },
)

export const ListExamplesResponseSchema = t.Object(
  {
    examples: t.Optional(t.Array(ExampleSchema, { description: 'The sentence pairs.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListExamplesRequest to obtain the corresponding page.',
      }),
    ),
  },
  { description: 'Response message for ListExamples.' },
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

export const ListGlossaryEntriesResponseSchema = t.Object(
  {
    glossaryEntries: t.Optional(
      t.Array(GlossaryEntrySchema, { description: 'Optional. The Glossary Entries' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the [ListGLossaryEntriesRequest.page_token] field in the subsequent calls.',
      }),
    ),
  },
  { description: 'Response message for ListGlossaryEntries' },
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
  { description: 'A resource that represents a Google Cloud location.' },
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

export const ModelSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp when the model resource was created, which is also when the training started.',
        readOnly: true,
      }),
    ),
    dataset: t.Optional(
      t.String({
        description:
          'The dataset from which the model is trained, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the model, in form of `projects/{project-number-or-id}/locations/{location_id}/models/{model_id}`',
      }),
    ),
    sourceLanguageCode: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The BCP-47 language code of the source language.',
        readOnly: true,
      }),
    ),
    targetLanguageCode: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The BCP-47 language code of the target language.',
        readOnly: true,
      }),
    ),
    testExampleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples (sentence pairs) used to test the model.',
        readOnly: true,
      }),
    ),
    trainExampleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples (sentence pairs) used to train the model.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp when this model was last updated.',
        readOnly: true,
      }),
    ),
    validateExampleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of examples (sentence pairs) used to validate the model.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A trained translation model.' },
)

export const ListModelsResponseSchema = t.Object(
  {
    models: t.Optional(t.Array(ModelSchema, { description: 'The models read.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListModelsRequest to obtain the corresponding page.',
      }),
    ),
  },
  { description: 'Response message for ListModels.' },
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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const RomanizationSchema = t.Object(
  {
    detectedLanguageCode: t.Optional(
      t.String({
        description:
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      }),
    ),
    romanizedText: t.Optional(
      t.String({
        description:
          'Romanized text. If an error occurs during romanization, this field might be excluded from the response.',
      }),
    ),
  },
  { description: 'A single romanization response.' },
)

export const RomanizeTextRequestSchema = t.Object(
  {
    contents: t.Optional(
      t.Array(t.String(), { description: 'Required. The content of the input in string format.' }),
    ),
    sourceLanguageCode: t.Optional(
      t.String({
        description:
          'Optional. The ISO-639 language code of the input text if known, for example, "hi" or "zh". If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language for each content in the response.',
      }),
    ),
  },
  { description: 'The request message for synchronous romanization.' },
)

export const RomanizeTextResponseSchema = t.Object(
  {
    romanizations: t.Optional(
      t.Array(RomanizationSchema, {
        description: 'Text romanization responses. This field has the same length as `contents`.',
      }),
    ),
  },
  { description: 'The response message for synchronous romanization.' },
)

export const SupportedLanguageSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'Human-readable name of the language localized in the display language specified in the request.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, ISO-639 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN').",
      }),
    ),
    supportSource: t.Optional(t.Boolean({ description: 'Can be used as a source language.' })),
    supportTarget: t.Optional(t.Boolean({ description: 'Can be used as a target language.' })),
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
          'Optional. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
      }),
    ),
    targetLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The ISO-639 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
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

export const TransliterationConfigSchema = t.Object(
  {
    enableTransliteration: t.Optional(
      t.Boolean({
        description:
          'If true, source text in romanized form can be translated to the target language.',
      }),
    ),
  },
  { description: 'Configures transliteration feature on top of translation.' },
)

export const TranslateTextRequestSchema = t.Object(
  {
    contents: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
      }),
    ),
    glossaryConfig: t.Optional(TranslateTextGlossaryConfigSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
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
          'Optional. The ISO-639 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
      }),
    ),
    targetLanguageCode: t.Optional(
      t.String({
        description:
          'Required. The ISO-639 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
      }),
    ),
    transliterationConfig: t.Optional(TransliterationConfigSchema),
  },
  { description: 'The request message for synchronous translation.' },
)

export const TranslationSchema = t.Object(
  {
    detectedLanguageCode: t.Optional(
      t.String({
        description:
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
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
