import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AdaptiveMtDatasetSchema = type({
  'createTime?': type('string').describe('Output only. Timestamp when this dataset was created.'),
  'displayName?': type('string').describe(
    'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
  ),
  'exampleCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of examples in the dataset.',
  ),
  'name?': type('string').describe(
    'Required. The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset_id}`',
  ),
  'sourceLanguageCode?': type('string').describe(
    'The BCP-47 language code of the source language.',
  ),
  'targetLanguageCode?': type('string').describe(
    'The BCP-47 language code of the target language.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Timestamp when this dataset was last updated.',
  ),
}).describe('An Adaptive MT Dataset.')

export type AdaptiveMtDataset = typeof AdaptiveMtDatasetSchema.infer

export const AdaptiveMtFileSchema = type({
  'createTime?': type('string').describe('Output only. Timestamp when this file was created.'),
  'displayName?': type('string').describe("The file's display name."),
  'entryCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of entries that the file contains.',
  ),
  'name?': type('string').describe(
    'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}`',
  ),
  'updateTime?': type('string').describe('Output only. Timestamp when this file was last updated.'),
}).describe('An AdaptiveMtFile.')

export type AdaptiveMtFile = typeof AdaptiveMtFileSchema.infer

export const AdaptiveMtSentenceSchema = type({
  'createTime?': type('string').describe('Output only. Timestamp when this sentence was created.'),
  'name?': type('string').describe(
    'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}/adaptiveMtSentences/{sentence}`',
  ),
  'sourceSentence?': type('string').describe('Required. The source sentence.'),
  'targetSentence?': type('string').describe('Required. The target sentence.'),
  'updateTime?': type('string').describe(
    'Output only. Timestamp when this sentence was last updated.',
  ),
}).describe('An AdaptiveMt sentence entry.')

export type AdaptiveMtSentence = typeof AdaptiveMtSentenceSchema.infer

export const AdaptiveMtTranslateRequestSchema = type({
  'content?': type('string[]').describe(
    'Required. The content of the input in string format. For now only one sentence per request is supported.',
  ),
  'dataset?': type('string').describe(
    'Required. The resource name for the dataset to use for adaptive MT. `projects/{project}/locations/{location-id}/adaptiveMtDatasets/{dataset}`',
  ),
}).describe('The request for sending an AdaptiveMt translation query.')

export type AdaptiveMtTranslateRequest = typeof AdaptiveMtTranslateRequestSchema.infer

export const AdaptiveMtTranslationSchema = type({
  'translatedText?': type('string').describe('Output only. The translated text.'),
}).describe('An AdaptiveMt translation.')

export type AdaptiveMtTranslation = typeof AdaptiveMtTranslationSchema.infer

export const AdaptiveMtTranslateResponseSchema = type({
  'languageCode?': type('string').describe("Output only. The translation's language code."),
  'translations?': type(AdaptiveMtTranslationSchema)
    .array()
    .describe('Output only. The translation.'),
}).describe('An AdaptiveMtTranslate response.')

export type AdaptiveMtTranslateResponse = typeof AdaptiveMtTranslateResponseSchema.infer

export const GcsSourceSchema = type({
  'inputUri?': type('string').describe(
    'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
  ),
}).describe('The Google Cloud Storage location for the input content.')

export type GcsSource = typeof GcsSourceSchema.infer

export const BatchDocumentInputConfigSchema = type({
  'gcsSource?': GcsSourceSchema.describe(
    'Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.docx`) or a wildcard (for example, `gs://translation-test/*`). File mime type is determined based on extension. Supported mime type includes: - `pdf`, application/pdf - `docx`, application/vnd.openxmlformats-officedocument.wordprocessingml.document - `pptx`, application/vnd.openxmlformats-officedocument.presentationml.presentation - `xlsx`, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet The max file size to support for `.docx`, `.pptx` and `.xlsx` is 100MB. The max file size to support for `.pdf` is 1GB and the max page limit is 1000 pages. The max file size to support for all input documents is 1GB.',
  ),
}).describe('Input configuration for BatchTranslateDocument request.')

export type BatchDocumentInputConfig = typeof BatchDocumentInputConfigSchema.infer

export const GcsDestinationSchema = type({
  'outputUriPrefix?': type('string').describe(
    "Required. The bucket used in 'output_uri_prefix' must exist and there must be no files under 'output_uri_prefix'. 'output_uri_prefix' must end with \"/\" and start with \"gs://\". One 'output_uri_prefix' can only be used by one batch translation job at a time. Otherwise an INVALID_ARGUMENT (400) error is returned.",
  ),
}).describe('The Google Cloud Storage location for the output content.')

export type GcsDestination = typeof GcsDestinationSchema.infer

export const BatchDocumentOutputConfigSchema = type({
  'gcsDestination?': GcsDestinationSchema.describe(
    'Google Cloud Storage destination for output content. For every single input document (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateDocumentRequest). While the input documents are being processed, we write/update an index file `index.csv` under `gcs_destination.output_uri_prefix` (for example, gs://translation_output/index.csv) The index file is generated/updated as new files are being translated. The format is: input_document,target_language_code,translation_output,error_output, glossary_translation_output,glossary_error_output `input_document` is one file we matched using gcs_source.input_uri. `target_language_code` is provided in the request. `translation_output` contains the translations. (details provided below) `error_output` contains the error message during processing of the file. Both translations_file and errors_file could be empty strings if we have no content to output. `glossary_translation_output` and `glossary_error_output` are the translated output/error when we apply glossaries. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The naming format of translation output files follows (for target language code [trg]): `translation_output`: `gs://translation_output/a_b_c_[trg]_translation.[extension]` `glossary_translation_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.[extension]`. The output document will maintain the same file format as the input document. The naming format of error output files follows (for target language code [trg]): `error_output`: `gs://translation_test/a_b_c_[trg]_errors.txt` `glossary_error_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.txt`. The error output is a txt file containing error details.',
  ),
}).describe('Output configuration for BatchTranslateDocument request.')

export type BatchDocumentOutputConfig = typeof BatchDocumentOutputConfigSchema.infer

export const TranslateTextGlossaryConfigSchema = type({
  'glossary?': type('string').describe(
    'Required. The `glossary` to be applied for this translation. The format depends on the glossary: - User-provided custom glossary: `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`',
  ),
  'ignoreCase?': type('boolean').describe(
    'Optional. Indicates match is case insensitive. The default value is `false` if missing.',
  ),
}).describe(
  'Configures which glossary is used for a specific target language and defines options for applying that glossary.',
)

export type TranslateTextGlossaryConfig = typeof TranslateTextGlossaryConfigSchema.infer

export const BatchTranslateDocumentRequestSchema = type({
  'customizedAttribution?': type('string').describe(
    'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
  ),
  'enableRotationCorrection?': type('boolean').describe(
    'Optional. If true, enable auto rotation correction in DVS.',
  ),
  'enableShadowRemovalNativePdf?': type('boolean').describe(
    'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
  ),
  'formatConversions?': type({ '[string]': 'string' }).describe(
    'Optional. The file format conversion map that is applied to all input files. The map key is the original mime_type. The map value is the target mime_type of translated documents. Supported file format conversion includes: - `application/pdf` to `application/vnd.openxmlformats-officedocument.wordprocessingml.document` If nothing specified, output files will be in the same format as the original file.',
  ),
  'glossaries?': type({ '[string]': TranslateTextGlossaryConfigSchema }).describe(
    "Optional. Glossaries to be applied. It's keyed by target language code.",
  ),
  'inputConfigs?': type(BatchDocumentInputConfigSchema)
    .array()
    .describe(
      'Required. Input configurations. The total number of files matched should be <= 100. The total content size to translate should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
    ),
  'models?': type({ '[string]': 'string' }).describe(
    "Optional. The models to use for translation. Map's key is target language code. Map's value is the model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
  ),
  'outputConfig?': BatchDocumentOutputConfigSchema.describe(
    "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
  ),
  'sourceLanguageCode?': type('string').describe(
    'Required. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
  ),
  'targetLanguageCodes?': type('string[]').describe(
    'Required. The ISO-639 language code to use for translation of the input document. Specify up to 10 language codes here.',
  ),
}).describe('The BatchTranslateDocument request.')

export type BatchTranslateDocumentRequest = typeof BatchTranslateDocumentRequestSchema.infer

export const InputConfigSchema = type({
  'gcsSource?': GcsSourceSchema.describe(
    "Required. Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.tsv`) or a wildcard (for example, `gs://translation-test/*`). If a file extension is `.tsv`, it can contain either one or two columns. The first column (optional) is the id of the text request. If the first column is missing, we use the row number (0-based) from the input file as the ID in the output file. The second column is the actual text to be translated. We recommend each row be <= 10K Unicode codepoints, otherwise an error might be returned. Note that the input tsv must be RFC 4180 compliant. You could use https://github.com/Clever/csvlint to check potential formatting errors in your tsv file. csvlint --delimiter='\\t' your_input_file.tsv The other supported file extensions are `.txt` or `.html`, which is treated as a single large chunk of text.",
  ),
  'mimeType?': type('string').describe(
    'Optional. Can be "text/plain" or "text/html". For `.tsv`, "text/html" is used if mime_type is missing. For `.html`, this field must be "text/html" or empty. For `.txt`, this field must be "text/plain" or empty.',
  ),
}).describe('Input configuration for BatchTranslateText request.')

export type InputConfig = typeof InputConfigSchema.infer

export const OutputConfigSchema = type({
  'gcsDestination?': GcsDestinationSchema.describe(
    "Google Cloud Storage destination for output content. For every single input file (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateTextRequest). Output files (tsv) generated are compliant with RFC 4180 except that record delimiters are '\\n' instead of '\\r\\n'. We don't provide any way to change record delimiters. While the input files are being processed, we write/update an index file 'index.csv' under 'output_uri_prefix' (for example, gs://translation-test/index.csv) The index file is generated/updated as new files are being translated. The format is: input_file,target_language_code,translations_file,errors_file, glossary_translations_file,glossary_errors_file input_file is one file we matched using gcs_source.input_uri. target_language_code is provided in the request. translations_file contains the translations. (details provided below) errors_file contains the errors during processing of the file. (details below). Both translations_file and errors_file could be empty strings if we have no content to output. glossary_translations_file and glossary_errors_file are always empty strings if the input_file is tsv. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The format of translations_file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_translations.[extension]` If the input file extension is tsv, the output has the following columns: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: translation without applying a glossary. Empty string if there is an error. Column 4 (only present if a glossary is provided in the request): translation after applying the glossary. Empty string if there is an error applying the glossary. Could be same string as column 3 if there is no glossary applied. If input file extension is a txt or html, the translation is directly written to the output file. If glossary is requested, a separate glossary_translations_file has format of `gs://translation_test/a_b_c_'trg'_glossary_translations.[extension]` The format of errors file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_errors.[extension]` If the input file extension is tsv, errors_file contains the following: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: Error detail for the translation. Could be empty. Column 4 (only present if a glossary is provided in the request): Error when applying the glossary. If the input file extension is txt or html, glossary_error_file will be generated that contains error details. glossary_error_file has format of `gs://translation_test/a_b_c_'trg'_glossary_errors.[extension]`",
  ),
}).describe('Output configuration for BatchTranslateText request.')

export type OutputConfig = typeof OutputConfigSchema.infer

export const BatchTranslateTextRequestSchema = type({
  'glossaries?': type({ '[string]': TranslateTextGlossaryConfigSchema }).describe(
    "Optional. Glossaries to be applied for translation. It's keyed by target language code.",
  ),
  'inputConfigs?': type(InputConfigSchema)
    .array()
    .describe(
      'Required. Input configurations. The total number of files matched should be <= 100. The total content size should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
    ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
  ),
  'models?': type({ '[string]': 'string' }).describe(
    "Optional. The models to use for translation. Map's key is target language code. Map's value is model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
  ),
  'outputConfig?': OutputConfigSchema.describe(
    "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
  ),
  'sourceLanguageCode?': type('string').describe('Required. Source language code.'),
  'targetLanguageCodes?': type('string[]').describe(
    'Required. Specify up to 10 language codes here.',
  ),
}).describe('The batch translation request.')

export type BatchTranslateTextRequest = typeof BatchTranslateTextRequestSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const DatasetSchema = type({
  'createTime?': type('string').describe('Output only. Timestamp when this dataset was created.'),
  'displayName?': type('string').describe(
    'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
  ),
  'exampleCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of examples in the dataset.',
  ),
  'name?': type('string').describe(
    'The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
  ),
  'sourceLanguageCode?': type('string').describe(
    'The BCP-47 language code of the source language.',
  ),
  'targetLanguageCode?': type('string').describe(
    'The BCP-47 language code of the target language.',
  ),
  'testExampleCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of test examples (sentence pairs).'),
  'trainExampleCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of training examples (sentence pairs).'),
  'updateTime?': type('string').describe(
    'Output only. Timestamp when this dataset was last updated.',
  ),
  'validateExampleCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of validation examples (sentence pairs).'),
}).describe('A dataset that hosts the examples (sentence pairs) used for translation models.')

export type Dataset = typeof DatasetSchema.infer

export const GcsInputSourceSchema = type({
  'inputUri?': type('string').describe(
    'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
  ),
}).describe('The Google Cloud Storage location for the input content.')

export type GcsInputSource = typeof GcsInputSourceSchema.infer

export const InputFileSchema = type({
  'gcsSource?': GcsInputSourceSchema.describe('Google Cloud Storage file source.'),
  'usage?': type('string').describe(
    'Optional. Usage of the file contents. Options are TRAIN|VALIDATION|TEST, or UNASSIGNED (by default) for auto split.',
  ),
}).describe('An input file.')

export type InputFile = typeof InputFileSchema.infer

export const DatasetInputConfigSchema = type({
  'inputFiles?': type(InputFileSchema)
    .array()
    .describe('Files containing the sentence pairs to be imported to the dataset.'),
}).describe('Input configuration for datasets.')

export type DatasetInputConfig = typeof DatasetInputConfigSchema.infer

export const GcsOutputDestinationSchema = type({
  'outputUriPrefix?': type('string').describe(
    "Required. Google Cloud Storage URI to output directory. For example, `gs://bucket/directory`. The requesting user must have write permission to the bucket. The directory will be created if it doesn't exist.",
  ),
}).describe('The Google Cloud Storage location for the output content.')

export type GcsOutputDestination = typeof GcsOutputDestinationSchema.infer

export const DatasetOutputConfigSchema = type({
  'gcsDestination?': GcsOutputDestinationSchema.describe(
    'Google Cloud Storage destination to write the output.',
  ),
}).describe('Output configuration for datasets.')

export type DatasetOutputConfig = typeof DatasetOutputConfigSchema.infer

export const DetectLanguageRequestSchema = type({
  'content?': type('string').describe('The content of the input stored as a string.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
  ),
  'mimeType?': type('string').describe(
    'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
  ),
  'model?': type('string').describe(
    'Optional. The language detection model to be used. Format: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/{model-id}` Only one language detection model is currently supported: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/default`. If not specified, the default model is used.',
  ),
}).describe('The request message for language detection.')

export type DetectLanguageRequest = typeof DetectLanguageRequestSchema.infer

export const DetectedLanguageSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The confidence of the detection result for this language.'),
  'languageCode?': type('string').describe(
    'The ISO-639 language code of the source content in the request, detected automatically.',
  ),
}).describe('The response message for language detection.')

export type DetectedLanguage = typeof DetectedLanguageSchema.infer

export const DetectLanguageResponseSchema = type({
  'languages?': type(DetectedLanguageSchema)
    .array()
    .describe(
      'The most probable language detected by the Translation API. For each request, the Translation API will always return only one result.',
    ),
}).describe('The response message for language detection.')

export type DetectLanguageResponse = typeof DetectLanguageResponseSchema.infer

export const DocumentInputConfigSchema = type({
  'content?': type('string').describe("Document's content represented as a stream of bytes."),
  'gcsSource?': GcsSourceSchema.describe(
    'Google Cloud Storage location. This must be a single file. For example: gs://example_bucket/example_file.pdf',
  ),
  'mimeType?': type('string').describe(
    "Specifies the input document's mime_type. If not specified it will be determined using the file extension for gcs_source provided files. For a file provided through bytes content the mime_type must be provided. Currently supported mime types are: - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ),
}).describe('A document translation request input config.')

export type DocumentInputConfig = typeof DocumentInputConfigSchema.infer

export const DocumentOutputConfigSchema = type({
  'gcsDestination?': GcsDestinationSchema.describe(
    "Optional. Google Cloud Storage destination for the translation output, e.g., `gs://my_bucket/my_directory/`. The destination directory provided does not have to be empty, but the bucket must exist. If a file with the same name as the output file already exists in the destination an error will be returned. For a DocumentInputConfig.contents provided document, the output file will have the name \"output_[trg]_translations.[ext]\", where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. For a DocumentInputConfig.gcs_uri provided document, the output file will have a name according to its URI. For example: an input file with URI: `gs://a/b/c.[extension]` stored in a gcs_destination bucket with name \"my_bucket\" will have an output URI: `gs://my_bucket/a_b_c_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If the document was directly provided through the request, then the output document will have the format: `gs://my_bucket/translated_document_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If a glossary was provided, then the output URI for the glossary translation will be equal to the default output URI but have `glossary_translations` instead of `translations`. For the previous example, its glossary URI would be: `gs://my_bucket/a_b_c_[trg]_glossary_translations.[ext]`. Thus the max number of output files will be 2 (Translated document, Glossary translated document). Callers should expect no partial outputs. If there is any error during document translation, no output will be stored in the Cloud Storage bucket.",
  ),
  'mimeType?': type('string').describe(
    "Optional. Specifies the translated document's mime_type. If not specified, the translated file's mime type will be the same as the input file's mime type. Currently only support the output mime type to be the same as input mime type. - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ),
}).describe('A document translation request output config.')

export type DocumentOutputConfig = typeof DocumentOutputConfigSchema.infer

export const DocumentTranslationSchema = type({
  'byteStreamOutputs?': type('string[]').describe(
    'The array of translated documents. It is expected to be size 1 for now. We may produce multiple translated documents in the future for other type of file formats.',
  ),
  'detectedLanguageCode?': type('string').describe(
    'The detected language for the input document. If the user did not provide the source language for the input document, this field will have the language code automatically detected. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
  ),
  'mimeType?': type('string').describe("The translated document's mime type."),
}).describe('A translated document message.')

export type DocumentTranslation = typeof DocumentTranslationSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ExampleSchema = type({
  'name?': type('string').describe(
    "Output only. The resource name of the example, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}/examples/{example_id}'",
  ),
  'sourceText?': type('string').describe('Sentence in source language.'),
  'targetText?': type('string').describe('Sentence in target language.'),
  'usage?': type('string').describe(
    'Output only. Usage of the sentence pair. Options are TRAIN|VALIDATION|TEST.',
  ),
}).describe('A sentence pair.')

export type Example = typeof ExampleSchema.infer

export const ExportDataRequestSchema = type({
  'outputConfig?': DatasetOutputConfigSchema.describe(
    'Required. The config for the output content.',
  ),
}).describe('Request message for ExportData.')

export type ExportDataRequest = typeof ExportDataRequestSchema.infer

export const FileInputSourceSchema = type({
  'content?': type('string').describe("Required. The file's byte contents."),
  'displayName?': type('string').describe("Required. The file's display name."),
  'mimeType?': type('string').describe("Required. The file's mime type."),
}).describe('An inlined file.')

export type FileInputSource = typeof FileInputSourceSchema.infer

export const GlossaryInputConfigSchema = type({
  'gcsSource?': GcsSourceSchema.describe(
    'Required. Google Cloud Storage location of glossary data. File format is determined based on the filename extension. API returns [google.rpc.Code.INVALID_ARGUMENT] for unsupported URI-s and file formats. Wildcards are not allowed. This must be a single file in one of the following formats: For unidirectional glossaries: - TSV/CSV (`.tsv`/`.csv`): Two column file, tab- or comma-separated. The first column is source text. The second column is target text. No headers in this file. The first row contains data and not column names. - TMX (`.tmx`): TMX file with parallel data defining source/target term pairs. For equivalent term sets glossaries: - CSV (`.csv`): Multi-column CSV file defining equivalent glossary terms in multiple languages. See documentation for more information - [glossaries](https://cloud.google.com/translate/docs/advanced/glossary).',
  ),
}).describe('Input configuration for glossaries.')

export type GlossaryInputConfig = typeof GlossaryInputConfigSchema.infer

export const LanguageCodesSetSchema = type({
  'languageCodes?': type('string[]').describe(
    'The ISO-639 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
  ),
}).describe('Used with equivalent term set glossaries.')

export type LanguageCodesSet = typeof LanguageCodesSetSchema.infer

export const LanguageCodePairSchema = type({
  'sourceLanguageCode?': type('string').describe(
    'Required. The ISO-639 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
  ),
  'targetLanguageCode?': type('string').describe(
    'Required. The ISO-639 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
  ),
}).describe('Used with unidirectional glossaries.')

export type LanguageCodePair = typeof LanguageCodePairSchema.infer

export const GlossarySchema = type({
  'displayName?': type('string').describe('Optional. The display name of the glossary.'),
  'endTime?': type('string').describe('Output only. When the glossary creation was finished.'),
  'entryCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of entries defined in the glossary.',
  ),
  'inputConfig?': GlossaryInputConfigSchema.describe(
    'Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints.',
  ),
  'languageCodesSet?': LanguageCodesSetSchema.describe('Used with equivalent term set glossaries.'),
  'languagePair?': LanguageCodePairSchema.describe('Used with unidirectional glossaries.'),
  'name?': type('string').describe(
    'Required. The resource name of the glossary. Glossary names have the form `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`.',
  ),
  'submitTime?': type('string').describe('Output only. When CreateGlossary was called.'),
}).describe('Represents a glossary built from user-provided data.')

export type Glossary = typeof GlossarySchema.infer

export const GlossaryTermSchema = type({
  'languageCode?': type('string').describe('The language for this glossary term.'),
  'text?': type('string').describe('The text for the glossary term.'),
}).describe('Represents a single glossary term')

export type GlossaryTerm = typeof GlossaryTermSchema.infer

export const GlossaryTermsPairSchema = type({
  'sourceTerm?': GlossaryTermSchema.describe(
    'The source term is the term that will get match in the text,',
  ),
  'targetTerm?': GlossaryTermSchema.describe('The term that will replace the match source term.'),
}).describe('Represents a single entry for an unidirectional glossary.')

export type GlossaryTermsPair = typeof GlossaryTermsPairSchema.infer

export const GlossaryTermsSetSchema = type({
  'terms?': type(GlossaryTermSchema)
    .array()
    .describe('Each term in the set represents a term that can be replaced by the other terms.'),
}).describe(
  'Represents a single entry for an equivalent term set glossary. This is used for equivalent term sets where each term can be replaced by the other terms in the set.',
)

export type GlossaryTermsSet = typeof GlossaryTermsSetSchema.infer

export const GlossaryEntrySchema = type({
  'description?': type('string').describe('Describes the glossary entry.'),
  'name?': type('string').describe(
    'Required. The resource name of the entry. Format: "projects/*/locations/*/glossaries/*/glossaryEntries/*"',
  ),
  'termsPair?': GlossaryTermsPairSchema.describe('Used for an unidirectional glossary.'),
  'termsSet?': GlossaryTermsSetSchema.describe('Used for an equivalent term sets glossary.'),
}).describe('Represents a single entry in a glossary.')

export type GlossaryEntry = typeof GlossaryEntrySchema.infer

export const ImportAdaptiveMtFileRequestSchema = type({
  'fileInputSource?': FileInputSourceSchema.describe('Inline file source.'),
  'gcsInputSource?': GcsInputSourceSchema.describe('Google Cloud Storage file source.'),
}).describe('The request for importing an AdaptiveMt file along with its sentences.')

export type ImportAdaptiveMtFileRequest = typeof ImportAdaptiveMtFileRequestSchema.infer

export const ImportAdaptiveMtFileResponseSchema = type({
  'adaptiveMtFile?': AdaptiveMtFileSchema.describe(
    'Output only. The Adaptive MT file that was imported.',
  ),
}).describe('The response for importing an AdaptiveMtFile')

export type ImportAdaptiveMtFileResponse = typeof ImportAdaptiveMtFileResponseSchema.infer

export const ImportDataRequestSchema = type({
  'inputConfig?': DatasetInputConfigSchema.describe('Required. The config for the input content.'),
}).describe('Request message for ImportData.')

export type ImportDataRequest = typeof ImportDataRequestSchema.infer

export const ListAdaptiveMtDatasetsResponseSchema = type({
  'adaptiveMtDatasets?': type(AdaptiveMtDatasetSchema)
    .array()
    .describe('Output only. A list of Adaptive MT datasets.'),
  'nextPageToken?': type('string').describe(
    'Optional. A token to retrieve a page of results. Pass this value in the [ListAdaptiveMtDatasetsRequest.page_token] field in the subsequent call to `ListAdaptiveMtDatasets` method to retrieve the next page of results.',
  ),
}).describe('A list of AdaptiveMtDatasets.')

export type ListAdaptiveMtDatasetsResponse = typeof ListAdaptiveMtDatasetsResponseSchema.infer

export const ListAdaptiveMtFilesResponseSchema = type({
  'adaptiveMtFiles?': type(AdaptiveMtFileSchema)
    .array()
    .describe('Output only. The Adaptive MT files.'),
  'nextPageToken?': type('string').describe(
    'Optional. A token to retrieve a page of results. Pass this value in the ListAdaptiveMtFilesRequest.page_token field in the subsequent call to `ListAdaptiveMtFiles` method to retrieve the next page of results.',
  ),
}).describe('The response for listing all AdaptiveMt files under a given dataset.')

export type ListAdaptiveMtFilesResponse = typeof ListAdaptiveMtFilesResponseSchema.infer

export const ListAdaptiveMtSentencesResponseSchema = type({
  'adaptiveMtSentences?': type(AdaptiveMtSentenceSchema)
    .array()
    .describe('Output only. The list of AdaptiveMtSentences.'),
  'nextPageToken?': type('string').describe('Optional. '),
}).describe('List AdaptiveMt sentences response.')

export type ListAdaptiveMtSentencesResponse = typeof ListAdaptiveMtSentencesResponseSchema.infer

export const ListDatasetsResponseSchema = type({
  'datasets?': type(DatasetSchema).array().describe('The datasets read.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this token to the page_token field in the ListDatasetsRequest to obtain the corresponding page.',
  ),
}).describe('Response message for ListDatasets.')

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const ListExamplesResponseSchema = type({
  'examples?': type(ExampleSchema).array().describe('The sentence pairs.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this token to the page_token field in the ListExamplesRequest to obtain the corresponding page.',
  ),
}).describe('Response message for ListExamples.')

export type ListExamplesResponse = typeof ListExamplesResponseSchema.infer

export const ListGlossariesResponseSchema = type({
  'glossaries?': type(GlossarySchema).array().describe('The list of glossaries for a project.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve a page of results. Pass this value in the [ListGlossariesRequest.page_token] field in the subsequent call to `ListGlossaries` method to retrieve the next page of results.',
  ),
}).describe('Response message for ListGlossaries.')

export type ListGlossariesResponse = typeof ListGlossariesResponseSchema.infer

export const ListGlossaryEntriesResponseSchema = type({
  'glossaryEntries?': type(GlossaryEntrySchema).array().describe('Optional. The Glossary Entries'),
  'nextPageToken?': type('string').describe(
    'Optional. A token to retrieve a page of results. Pass this value in the [ListGLossaryEntriesRequest.page_token] field in the subsequent calls.',
  ),
}).describe('Response message for ListGlossaryEntries')

export type ListGlossaryEntriesResponse = typeof ListGlossaryEntriesResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
}).describe('A resource that represents a Google Cloud location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const ModelSchema = type({
  'createTime?': type('string').describe(
    'Output only. Timestamp when the model resource was created, which is also when the training started.',
  ),
  'dataset?': type('string').describe(
    'The dataset from which the model is trained, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
  ),
  'displayName?': type('string').describe(
    'The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
  ),
  'name?': type('string').describe(
    'The resource name of the model, in form of `projects/{project-number-or-id}/locations/{location_id}/models/{model_id}`',
  ),
  'sourceLanguageCode?': type('string').describe(
    'Output only. The BCP-47 language code of the source language.',
  ),
  'targetLanguageCode?': type('string').describe(
    'Output only. The BCP-47 language code of the target language.',
  ),
  'testExampleCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of examples (sentence pairs) used to test the model.'),
  'trainExampleCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of examples (sentence pairs) used to train the model.'),
  'updateTime?': type('string').describe(
    'Output only. Timestamp when this model was last updated.',
  ),
  'validateExampleCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Number of examples (sentence pairs) used to validate the model.'),
}).describe('A trained translation model.')

export type Model = typeof ModelSchema.infer

export const ListModelsResponseSchema = type({
  'models?': type(ModelSchema).array().describe('The models read.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve next page of results. Pass this token to the page_token field in the ListModelsRequest to obtain the corresponding page.',
  ),
}).describe('Response message for ListModels.')

export type ListModelsResponse = typeof ListModelsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const RomanizationSchema = type({
  'detectedLanguageCode?': type('string').describe(
    'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
  ),
  'romanizedText?': type('string').describe(
    'Romanized text. If an error occurs during romanization, this field might be excluded from the response.',
  ),
}).describe('A single romanization response.')

export type Romanization = typeof RomanizationSchema.infer

export const RomanizeTextRequestSchema = type({
  'contents?': type('string[]').describe('Required. The content of the input in string format.'),
  'sourceLanguageCode?': type('string').describe(
    'Optional. The ISO-639 language code of the input text if known, for example, "hi" or "zh". If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language for each content in the response.',
  ),
}).describe('The request message for synchronous romanization.')

export type RomanizeTextRequest = typeof RomanizeTextRequestSchema.infer

export const RomanizeTextResponseSchema = type({
  'romanizations?': type(RomanizationSchema)
    .array()
    .describe('Text romanization responses. This field has the same length as `contents`.'),
}).describe('The response message for synchronous romanization.')

export type RomanizeTextResponse = typeof RomanizeTextResponseSchema.infer

export const SupportedLanguageSchema = type({
  'displayName?': type('string').describe(
    'Human-readable name of the language localized in the display language specified in the request.',
  ),
  'languageCode?': type('string').describe(
    "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, ISO-639 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN').",
  ),
  'supportSource?': type('boolean').describe('Can be used as a source language.'),
  'supportTarget?': type('boolean').describe('Can be used as a target language.'),
}).describe(
  'A single supported language response corresponds to information related to one supported language.',
)

export type SupportedLanguage = typeof SupportedLanguageSchema.infer

export const SupportedLanguagesSchema = type({
  'languages?': type(SupportedLanguageSchema)
    .array()
    .describe(
      'A list of supported language responses. This list contains an entry for each language the Translation API supports.',
    ),
}).describe('The response message for discovering supported languages.')

export type SupportedLanguages = typeof SupportedLanguagesSchema.infer

export const TranslateDocumentRequestSchema = type({
  'customizedAttribution?': type('string').describe(
    'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
  ),
  'documentInputConfig?': DocumentInputConfigSchema.describe('Required. Input configurations.'),
  'documentOutputConfig?': DocumentOutputConfigSchema.describe(
    "Optional. Output configurations. Defines if the output file should be stored within Cloud Storage as well as the desired output format. If not provided the translated file will only be returned through a byte-stream and its output mime type will be the same as the input file's mime type.",
  ),
  'enableRotationCorrection?': type('boolean').describe(
    'Optional. If true, enable auto rotation correction in DVS.',
  ),
  'enableShadowRemovalNativePdf?': type('boolean').describe(
    'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
  ),
  'glossaryConfig?': TranslateTextGlossaryConfigSchema.describe(
    'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
  ),
  'isTranslateNativePdfOnly?': type('boolean').describe(
    'Optional. is_translate_native_pdf_only field for external customers. If true, the page limit of online native pdf translation is 300 and only native pdf pages will be translated.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
  ),
  'model?': type('string').describe(
    'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If not provided, the default Google model (NMT) will be used for translation.',
  ),
  'sourceLanguageCode?': type('string').describe(
    'Optional. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
  ),
  'targetLanguageCode?': type('string').describe(
    'Required. The ISO-639 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
  ),
}).describe('A document translation request.')

export type TranslateDocumentRequest = typeof TranslateDocumentRequestSchema.infer

export const TranslateDocumentResponseSchema = type({
  'documentTranslation?': DocumentTranslationSchema.describe('Translated document.'),
  'glossaryConfig?': TranslateTextGlossaryConfigSchema.describe(
    'The `glossary_config` used for this translation.',
  ),
  'glossaryDocumentTranslation?': DocumentTranslationSchema.describe(
    "The document's translation output if a glossary is provided in the request. This can be the same as [TranslateDocumentResponse.document_translation] if no glossary terms apply.",
  ),
  'model?': type('string').describe(
    "Only present when 'model' is present in the request. 'model' is normalized to have a project number. For example: If the 'model' field in TranslateDocumentRequest is: `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.",
  ),
}).describe('A translated document response message.')

export type TranslateDocumentResponse = typeof TranslateDocumentResponseSchema.infer

export const TransliterationConfigSchema = type({
  'enableTransliteration?': type('boolean').describe(
    'If true, source text in romanized form can be translated to the target language.',
  ),
}).describe('Configures transliteration feature on top of translation.')

export type TransliterationConfig = typeof TransliterationConfigSchema.infer

export const TranslateTextRequestSchema = type({
  'contents?': type('string[]').describe(
    'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
  ),
  'glossaryConfig?': TranslateTextGlossaryConfigSchema.describe(
    'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
  ),
  'mimeType?': type('string').describe(
    'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
  ),
  'model?': type('string').describe(
    'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, For global (non-regionalized) requests, use `location-id` `global`. For example, `projects/{project-number-or-id}/locations/global/models/general/nmt`. If not provided, the default Google model (NMT) will be used',
  ),
  'sourceLanguageCode?': type('string').describe(
    'Optional. The ISO-639 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
  ),
  'targetLanguageCode?': type('string').describe(
    'Required. The ISO-639 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
  ),
  'transliterationConfig?': TransliterationConfigSchema.describe(
    'Optional. Transliteration to be applied.',
  ),
}).describe('The request message for synchronous translation.')

export type TranslateTextRequest = typeof TranslateTextRequestSchema.infer

export const TranslationSchema = type({
  'detectedLanguageCode?': type('string').describe(
    'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
  ),
  'glossaryConfig?': TranslateTextGlossaryConfigSchema.describe(
    'The `glossary_config` used for this translation.',
  ),
  'model?': type('string').describe(
    'Only present when `model` is present in the request. `model` here is normalized to have project number. For example: If the `model` requested in TranslationTextRequest is `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.',
  ),
  'translatedText?': type('string').describe(
    'Text translated into the target language. If an error occurs during translation, this field might be excluded from the response.',
  ),
}).describe('A single translation response.')

export type Translation = typeof TranslationSchema.infer

export const TranslateTextResponseSchema = type({
  'glossaryTranslations?': type(TranslationSchema)
    .array()
    .describe(
      'Text translation responses if a glossary is provided in the request. This can be the same as `translations` if no terms apply. This field has the same length as `contents`.',
    ),
  'translations?': type(TranslationSchema)
    .array()
    .describe(
      'Text translation responses with no glossary applied. This field has the same length as `contents`.',
    ),
})

export type TranslateTextResponse = typeof TranslateTextResponseSchema.infer

export const WaitOperationRequestSchema = type({
  'timeout?': type('string').describe(
    'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
  ),
}).describe('The request message for Operations.WaitOperation.')

export type WaitOperationRequest = typeof WaitOperationRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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

export const postV3DatasetExportDataHandler = defineHandler({
  param: { '~standard': type({ dataset: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportDataRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV3DatasetImportDataHandler = defineHandler({
  param: { '~standard': type({ dataset: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportDataRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV3NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV3NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV3NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GlossaryEntrySchema['~standard'] },
  response: { '~standard': GlossaryEntrySchema['~standard'] },
})

export const getV3NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV3NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV3NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV3NameWaitHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WaitOperationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV3ParentAdaptiveMtDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAdaptiveMtDatasetsResponseSchema['~standard'] },
})

export const postV3ParentAdaptiveMtDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdaptiveMtDatasetSchema['~standard'] },
  response: { '~standard': AdaptiveMtDatasetSchema['~standard'] },
})

export const getV3ParentAdaptiveMtFilesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAdaptiveMtFilesResponseSchema['~standard'] },
})

export const getV3ParentAdaptiveMtSentencesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAdaptiveMtSentencesResponseSchema['~standard'] },
})

export const getV3ParentDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDatasetsResponseSchema['~standard'] },
})

export const postV3ParentDatasetsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatasetSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV3ParentExamplesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListExamplesResponseSchema['~standard'] },
})

export const getV3ParentGlossariesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGlossariesResponseSchema['~standard'] },
})

export const postV3ParentGlossariesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GlossarySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV3ParentGlossaryEntriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGlossaryEntriesResponseSchema['~standard'] },
})

export const postV3ParentGlossaryEntriesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GlossaryEntrySchema['~standard'] },
  response: { '~standard': GlossaryEntrySchema['~standard'] },
})

export const getV3ParentModelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListModelsResponseSchema['~standard'] },
})

export const postV3ParentModelsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModelSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV3ParentSupportedLanguagesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'displayLanguageCode?': 'string',
      'model?': 'string',
    })['~standard'],
  },
  response: { '~standard': SupportedLanguagesSchema['~standard'] },
})

export const postV3ParentAdaptiveMtTranslateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AdaptiveMtTranslateRequestSchema['~standard'] },
  response: { '~standard': AdaptiveMtTranslateResponseSchema['~standard'] },
})

export const postV3ParentBatchTranslateDocumentHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchTranslateDocumentRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV3ParentBatchTranslateTextHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchTranslateTextRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV3ParentDetectLanguageHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DetectLanguageRequestSchema['~standard'] },
  response: { '~standard': DetectLanguageResponseSchema['~standard'] },
})

export const postV3ParentImportAdaptiveMtFileHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportAdaptiveMtFileRequestSchema['~standard'] },
  response: { '~standard': ImportAdaptiveMtFileResponseSchema['~standard'] },
})

export const postV3ParentRomanizeTextHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RomanizeTextRequestSchema['~standard'] },
  response: { '~standard': RomanizeTextResponseSchema['~standard'] },
})

export const postV3ParentTranslateDocumentHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TranslateDocumentRequestSchema['~standard'] },
  response: { '~standard': TranslateDocumentResponseSchema['~standard'] },
})

export const postV3ParentTranslateTextHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TranslateTextRequestSchema['~standard'] },
  response: { '~standard': TranslateTextResponseSchema['~standard'] },
})
