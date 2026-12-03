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

export const AdaptiveMtDatasetSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this dataset was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      }),
    ),
    exampleCount: Type.Optional(
      Type.Integer({ description: 'The number of examples in the dataset.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset_id}`',
      }),
    ),
    sourceLanguageCode: Type.Optional(
      Type.String({ description: 'The BCP-47 language code of the source language.' }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({ description: 'The BCP-47 language code of the target language.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this dataset was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AdaptiveMtDataset', description: 'An Adaptive MT Dataset.' },
)

export type AdaptiveMtDataset = Static<typeof AdaptiveMtDatasetSchema>

export const AdaptiveMtFileSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this file was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(Type.String({ description: "The file's display name." })),
    entryCount: Type.Optional(
      Type.Integer({ description: 'The number of entries that the file contains.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}`',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this file was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AdaptiveMtFile', description: 'An AdaptiveMtFile.' },
)

export type AdaptiveMtFile = Static<typeof AdaptiveMtFileSchema>

export const AdaptiveMtSentenceSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this sentence was created.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}/adaptiveMtSentences/{sentence}`',
      }),
    ),
    sourceSentence: Type.Optional(Type.String({ description: 'Required. The source sentence.' })),
    targetSentence: Type.Optional(Type.String({ description: 'Required. The target sentence.' })),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this sentence was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AdaptiveMtSentence', description: 'An AdaptiveMt sentence entry.' },
)

export type AdaptiveMtSentence = Static<typeof AdaptiveMtSentenceSchema>

export const AdaptiveMtTranslateRequestSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The content of the input in string format. For now only one sentence per request is supported.',
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description:
          'Required. The resource name for the dataset to use for adaptive MT. `projects/{project}/locations/{location-id}/adaptiveMtDatasets/{dataset}`',
      }),
    ),
  },
  {
    ref: 'AdaptiveMtTranslateRequest',
    description: 'The request for sending an AdaptiveMt translation query.',
  },
)

export type AdaptiveMtTranslateRequest = Static<typeof AdaptiveMtTranslateRequestSchema>

export const AdaptiveMtTranslationSchema = Type.Object(
  {
    translatedText: Type.Optional(
      Type.String({ description: 'Output only. The translated text.', readOnly: true }),
    ),
  },
  { ref: 'AdaptiveMtTranslation', description: 'An AdaptiveMt translation.' },
)

export type AdaptiveMtTranslation = Static<typeof AdaptiveMtTranslationSchema>

export const AdaptiveMtTranslateResponseSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({ description: "Output only. The translation's language code.", readOnly: true }),
    ),
    translations: Type.Optional(
      Type.Array(AdaptiveMtTranslationSchema, {
        description: 'Output only. The translation.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AdaptiveMtTranslateResponse', description: 'An AdaptiveMtTranslate response.' },
)

export type AdaptiveMtTranslateResponse = Static<typeof AdaptiveMtTranslateResponseSchema>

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
          "Required. The bucket used in 'output_uri_prefix' must exist and there must be no files under 'output_uri_prefix'. 'output_uri_prefix' must end with \"/\" and start with \"gs://\". One 'output_uri_prefix' can only be used by one batch translation job at a time. Otherwise an INVALID_ARGUMENT (400) error is returned.",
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
          'Required. The `glossary` to be applied for this translation. The format depends on the glossary: - User-provided custom glossary: `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`',
      }),
    ),
    ignoreCase: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates match is case insensitive. The default value is `false` if missing.',
      }),
    ),
  },
  {
    ref: 'TranslateTextGlossaryConfig',
    description:
      'Configures which glossary is used for a specific target language and defines options for applying that glossary.',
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
    enableRotationCorrection: Type.Optional(
      Type.Boolean({ description: 'Optional. If true, enable auto rotation correction in DVS.' }),
    ),
    enableShadowRemovalNativePdf: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      }),
    ),
    formatConversions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The file format conversion map that is applied to all input files. The map key is the original mime_type. The map value is the target mime_type of translated documents. Supported file format conversion includes: - `application/pdf` to `application/vnd.openxmlformats-officedocument.wordprocessingml.document` If nothing specified, output files will be in the same format as the original file.',
      }),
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
          'Required. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
      }),
    ),
    targetLanguageCodes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The ISO-639 language code to use for translation of the input document. Specify up to 10 language codes here.',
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
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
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

export const DatasetSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this dataset was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      }),
    ),
    exampleCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of examples in the dataset.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
      }),
    ),
    sourceLanguageCode: Type.Optional(
      Type.String({ description: 'The BCP-47 language code of the source language.' }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({ description: 'The BCP-47 language code of the target language.' }),
    ),
    testExampleCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of test examples (sentence pairs).',
        readOnly: true,
      }),
    ),
    trainExampleCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of training examples (sentence pairs).',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this dataset was last updated.',
        readOnly: true,
      }),
    ),
    validateExampleCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of validation examples (sentence pairs).',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Dataset',
    description: 'A dataset that hosts the examples (sentence pairs) used for translation models.',
  },
)

export type Dataset = Static<typeof DatasetSchema>

export const GcsInputSourceSchema = Type.Object(
  {
    inputUri: Type.Optional(
      Type.String({
        description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
      }),
    ),
  },
  {
    ref: 'GcsInputSource',
    description: 'The Google Cloud Storage location for the input content.',
  },
)

export type GcsInputSource = Static<typeof GcsInputSourceSchema>

export const InputFileSchema = Type.Object(
  {
    gcsSource: Type.Optional(GcsInputSourceSchema),
    usage: Type.Optional(
      Type.String({
        description:
          'Optional. Usage of the file contents. Options are TRAIN|VALIDATION|TEST, or UNASSIGNED (by default) for auto split.',
      }),
    ),
  },
  { ref: 'InputFile', description: 'An input file.' },
)

export type InputFile = Static<typeof InputFileSchema>

export const DatasetInputConfigSchema = Type.Object(
  {
    inputFiles: Type.Optional(
      Type.Array(InputFileSchema, {
        description: 'Files containing the sentence pairs to be imported to the dataset.',
      }),
    ),
  },
  { ref: 'DatasetInputConfig', description: 'Input configuration for datasets.' },
)

export type DatasetInputConfig = Static<typeof DatasetInputConfigSchema>

export const GcsOutputDestinationSchema = Type.Object(
  {
    outputUriPrefix: Type.Optional(
      Type.String({
        description:
          "Required. Google Cloud Storage URI to output directory. For example, `gs://bucket/directory`. The requesting user must have write permission to the bucket. The directory will be created if it doesn't exist.",
      }),
    ),
  },
  {
    ref: 'GcsOutputDestination',
    description: 'The Google Cloud Storage location for the output content.',
  },
)

export type GcsOutputDestination = Static<typeof GcsOutputDestinationSchema>

export const DatasetOutputConfigSchema = Type.Object(
  { gcsDestination: Type.Optional(GcsOutputDestinationSchema) },
  { ref: 'DatasetOutputConfig', description: 'Output configuration for datasets.' },
)

export type DatasetOutputConfig = Static<typeof DatasetOutputConfigSchema>

export const DetectLanguageRequestSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the input stored as a string.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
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
          'The ISO-639 language code of the source content in the request, detected automatically.',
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
          'The most probable language detected by the Translation API. For each request, the Translation API will always return only one result.',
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

export const ExampleSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The resource name of the example, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}/examples/{example_id}'",
        readOnly: true,
      }),
    ),
    sourceText: Type.Optional(Type.String({ description: 'Sentence in source language.' })),
    targetText: Type.Optional(Type.String({ description: 'Sentence in target language.' })),
    usage: Type.Optional(
      Type.String({
        description: 'Output only. Usage of the sentence pair. Options are TRAIN|VALIDATION|TEST.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Example', description: 'A sentence pair.' },
)

export type Example = Static<typeof ExampleSchema>

export const ExportDataRequestSchema = Type.Object(
  { outputConfig: Type.Optional(DatasetOutputConfigSchema) },
  { ref: 'ExportDataRequest', description: 'Request message for ExportData.' },
)

export type ExportDataRequest = Static<typeof ExportDataRequestSchema>

export const FileInputSourceSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: "Required. The file's byte contents." })),
    displayName: Type.Optional(Type.String({ description: "Required. The file's display name." })),
    mimeType: Type.Optional(Type.String({ description: "Required. The file's mime type." })),
  },
  { ref: 'FileInputSource', description: 'An inlined file.' },
)

export type FileInputSource = Static<typeof FileInputSourceSchema>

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
          'The ISO-639 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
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
          'Required. The ISO-639 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The ISO-639 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
      }),
    ),
  },
  { ref: 'LanguageCodePair', description: 'Used with unidirectional glossaries.' },
)

export type LanguageCodePair = Static<typeof LanguageCodePairSchema>

export const GlossarySchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'Optional. The display name of the glossary.' }),
    ),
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
  { ref: 'Glossary', description: 'Represents a glossary built from user-provided data.' },
)

export type Glossary = Static<typeof GlossarySchema>

export const GlossaryTermSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({ description: 'The language for this glossary term.' }),
    ),
    text: Type.Optional(Type.String({ description: 'The text for the glossary term.' })),
  },
  { ref: 'GlossaryTerm', description: 'Represents a single glossary term' },
)

export type GlossaryTerm = Static<typeof GlossaryTermSchema>

export const GlossaryTermsPairSchema = Type.Object(
  { sourceTerm: Type.Optional(GlossaryTermSchema), targetTerm: Type.Optional(GlossaryTermSchema) },
  {
    ref: 'GlossaryTermsPair',
    description: 'Represents a single entry for an unidirectional glossary.',
  },
)

export type GlossaryTermsPair = Static<typeof GlossaryTermsPairSchema>

export const GlossaryTermsSetSchema = Type.Object(
  {
    terms: Type.Optional(
      Type.Array(GlossaryTermSchema, {
        description:
          'Each term in the set represents a term that can be replaced by the other terms.',
      }),
    ),
  },
  {
    ref: 'GlossaryTermsSet',
    description:
      'Represents a single entry for an equivalent term set glossary. This is used for equivalent term sets where each term can be replaced by the other terms in the set.',
  },
)

export type GlossaryTermsSet = Static<typeof GlossaryTermsSetSchema>

export const GlossaryEntrySchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Describes the glossary entry.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the entry. Format: "projects/*/locations/*/glossaries/*/glossaryEntries/*"',
      }),
    ),
    termsPair: Type.Optional(GlossaryTermsPairSchema),
    termsSet: Type.Optional(GlossaryTermsSetSchema),
  },
  { ref: 'GlossaryEntry', description: 'Represents a single entry in a glossary.' },
)

export type GlossaryEntry = Static<typeof GlossaryEntrySchema>

export const ImportAdaptiveMtFileRequestSchema = Type.Object(
  {
    fileInputSource: Type.Optional(FileInputSourceSchema),
    gcsInputSource: Type.Optional(GcsInputSourceSchema),
  },
  {
    ref: 'ImportAdaptiveMtFileRequest',
    description: 'The request for importing an AdaptiveMt file along with its sentences.',
  },
)

export type ImportAdaptiveMtFileRequest = Static<typeof ImportAdaptiveMtFileRequestSchema>

export const ImportAdaptiveMtFileResponseSchema = Type.Object(
  { adaptiveMtFile: Type.Optional(AdaptiveMtFileSchema) },
  {
    ref: 'ImportAdaptiveMtFileResponse',
    description: 'The response for importing an AdaptiveMtFile',
  },
)

export type ImportAdaptiveMtFileResponse = Static<typeof ImportAdaptiveMtFileResponseSchema>

export const ImportDataRequestSchema = Type.Object(
  { inputConfig: Type.Optional(DatasetInputConfigSchema) },
  { ref: 'ImportDataRequest', description: 'Request message for ImportData.' },
)

export type ImportDataRequest = Static<typeof ImportDataRequestSchema>

export const ListAdaptiveMtDatasetsResponseSchema = Type.Object(
  {
    adaptiveMtDatasets: Type.Optional(
      Type.Array(AdaptiveMtDatasetSchema, {
        description: 'Output only. A list of Adaptive MT datasets.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the [ListAdaptiveMtDatasetsRequest.page_token] field in the subsequent call to `ListAdaptiveMtDatasets` method to retrieve the next page of results.',
      }),
    ),
  },
  { ref: 'ListAdaptiveMtDatasetsResponse', description: 'A list of AdaptiveMtDatasets.' },
)

export type ListAdaptiveMtDatasetsResponse = Static<typeof ListAdaptiveMtDatasetsResponseSchema>

export const ListAdaptiveMtFilesResponseSchema = Type.Object(
  {
    adaptiveMtFiles: Type.Optional(
      Type.Array(AdaptiveMtFileSchema, {
        description: 'Output only. The Adaptive MT files.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the ListAdaptiveMtFilesRequest.page_token field in the subsequent call to `ListAdaptiveMtFiles` method to retrieve the next page of results.',
      }),
    ),
  },
  {
    ref: 'ListAdaptiveMtFilesResponse',
    description: 'The response for listing all AdaptiveMt files under a given dataset.',
  },
)

export type ListAdaptiveMtFilesResponse = Static<typeof ListAdaptiveMtFilesResponseSchema>

export const ListAdaptiveMtSentencesResponseSchema = Type.Object(
  {
    adaptiveMtSentences: Type.Optional(
      Type.Array(AdaptiveMtSentenceSchema, {
        description: 'Output only. The list of AdaptiveMtSentences.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'Optional. ' })),
  },
  { ref: 'ListAdaptiveMtSentencesResponse', description: 'List AdaptiveMt sentences response.' },
)

export type ListAdaptiveMtSentencesResponse = Static<typeof ListAdaptiveMtSentencesResponseSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    datasets: Type.Optional(Type.Array(DatasetSchema, { description: 'The datasets read.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListDatasetsRequest to obtain the corresponding page.',
      }),
    ),
  },
  { ref: 'ListDatasetsResponse', description: 'Response message for ListDatasets.' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const ListExamplesResponseSchema = Type.Object(
  {
    examples: Type.Optional(Type.Array(ExampleSchema, { description: 'The sentence pairs.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListExamplesRequest to obtain the corresponding page.',
      }),
    ),
  },
  { ref: 'ListExamplesResponse', description: 'Response message for ListExamples.' },
)

export type ListExamplesResponse = Static<typeof ListExamplesResponseSchema>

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

export const ListGlossaryEntriesResponseSchema = Type.Object(
  {
    glossaryEntries: Type.Optional(
      Type.Array(GlossaryEntrySchema, { description: 'Optional. The Glossary Entries' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the [ListGLossaryEntriesRequest.page_token] field in the subsequent calls.',
      }),
    ),
  },
  { ref: 'ListGlossaryEntriesResponse', description: 'Response message for ListGlossaryEntries' },
)

export type ListGlossaryEntriesResponse = Static<typeof ListGlossaryEntriesResponseSchema>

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
  { ref: 'Location', description: 'A resource that represents a Google Cloud location.' },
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

export const ModelSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp when the model resource was created, which is also when the training started.',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description:
          'The dataset from which the model is trained, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the model, in form of `projects/{project-number-or-id}/locations/{location_id}/models/{model_id}`',
      }),
    ),
    sourceLanguageCode: Type.Optional(
      Type.String({
        description: 'Output only. The BCP-47 language code of the source language.',
        readOnly: true,
      }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({
        description: 'Output only. The BCP-47 language code of the target language.',
        readOnly: true,
      }),
    ),
    testExampleCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of examples (sentence pairs) used to test the model.',
        readOnly: true,
      }),
    ),
    trainExampleCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of examples (sentence pairs) used to train the model.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when this model was last updated.',
        readOnly: true,
      }),
    ),
    validateExampleCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of examples (sentence pairs) used to validate the model.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Model', description: 'A trained translation model.' },
)

export type Model = Static<typeof ModelSchema>

export const ListModelsResponseSchema = Type.Object(
  {
    models: Type.Optional(Type.Array(ModelSchema, { description: 'The models read.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListModelsRequest to obtain the corresponding page.',
      }),
    ),
  },
  { ref: 'ListModelsResponse', description: 'Response message for ListModels.' },
)

export type ListModelsResponse = Static<typeof ListModelsResponseSchema>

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
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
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

export const RomanizationSchema = Type.Object(
  {
    detectedLanguageCode: Type.Optional(
      Type.String({
        description:
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      }),
    ),
    romanizedText: Type.Optional(
      Type.String({
        description:
          'Romanized text. If an error occurs during romanization, this field might be excluded from the response.',
      }),
    ),
  },
  { ref: 'Romanization', description: 'A single romanization response.' },
)

export type Romanization = Static<typeof RomanizationSchema>

export const RomanizeTextRequestSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. The content of the input in string format.',
      }),
    ),
    sourceLanguageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The ISO-639 language code of the input text if known, for example, "hi" or "zh". If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language for each content in the response.',
      }),
    ),
  },
  { ref: 'RomanizeTextRequest', description: 'The request message for synchronous romanization.' },
)

export type RomanizeTextRequest = Static<typeof RomanizeTextRequestSchema>

export const RomanizeTextResponseSchema = Type.Object(
  {
    romanizations: Type.Optional(
      Type.Array(RomanizationSchema, {
        description: 'Text romanization responses. This field has the same length as `contents`.',
      }),
    ),
  },
  {
    ref: 'RomanizeTextResponse',
    description: 'The response message for synchronous romanization.',
  },
)

export type RomanizeTextResponse = Static<typeof RomanizeTextResponseSchema>

export const SupportedLanguageSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'Human-readable name of the language localized in the display language specified in the request.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, ISO-639 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN').",
      }),
    ),
    supportSource: Type.Optional(
      Type.Boolean({ description: 'Can be used as a source language.' }),
    ),
    supportTarget: Type.Optional(
      Type.Boolean({ description: 'Can be used as a target language.' }),
    ),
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
          'Optional. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
      }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The ISO-639 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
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

export const TransliterationConfigSchema = Type.Object(
  {
    enableTransliteration: Type.Optional(
      Type.Boolean({
        description:
          'If true, source text in romanized form can be translated to the target language.',
      }),
    ),
  },
  {
    ref: 'TransliterationConfig',
    description: 'Configures transliteration feature on top of translation.',
  },
)

export type TransliterationConfig = Static<typeof TransliterationConfigSchema>

export const TranslateTextRequestSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
      }),
    ),
    glossaryConfig: Type.Optional(TranslateTextGlossaryConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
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
          'Optional. The ISO-639 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
      }),
    ),
    targetLanguageCode: Type.Optional(
      Type.String({
        description:
          'Required. The ISO-639 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
      }),
    ),
    transliterationConfig: Type.Optional(TransliterationConfigSchema),
  },
  { ref: 'TranslateTextRequest', description: 'The request message for synchronous translation.' },
)

export type TranslateTextRequest = Static<typeof TranslateTextRequestSchema>

export const TranslationSchema = Type.Object(
  {
    detectedLanguageCode: Type.Optional(
      Type.String({
        description:
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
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
