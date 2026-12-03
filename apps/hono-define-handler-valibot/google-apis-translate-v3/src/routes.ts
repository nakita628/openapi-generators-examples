import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdaptiveMtDatasetSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this dataset was created.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
        ),
      ),
      exampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of examples in the dataset.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset_id}`',
        ),
      ),
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description('The BCP-47 language code of the source language.'),
      ),
      targetLanguageCode: v.pipe(
        v.string(),
        v.description('The BCP-47 language code of the target language.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this dataset was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An Adaptive MT Dataset.'),
)

export type AdaptiveMtDataset = v.InferOutput<typeof AdaptiveMtDatasetSchema>

export const AdaptiveMtFileSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this file was created.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(v.string(), v.description("The file's display name.")),
      entryCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of entries that the file contains.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}`',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this file was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An AdaptiveMtFile.'),
)

export type AdaptiveMtFile = v.InferOutput<typeof AdaptiveMtFileSchema>

export const AdaptiveMtSentenceSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this sentence was created.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}/adaptiveMtSentences/{sentence}`',
        ),
      ),
      sourceSentence: v.pipe(v.string(), v.description('Required. The source sentence.')),
      targetSentence: v.pipe(v.string(), v.description('Required. The target sentence.')),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this sentence was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An AdaptiveMt sentence entry.'),
)

export type AdaptiveMtSentence = v.InferOutput<typeof AdaptiveMtSentenceSchema>

export const AdaptiveMtTranslateRequestSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The content of the input in string format. For now only one sentence per request is supported.',
        ),
      ),
      dataset: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name for the dataset to use for adaptive MT. `projects/{project}/locations/{location-id}/adaptiveMtDatasets/{dataset}`',
        ),
      ),
    }),
  ),
  v.description('The request for sending an AdaptiveMt translation query.'),
)

export type AdaptiveMtTranslateRequest = v.InferOutput<typeof AdaptiveMtTranslateRequestSchema>

export const AdaptiveMtTranslationSchema = v.pipe(
  v.partial(
    v.object({
      translatedText: v.pipe(
        v.string(),
        v.description('Output only. The translated text.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An AdaptiveMt translation.'),
)

export type AdaptiveMtTranslation = v.InferOutput<typeof AdaptiveMtTranslationSchema>

export const AdaptiveMtTranslateResponseSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description("Output only. The translation's language code."),
        v.metadata({ readOnly: true }),
      ),
      translations: v.pipe(
        v.array(AdaptiveMtTranslationSchema),
        v.description('Output only. The translation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An AdaptiveMtTranslate response.'),
)

export type AdaptiveMtTranslateResponse = v.InferOutput<typeof AdaptiveMtTranslateResponseSchema>

export const GcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      inputUri: v.pipe(
        v.string(),
        v.description('Required. Source data URI. For example, `gs://my_bucket/my_object`.'),
      ),
    }),
  ),
  v.description('The Google Cloud Storage location for the input content.'),
)

export type GcsSource = v.InferOutput<typeof GcsSourceSchema>

export const BatchDocumentInputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        GcsSourceSchema,
        v.description(
          'Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.docx`) or a wildcard (for example, `gs://translation-test/*`). File mime type is determined based on extension. Supported mime type includes: - `pdf`, application/pdf - `docx`, application/vnd.openxmlformats-officedocument.wordprocessingml.document - `pptx`, application/vnd.openxmlformats-officedocument.presentationml.presentation - `xlsx`, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet The max file size to support for `.docx`, `.pptx` and `.xlsx` is 100MB. The max file size to support for `.pdf` is 1GB and the max page limit is 1000 pages. The max file size to support for all input documents is 1GB.',
        ),
      ),
    }),
  ),
  v.description('Input configuration for BatchTranslateDocument request.'),
)

export type BatchDocumentInputConfig = v.InferOutput<typeof BatchDocumentInputConfigSchema>

export const GcsDestinationSchema = v.pipe(
  v.partial(
    v.object({
      outputUriPrefix: v.pipe(
        v.string(),
        v.description(
          "Required. The bucket used in 'output_uri_prefix' must exist and there must be no files under 'output_uri_prefix'. 'output_uri_prefix' must end with \"/\" and start with \"gs://\". One 'output_uri_prefix' can only be used by one batch translation job at a time. Otherwise an INVALID_ARGUMENT (400) error is returned.",
        ),
      ),
    }),
  ),
  v.description('The Google Cloud Storage location for the output content.'),
)

export type GcsDestination = v.InferOutput<typeof GcsDestinationSchema>

export const BatchDocumentOutputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsDestination: v.pipe(
        GcsDestinationSchema,
        v.description(
          'Google Cloud Storage destination for output content. For every single input document (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateDocumentRequest). While the input documents are being processed, we write/update an index file `index.csv` under `gcs_destination.output_uri_prefix` (for example, gs://translation_output/index.csv) The index file is generated/updated as new files are being translated. The format is: input_document,target_language_code,translation_output,error_output, glossary_translation_output,glossary_error_output `input_document` is one file we matched using gcs_source.input_uri. `target_language_code` is provided in the request. `translation_output` contains the translations. (details provided below) `error_output` contains the error message during processing of the file. Both translations_file and errors_file could be empty strings if we have no content to output. `glossary_translation_output` and `glossary_error_output` are the translated output/error when we apply glossaries. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The naming format of translation output files follows (for target language code [trg]): `translation_output`: `gs://translation_output/a_b_c_[trg]_translation.[extension]` `glossary_translation_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.[extension]`. The output document will maintain the same file format as the input document. The naming format of error output files follows (for target language code [trg]): `error_output`: `gs://translation_test/a_b_c_[trg]_errors.txt` `glossary_error_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.txt`. The error output is a txt file containing error details.',
        ),
      ),
    }),
  ),
  v.description('Output configuration for BatchTranslateDocument request.'),
)

export type BatchDocumentOutputConfig = v.InferOutput<typeof BatchDocumentOutputConfigSchema>

export const TranslateTextGlossaryConfigSchema = v.pipe(
  v.partial(
    v.object({
      glossary: v.pipe(
        v.string(),
        v.description(
          'Required. The `glossary` to be applied for this translation. The format depends on the glossary: - User-provided custom glossary: `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`',
        ),
      ),
      ignoreCase: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates match is case insensitive. The default value is `false` if missing.',
        ),
      ),
    }),
  ),
  v.description(
    'Configures which glossary is used for a specific target language and defines options for applying that glossary.',
  ),
)

export type TranslateTextGlossaryConfig = v.InferOutput<typeof TranslateTextGlossaryConfigSchema>

export const BatchTranslateDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({
      customizedAttribution: v.pipe(
        v.string(),
        v.description(
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
        ),
      ),
      enableRotationCorrection: v.pipe(
        v.boolean(),
        v.description('Optional. If true, enable auto rotation correction in DVS.'),
      ),
      enableShadowRemovalNativePdf: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
        ),
      ),
      formatConversions: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The file format conversion map that is applied to all input files. The map key is the original mime_type. The map value is the target mime_type of translated documents. Supported file format conversion includes: - `application/pdf` to `application/vnd.openxmlformats-officedocument.wordprocessingml.document` If nothing specified, output files will be in the same format as the original file.',
        ),
      ),
      glossaries: v.pipe(
        v.record(v.string(), TranslateTextGlossaryConfigSchema),
        v.description("Optional. Glossaries to be applied. It's keyed by target language code."),
      ),
      inputConfigs: v.pipe(
        v.array(BatchDocumentInputConfigSchema),
        v.description(
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size to translate should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
        ),
      ),
      models: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "Optional. The models to use for translation. Map's key is target language code. Map's value is the model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
        ),
      ),
      outputConfig: v.pipe(
        BatchDocumentOutputConfigSchema,
        v.description(
          "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
        ),
      ),
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
        ),
      ),
      targetLanguageCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The ISO-639 language code to use for translation of the input document. Specify up to 10 language codes here.',
        ),
      ),
    }),
  ),
  v.description('The BatchTranslateDocument request.'),
)

export type BatchTranslateDocumentRequest = v.InferOutput<
  typeof BatchTranslateDocumentRequestSchema
>

export const InputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        GcsSourceSchema,
        v.description(
          "Required. Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.tsv`) or a wildcard (for example, `gs://translation-test/*`). If a file extension is `.tsv`, it can contain either one or two columns. The first column (optional) is the id of the text request. If the first column is missing, we use the row number (0-based) from the input file as the ID in the output file. The second column is the actual text to be translated. We recommend each row be <= 10K Unicode codepoints, otherwise an error might be returned. Note that the input tsv must be RFC 4180 compliant. You could use https://github.com/Clever/csvlint to check potential formatting errors in your tsv file. csvlint --delimiter='\\t' your_input_file.tsv The other supported file extensions are `.txt` or `.html`, which is treated as a single large chunk of text.",
        ),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'Optional. Can be "text/plain" or "text/html". For `.tsv`, "text/html" is used if mime_type is missing. For `.html`, this field must be "text/html" or empty. For `.txt`, this field must be "text/plain" or empty.',
        ),
      ),
    }),
  ),
  v.description('Input configuration for BatchTranslateText request.'),
)

export type InputConfig = v.InferOutput<typeof InputConfigSchema>

export const OutputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsDestination: v.pipe(
        GcsDestinationSchema,
        v.description(
          "Google Cloud Storage destination for output content. For every single input file (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateTextRequest). Output files (tsv) generated are compliant with RFC 4180 except that record delimiters are '\\n' instead of '\\r\\n'. We don't provide any way to change record delimiters. While the input files are being processed, we write/update an index file 'index.csv' under 'output_uri_prefix' (for example, gs://translation-test/index.csv) The index file is generated/updated as new files are being translated. The format is: input_file,target_language_code,translations_file,errors_file, glossary_translations_file,glossary_errors_file input_file is one file we matched using gcs_source.input_uri. target_language_code is provided in the request. translations_file contains the translations. (details provided below) errors_file contains the errors during processing of the file. (details below). Both translations_file and errors_file could be empty strings if we have no content to output. glossary_translations_file and glossary_errors_file are always empty strings if the input_file is tsv. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The format of translations_file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_translations.[extension]` If the input file extension is tsv, the output has the following columns: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: translation without applying a glossary. Empty string if there is an error. Column 4 (only present if a glossary is provided in the request): translation after applying the glossary. Empty string if there is an error applying the glossary. Could be same string as column 3 if there is no glossary applied. If input file extension is a txt or html, the translation is directly written to the output file. If glossary is requested, a separate glossary_translations_file has format of `gs://translation_test/a_b_c_'trg'_glossary_translations.[extension]` The format of errors file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_errors.[extension]` If the input file extension is tsv, errors_file contains the following: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: Error detail for the translation. Could be empty. Column 4 (only present if a glossary is provided in the request): Error when applying the glossary. If the input file extension is txt or html, glossary_error_file will be generated that contains error details. glossary_error_file has format of `gs://translation_test/a_b_c_'trg'_glossary_errors.[extension]`",
        ),
      ),
    }),
  ),
  v.description('Output configuration for BatchTranslateText request.'),
)

export type OutputConfig = v.InferOutput<typeof OutputConfigSchema>

export const BatchTranslateTextRequestSchema = v.pipe(
  v.partial(
    v.object({
      glossaries: v.pipe(
        v.record(v.string(), TranslateTextGlossaryConfigSchema),
        v.description(
          "Optional. Glossaries to be applied for translation. It's keyed by target language code.",
        ),
      ),
      inputConfigs: v.pipe(
        v.array(InputConfigSchema),
        v.description(
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
        ),
      ),
      models: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          "Optional. The models to use for translation. Map's key is target language code. Map's value is model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
        ),
      ),
      outputConfig: v.pipe(
        OutputConfigSchema,
        v.description(
          "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
        ),
      ),
      sourceLanguageCode: v.pipe(v.string(), v.description('Required. Source language code.')),
      targetLanguageCodes: v.pipe(
        v.array(v.string()),
        v.description('Required. Specify up to 10 language codes here.'),
      ),
    }),
  ),
  v.description('The batch translation request.'),
)

export type BatchTranslateTextRequest = v.InferOutput<typeof BatchTranslateTextRequestSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const DatasetSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this dataset was created.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
        ),
      ),
      exampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of examples in the dataset.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
        ),
      ),
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description('The BCP-47 language code of the source language.'),
      ),
      targetLanguageCode: v.pipe(
        v.string(),
        v.description('The BCP-47 language code of the target language.'),
      ),
      testExampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of test examples (sentence pairs).'),
        v.metadata({ readOnly: true }),
      ),
      trainExampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of training examples (sentence pairs).'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this dataset was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      validateExampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of validation examples (sentence pairs).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A dataset that hosts the examples (sentence pairs) used for translation models.'),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const GcsInputSourceSchema = v.pipe(
  v.partial(
    v.object({
      inputUri: v.pipe(
        v.string(),
        v.description('Required. Source data URI. For example, `gs://my_bucket/my_object`.'),
      ),
    }),
  ),
  v.description('The Google Cloud Storage location for the input content.'),
)

export type GcsInputSource = v.InferOutput<typeof GcsInputSourceSchema>

export const InputFileSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(GcsInputSourceSchema, v.description('Google Cloud Storage file source.')),
      usage: v.pipe(
        v.string(),
        v.description(
          'Optional. Usage of the file contents. Options are TRAIN|VALIDATION|TEST, or UNASSIGNED (by default) for auto split.',
        ),
      ),
    }),
  ),
  v.description('An input file.'),
)

export type InputFile = v.InferOutput<typeof InputFileSchema>

export const DatasetInputConfigSchema = v.pipe(
  v.partial(
    v.object({
      inputFiles: v.pipe(
        v.array(InputFileSchema),
        v.description('Files containing the sentence pairs to be imported to the dataset.'),
      ),
    }),
  ),
  v.description('Input configuration for datasets.'),
)

export type DatasetInputConfig = v.InferOutput<typeof DatasetInputConfigSchema>

export const GcsOutputDestinationSchema = v.pipe(
  v.partial(
    v.object({
      outputUriPrefix: v.pipe(
        v.string(),
        v.description(
          "Required. Google Cloud Storage URI to output directory. For example, `gs://bucket/directory`. The requesting user must have write permission to the bucket. The directory will be created if it doesn't exist.",
        ),
      ),
    }),
  ),
  v.description('The Google Cloud Storage location for the output content.'),
)

export type GcsOutputDestination = v.InferOutput<typeof GcsOutputDestinationSchema>

export const DatasetOutputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsDestination: v.pipe(
        GcsOutputDestinationSchema,
        v.description('Google Cloud Storage destination to write the output.'),
      ),
    }),
  ),
  v.description('Output configuration for datasets.'),
)

export type DatasetOutputConfig = v.InferOutput<typeof DatasetOutputConfigSchema>

export const DetectLanguageRequestSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('The content of the input stored as a string.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
        ),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
        ),
      ),
      model: v.pipe(
        v.string(),
        v.description(
          'Optional. The language detection model to be used. Format: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/{model-id}` Only one language detection model is currently supported: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/default`. If not specified, the default model is used.',
        ),
      ),
    }),
  ),
  v.description('The request message for language detection.'),
)

export type DetectLanguageRequest = v.InferOutput<typeof DetectLanguageRequestSchema>

export const DetectedLanguageSchema = v.pipe(
  v.partial(
    v.object({
      confidence: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The confidence of the detection result for this language.'),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The ISO-639 language code of the source content in the request, detected automatically.',
        ),
      ),
    }),
  ),
  v.description('The response message for language detection.'),
)

export type DetectedLanguage = v.InferOutput<typeof DetectedLanguageSchema>

export const DetectLanguageResponseSchema = v.pipe(
  v.partial(
    v.object({
      languages: v.pipe(
        v.array(DetectedLanguageSchema),
        v.description(
          'The most probable language detected by the Translation API. For each request, the Translation API will always return only one result.',
        ),
      ),
    }),
  ),
  v.description('The response message for language detection.'),
)

export type DetectLanguageResponse = v.InferOutput<typeof DetectLanguageResponseSchema>

export const DocumentInputConfigSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description("Document's content represented as a stream of bytes."),
      ),
      gcsSource: v.pipe(
        GcsSourceSchema,
        v.description(
          'Google Cloud Storage location. This must be a single file. For example: gs://example_bucket/example_file.pdf',
        ),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          "Specifies the input document's mime_type. If not specified it will be determined using the file extension for gcs_source provided files. For a file provided through bytes content the mime_type must be provided. Currently supported mime types are: - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ),
      ),
    }),
  ),
  v.description('A document translation request input config.'),
)

export type DocumentInputConfig = v.InferOutput<typeof DocumentInputConfigSchema>

export const DocumentOutputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsDestination: v.pipe(
        GcsDestinationSchema,
        v.description(
          "Optional. Google Cloud Storage destination for the translation output, e.g., `gs://my_bucket/my_directory/`. The destination directory provided does not have to be empty, but the bucket must exist. If a file with the same name as the output file already exists in the destination an error will be returned. For a DocumentInputConfig.contents provided document, the output file will have the name \"output_[trg]_translations.[ext]\", where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. For a DocumentInputConfig.gcs_uri provided document, the output file will have a name according to its URI. For example: an input file with URI: `gs://a/b/c.[extension]` stored in a gcs_destination bucket with name \"my_bucket\" will have an output URI: `gs://my_bucket/a_b_c_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If the document was directly provided through the request, then the output document will have the format: `gs://my_bucket/translated_document_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If a glossary was provided, then the output URI for the glossary translation will be equal to the default output URI but have `glossary_translations` instead of `translations`. For the previous example, its glossary URI would be: `gs://my_bucket/a_b_c_[trg]_glossary_translations.[ext]`. Thus the max number of output files will be 2 (Translated document, Glossary translated document). Callers should expect no partial outputs. If there is any error during document translation, no output will be stored in the Cloud Storage bucket.",
        ),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          "Optional. Specifies the translated document's mime_type. If not specified, the translated file's mime type will be the same as the input file's mime type. Currently only support the output mime type to be the same as input mime type. - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ),
      ),
    }),
  ),
  v.description('A document translation request output config.'),
)

export type DocumentOutputConfig = v.InferOutput<typeof DocumentOutputConfigSchema>

export const DocumentTranslationSchema = v.pipe(
  v.partial(
    v.object({
      byteStreamOutputs: v.pipe(
        v.array(v.string()),
        v.description(
          'The array of translated documents. It is expected to be size 1 for now. We may produce multiple translated documents in the future for other type of file formats.',
        ),
      ),
      detectedLanguageCode: v.pipe(
        v.string(),
        v.description(
          'The detected language for the input document. If the user did not provide the source language for the input document, this field will have the language code automatically detected. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
        ),
      ),
      mimeType: v.pipe(v.string(), v.description("The translated document's mime type.")),
    }),
  ),
  v.description('A translated document message.'),
)

export type DocumentTranslation = v.InferOutput<typeof DocumentTranslationSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ExampleSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. The resource name of the example, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}/examples/{example_id}'",
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceText: v.pipe(v.string(), v.description('Sentence in source language.')),
      targetText: v.pipe(v.string(), v.description('Sentence in target language.')),
      usage: v.pipe(
        v.string(),
        v.description(
          'Output only. Usage of the sentence pair. Options are TRAIN|VALIDATION|TEST.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A sentence pair.'),
)

export type Example = v.InferOutput<typeof ExampleSchema>

export const ExportDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      outputConfig: v.pipe(
        DatasetOutputConfigSchema,
        v.description('Required. The config for the output content.'),
      ),
    }),
  ),
  v.description('Request message for ExportData.'),
)

export type ExportDataRequest = v.InferOutput<typeof ExportDataRequestSchema>

export const FileInputSourceSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description("Required. The file's byte contents.")),
      displayName: v.pipe(v.string(), v.description("Required. The file's display name.")),
      mimeType: v.pipe(v.string(), v.description("Required. The file's mime type.")),
    }),
  ),
  v.description('An inlined file.'),
)

export type FileInputSource = v.InferOutput<typeof FileInputSourceSchema>

export const GlossaryInputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        GcsSourceSchema,
        v.description(
          'Required. Google Cloud Storage location of glossary data. File format is determined based on the filename extension. API returns [google.rpc.Code.INVALID_ARGUMENT] for unsupported URI-s and file formats. Wildcards are not allowed. This must be a single file in one of the following formats: For unidirectional glossaries: - TSV/CSV (`.tsv`/`.csv`): Two column file, tab- or comma-separated. The first column is source text. The second column is target text. No headers in this file. The first row contains data and not column names. - TMX (`.tmx`): TMX file with parallel data defining source/target term pairs. For equivalent term sets glossaries: - CSV (`.csv`): Multi-column CSV file defining equivalent glossary terms in multiple languages. See documentation for more information - [glossaries](https://cloud.google.com/translate/docs/advanced/glossary).',
        ),
      ),
    }),
  ),
  v.description('Input configuration for glossaries.'),
)

export type GlossaryInputConfig = v.InferOutput<typeof GlossaryInputConfigSchema>

export const LanguageCodesSetSchema = v.pipe(
  v.partial(
    v.object({
      languageCodes: v.pipe(
        v.array(v.string()),
        v.description(
          'The ISO-639 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
        ),
      ),
    }),
  ),
  v.description('Used with equivalent term set glossaries.'),
)

export type LanguageCodesSet = v.InferOutput<typeof LanguageCodesSetSchema>

export const LanguageCodePairSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The ISO-639 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
        ),
      ),
      targetLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The ISO-639 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
        ),
      ),
    }),
  ),
  v.description('Used with unidirectional glossaries.'),
)

export type LanguageCodePair = v.InferOutput<typeof LanguageCodePairSchema>

export const GlossarySchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(v.string(), v.description('Optional. The display name of the glossary.')),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. When the glossary creation was finished.'),
        v.metadata({ readOnly: true }),
      ),
      entryCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The number of entries defined in the glossary.'),
        v.metadata({ readOnly: true }),
      ),
      inputConfig: v.pipe(
        GlossaryInputConfigSchema,
        v.description(
          'Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints.',
        ),
      ),
      languageCodesSet: v.pipe(
        LanguageCodesSetSchema,
        v.description('Used with equivalent term set glossaries.'),
      ),
      languagePair: v.pipe(
        LanguageCodePairSchema,
        v.description('Used with unidirectional glossaries.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the glossary. Glossary names have the form `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`.',
        ),
      ),
      submitTime: v.pipe(
        v.string(),
        v.description('Output only. When CreateGlossary was called.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents a glossary built from user-provided data.'),
)

export type Glossary = v.InferOutput<typeof GlossarySchema>

export const GlossaryTermSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(v.string(), v.description('The language for this glossary term.')),
      text: v.pipe(v.string(), v.description('The text for the glossary term.')),
    }),
  ),
  v.description('Represents a single glossary term'),
)

export type GlossaryTerm = v.InferOutput<typeof GlossaryTermSchema>

export const GlossaryTermsPairSchema = v.pipe(
  v.partial(
    v.object({
      sourceTerm: v.pipe(
        GlossaryTermSchema,
        v.description('The source term is the term that will get match in the text,'),
      ),
      targetTerm: v.pipe(
        GlossaryTermSchema,
        v.description('The term that will replace the match source term.'),
      ),
    }),
  ),
  v.description('Represents a single entry for an unidirectional glossary.'),
)

export type GlossaryTermsPair = v.InferOutput<typeof GlossaryTermsPairSchema>

export const GlossaryTermsSetSchema = v.pipe(
  v.partial(
    v.object({
      terms: v.pipe(
        v.array(GlossaryTermSchema),
        v.description(
          'Each term in the set represents a term that can be replaced by the other terms.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a single entry for an equivalent term set glossary. This is used for equivalent term sets where each term can be replaced by the other terms in the set.',
  ),
)

export type GlossaryTermsSet = v.InferOutput<typeof GlossaryTermsSetSchema>

export const GlossaryEntrySchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Describes the glossary entry.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the entry. Format: "projects/*/locations/*/glossaries/*/glossaryEntries/*"',
        ),
      ),
      termsPair: v.pipe(
        GlossaryTermsPairSchema,
        v.description('Used for an unidirectional glossary.'),
      ),
      termsSet: v.pipe(
        GlossaryTermsSetSchema,
        v.description('Used for an equivalent term sets glossary.'),
      ),
    }),
  ),
  v.description('Represents a single entry in a glossary.'),
)

export type GlossaryEntry = v.InferOutput<typeof GlossaryEntrySchema>

export const ImportAdaptiveMtFileRequestSchema = v.pipe(
  v.partial(
    v.object({
      fileInputSource: v.pipe(FileInputSourceSchema, v.description('Inline file source.')),
      gcsInputSource: v.pipe(
        GcsInputSourceSchema,
        v.description('Google Cloud Storage file source.'),
      ),
    }),
  ),
  v.description('The request for importing an AdaptiveMt file along with its sentences.'),
)

export type ImportAdaptiveMtFileRequest = v.InferOutput<typeof ImportAdaptiveMtFileRequestSchema>

export const ImportAdaptiveMtFileResponseSchema = v.pipe(
  v.partial(
    v.object({
      adaptiveMtFile: v.pipe(
        AdaptiveMtFileSchema,
        v.description('Output only. The Adaptive MT file that was imported.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The response for importing an AdaptiveMtFile'),
)

export type ImportAdaptiveMtFileResponse = v.InferOutput<typeof ImportAdaptiveMtFileResponseSchema>

export const ImportDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      inputConfig: v.pipe(
        DatasetInputConfigSchema,
        v.description('Required. The config for the input content.'),
      ),
    }),
  ),
  v.description('Request message for ImportData.'),
)

export type ImportDataRequest = v.InferOutput<typeof ImportDataRequestSchema>

export const ListAdaptiveMtDatasetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      adaptiveMtDatasets: v.pipe(
        v.array(AdaptiveMtDatasetSchema),
        v.description('Output only. A list of Adaptive MT datasets.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. A token to retrieve a page of results. Pass this value in the [ListAdaptiveMtDatasetsRequest.page_token] field in the subsequent call to `ListAdaptiveMtDatasets` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('A list of AdaptiveMtDatasets.'),
)

export type ListAdaptiveMtDatasetsResponse = v.InferOutput<
  typeof ListAdaptiveMtDatasetsResponseSchema
>

export const ListAdaptiveMtFilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      adaptiveMtFiles: v.pipe(
        v.array(AdaptiveMtFileSchema),
        v.description('Output only. The Adaptive MT files.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. A token to retrieve a page of results. Pass this value in the ListAdaptiveMtFilesRequest.page_token field in the subsequent call to `ListAdaptiveMtFiles` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('The response for listing all AdaptiveMt files under a given dataset.'),
)

export type ListAdaptiveMtFilesResponse = v.InferOutput<typeof ListAdaptiveMtFilesResponseSchema>

export const ListAdaptiveMtSentencesResponseSchema = v.pipe(
  v.partial(
    v.object({
      adaptiveMtSentences: v.pipe(
        v.array(AdaptiveMtSentenceSchema),
        v.description('Output only. The list of AdaptiveMtSentences.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(v.string(), v.description('Optional. ')),
    }),
  ),
  v.description('List AdaptiveMt sentences response.'),
)

export type ListAdaptiveMtSentencesResponse = v.InferOutput<
  typeof ListAdaptiveMtSentencesResponseSchema
>

export const ListDatasetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datasets: v.pipe(v.array(DatasetSchema), v.description('The datasets read.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListDatasetsRequest to obtain the corresponding page.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListDatasets.'),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const ListExamplesResponseSchema = v.pipe(
  v.partial(
    v.object({
      examples: v.pipe(v.array(ExampleSchema), v.description('The sentence pairs.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListExamplesRequest to obtain the corresponding page.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListExamples.'),
)

export type ListExamplesResponse = v.InferOutput<typeof ListExamplesResponseSchema>

export const ListGlossariesResponseSchema = v.pipe(
  v.partial(
    v.object({
      glossaries: v.pipe(
        v.array(GlossarySchema),
        v.description('The list of glossaries for a project.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve a page of results. Pass this value in the [ListGlossariesRequest.page_token] field in the subsequent call to `ListGlossaries` method to retrieve the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListGlossaries.'),
)

export type ListGlossariesResponse = v.InferOutput<typeof ListGlossariesResponseSchema>

export const ListGlossaryEntriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      glossaryEntries: v.pipe(
        v.array(GlossaryEntrySchema),
        v.description('Optional. The Glossary Entries'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. A token to retrieve a page of results. Pass this value in the [ListGLossaryEntriesRequest.page_token] field in the subsequent calls.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListGlossaryEntries'),
)

export type ListGlossaryEntriesResponse = v.InferOutput<typeof ListGlossaryEntriesResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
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
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents a Google Cloud location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const ModelSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp when the model resource was created, which is also when the training started.',
        ),
        v.metadata({ readOnly: true }),
      ),
      dataset: v.pipe(
        v.string(),
        v.description(
          'The dataset from which the model is trained, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the model, in form of `projects/{project-number-or-id}/locations/{location_id}/models/{model_id}`',
        ),
      ),
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description('Output only. The BCP-47 language code of the source language.'),
        v.metadata({ readOnly: true }),
      ),
      targetLanguageCode: v.pipe(
        v.string(),
        v.description('Output only. The BCP-47 language code of the target language.'),
        v.metadata({ readOnly: true }),
      ),
      testExampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of examples (sentence pairs) used to test the model.'),
        v.metadata({ readOnly: true }),
      ),
      trainExampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of examples (sentence pairs) used to train the model.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp when this model was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      validateExampleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. Number of examples (sentence pairs) used to validate the model.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A trained translation model.'),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const ListModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      models: v.pipe(v.array(ModelSchema), v.description('The models read.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListModelsRequest to obtain the corresponding page.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListModels.'),
)

export type ListModelsResponse = v.InferOutput<typeof ListModelsResponseSchema>

export const StatusSchema = v.pipe(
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

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const RomanizationSchema = v.pipe(
  v.partial(
    v.object({
      detectedLanguageCode: v.pipe(
        v.string(),
        v.description(
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
        ),
      ),
      romanizedText: v.pipe(
        v.string(),
        v.description(
          'Romanized text. If an error occurs during romanization, this field might be excluded from the response.',
        ),
      ),
    }),
  ),
  v.description('A single romanization response.'),
)

export type Romanization = v.InferOutput<typeof RomanizationSchema>

export const RomanizeTextRequestSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.pipe(
        v.array(v.string()),
        v.description('Required. The content of the input in string format.'),
      ),
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The ISO-639 language code of the input text if known, for example, "hi" or "zh". If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language for each content in the response.',
        ),
      ),
    }),
  ),
  v.description('The request message for synchronous romanization.'),
)

export type RomanizeTextRequest = v.InferOutput<typeof RomanizeTextRequestSchema>

export const RomanizeTextResponseSchema = v.pipe(
  v.partial(
    v.object({
      romanizations: v.pipe(
        v.array(RomanizationSchema),
        v.description('Text romanization responses. This field has the same length as `contents`.'),
      ),
    }),
  ),
  v.description('The response message for synchronous romanization.'),
)

export type RomanizeTextResponse = v.InferOutput<typeof RomanizeTextResponseSchema>

export const SupportedLanguageSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Human-readable name of the language localized in the display language specified in the request.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, ISO-639 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN').",
        ),
      ),
      supportSource: v.pipe(v.boolean(), v.description('Can be used as a source language.')),
      supportTarget: v.pipe(v.boolean(), v.description('Can be used as a target language.')),
    }),
  ),
  v.description(
    'A single supported language response corresponds to information related to one supported language.',
  ),
)

export type SupportedLanguage = v.InferOutput<typeof SupportedLanguageSchema>

export const SupportedLanguagesSchema = v.pipe(
  v.partial(
    v.object({
      languages: v.pipe(
        v.array(SupportedLanguageSchema),
        v.description(
          'A list of supported language responses. This list contains an entry for each language the Translation API supports.',
        ),
      ),
    }),
  ),
  v.description('The response message for discovering supported languages.'),
)

export type SupportedLanguages = v.InferOutput<typeof SupportedLanguagesSchema>

export const TranslateDocumentRequestSchema = v.pipe(
  v.partial(
    v.object({
      customizedAttribution: v.pipe(
        v.string(),
        v.description(
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
        ),
      ),
      documentInputConfig: v.pipe(
        DocumentInputConfigSchema,
        v.description('Required. Input configurations.'),
      ),
      documentOutputConfig: v.pipe(
        DocumentOutputConfigSchema,
        v.description(
          "Optional. Output configurations. Defines if the output file should be stored within Cloud Storage as well as the desired output format. If not provided the translated file will only be returned through a byte-stream and its output mime type will be the same as the input file's mime type.",
        ),
      ),
      enableRotationCorrection: v.pipe(
        v.boolean(),
        v.description('Optional. If true, enable auto rotation correction in DVS.'),
      ),
      enableShadowRemovalNativePdf: v.pipe(
        v.boolean(),
        v.description(
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
        ),
      ),
      glossaryConfig: v.pipe(
        TranslateTextGlossaryConfigSchema,
        v.description(
          'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
        ),
      ),
      isTranslateNativePdfOnly: v.pipe(
        v.boolean(),
        v.description(
          'Optional. is_translate_native_pdf_only field for external customers. If true, the page limit of online native pdf translation is 300 and only native pdf pages will be translated.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
        ),
      ),
      model: v.pipe(
        v.string(),
        v.description(
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If not provided, the default Google model (NMT) will be used for translation.',
        ),
      ),
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
        ),
      ),
      targetLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The ISO-639 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
        ),
      ),
    }),
  ),
  v.description('A document translation request.'),
)

export type TranslateDocumentRequest = v.InferOutput<typeof TranslateDocumentRequestSchema>

export const TranslateDocumentResponseSchema = v.pipe(
  v.partial(
    v.object({
      documentTranslation: v.pipe(DocumentTranslationSchema, v.description('Translated document.')),
      glossaryConfig: v.pipe(
        TranslateTextGlossaryConfigSchema,
        v.description('The `glossary_config` used for this translation.'),
      ),
      glossaryDocumentTranslation: v.pipe(
        DocumentTranslationSchema,
        v.description(
          "The document's translation output if a glossary is provided in the request. This can be the same as [TranslateDocumentResponse.document_translation] if no glossary terms apply.",
        ),
      ),
      model: v.pipe(
        v.string(),
        v.description(
          "Only present when 'model' is present in the request. 'model' is normalized to have a project number. For example: If the 'model' field in TranslateDocumentRequest is: `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.",
        ),
      ),
    }),
  ),
  v.description('A translated document response message.'),
)

export type TranslateDocumentResponse = v.InferOutput<typeof TranslateDocumentResponseSchema>

export const TransliterationConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableTransliteration: v.pipe(
        v.boolean(),
        v.description(
          'If true, source text in romanized form can be translated to the target language.',
        ),
      ),
    }),
  ),
  v.description('Configures transliteration feature on top of translation.'),
)

export type TransliterationConfig = v.InferOutput<typeof TransliterationConfigSchema>

export const TranslateTextRequestSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
        ),
      ),
      glossaryConfig: v.pipe(
        TranslateTextGlossaryConfigSchema,
        v.description(
          'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
        ),
      ),
      mimeType: v.pipe(
        v.string(),
        v.description(
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
        ),
      ),
      model: v.pipe(
        v.string(),
        v.description(
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, For global (non-regionalized) requests, use `location-id` `global`. For example, `projects/{project-number-or-id}/locations/global/models/general/nmt`. If not provided, the default Google model (NMT) will be used',
        ),
      ),
      sourceLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The ISO-639 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
        ),
      ),
      targetLanguageCode: v.pipe(
        v.string(),
        v.description(
          'Required. The ISO-639 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
        ),
      ),
      transliterationConfig: v.pipe(
        TransliterationConfigSchema,
        v.description('Optional. Transliteration to be applied.'),
      ),
    }),
  ),
  v.description('The request message for synchronous translation.'),
)

export type TranslateTextRequest = v.InferOutput<typeof TranslateTextRequestSchema>

export const TranslationSchema = v.pipe(
  v.partial(
    v.object({
      detectedLanguageCode: v.pipe(
        v.string(),
        v.description(
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
        ),
      ),
      glossaryConfig: v.pipe(
        TranslateTextGlossaryConfigSchema,
        v.description('The `glossary_config` used for this translation.'),
      ),
      model: v.pipe(
        v.string(),
        v.description(
          'Only present when `model` is present in the request. `model` here is normalized to have project number. For example: If the `model` requested in TranslationTextRequest is `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.',
        ),
      ),
      translatedText: v.pipe(
        v.string(),
        v.description(
          'Text translated into the target language. If an error occurs during translation, this field might be excluded from the response.',
        ),
      ),
    }),
  ),
  v.description('A single translation response.'),
)

export type Translation = v.InferOutput<typeof TranslationSchema>

export const TranslateTextResponseSchema = v.partial(
  v.object({
    glossaryTranslations: v.pipe(
      v.array(TranslationSchema),
      v.description(
        'Text translation responses if a glossary is provided in the request. This can be the same as `translations` if no terms apply. This field has the same length as `contents`.',
      ),
    ),
    translations: v.pipe(
      v.array(TranslationSchema),
      v.description(
        'Text translation responses with no glossary applied. This field has the same length as `contents`.',
      ),
    ),
  }),
)

export type TranslateTextResponse = v.InferOutput<typeof TranslateTextResponseSchema>

export const WaitOperationRequestSchema = v.pipe(
  v.partial(
    v.object({
      timeout: v.pipe(
        v.string(),
        v.description(
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
        ),
      ),
    }),
  ),
  v.description('The request message for Operations.WaitOperation.'),
)

export type WaitOperationRequest = v.InferOutput<typeof WaitOperationRequestSchema>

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
  param: v.object({ dataset: v.string() }),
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
  json: ExportDataRequestSchema,
  response: OperationSchema,
})

export const postV3DatasetImportDataHandler = defineHandler({
  param: v.object({ dataset: v.string() }),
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
  json: ImportDataRequestSchema,
  response: OperationSchema,
})

export const getV3NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV3NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const patchV3NameHandler = defineHandler({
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
      updateMask: v.string(),
    }),
  ),
  json: GlossaryEntrySchema,
  response: GlossaryEntrySchema,
})

export const getV3NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
})

export const getV3NameOperationsHandler = defineHandler({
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
  response: ListOperationsResponseSchema,
})

export const postV3NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV3NameWaitHandler = defineHandler({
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
  json: WaitOperationRequestSchema,
  response: OperationSchema,
})

export const getV3ParentAdaptiveMtDatasetsHandler = defineHandler({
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
  response: ListAdaptiveMtDatasetsResponseSchema,
})

export const postV3ParentAdaptiveMtDatasetsHandler = defineHandler({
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
  json: AdaptiveMtDatasetSchema,
  response: AdaptiveMtDatasetSchema,
})

export const getV3ParentAdaptiveMtFilesHandler = defineHandler({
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
  response: ListAdaptiveMtFilesResponseSchema,
})

export const getV3ParentAdaptiveMtSentencesHandler = defineHandler({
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
  response: ListAdaptiveMtSentencesResponseSchema,
})

export const getV3ParentDatasetsHandler = defineHandler({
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
  response: ListDatasetsResponseSchema,
})

export const postV3ParentDatasetsHandler = defineHandler({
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
  json: DatasetSchema,
  response: OperationSchema,
})

export const getV3ParentExamplesHandler = defineHandler({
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
  response: ListExamplesResponseSchema,
})

export const getV3ParentGlossariesHandler = defineHandler({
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
  response: ListGlossariesResponseSchema,
})

export const postV3ParentGlossariesHandler = defineHandler({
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
  json: GlossarySchema,
  response: OperationSchema,
})

export const getV3ParentGlossaryEntriesHandler = defineHandler({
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
  response: ListGlossaryEntriesResponseSchema,
})

export const postV3ParentGlossaryEntriesHandler = defineHandler({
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
  json: GlossaryEntrySchema,
  response: GlossaryEntrySchema,
})

export const getV3ParentModelsHandler = defineHandler({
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
  response: ListModelsResponseSchema,
})

export const postV3ParentModelsHandler = defineHandler({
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
  json: ModelSchema,
  response: OperationSchema,
})

export const getV3ParentSupportedLanguagesHandler = defineHandler({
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
      displayLanguageCode: v.string(),
      model: v.string(),
    }),
  ),
  response: SupportedLanguagesSchema,
})

export const postV3ParentAdaptiveMtTranslateHandler = defineHandler({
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
  json: AdaptiveMtTranslateRequestSchema,
  response: AdaptiveMtTranslateResponseSchema,
})

export const postV3ParentBatchTranslateDocumentHandler = defineHandler({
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
  json: BatchTranslateDocumentRequestSchema,
  response: OperationSchema,
})

export const postV3ParentBatchTranslateTextHandler = defineHandler({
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
  json: BatchTranslateTextRequestSchema,
  response: OperationSchema,
})

export const postV3ParentDetectLanguageHandler = defineHandler({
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
  json: DetectLanguageRequestSchema,
  response: DetectLanguageResponseSchema,
})

export const postV3ParentImportAdaptiveMtFileHandler = defineHandler({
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
  json: ImportAdaptiveMtFileRequestSchema,
  response: ImportAdaptiveMtFileResponseSchema,
})

export const postV3ParentRomanizeTextHandler = defineHandler({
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
  json: RomanizeTextRequestSchema,
  response: RomanizeTextResponseSchema,
})

export const postV3ParentTranslateDocumentHandler = defineHandler({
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
  json: TranslateDocumentRequestSchema,
  response: TranslateDocumentResponseSchema,
})

export const postV3ParentTranslateTextHandler = defineHandler({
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
  json: TranslateTextRequestSchema,
  response: TranslateTextResponseSchema,
})
