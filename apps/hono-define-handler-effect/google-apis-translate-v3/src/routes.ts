import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AdaptiveMtDatasetSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this dataset was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
    }),
  ),
  exampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of examples in the dataset.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset_id}`',
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BCP-47 language code of the source language.' }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BCP-47 language code of the target language.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this dataset was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An Adaptive MT Dataset.' })

export type AdaptiveMtDataset = Schema.Schema.Type<typeof AdaptiveMtDatasetSchema>

export const AdaptiveMtFileSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this file was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The file's display name." }),
  ),
  entryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of entries that the file contains.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}`',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this file was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An AdaptiveMtFile.' })

export type AdaptiveMtFile = Schema.Schema.Type<typeof AdaptiveMtFileSchema>

export const AdaptiveMtSentenceSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this sentence was created.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}/adaptiveMtSentences/{sentence}`',
    }),
  ),
  sourceSentence: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The source sentence.' }),
  ),
  targetSentence: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The target sentence.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this sentence was last updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An AdaptiveMt sentence entry.' })

export type AdaptiveMtSentence = Schema.Schema.Type<typeof AdaptiveMtSentenceSchema>

export const AdaptiveMtTranslateRequestSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The content of the input in string format. For now only one sentence per request is supported.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name for the dataset to use for adaptive MT. `projects/{project}/locations/{location-id}/adaptiveMtDatasets/{dataset}`',
    }),
  ),
}).annotate({ description: 'The request for sending an AdaptiveMt translation query.' })

export type AdaptiveMtTranslateRequest = Schema.Schema.Type<typeof AdaptiveMtTranslateRequestSchema>

export const AdaptiveMtTranslationSchema = Schema.Struct({
  translatedText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The translated text.', readOnly: true }),
  ),
}).annotate({ description: 'An AdaptiveMt translation.' })

export type AdaptiveMtTranslation = Schema.Schema.Type<typeof AdaptiveMtTranslationSchema>

export const AdaptiveMtTranslateResponseSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. The translation's language code.",
      readOnly: true,
    }),
  ),
  translations: Schema.optionalKey(
    Schema.Array(AdaptiveMtTranslationSchema).annotate({
      description: 'Output only. The translation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An AdaptiveMtTranslate response.' })

export type AdaptiveMtTranslateResponse = Schema.Schema.Type<
  typeof AdaptiveMtTranslateResponseSchema
>

export const GcsSourceSchema = Schema.Struct({
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
    }),
  ),
}).annotate({ description: 'The Google Cloud Storage location for the input content.' })

export type GcsSource = Schema.Schema.Type<typeof GcsSourceSchema>

export const BatchDocumentInputConfigSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description:
        'Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.docx`) or a wildcard (for example, `gs://translation-test/*`). File mime type is determined based on extension. Supported mime type includes: - `pdf`, application/pdf - `docx`, application/vnd.openxmlformats-officedocument.wordprocessingml.document - `pptx`, application/vnd.openxmlformats-officedocument.presentationml.presentation - `xlsx`, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet The max file size to support for `.docx`, `.pptx` and `.xlsx` is 100MB. The max file size to support for `.pdf` is 1GB and the max page limit is 1000 pages. The max file size to support for all input documents is 1GB.',
    }),
  ),
}).annotate({ description: 'Input configuration for BatchTranslateDocument request.' })

export type BatchDocumentInputConfig = Schema.Schema.Type<typeof BatchDocumentInputConfigSchema>

export const GcsDestinationSchema = Schema.Struct({
  outputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The bucket used in 'output_uri_prefix' must exist and there must be no files under 'output_uri_prefix'. 'output_uri_prefix' must end with \"/\" and start with \"gs://\". One 'output_uri_prefix' can only be used by one batch translation job at a time. Otherwise an INVALID_ARGUMENT (400) error is returned.",
    }),
  ),
}).annotate({ description: 'The Google Cloud Storage location for the output content.' })

export type GcsDestination = Schema.Schema.Type<typeof GcsDestinationSchema>

export const BatchDocumentOutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description:
        'Google Cloud Storage destination for output content. For every single input document (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateDocumentRequest). While the input documents are being processed, we write/update an index file `index.csv` under `gcs_destination.output_uri_prefix` (for example, gs://translation_output/index.csv) The index file is generated/updated as new files are being translated. The format is: input_document,target_language_code,translation_output,error_output, glossary_translation_output,glossary_error_output `input_document` is one file we matched using gcs_source.input_uri. `target_language_code` is provided in the request. `translation_output` contains the translations. (details provided below) `error_output` contains the error message during processing of the file. Both translations_file and errors_file could be empty strings if we have no content to output. `glossary_translation_output` and `glossary_error_output` are the translated output/error when we apply glossaries. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The naming format of translation output files follows (for target language code [trg]): `translation_output`: `gs://translation_output/a_b_c_[trg]_translation.[extension]` `glossary_translation_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.[extension]`. The output document will maintain the same file format as the input document. The naming format of error output files follows (for target language code [trg]): `error_output`: `gs://translation_test/a_b_c_[trg]_errors.txt` `glossary_error_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.txt`. The error output is a txt file containing error details.',
    }),
  ),
}).annotate({ description: 'Output configuration for BatchTranslateDocument request.' })

export type BatchDocumentOutputConfig = Schema.Schema.Type<typeof BatchDocumentOutputConfigSchema>

export const TranslateTextGlossaryConfigSchema = Schema.Struct({
  glossary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The `glossary` to be applied for this translation. The format depends on the glossary: - User-provided custom glossary: `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`',
    }),
  ),
  ignoreCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates match is case insensitive. The default value is `false` if missing.',
    }),
  ),
}).annotate({
  description:
    'Configures which glossary is used for a specific target language and defines options for applying that glossary.',
})

export type TranslateTextGlossaryConfig = Schema.Schema.Type<
  typeof TranslateTextGlossaryConfigSchema
>

export const BatchTranslateDocumentRequestSchema = Schema.Struct({
  customizedAttribution: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
    }),
  ),
  enableRotationCorrection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. If true, enable auto rotation correction in DVS.',
    }),
  ),
  enableShadowRemovalNativePdf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
    }),
  ),
  formatConversions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The file format conversion map that is applied to all input files. The map key is the original mime_type. The map value is the target mime_type of translated documents. Supported file format conversion includes: - `application/pdf` to `application/vnd.openxmlformats-officedocument.wordprocessingml.document` If nothing specified, output files will be in the same format as the original file.',
    }),
  ),
  glossaries: Schema.optionalKey(
    Schema.Record(Schema.String, TranslateTextGlossaryConfigSchema).annotate({
      description: "Optional. Glossaries to be applied. It's keyed by target language code.",
    }),
  ),
  inputConfigs: Schema.optionalKey(
    Schema.Array(BatchDocumentInputConfigSchema).annotate({
      description:
        'Required. Input configurations. The total number of files matched should be <= 100. The total content size to translate should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
    }),
  ),
  models: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional. The models to use for translation. Map's key is target language code. Map's value is the model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
    }),
  ),
  outputConfig: Schema.optionalKey(
    BatchDocumentOutputConfigSchema.annotate({
      description:
        "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
    }),
  ),
  targetLanguageCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The ISO-639 language code to use for translation of the input document. Specify up to 10 language codes here.',
    }),
  ),
}).annotate({ description: 'The BatchTranslateDocument request.' })

export type BatchTranslateDocumentRequest = Schema.Schema.Type<
  typeof BatchTranslateDocumentRequestSchema
>

export const InputConfigSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description:
        "Required. Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.tsv`) or a wildcard (for example, `gs://translation-test/*`). If a file extension is `.tsv`, it can contain either one or two columns. The first column (optional) is the id of the text request. If the first column is missing, we use the row number (0-based) from the input file as the ID in the output file. The second column is the actual text to be translated. We recommend each row be <= 10K Unicode codepoints, otherwise an error might be returned. Note that the input tsv must be RFC 4180 compliant. You could use https://github.com/Clever/csvlint to check potential formatting errors in your tsv file. csvlint --delimiter='\\t' your_input_file.tsv The other supported file extensions are `.txt` or `.html`, which is treated as a single large chunk of text.",
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Can be "text/plain" or "text/html". For `.tsv`, "text/html" is used if mime_type is missing. For `.html`, this field must be "text/html" or empty. For `.txt`, this field must be "text/plain" or empty.',
    }),
  ),
}).annotate({ description: 'Input configuration for BatchTranslateText request.' })

export type InputConfig = Schema.Schema.Type<typeof InputConfigSchema>

export const OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description:
        "Google Cloud Storage destination for output content. For every single input file (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateTextRequest). Output files (tsv) generated are compliant with RFC 4180 except that record delimiters are '\\n' instead of '\\r\\n'. We don't provide any way to change record delimiters. While the input files are being processed, we write/update an index file 'index.csv' under 'output_uri_prefix' (for example, gs://translation-test/index.csv) The index file is generated/updated as new files are being translated. The format is: input_file,target_language_code,translations_file,errors_file, glossary_translations_file,glossary_errors_file input_file is one file we matched using gcs_source.input_uri. target_language_code is provided in the request. translations_file contains the translations. (details provided below) errors_file contains the errors during processing of the file. (details below). Both translations_file and errors_file could be empty strings if we have no content to output. glossary_translations_file and glossary_errors_file are always empty strings if the input_file is tsv. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The format of translations_file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_translations.[extension]` If the input file extension is tsv, the output has the following columns: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: translation without applying a glossary. Empty string if there is an error. Column 4 (only present if a glossary is provided in the request): translation after applying the glossary. Empty string if there is an error applying the glossary. Could be same string as column 3 if there is no glossary applied. If input file extension is a txt or html, the translation is directly written to the output file. If glossary is requested, a separate glossary_translations_file has format of `gs://translation_test/a_b_c_'trg'_glossary_translations.[extension]` The format of errors file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_errors.[extension]` If the input file extension is tsv, errors_file contains the following: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: Error detail for the translation. Could be empty. Column 4 (only present if a glossary is provided in the request): Error when applying the glossary. If the input file extension is txt or html, glossary_error_file will be generated that contains error details. glossary_error_file has format of `gs://translation_test/a_b_c_'trg'_glossary_errors.[extension]`",
    }),
  ),
}).annotate({ description: 'Output configuration for BatchTranslateText request.' })

export type OutputConfig = Schema.Schema.Type<typeof OutputConfigSchema>

export const BatchTranslateTextRequestSchema = Schema.Struct({
  glossaries: Schema.optionalKey(
    Schema.Record(Schema.String, TranslateTextGlossaryConfigSchema).annotate({
      description:
        "Optional. Glossaries to be applied for translation. It's keyed by target language code.",
    }),
  ),
  inputConfigs: Schema.optionalKey(
    Schema.Array(InputConfigSchema).annotate({
      description:
        'Required. Input configurations. The total number of files matched should be <= 100. The total content size should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
    }),
  ),
  models: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional. The models to use for translation. Map's key is target language code. Map's value is model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
    }),
  ),
  outputConfig: Schema.optionalKey(
    OutputConfigSchema.annotate({
      description:
        "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Source language code.' }),
  ),
  targetLanguageCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. Specify up to 10 language codes here.',
    }),
  ),
}).annotate({ description: 'The batch translation request.' })

export type BatchTranslateTextRequest = Schema.Schema.Type<typeof BatchTranslateTextRequestSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const DatasetSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this dataset was created.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
    }),
  ),
  exampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of examples in the dataset.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BCP-47 language code of the source language.' }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BCP-47 language code of the target language.' }),
  ),
  testExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of test examples (sentence pairs).',
      readOnly: true,
    }),
  ),
  trainExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of training examples (sentence pairs).',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this dataset was last updated.',
      readOnly: true,
    }),
  ),
  validateExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of validation examples (sentence pairs).',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'A dataset that hosts the examples (sentence pairs) used for translation models.',
})

export type Dataset = Schema.Schema.Type<typeof DatasetSchema>

export const GcsInputSourceSchema = Schema.Struct({
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.',
    }),
  ),
}).annotate({ description: 'The Google Cloud Storage location for the input content.' })

export type GcsInputSource = Schema.Schema.Type<typeof GcsInputSourceSchema>

export const InputFileSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GcsInputSourceSchema.annotate({ description: 'Google Cloud Storage file source.' }),
  ),
  usage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Usage of the file contents. Options are TRAIN|VALIDATION|TEST, or UNASSIGNED (by default) for auto split.',
    }),
  ),
}).annotate({ description: 'An input file.' })

export type InputFile = Schema.Schema.Type<typeof InputFileSchema>

export const DatasetInputConfigSchema = Schema.Struct({
  inputFiles: Schema.optionalKey(
    Schema.Array(InputFileSchema).annotate({
      description: 'Files containing the sentence pairs to be imported to the dataset.',
    }),
  ),
}).annotate({ description: 'Input configuration for datasets.' })

export type DatasetInputConfig = Schema.Schema.Type<typeof DatasetInputConfigSchema>

export const GcsOutputDestinationSchema = Schema.Struct({
  outputUriPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Google Cloud Storage URI to output directory. For example, `gs://bucket/directory`. The requesting user must have write permission to the bucket. The directory will be created if it doesn't exist.",
    }),
  ),
}).annotate({ description: 'The Google Cloud Storage location for the output content.' })

export type GcsOutputDestination = Schema.Schema.Type<typeof GcsOutputDestinationSchema>

export const DatasetOutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GcsOutputDestinationSchema.annotate({
      description: 'Google Cloud Storage destination to write the output.',
    }),
  ),
}).annotate({ description: 'Output configuration for datasets.' })

export type DatasetOutputConfig = Schema.Schema.Type<typeof DatasetOutputConfigSchema>

export const DetectLanguageRequestSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the input stored as a string.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The language detection model to be used. Format: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/{model-id}` Only one language detection model is currently supported: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/default`. If not specified, the default model is used.',
    }),
  ),
}).annotate({ description: 'The request message for language detection.' })

export type DetectLanguageRequest = Schema.Schema.Type<typeof DetectLanguageRequestSchema>

export const DetectedLanguageSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The confidence of the detection result for this language.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISO-639 language code of the source content in the request, detected automatically.',
    }),
  ),
}).annotate({ description: 'The response message for language detection.' })

export type DetectedLanguage = Schema.Schema.Type<typeof DetectedLanguageSchema>

export const DetectLanguageResponseSchema = Schema.Struct({
  languages: Schema.optionalKey(
    Schema.Array(DetectedLanguageSchema).annotate({
      description:
        'The most probable language detected by the Translation API. For each request, the Translation API will always return only one result.',
    }),
  ),
}).annotate({ description: 'The response message for language detection.' })

export type DetectLanguageResponse = Schema.Schema.Type<typeof DetectLanguageResponseSchema>

export const DocumentInputConfigSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: "Document's content represented as a stream of bytes." }),
  ),
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description:
        'Google Cloud Storage location. This must be a single file. For example: gs://example_bucket/example_file.pdf',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the input document's mime_type. If not specified it will be determined using the file extension for gcs_source provided files. For a file provided through bytes content the mime_type must be provided. Currently supported mime types are: - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
  ),
}).annotate({ description: 'A document translation request input config.' })

export type DocumentInputConfig = Schema.Schema.Type<typeof DocumentInputConfigSchema>

export const DocumentOutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description:
        "Optional. Google Cloud Storage destination for the translation output, e.g., `gs://my_bucket/my_directory/`. The destination directory provided does not have to be empty, but the bucket must exist. If a file with the same name as the output file already exists in the destination an error will be returned. For a DocumentInputConfig.contents provided document, the output file will have the name \"output_[trg]_translations.[ext]\", where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. For a DocumentInputConfig.gcs_uri provided document, the output file will have a name according to its URI. For example: an input file with URI: `gs://a/b/c.[extension]` stored in a gcs_destination bucket with name \"my_bucket\" will have an output URI: `gs://my_bucket/a_b_c_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If the document was directly provided through the request, then the output document will have the format: `gs://my_bucket/translated_document_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If a glossary was provided, then the output URI for the glossary translation will be equal to the default output URI but have `glossary_translations` instead of `translations`. For the previous example, its glossary URI would be: `gs://my_bucket/a_b_c_[trg]_glossary_translations.[ext]`. Thus the max number of output files will be 2 (Translated document, Glossary translated document). Callers should expect no partial outputs. If there is any error during document translation, no output will be stored in the Cloud Storage bucket.",
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Specifies the translated document's mime_type. If not specified, the translated file's mime type will be the same as the input file's mime type. Currently only support the output mime type to be the same as input mime type. - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
  ),
}).annotate({ description: 'A document translation request output config.' })

export type DocumentOutputConfig = Schema.Schema.Type<typeof DocumentOutputConfigSchema>

export const DocumentTranslationSchema = Schema.Struct({
  byteStreamOutputs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The array of translated documents. It is expected to be size 1 for now. We may produce multiple translated documents in the future for other type of file formats.',
    }),
  ),
  detectedLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The detected language for the input document. If the user did not provide the source language for the input document, this field will have the language code automatically detected. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: "The translated document's mime type." }),
  ),
}).annotate({ description: 'A translated document message.' })

export type DocumentTranslation = Schema.Schema.Type<typeof DocumentTranslationSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ExampleSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The resource name of the example, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}/examples/{example_id}'",
      readOnly: true,
    }),
  ),
  sourceText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sentence in source language.' }),
  ),
  targetText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sentence in target language.' }),
  ),
  usage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Usage of the sentence pair. Options are TRAIN|VALIDATION|TEST.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A sentence pair.' })

export type Example = Schema.Schema.Type<typeof ExampleSchema>

export const ExportDataRequestSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    DatasetOutputConfigSchema.annotate({
      description: 'Required. The config for the output content.',
    }),
  ),
}).annotate({ description: 'Request message for ExportData.' })

export type ExportDataRequest = Schema.Schema.Type<typeof ExportDataRequestSchema>

export const FileInputSourceSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The file's byte contents." }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The file's display name." }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The file's mime type." }),
  ),
}).annotate({ description: 'An inlined file.' })

export type FileInputSource = Schema.Schema.Type<typeof FileInputSourceSchema>

export const GlossaryInputConfigSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description:
        'Required. Google Cloud Storage location of glossary data. File format is determined based on the filename extension. API returns [google.rpc.Code.INVALID_ARGUMENT] for unsupported URI-s and file formats. Wildcards are not allowed. This must be a single file in one of the following formats: For unidirectional glossaries: - TSV/CSV (`.tsv`/`.csv`): Two column file, tab- or comma-separated. The first column is source text. The second column is target text. No headers in this file. The first row contains data and not column names. - TMX (`.tmx`): TMX file with parallel data defining source/target term pairs. For equivalent term sets glossaries: - CSV (`.csv`): Multi-column CSV file defining equivalent glossary terms in multiple languages. See documentation for more information - [glossaries](https://cloud.google.com/translate/docs/advanced/glossary).',
    }),
  ),
}).annotate({ description: 'Input configuration for glossaries.' })

export type GlossaryInputConfig = Schema.Schema.Type<typeof GlossaryInputConfigSchema>

export const LanguageCodesSetSchema = Schema.Struct({
  languageCodes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The ISO-639 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
    }),
  ),
}).annotate({ description: 'Used with equivalent term set glossaries.' })

export type LanguageCodesSet = Schema.Schema.Type<typeof LanguageCodesSetSchema>

export const LanguageCodePairSchema = Schema.Struct({
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ISO-639 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
    }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ISO-639 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
    }),
  ),
}).annotate({ description: 'Used with unidirectional glossaries.' })

export type LanguageCodePair = Schema.Schema.Type<typeof LanguageCodePairSchema>

export const GlossarySchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The display name of the glossary.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When the glossary creation was finished.',
      readOnly: true,
    }),
  ),
  entryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of entries defined in the glossary.',
      readOnly: true,
    }),
  ),
  inputConfig: Schema.optionalKey(
    GlossaryInputConfigSchema.annotate({
      description:
        'Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints.',
    }),
  ),
  languageCodesSet: Schema.optionalKey(
    LanguageCodesSetSchema.annotate({ description: 'Used with equivalent term set glossaries.' }),
  ),
  languagePair: Schema.optionalKey(
    LanguageCodePairSchema.annotate({ description: 'Used with unidirectional glossaries.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the glossary. Glossary names have the form `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`.',
    }),
  ),
  submitTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When CreateGlossary was called.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a glossary built from user-provided data.' })

export type Glossary = Schema.Schema.Type<typeof GlossarySchema>

export const GlossaryTermSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The language for this glossary term.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text for the glossary term.' }),
  ),
}).annotate({ description: 'Represents a single glossary term' })

export type GlossaryTerm = Schema.Schema.Type<typeof GlossaryTermSchema>

export const GlossaryTermsPairSchema = Schema.Struct({
  sourceTerm: Schema.optionalKey(
    GlossaryTermSchema.annotate({
      description: 'The source term is the term that will get match in the text,',
    }),
  ),
  targetTerm: Schema.optionalKey(
    GlossaryTermSchema.annotate({
      description: 'The term that will replace the match source term.',
    }),
  ),
}).annotate({ description: 'Represents a single entry for an unidirectional glossary.' })

export type GlossaryTermsPair = Schema.Schema.Type<typeof GlossaryTermsPairSchema>

export const GlossaryTermsSetSchema = Schema.Struct({
  terms: Schema.optionalKey(
    Schema.Array(GlossaryTermSchema).annotate({
      description:
        'Each term in the set represents a term that can be replaced by the other terms.',
    }),
  ),
}).annotate({
  description:
    'Represents a single entry for an equivalent term set glossary. This is used for equivalent term sets where each term can be replaced by the other terms in the set.',
})

export type GlossaryTermsSet = Schema.Schema.Type<typeof GlossaryTermsSetSchema>

export const GlossaryEntrySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Describes the glossary entry.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the entry. Format: "projects/*/locations/*/glossaries/*/glossaryEntries/*"',
    }),
  ),
  termsPair: Schema.optionalKey(
    GlossaryTermsPairSchema.annotate({ description: 'Used for an unidirectional glossary.' }),
  ),
  termsSet: Schema.optionalKey(
    GlossaryTermsSetSchema.annotate({ description: 'Used for an equivalent term sets glossary.' }),
  ),
}).annotate({ description: 'Represents a single entry in a glossary.' })

export type GlossaryEntry = Schema.Schema.Type<typeof GlossaryEntrySchema>

export const ImportAdaptiveMtFileRequestSchema = Schema.Struct({
  fileInputSource: Schema.optionalKey(
    FileInputSourceSchema.annotate({ description: 'Inline file source.' }),
  ),
  gcsInputSource: Schema.optionalKey(
    GcsInputSourceSchema.annotate({ description: 'Google Cloud Storage file source.' }),
  ),
}).annotate({
  description: 'The request for importing an AdaptiveMt file along with its sentences.',
})

export type ImportAdaptiveMtFileRequest = Schema.Schema.Type<
  typeof ImportAdaptiveMtFileRequestSchema
>

export const ImportAdaptiveMtFileResponseSchema = Schema.Struct({
  adaptiveMtFile: Schema.optionalKey(
    AdaptiveMtFileSchema.annotate({
      description: 'Output only. The Adaptive MT file that was imported.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The response for importing an AdaptiveMtFile' })

export type ImportAdaptiveMtFileResponse = Schema.Schema.Type<
  typeof ImportAdaptiveMtFileResponseSchema
>

export const ImportDataRequestSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    DatasetInputConfigSchema.annotate({
      description: 'Required. The config for the input content.',
    }),
  ),
}).annotate({ description: 'Request message for ImportData.' })

export type ImportDataRequest = Schema.Schema.Type<typeof ImportDataRequestSchema>

export const ListAdaptiveMtDatasetsResponseSchema = Schema.Struct({
  adaptiveMtDatasets: Schema.optionalKey(
    Schema.Array(AdaptiveMtDatasetSchema).annotate({
      description: 'Output only. A list of Adaptive MT datasets.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A token to retrieve a page of results. Pass this value in the [ListAdaptiveMtDatasetsRequest.page_token] field in the subsequent call to `ListAdaptiveMtDatasets` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'A list of AdaptiveMtDatasets.' })

export type ListAdaptiveMtDatasetsResponse = Schema.Schema.Type<
  typeof ListAdaptiveMtDatasetsResponseSchema
>

export const ListAdaptiveMtFilesResponseSchema = Schema.Struct({
  adaptiveMtFiles: Schema.optionalKey(
    Schema.Array(AdaptiveMtFileSchema).annotate({
      description: 'Output only. The Adaptive MT files.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A token to retrieve a page of results. Pass this value in the ListAdaptiveMtFilesRequest.page_token field in the subsequent call to `ListAdaptiveMtFiles` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'The response for listing all AdaptiveMt files under a given dataset.' })

export type ListAdaptiveMtFilesResponse = Schema.Schema.Type<
  typeof ListAdaptiveMtFilesResponseSchema
>

export const ListAdaptiveMtSentencesResponseSchema = Schema.Struct({
  adaptiveMtSentences: Schema.optionalKey(
    Schema.Array(AdaptiveMtSentenceSchema).annotate({
      description: 'Output only. The list of AdaptiveMtSentences.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Optional. ' })),
}).annotate({ description: 'List AdaptiveMt sentences response.' })

export type ListAdaptiveMtSentencesResponse = Schema.Schema.Type<
  typeof ListAdaptiveMtSentencesResponseSchema
>

export const ListDatasetsResponseSchema = Schema.Struct({
  datasets: Schema.optionalKey(
    Schema.Array(DatasetSchema).annotate({ description: 'The datasets read.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this token to the page_token field in the ListDatasetsRequest to obtain the corresponding page.',
    }),
  ),
}).annotate({ description: 'Response message for ListDatasets.' })

export type ListDatasetsResponse = Schema.Schema.Type<typeof ListDatasetsResponseSchema>

export const ListExamplesResponseSchema = Schema.Struct({
  examples: Schema.optionalKey(
    Schema.Array(ExampleSchema).annotate({ description: 'The sentence pairs.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this token to the page_token field in the ListExamplesRequest to obtain the corresponding page.',
    }),
  ),
}).annotate({ description: 'Response message for ListExamples.' })

export type ListExamplesResponse = Schema.Schema.Type<typeof ListExamplesResponseSchema>

export const ListGlossariesResponseSchema = Schema.Struct({
  glossaries: Schema.optionalKey(
    Schema.Array(GlossarySchema).annotate({ description: 'The list of glossaries for a project.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve a page of results. Pass this value in the [ListGlossariesRequest.page_token] field in the subsequent call to `ListGlossaries` method to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for ListGlossaries.' })

export type ListGlossariesResponse = Schema.Schema.Type<typeof ListGlossariesResponseSchema>

export const ListGlossaryEntriesResponseSchema = Schema.Struct({
  glossaryEntries: Schema.optionalKey(
    Schema.Array(GlossaryEntrySchema).annotate({ description: 'Optional. The Glossary Entries' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A token to retrieve a page of results. Pass this value in the [ListGLossaryEntriesRequest.page_token] field in the subsequent calls.',
    }),
  ),
}).annotate({ description: 'Response message for ListGlossaryEntries' })

export type ListGlossaryEntriesResponse = Schema.Schema.Type<
  typeof ListGlossaryEntriesResponseSchema
>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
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
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents a Google Cloud location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const ModelSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp when the model resource was created, which is also when the training started.',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The dataset from which the model is trained, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the model, in form of `projects/{project-number-or-id}/locations/{location_id}/models/{model_id}`',
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The BCP-47 language code of the source language.',
      readOnly: true,
    }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The BCP-47 language code of the target language.',
      readOnly: true,
    }),
  ),
  testExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples (sentence pairs) used to test the model.',
      readOnly: true,
    }),
  ),
  trainExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples (sentence pairs) used to train the model.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when this model was last updated.',
      readOnly: true,
    }),
  ),
  validateExampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples (sentence pairs) used to validate the model.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A trained translation model.' })

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const ListModelsResponseSchema = Schema.Struct({
  models: Schema.optionalKey(
    Schema.Array(ModelSchema).annotate({ description: 'The models read.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve next page of results. Pass this token to the page_token field in the ListModelsRequest to obtain the corresponding page.',
    }),
  ),
}).annotate({ description: 'Response message for ListModels.' })

export type ListModelsResponse = Schema.Schema.Type<typeof ListModelsResponseSchema>

export const StatusSchema = Schema.Struct({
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

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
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
        'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const RomanizationSchema = Schema.Struct({
  detectedLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
    }),
  ),
  romanizedText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Romanized text. If an error occurs during romanization, this field might be excluded from the response.',
    }),
  ),
}).annotate({ description: 'A single romanization response.' })

export type Romanization = Schema.Schema.Type<typeof RomanizationSchema>

export const RomanizeTextRequestSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The content of the input in string format.',
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ISO-639 language code of the input text if known, for example, "hi" or "zh". If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language for each content in the response.',
    }),
  ),
}).annotate({ description: 'The request message for synchronous romanization.' })

export type RomanizeTextRequest = Schema.Schema.Type<typeof RomanizeTextRequestSchema>

export const RomanizeTextResponseSchema = Schema.Struct({
  romanizations: Schema.optionalKey(
    Schema.Array(RomanizationSchema).annotate({
      description: 'Text romanization responses. This field has the same length as `contents`.',
    }),
  ),
}).annotate({ description: 'The response message for synchronous romanization.' })

export type RomanizeTextResponse = Schema.Schema.Type<typeof RomanizeTextResponseSchema>

export const SupportedLanguageSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable name of the language localized in the display language specified in the request.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, ISO-639 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN').",
    }),
  ),
  supportSource: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Can be used as a source language.' }),
  ),
  supportTarget: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Can be used as a target language.' }),
  ),
}).annotate({
  description:
    'A single supported language response corresponds to information related to one supported language.',
})

export type SupportedLanguage = Schema.Schema.Type<typeof SupportedLanguageSchema>

export const SupportedLanguagesSchema = Schema.Struct({
  languages: Schema.optionalKey(
    Schema.Array(SupportedLanguageSchema).annotate({
      description:
        'A list of supported language responses. This list contains an entry for each language the Translation API supports.',
    }),
  ),
}).annotate({ description: 'The response message for discovering supported languages.' })

export type SupportedLanguages = Schema.Schema.Type<typeof SupportedLanguagesSchema>

export const TranslateDocumentRequestSchema = Schema.Struct({
  customizedAttribution: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
    }),
  ),
  documentInputConfig: Schema.optionalKey(
    DocumentInputConfigSchema.annotate({ description: 'Required. Input configurations.' }),
  ),
  documentOutputConfig: Schema.optionalKey(
    DocumentOutputConfigSchema.annotate({
      description:
        "Optional. Output configurations. Defines if the output file should be stored within Cloud Storage as well as the desired output format. If not provided the translated file will only be returned through a byte-stream and its output mime type will be the same as the input file's mime type.",
    }),
  ),
  enableRotationCorrection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. If true, enable auto rotation correction in DVS.',
    }),
  ),
  enableShadowRemovalNativePdf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
    }),
  ),
  glossaryConfig: Schema.optionalKey(
    TranslateTextGlossaryConfigSchema.annotate({
      description:
        'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
    }),
  ),
  isTranslateNativePdfOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. is_translate_native_pdf_only field for external customers. If true, the page limit of online native pdf translation is 300 and only native pdf pages will be translated.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If not provided, the default Google model (NMT) will be used for translation.',
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
    }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ISO-639 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
    }),
  ),
}).annotate({ description: 'A document translation request.' })

export type TranslateDocumentRequest = Schema.Schema.Type<typeof TranslateDocumentRequestSchema>

export const TranslateDocumentResponseSchema = Schema.Struct({
  documentTranslation: Schema.optionalKey(
    DocumentTranslationSchema.annotate({ description: 'Translated document.' }),
  ),
  glossaryConfig: Schema.optionalKey(
    TranslateTextGlossaryConfigSchema.annotate({
      description: 'The `glossary_config` used for this translation.',
    }),
  ),
  glossaryDocumentTranslation: Schema.optionalKey(
    DocumentTranslationSchema.annotate({
      description:
        "The document's translation output if a glossary is provided in the request. This can be the same as [TranslateDocumentResponse.document_translation] if no glossary terms apply.",
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Only present when 'model' is present in the request. 'model' is normalized to have a project number. For example: If the 'model' field in TranslateDocumentRequest is: `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.",
    }),
  ),
}).annotate({ description: 'A translated document response message.' })

export type TranslateDocumentResponse = Schema.Schema.Type<typeof TranslateDocumentResponseSchema>

export const TransliterationConfigSchema = Schema.Struct({
  enableTransliteration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, source text in romanized form can be translated to the target language.',
    }),
  ),
}).annotate({ description: 'Configures transliteration feature on top of translation.' })

export type TransliterationConfig = Schema.Schema.Type<typeof TransliterationConfigSchema>

export const TranslateTextRequestSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
    }),
  ),
  glossaryConfig: Schema.optionalKey(
    TranslateTextGlossaryConfigSchema.annotate({
      description:
        'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, For global (non-regionalized) requests, use `location-id` `global`. For example, `projects/{project-number-or-id}/locations/global/models/general/nmt`. If not provided, the default Google model (NMT) will be used',
    }),
  ),
  sourceLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The ISO-639 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
    }),
  ),
  targetLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The ISO-639 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
    }),
  ),
  transliterationConfig: Schema.optionalKey(
    TransliterationConfigSchema.annotate({
      description: 'Optional. Transliteration to be applied.',
    }),
  ),
}).annotate({ description: 'The request message for synchronous translation.' })

export type TranslateTextRequest = Schema.Schema.Type<typeof TranslateTextRequestSchema>

export const TranslationSchema = Schema.Struct({
  detectedLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
    }),
  ),
  glossaryConfig: Schema.optionalKey(
    TranslateTextGlossaryConfigSchema.annotate({
      description: 'The `glossary_config` used for this translation.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only present when `model` is present in the request. `model` here is normalized to have project number. For example: If the `model` requested in TranslationTextRequest is `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.',
    }),
  ),
  translatedText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text translated into the target language. If an error occurs during translation, this field might be excluded from the response.',
    }),
  ),
}).annotate({ description: 'A single translation response.' })

export type Translation = Schema.Schema.Type<typeof TranslationSchema>

export const TranslateTextResponseSchema = Schema.Struct({
  glossaryTranslations: Schema.optionalKey(
    Schema.Array(TranslationSchema).annotate({
      description:
        'Text translation responses if a glossary is provided in the request. This can be the same as `translations` if no terms apply. This field has the same length as `contents`.',
    }),
  ),
  translations: Schema.optionalKey(
    Schema.Array(TranslationSchema).annotate({
      description:
        'Text translation responses with no glossary applied. This field has the same length as `contents`.',
    }),
  ),
})

export type TranslateTextResponse = Schema.Schema.Type<typeof TranslateTextResponseSchema>

export const WaitOperationRequestSchema = Schema.Struct({
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
    }),
  ),
}).annotate({ description: 'The request message for Operations.WaitOperation.' })

export type WaitOperationRequest = Schema.Schema.Type<typeof WaitOperationRequestSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataset: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ExportDataRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV3DatasetImportDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dataset: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ImportDataRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV3NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV3NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV3NameHandler = defineHandler({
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GlossaryEntrySchema),
  response: Schema.toStandardSchemaV1(GlossaryEntrySchema),
})

export const getV3NameLocationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV3NameOperationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV3NameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV3NameWaitHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(WaitOperationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV3ParentAdaptiveMtDatasetsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAdaptiveMtDatasetsResponseSchema),
})

export const postV3ParentAdaptiveMtDatasetsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AdaptiveMtDatasetSchema),
  response: Schema.toStandardSchemaV1(AdaptiveMtDatasetSchema),
})

export const getV3ParentAdaptiveMtFilesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAdaptiveMtFilesResponseSchema),
})

export const getV3ParentAdaptiveMtSentencesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListAdaptiveMtSentencesResponseSchema),
})

export const getV3ParentDatasetsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListDatasetsResponseSchema),
})

export const postV3ParentDatasetsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(DatasetSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV3ParentExamplesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListExamplesResponseSchema),
})

export const getV3ParentGlossariesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListGlossariesResponseSchema),
})

export const postV3ParentGlossariesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GlossarySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV3ParentGlossaryEntriesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListGlossaryEntriesResponseSchema),
})

export const postV3ParentGlossaryEntriesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GlossaryEntrySchema),
  response: Schema.toStandardSchemaV1(GlossaryEntrySchema),
})

export const getV3ParentModelsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListModelsResponseSchema),
})

export const postV3ParentModelsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ModelSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV3ParentSupportedLanguagesHandler = defineHandler({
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
      displayLanguageCode: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SupportedLanguagesSchema),
})

export const postV3ParentAdaptiveMtTranslateHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AdaptiveMtTranslateRequestSchema),
  response: Schema.toStandardSchemaV1(AdaptiveMtTranslateResponseSchema),
})

export const postV3ParentBatchTranslateDocumentHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BatchTranslateDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV3ParentBatchTranslateTextHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(BatchTranslateTextRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV3ParentDetectLanguageHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(DetectLanguageRequestSchema),
  response: Schema.toStandardSchemaV1(DetectLanguageResponseSchema),
})

export const postV3ParentImportAdaptiveMtFileHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ImportAdaptiveMtFileRequestSchema),
  response: Schema.toStandardSchemaV1(ImportAdaptiveMtFileResponseSchema),
})

export const postV3ParentRomanizeTextHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(RomanizeTextRequestSchema),
  response: Schema.toStandardSchemaV1(RomanizeTextResponseSchema),
})

export const postV3ParentTranslateDocumentHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TranslateDocumentRequestSchema),
  response: Schema.toStandardSchemaV1(TranslateDocumentResponseSchema),
})

export const postV3ParentTranslateTextHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TranslateTextRequestSchema),
  response: Schema.toStandardSchemaV1(TranslateTextResponseSchema),
})
