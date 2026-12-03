import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdaptiveMtDatasetSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this dataset was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      })
      .exactOptional(),
    exampleCount: z
      .int32()
      .meta({ description: 'The number of examples in the dataset.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset_id}`',
      })
      .exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({ description: 'The BCP-47 language code of the source language.' })
      .exactOptional(),
    targetLanguageCode: z
      .string()
      .meta({ description: 'The BCP-47 language code of the target language.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this dataset was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An Adaptive MT Dataset.' })

export type AdaptiveMtDataset = z.infer<typeof AdaptiveMtDatasetSchema>

export const AdaptiveMtFileSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when this file was created.', readOnly: true })
      .exactOptional(),
    displayName: z.string().meta({ description: "The file's display name." }).exactOptional(),
    entryCount: z
      .int32()
      .meta({ description: 'The number of entries that the file contains.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}`',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this file was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An AdaptiveMtFile.' })

export type AdaptiveMtFile = z.infer<typeof AdaptiveMtFileSchema>

export const AdaptiveMtSentenceSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this sentence was created.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the file, in form of `projects/{project-number-or-id}/locations/{location_id}/adaptiveMtDatasets/{dataset}/adaptiveMtFiles/{file}/adaptiveMtSentences/{sentence}`',
      })
      .exactOptional(),
    sourceSentence: z
      .string()
      .meta({ description: 'Required. The source sentence.' })
      .exactOptional(),
    targetSentence: z
      .string()
      .meta({ description: 'Required. The target sentence.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this sentence was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An AdaptiveMt sentence entry.' })

export type AdaptiveMtSentence = z.infer<typeof AdaptiveMtSentenceSchema>

export const AdaptiveMtTranslateRequestSchema = z
  .object({
    content: z
      .array(z.string())
      .meta({
        description:
          'Required. The content of the input in string format. For now only one sentence per request is supported.',
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description:
          'Required. The resource name for the dataset to use for adaptive MT. `projects/{project}/locations/{location-id}/adaptiveMtDatasets/{dataset}`',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for sending an AdaptiveMt translation query.' })

export type AdaptiveMtTranslateRequest = z.infer<typeof AdaptiveMtTranslateRequestSchema>

export const AdaptiveMtTranslationSchema = z
  .object({
    translatedText: z
      .string()
      .meta({ description: 'Output only. The translated text.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'An AdaptiveMt translation.' })

export type AdaptiveMtTranslation = z.infer<typeof AdaptiveMtTranslationSchema>

export const AdaptiveMtTranslateResponseSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: "Output only. The translation's language code.", readOnly: true })
      .exactOptional(),
    translations: z
      .array(AdaptiveMtTranslationSchema)
      .meta({ description: 'Output only. The translation.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'An AdaptiveMtTranslate response.' })

export type AdaptiveMtTranslateResponse = z.infer<typeof AdaptiveMtTranslateResponseSchema>

export const GcsSourceSchema = z
  .object({
    inputUri: z
      .string()
      .meta({ description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.' })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location for the input content.' })

export type GcsSource = z.infer<typeof GcsSourceSchema>

export const BatchDocumentInputConfigSchema = z
  .object({
    gcsSource: GcsSourceSchema.meta({
      description:
        'Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.docx`) or a wildcard (for example, `gs://translation-test/*`). File mime type is determined based on extension. Supported mime type includes: - `pdf`, application/pdf - `docx`, application/vnd.openxmlformats-officedocument.wordprocessingml.document - `pptx`, application/vnd.openxmlformats-officedocument.presentationml.presentation - `xlsx`, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet The max file size to support for `.docx`, `.pptx` and `.xlsx` is 100MB. The max file size to support for `.pdf` is 1GB and the max page limit is 1000 pages. The max file size to support for all input documents is 1GB.',
    }).exactOptional(),
  })
  .meta({ description: 'Input configuration for BatchTranslateDocument request.' })

export type BatchDocumentInputConfig = z.infer<typeof BatchDocumentInputConfigSchema>

export const GcsDestinationSchema = z
  .object({
    outputUriPrefix: z
      .string()
      .meta({
        description:
          "Required. The bucket used in 'output_uri_prefix' must exist and there must be no files under 'output_uri_prefix'. 'output_uri_prefix' must end with \"/\" and start with \"gs://\". One 'output_uri_prefix' can only be used by one batch translation job at a time. Otherwise an INVALID_ARGUMENT (400) error is returned.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location for the output content.' })

export type GcsDestination = z.infer<typeof GcsDestinationSchema>

export const BatchDocumentOutputConfigSchema = z
  .object({
    gcsDestination: GcsDestinationSchema.meta({
      description:
        'Google Cloud Storage destination for output content. For every single input document (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateDocumentRequest). While the input documents are being processed, we write/update an index file `index.csv` under `gcs_destination.output_uri_prefix` (for example, gs://translation_output/index.csv) The index file is generated/updated as new files are being translated. The format is: input_document,target_language_code,translation_output,error_output, glossary_translation_output,glossary_error_output `input_document` is one file we matched using gcs_source.input_uri. `target_language_code` is provided in the request. `translation_output` contains the translations. (details provided below) `error_output` contains the error message during processing of the file. Both translations_file and errors_file could be empty strings if we have no content to output. `glossary_translation_output` and `glossary_error_output` are the translated output/error when we apply glossaries. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The naming format of translation output files follows (for target language code [trg]): `translation_output`: `gs://translation_output/a_b_c_[trg]_translation.[extension]` `glossary_translation_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.[extension]`. The output document will maintain the same file format as the input document. The naming format of error output files follows (for target language code [trg]): `error_output`: `gs://translation_test/a_b_c_[trg]_errors.txt` `glossary_error_output`: `gs://translation_test/a_b_c_[trg]_glossary_translation.txt`. The error output is a txt file containing error details.',
    }).exactOptional(),
  })
  .meta({ description: 'Output configuration for BatchTranslateDocument request.' })

export type BatchDocumentOutputConfig = z.infer<typeof BatchDocumentOutputConfigSchema>

export const TranslateTextGlossaryConfigSchema = z
  .object({
    glossary: z
      .string()
      .meta({
        description:
          'Required. The `glossary` to be applied for this translation. The format depends on the glossary: - User-provided custom glossary: `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`',
      })
      .exactOptional(),
    ignoreCase: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates match is case insensitive. The default value is `false` if missing.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configures which glossary is used for a specific target language and defines options for applying that glossary.',
  })

export type TranslateTextGlossaryConfig = z.infer<typeof TranslateTextGlossaryConfigSchema>

export const BatchTranslateDocumentRequestSchema = z
  .object({
    customizedAttribution: z
      .string()
      .meta({
        description:
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
      })
      .exactOptional(),
    enableRotationCorrection: z
      .boolean()
      .meta({ description: 'Optional. If true, enable auto rotation correction in DVS.' })
      .exactOptional(),
    enableShadowRemovalNativePdf: z
      .boolean()
      .meta({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      })
      .exactOptional(),
    formatConversions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The file format conversion map that is applied to all input files. The map key is the original mime_type. The map value is the target mime_type of translated documents. Supported file format conversion includes: - `application/pdf` to `application/vnd.openxmlformats-officedocument.wordprocessingml.document` If nothing specified, output files will be in the same format as the original file.',
      })
      .exactOptional(),
    glossaries: z
      .record(z.string(), TranslateTextGlossaryConfigSchema)
      .meta({
        description: "Optional. Glossaries to be applied. It's keyed by target language code.",
      })
      .exactOptional(),
    inputConfigs: z
      .array(BatchDocumentInputConfigSchema)
      .meta({
        description:
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size to translate should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
      })
      .exactOptional(),
    models: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Optional. The models to use for translation. Map's key is target language code. Map's value is the model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
      })
      .exactOptional(),
    outputConfig: BatchDocumentOutputConfigSchema.meta({
      description:
        "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
    }).exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({
        description:
          'Required. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in [Language Support](https://cloud.google.com/translate/docs/languages).',
      })
      .exactOptional(),
    targetLanguageCodes: z
      .array(z.string())
      .meta({
        description:
          'Required. The ISO-639 language code to use for translation of the input document. Specify up to 10 language codes here.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The BatchTranslateDocument request.' })

export type BatchTranslateDocumentRequest = z.infer<typeof BatchTranslateDocumentRequestSchema>

export const InputConfigSchema = z
  .object({
    gcsSource: GcsSourceSchema.meta({
      description:
        "Required. Google Cloud Storage location for the source input. This can be a single file (for example, `gs://translation-test/input.tsv`) or a wildcard (for example, `gs://translation-test/*`). If a file extension is `.tsv`, it can contain either one or two columns. The first column (optional) is the id of the text request. If the first column is missing, we use the row number (0-based) from the input file as the ID in the output file. The second column is the actual text to be translated. We recommend each row be <= 10K Unicode codepoints, otherwise an error might be returned. Note that the input tsv must be RFC 4180 compliant. You could use https://github.com/Clever/csvlint to check potential formatting errors in your tsv file. csvlint --delimiter='\\t' your_input_file.tsv The other supported file extensions are `.txt` or `.html`, which is treated as a single large chunk of text.",
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Optional. Can be "text/plain" or "text/html". For `.tsv`, "text/html" is used if mime_type is missing. For `.html`, this field must be "text/html" or empty. For `.txt`, this field must be "text/plain" or empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Input configuration for BatchTranslateText request.' })

export type InputConfig = z.infer<typeof InputConfigSchema>

export const OutputConfigSchema = z
  .object({
    gcsDestination: GcsDestinationSchema.meta({
      description:
        "Google Cloud Storage destination for output content. For every single input file (for example, gs://a/b/c.[extension]), we generate at most 2 * n output files. (n is the # of target_language_codes in the BatchTranslateTextRequest). Output files (tsv) generated are compliant with RFC 4180 except that record delimiters are '\\n' instead of '\\r\\n'. We don't provide any way to change record delimiters. While the input files are being processed, we write/update an index file 'index.csv' under 'output_uri_prefix' (for example, gs://translation-test/index.csv) The index file is generated/updated as new files are being translated. The format is: input_file,target_language_code,translations_file,errors_file, glossary_translations_file,glossary_errors_file input_file is one file we matched using gcs_source.input_uri. target_language_code is provided in the request. translations_file contains the translations. (details provided below) errors_file contains the errors during processing of the file. (details below). Both translations_file and errors_file could be empty strings if we have no content to output. glossary_translations_file and glossary_errors_file are always empty strings if the input_file is tsv. They could also be empty if we have no content to output. Once a row is present in index.csv, the input/output matching never changes. Callers should also expect all the content in input_file are processed and ready to be consumed (that is, no partial output file is written). Since index.csv will be keeping updated during the process, please make sure there is no custom retention policy applied on the output bucket that may avoid file updating. (https://cloud.google.com/storage/docs/bucket-lock#retention-policy) The format of translations_file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_translations.[extension]` If the input file extension is tsv, the output has the following columns: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: translation without applying a glossary. Empty string if there is an error. Column 4 (only present if a glossary is provided in the request): translation after applying the glossary. Empty string if there is an error applying the glossary. Could be same string as column 3 if there is no glossary applied. If input file extension is a txt or html, the translation is directly written to the output file. If glossary is requested, a separate glossary_translations_file has format of `gs://translation_test/a_b_c_'trg'_glossary_translations.[extension]` The format of errors file (for target language code 'trg') is: `gs://translation_test/a_b_c_'trg'_errors.[extension]` If the input file extension is tsv, errors_file contains the following: Column 1: ID of the request provided in the input, if it's not provided in the input, then the input row number is used (0-based). Column 2: source sentence. Column 3: Error detail for the translation. Could be empty. Column 4 (only present if a glossary is provided in the request): Error when applying the glossary. If the input file extension is txt or html, glossary_error_file will be generated that contains error details. glossary_error_file has format of `gs://translation_test/a_b_c_'trg'_glossary_errors.[extension]`",
    }).exactOptional(),
  })
  .meta({ description: 'Output configuration for BatchTranslateText request.' })

export type OutputConfig = z.infer<typeof OutputConfigSchema>

export const BatchTranslateTextRequestSchema = z
  .object({
    glossaries: z
      .record(z.string(), TranslateTextGlossaryConfigSchema)
      .meta({
        description:
          "Optional. Glossaries to be applied for translation. It's keyed by target language code.",
      })
      .exactOptional(),
    inputConfigs: z
      .array(InputConfigSchema)
      .meta({
        description:
          'Required. Input configurations. The total number of files matched should be <= 100. The total content size should be <= 100M Unicode codepoints. The files must use UTF-8 encoding.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
      })
      .exactOptional(),
    models: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Optional. The models to use for translation. Map's key is target language code. Map's value is model name. Value can be a built-in general model, or an AutoML Translation model. The value format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If the map is empty or a specific model is not requested for a language pair, then default google model (nmt) is used.",
      })
      .exactOptional(),
    outputConfig: OutputConfigSchema.meta({
      description:
        "Required. Output configuration. If 2 input configs match to the same file (that is, same input path), we don't generate output for duplicate inputs.",
    }).exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({ description: 'Required. Source language code.' })
      .exactOptional(),
    targetLanguageCodes: z
      .array(z.string())
      .meta({ description: 'Required. Specify up to 10 language codes here.' })
      .exactOptional(),
  })
  .meta({ description: 'The batch translation request.' })

export type BatchTranslateTextRequest = z.infer<typeof BatchTranslateTextRequestSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const DatasetSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this dataset was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name of the dataset to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      })
      .exactOptional(),
    exampleCount: z
      .int32()
      .meta({ description: 'Output only. The number of examples in the dataset.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the dataset, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
      })
      .exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({ description: 'The BCP-47 language code of the source language.' })
      .exactOptional(),
    targetLanguageCode: z
      .string()
      .meta({ description: 'The BCP-47 language code of the target language.' })
      .exactOptional(),
    testExampleCount: z
      .int32()
      .meta({
        description: 'Output only. Number of test examples (sentence pairs).',
        readOnly: true,
      })
      .exactOptional(),
    trainExampleCount: z
      .int32()
      .meta({
        description: 'Output only. Number of training examples (sentence pairs).',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this dataset was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    validateExampleCount: z
      .int32()
      .meta({
        description: 'Output only. Number of validation examples (sentence pairs).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'A dataset that hosts the examples (sentence pairs) used for translation models.',
  })

export type Dataset = z.infer<typeof DatasetSchema>

export const GcsInputSourceSchema = z
  .object({
    inputUri: z
      .string()
      .meta({ description: 'Required. Source data URI. For example, `gs://my_bucket/my_object`.' })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location for the input content.' })

export type GcsInputSource = z.infer<typeof GcsInputSourceSchema>

export const InputFileSchema = z
  .object({
    gcsSource: GcsInputSourceSchema.meta({
      description: 'Google Cloud Storage file source.',
    }).exactOptional(),
    usage: z
      .string()
      .meta({
        description:
          'Optional. Usage of the file contents. Options are TRAIN|VALIDATION|TEST, or UNASSIGNED (by default) for auto split.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An input file.' })

export type InputFile = z.infer<typeof InputFileSchema>

export const DatasetInputConfigSchema = z
  .object({
    inputFiles: z
      .array(InputFileSchema)
      .meta({ description: 'Files containing the sentence pairs to be imported to the dataset.' })
      .exactOptional(),
  })
  .meta({ description: 'Input configuration for datasets.' })

export type DatasetInputConfig = z.infer<typeof DatasetInputConfigSchema>

export const GcsOutputDestinationSchema = z
  .object({
    outputUriPrefix: z
      .string()
      .meta({
        description:
          "Required. Google Cloud Storage URI to output directory. For example, `gs://bucket/directory`. The requesting user must have write permission to the bucket. The directory will be created if it doesn't exist.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The Google Cloud Storage location for the output content.' })

export type GcsOutputDestination = z.infer<typeof GcsOutputDestinationSchema>

export const DatasetOutputConfigSchema = z
  .object({
    gcsDestination: GcsOutputDestinationSchema.meta({
      description: 'Google Cloud Storage destination to write the output.',
    }).exactOptional(),
  })
  .meta({ description: 'Output configuration for datasets.' })

export type DatasetOutputConfig = z.infer<typeof DatasetOutputConfigSchema>

export const DetectLanguageRequestSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the input stored as a string.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Optional. The language detection model to be used. Format: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/{model-id}` Only one language detection model is currently supported: `projects/{project-number-or-id}/locations/{location-id}/models/language-detection/default`. If not specified, the default model is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for language detection.' })

export type DetectLanguageRequest = z.infer<typeof DetectLanguageRequestSchema>

export const DetectedLanguageSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'The confidence of the detection result for this language.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The ISO-639 language code of the source content in the request, detected automatically.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for language detection.' })

export type DetectedLanguage = z.infer<typeof DetectedLanguageSchema>

export const DetectLanguageResponseSchema = z
  .object({
    languages: z
      .array(DetectedLanguageSchema)
      .meta({
        description:
          'The most probable language detected by the Translation API. For each request, the Translation API will always return only one result.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for language detection.' })

export type DetectLanguageResponse = z.infer<typeof DetectLanguageResponseSchema>

export const DocumentInputConfigSchema = z
  .object({
    content: z
      .string()
      .meta({ description: "Document's content represented as a stream of bytes." })
      .exactOptional(),
    gcsSource: GcsSourceSchema.meta({
      description:
        'Google Cloud Storage location. This must be a single file. For example: gs://example_bucket/example_file.pdf',
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          "Specifies the input document's mime_type. If not specified it will be determined using the file extension for gcs_source provided files. For a file provided through bytes content the mime_type must be provided. Currently supported mime types are: - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      })
      .exactOptional(),
  })
  .meta({ description: 'A document translation request input config.' })

export type DocumentInputConfig = z.infer<typeof DocumentInputConfigSchema>

export const DocumentOutputConfigSchema = z
  .object({
    gcsDestination: GcsDestinationSchema.meta({
      description:
        "Optional. Google Cloud Storage destination for the translation output, e.g., `gs://my_bucket/my_directory/`. The destination directory provided does not have to be empty, but the bucket must exist. If a file with the same name as the output file already exists in the destination an error will be returned. For a DocumentInputConfig.contents provided document, the output file will have the name \"output_[trg]_translations.[ext]\", where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. For a DocumentInputConfig.gcs_uri provided document, the output file will have a name according to its URI. For example: an input file with URI: `gs://a/b/c.[extension]` stored in a gcs_destination bucket with name \"my_bucket\" will have an output URI: `gs://my_bucket/a_b_c_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If the document was directly provided through the request, then the output document will have the format: `gs://my_bucket/translated_document_[trg]_translations.[ext]`, where - [trg] corresponds to the translated file's language code, - [ext] corresponds to the translated file's extension according to its mime type. If a glossary was provided, then the output URI for the glossary translation will be equal to the default output URI but have `glossary_translations` instead of `translations`. For the previous example, its glossary URI would be: `gs://my_bucket/a_b_c_[trg]_glossary_translations.[ext]`. Thus the max number of output files will be 2 (Translated document, Glossary translated document). Callers should expect no partial outputs. If there is any error during document translation, no output will be stored in the Cloud Storage bucket.",
    }).exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          "Optional. Specifies the translated document's mime_type. If not specified, the translated file's mime type will be the same as the input file's mime type. Currently only support the output mime type to be the same as input mime type. - application/pdf - application/vnd.openxmlformats-officedocument.wordprocessingml.document - application/vnd.openxmlformats-officedocument.presentationml.presentation - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      })
      .exactOptional(),
  })
  .meta({ description: 'A document translation request output config.' })

export type DocumentOutputConfig = z.infer<typeof DocumentOutputConfigSchema>

export const DocumentTranslationSchema = z
  .object({
    byteStreamOutputs: z
      .array(z.string())
      .meta({
        description:
          'The array of translated documents. It is expected to be size 1 for now. We may produce multiple translated documents in the future for other type of file formats.',
      })
      .exactOptional(),
    detectedLanguageCode: z
      .string()
      .meta({
        description:
          'The detected language for the input document. If the user did not provide the source language for the input document, this field will have the language code automatically detected. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ description: "The translated document's mime type." })
      .exactOptional(),
  })
  .meta({ description: 'A translated document message.' })

export type DocumentTranslation = z.infer<typeof DocumentTranslationSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ExampleSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "Output only. The resource name of the example, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}/examples/{example_id}'",
        readOnly: true,
      })
      .exactOptional(),
    sourceText: z.string().meta({ description: 'Sentence in source language.' }).exactOptional(),
    targetText: z.string().meta({ description: 'Sentence in target language.' }).exactOptional(),
    usage: z
      .string()
      .meta({
        description: 'Output only. Usage of the sentence pair. Options are TRAIN|VALIDATION|TEST.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A sentence pair.' })

export type Example = z.infer<typeof ExampleSchema>

export const ExportDataRequestSchema = z
  .object({
    outputConfig: DatasetOutputConfigSchema.meta({
      description: 'Required. The config for the output content.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for ExportData.' })

export type ExportDataRequest = z.infer<typeof ExportDataRequestSchema>

export const FileInputSourceSchema = z
  .object({
    content: z
      .string()
      .meta({ description: "Required. The file's byte contents." })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: "Required. The file's display name." })
      .exactOptional(),
    mimeType: z.string().meta({ description: "Required. The file's mime type." }).exactOptional(),
  })
  .meta({ description: 'An inlined file.' })

export type FileInputSource = z.infer<typeof FileInputSourceSchema>

export const GlossaryInputConfigSchema = z
  .object({
    gcsSource: GcsSourceSchema.meta({
      description:
        'Required. Google Cloud Storage location of glossary data. File format is determined based on the filename extension. API returns [google.rpc.Code.INVALID_ARGUMENT] for unsupported URI-s and file formats. Wildcards are not allowed. This must be a single file in one of the following formats: For unidirectional glossaries: - TSV/CSV (`.tsv`/`.csv`): Two column file, tab- or comma-separated. The first column is source text. The second column is target text. No headers in this file. The first row contains data and not column names. - TMX (`.tmx`): TMX file with parallel data defining source/target term pairs. For equivalent term sets glossaries: - CSV (`.csv`): Multi-column CSV file defining equivalent glossary terms in multiple languages. See documentation for more information - [glossaries](https://cloud.google.com/translate/docs/advanced/glossary).',
    }).exactOptional(),
  })
  .meta({ description: 'Input configuration for glossaries.' })

export type GlossaryInputConfig = z.infer<typeof GlossaryInputConfigSchema>

export const LanguageCodesSetSchema = z
  .object({
    languageCodes: z
      .array(z.string())
      .meta({
        description:
          'The ISO-639 language code(s) for terms defined in the glossary. All entries are unique. The list contains at least two entries. Expected to be an exact match for GlossaryTerm.language_code.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Used with equivalent term set glossaries.' })

export type LanguageCodesSet = z.infer<typeof LanguageCodesSetSchema>

export const LanguageCodePairSchema = z
  .object({
    sourceLanguageCode: z
      .string()
      .meta({
        description:
          'Required. The ISO-639 language code of the input text, for example, "en-US". Expected to be an exact match for GlossaryTerm.language_code.',
      })
      .exactOptional(),
    targetLanguageCode: z
      .string()
      .meta({
        description:
          'Required. The ISO-639 language code for translation output, for example, "zh-CN". Expected to be an exact match for GlossaryTerm.language_code.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Used with unidirectional glossaries.' })

export type LanguageCodePair = z.infer<typeof LanguageCodePairSchema>

export const GlossarySchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Optional. The display name of the glossary.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. When the glossary creation was finished.',
        readOnly: true,
      })
      .exactOptional(),
    entryCount: z
      .int32()
      .meta({
        description: 'Output only. The number of entries defined in the glossary.',
        readOnly: true,
      })
      .exactOptional(),
    inputConfig: GlossaryInputConfigSchema.meta({
      description:
        'Required. Provides examples to build the glossary from. Total glossary must not exceed 10M Unicode codepoints.',
    }).exactOptional(),
    languageCodesSet: LanguageCodesSetSchema.meta({
      description: 'Used with equivalent term set glossaries.',
    }).exactOptional(),
    languagePair: LanguageCodePairSchema.meta({
      description: 'Used with unidirectional glossaries.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the glossary. Glossary names have the form `projects/{project-number-or-id}/locations/{location-id}/glossaries/{glossary-id}`.',
      })
      .exactOptional(),
    submitTime: z
      .string()
      .meta({ description: 'Output only. When CreateGlossary was called.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Represents a glossary built from user-provided data.' })

export type Glossary = z.infer<typeof GlossarySchema>

export const GlossaryTermSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: 'The language for this glossary term.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The text for the glossary term.' }).exactOptional(),
  })
  .meta({ description: 'Represents a single glossary term' })

export type GlossaryTerm = z.infer<typeof GlossaryTermSchema>

export const GlossaryTermsPairSchema = z
  .object({
    sourceTerm: GlossaryTermSchema.meta({
      description: 'The source term is the term that will get match in the text,',
    }).exactOptional(),
    targetTerm: GlossaryTermSchema.meta({
      description: 'The term that will replace the match source term.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a single entry for an unidirectional glossary.' })

export type GlossaryTermsPair = z.infer<typeof GlossaryTermsPairSchema>

export const GlossaryTermsSetSchema = z
  .object({
    terms: z
      .array(GlossaryTermSchema)
      .meta({
        description:
          'Each term in the set represents a term that can be replaced by the other terms.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single entry for an equivalent term set glossary. This is used for equivalent term sets where each term can be replaced by the other terms in the set.',
  })

export type GlossaryTermsSet = z.infer<typeof GlossaryTermsSetSchema>

export const GlossaryEntrySchema = z
  .object({
    description: z.string().meta({ description: 'Describes the glossary entry.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the entry. Format: "projects/*/locations/*/glossaries/*/glossaryEntries/*"',
      })
      .exactOptional(),
    termsPair: GlossaryTermsPairSchema.meta({
      description: 'Used for an unidirectional glossary.',
    }).exactOptional(),
    termsSet: GlossaryTermsSetSchema.meta({
      description: 'Used for an equivalent term sets glossary.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a single entry in a glossary.' })

export type GlossaryEntry = z.infer<typeof GlossaryEntrySchema>

export const ImportAdaptiveMtFileRequestSchema = z
  .object({
    fileInputSource: FileInputSourceSchema.meta({
      description: 'Inline file source.',
    }).exactOptional(),
    gcsInputSource: GcsInputSourceSchema.meta({
      description: 'Google Cloud Storage file source.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for importing an AdaptiveMt file along with its sentences.' })

export type ImportAdaptiveMtFileRequest = z.infer<typeof ImportAdaptiveMtFileRequestSchema>

export const ImportAdaptiveMtFileResponseSchema = z
  .object({
    adaptiveMtFile: AdaptiveMtFileSchema.meta({
      description: 'Output only. The Adaptive MT file that was imported.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The response for importing an AdaptiveMtFile' })

export type ImportAdaptiveMtFileResponse = z.infer<typeof ImportAdaptiveMtFileResponseSchema>

export const ImportDataRequestSchema = z
  .object({
    inputConfig: DatasetInputConfigSchema.meta({
      description: 'Required. The config for the input content.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for ImportData.' })

export type ImportDataRequest = z.infer<typeof ImportDataRequestSchema>

export const ListAdaptiveMtDatasetsResponseSchema = z
  .object({
    adaptiveMtDatasets: z
      .array(AdaptiveMtDatasetSchema)
      .meta({ description: 'Output only. A list of Adaptive MT datasets.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the [ListAdaptiveMtDatasetsRequest.page_token] field in the subsequent call to `ListAdaptiveMtDatasets` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of AdaptiveMtDatasets.' })

export type ListAdaptiveMtDatasetsResponse = z.infer<typeof ListAdaptiveMtDatasetsResponseSchema>

export const ListAdaptiveMtFilesResponseSchema = z
  .object({
    adaptiveMtFiles: z
      .array(AdaptiveMtFileSchema)
      .meta({ description: 'Output only. The Adaptive MT files.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the ListAdaptiveMtFilesRequest.page_token field in the subsequent call to `ListAdaptiveMtFiles` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for listing all AdaptiveMt files under a given dataset.' })

export type ListAdaptiveMtFilesResponse = z.infer<typeof ListAdaptiveMtFilesResponseSchema>

export const ListAdaptiveMtSentencesResponseSchema = z
  .object({
    adaptiveMtSentences: z
      .array(AdaptiveMtSentenceSchema)
      .meta({ description: 'Output only. The list of AdaptiveMtSentences.', readOnly: true })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'Optional. ' }).exactOptional(),
  })
  .meta({ description: 'List AdaptiveMt sentences response.' })

export type ListAdaptiveMtSentencesResponse = z.infer<typeof ListAdaptiveMtSentencesResponseSchema>

export const ListDatasetsResponseSchema = z
  .object({
    datasets: z.array(DatasetSchema).meta({ description: 'The datasets read.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListDatasetsRequest to obtain the corresponding page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListDatasets.' })

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const ListExamplesResponseSchema = z
  .object({
    examples: z.array(ExampleSchema).meta({ description: 'The sentence pairs.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListExamplesRequest to obtain the corresponding page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListExamples.' })

export type ListExamplesResponse = z.infer<typeof ListExamplesResponseSchema>

export const ListGlossariesResponseSchema = z
  .object({
    glossaries: z
      .array(GlossarySchema)
      .meta({ description: 'The list of glossaries for a project.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve a page of results. Pass this value in the [ListGlossariesRequest.page_token] field in the subsequent call to `ListGlossaries` method to retrieve the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListGlossaries.' })

export type ListGlossariesResponse = z.infer<typeof ListGlossariesResponseSchema>

export const ListGlossaryEntriesResponseSchema = z
  .object({
    glossaryEntries: z
      .array(GlossaryEntrySchema)
      .meta({ description: 'Optional. The Glossary Entries' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Optional. A token to retrieve a page of results. Pass this value in the [ListGLossaryEntriesRequest.page_token] field in the subsequent calls.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListGlossaryEntries' })

export type ListGlossaryEntriesResponse = z.infer<typeof ListGlossaryEntriesResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents a Google Cloud location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const ModelSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp when the model resource was created, which is also when the training started.',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description:
          'The dataset from which the model is trained, in form of `projects/{project-number-or-id}/locations/{location_id}/datasets/{dataset_id}`',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name of the model to show in the interface. The name can be up to 32 characters long and can consist only of ASCII Latin letters A-Z and a-z, underscores (_), and ASCII digits 0-9.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the model, in form of `projects/{project-number-or-id}/locations/{location_id}/models/{model_id}`',
      })
      .exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({
        description: 'Output only. The BCP-47 language code of the source language.',
        readOnly: true,
      })
      .exactOptional(),
    targetLanguageCode: z
      .string()
      .meta({
        description: 'Output only. The BCP-47 language code of the target language.',
        readOnly: true,
      })
      .exactOptional(),
    testExampleCount: z
      .int32()
      .meta({
        description: 'Output only. Number of examples (sentence pairs) used to test the model.',
        readOnly: true,
      })
      .exactOptional(),
    trainExampleCount: z
      .int32()
      .meta({
        description: 'Output only. Number of examples (sentence pairs) used to train the model.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp when this model was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    validateExampleCount: z
      .int32()
      .meta({
        description: 'Output only. Number of examples (sentence pairs) used to validate the model.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A trained translation model.' })

export type Model = z.infer<typeof ModelSchema>

export const ListModelsResponseSchema = z
  .object({
    models: z.array(ModelSchema).meta({ description: 'The models read.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve next page of results. Pass this token to the page_token field in the ListModelsRequest to obtain the corresponding page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListModels.' })

export type ListModelsResponse = z.infer<typeof ListModelsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const RomanizationSchema = z
  .object({
    detectedLanguageCode: z
      .string()
      .meta({
        description:
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      })
      .exactOptional(),
    romanizedText: z
      .string()
      .meta({
        description:
          'Romanized text. If an error occurs during romanization, this field might be excluded from the response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single romanization response.' })

export type Romanization = z.infer<typeof RomanizationSchema>

export const RomanizeTextRequestSchema = z
  .object({
    contents: z
      .array(z.string())
      .meta({ description: 'Required. The content of the input in string format.' })
      .exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({
        description:
          'Optional. The ISO-639 language code of the input text if known, for example, "hi" or "zh". If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language for each content in the response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for synchronous romanization.' })

export type RomanizeTextRequest = z.infer<typeof RomanizeTextRequestSchema>

export const RomanizeTextResponseSchema = z
  .object({
    romanizations: z
      .array(RomanizationSchema)
      .meta({
        description: 'Text romanization responses. This field has the same length as `contents`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for synchronous romanization.' })

export type RomanizeTextResponse = z.infer<typeof RomanizeTextResponseSchema>

export const SupportedLanguageSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'Human-readable name of the language localized in the display language specified in the request.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          "Supported language code, generally consisting of its ISO 639-1 identifier, for example, 'en', 'ja'. In certain cases, ISO-639 codes including language and region identifiers are returned (for example, 'zh-TW' and 'zh-CN').",
      })
      .exactOptional(),
    supportSource: z
      .boolean()
      .meta({ description: 'Can be used as a source language.' })
      .exactOptional(),
    supportTarget: z
      .boolean()
      .meta({ description: 'Can be used as a target language.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A single supported language response corresponds to information related to one supported language.',
  })

export type SupportedLanguage = z.infer<typeof SupportedLanguageSchema>

export const SupportedLanguagesSchema = z
  .object({
    languages: z
      .array(SupportedLanguageSchema)
      .meta({
        description:
          'A list of supported language responses. This list contains an entry for each language the Translation API supports.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for discovering supported languages.' })

export type SupportedLanguages = z.infer<typeof SupportedLanguagesSchema>

export const TranslateDocumentRequestSchema = z
  .object({
    customizedAttribution: z
      .string()
      .meta({
        description:
          'Optional. This flag is to support user customized attribution. If not provided, the default is `Machine Translated by Google`. Customized attribution should follow rules in https://cloud.google.com/translate/attribution#attribution_and_logos',
      })
      .exactOptional(),
    documentInputConfig: DocumentInputConfigSchema.meta({
      description: 'Required. Input configurations.',
    }).exactOptional(),
    documentOutputConfig: DocumentOutputConfigSchema.meta({
      description:
        "Optional. Output configurations. Defines if the output file should be stored within Cloud Storage as well as the desired output format. If not provided the translated file will only be returned through a byte-stream and its output mime type will be the same as the input file's mime type.",
    }).exactOptional(),
    enableRotationCorrection: z
      .boolean()
      .meta({ description: 'Optional. If true, enable auto rotation correction in DVS.' })
      .exactOptional(),
    enableShadowRemovalNativePdf: z
      .boolean()
      .meta({
        description:
          'Optional. If true, use the text removal server to remove the shadow text on background image for native pdf translation. Shadow removal feature can only be enabled when is_translate_native_pdf_only: false && pdf_native_only: false',
      })
      .exactOptional(),
    glossaryConfig: TranslateTextGlossaryConfigSchema.meta({
      description:
        'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
    }).exactOptional(),
    isTranslateNativePdfOnly: z
      .boolean()
      .meta({
        description:
          'Optional. is_translate_native_pdf_only field for external customers. If true, the page limit of online native pdf translation is 300 and only native pdf pages will be translated.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, If not provided, the default Google model (NMT) will be used for translation.',
      })
      .exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({
        description:
          'Optional. The ISO-639 language code of the input document if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response. Source language must be specified if the request contains a glossary or a custom model.',
      })
      .exactOptional(),
    targetLanguageCode: z
      .string()
      .meta({
        description:
          'Required. The ISO-639 language code to use for translation of the input document, set to one of the language codes listed in Language Support.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A document translation request.' })

export type TranslateDocumentRequest = z.infer<typeof TranslateDocumentRequestSchema>

export const TranslateDocumentResponseSchema = z
  .object({
    documentTranslation: DocumentTranslationSchema.meta({
      description: 'Translated document.',
    }).exactOptional(),
    glossaryConfig: TranslateTextGlossaryConfigSchema.meta({
      description: 'The `glossary_config` used for this translation.',
    }).exactOptional(),
    glossaryDocumentTranslation: DocumentTranslationSchema.meta({
      description:
        "The document's translation output if a glossary is provided in the request. This can be the same as [TranslateDocumentResponse.document_translation] if no glossary terms apply.",
    }).exactOptional(),
    model: z
      .string()
      .meta({
        description:
          "Only present when 'model' is present in the request. 'model' is normalized to have a project number. For example: If the 'model' field in TranslateDocumentRequest is: `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A translated document response message.' })

export type TranslateDocumentResponse = z.infer<typeof TranslateDocumentResponseSchema>

export const TransliterationConfigSchema = z
  .object({
    enableTransliteration: z
      .boolean()
      .meta({
        description:
          'If true, source text in romanized form can be translated to the target language.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configures transliteration feature on top of translation.' })

export type TransliterationConfig = z.infer<typeof TransliterationConfigSchema>

export const TranslateTextRequestSchema = z
  .object({
    contents: z
      .array(z.string())
      .meta({
        description:
          'Required. The content of the input in string format. We recommend the total content be less than 30,000 codepoints. The max length of this field is 1024. Use BatchTranslateText for larger text.',
      })
      .exactOptional(),
    glossaryConfig: TranslateTextGlossaryConfigSchema.meta({
      description:
        'Optional. Glossary to be applied. The glossary must be within the same region (have the same location-id) as the model, otherwise an INVALID_ARGUMENT (400) error is returned.',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. The labels with user-defined metadata for the request. Label keys and values can be no longer than 63 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. Label values are optional. Label keys must start with a letter. See https://cloud.google.com/translate/docs/advanced/labels for more information.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description:
          'Optional. The format of the source text, for example, "text/html", "text/plain". If left blank, the MIME type defaults to "text/html".',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Optional. The `model` type requested for this translation. The format depends on model type: - AutoML Translation models: `projects/{project-number-or-id}/locations/{location-id}/models/{model-id}` - General (built-in) models: `projects/{project-number-or-id}/locations/{location-id}/models/general/nmt`, For global (non-regionalized) requests, use `location-id` `global`. For example, `projects/{project-number-or-id}/locations/global/models/general/nmt`. If not provided, the default Google model (NMT) will be used',
      })
      .exactOptional(),
    sourceLanguageCode: z
      .string()
      .meta({
        description:
          'Optional. The ISO-639 language code of the input text if known, for example, "en-US" or "sr-Latn". Supported language codes are listed in Language Support. If the source language isn\'t specified, the API attempts to identify the source language automatically and returns the source language within the response.',
      })
      .exactOptional(),
    targetLanguageCode: z
      .string()
      .meta({
        description:
          'Required. The ISO-639 language code to use for translation of the input text, set to one of the language codes listed in Language Support.',
      })
      .exactOptional(),
    transliterationConfig: TransliterationConfigSchema.meta({
      description: 'Optional. Transliteration to be applied.',
    }).exactOptional(),
  })
  .meta({ description: 'The request message for synchronous translation.' })

export type TranslateTextRequest = z.infer<typeof TranslateTextRequestSchema>

export const TranslationSchema = z
  .object({
    detectedLanguageCode: z
      .string()
      .meta({
        description:
          'The ISO-639 language code of source text in the initial request, detected automatically, if no source language was passed within the initial request. If the source language was passed, auto-detection of the language does not occur and this field is empty.',
      })
      .exactOptional(),
    glossaryConfig: TranslateTextGlossaryConfigSchema.meta({
      description: 'The `glossary_config` used for this translation.',
    }).exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Only present when `model` is present in the request. `model` here is normalized to have project number. For example: If the `model` requested in TranslationTextRequest is `projects/{project-id}/locations/{location-id}/models/general/nmt` then `model` here would be normalized to `projects/{project-number}/locations/{location-id}/models/general/nmt`.',
      })
      .exactOptional(),
    translatedText: z
      .string()
      .meta({
        description:
          'Text translated into the target language. If an error occurs during translation, this field might be excluded from the response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single translation response.' })

export type Translation = z.infer<typeof TranslationSchema>

export const TranslateTextResponseSchema = z.object({
  glossaryTranslations: z
    .array(TranslationSchema)
    .meta({
      description:
        'Text translation responses if a glossary is provided in the request. This can be the same as `translations` if no terms apply. This field has the same length as `contents`.',
    })
    .exactOptional(),
  translations: z
    .array(TranslationSchema)
    .meta({
      description:
        'Text translation responses with no glossary applied. This field has the same length as `contents`.',
    })
    .exactOptional(),
})

export type TranslateTextResponse = z.infer<typeof TranslateTextResponseSchema>

export const WaitOperationRequestSchema = z
  .object({
    timeout: z
      .string()
      .meta({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Operations.WaitOperation.' })

export type WaitOperationRequest = z.infer<typeof WaitOperationRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ dataset: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExportDataRequestSchema,
  response: OperationSchema,
})

export const postV3DatasetImportDataHandler = defineHandler({
  param: z.object({ dataset: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ImportDataRequestSchema,
  response: OperationSchema,
})

export const getV3NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteV3NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV3NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GlossaryEntrySchema,
  response: GlossaryEntrySchema,
})

export const getV3NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV3NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV3NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV3NameWaitHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: WaitOperationRequestSchema,
  response: OperationSchema,
})

export const getV3ParentAdaptiveMtDatasetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAdaptiveMtDatasetsResponseSchema,
})

export const postV3ParentAdaptiveMtDatasetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdaptiveMtDatasetSchema,
  response: AdaptiveMtDatasetSchema,
})

export const getV3ParentAdaptiveMtFilesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAdaptiveMtFilesResponseSchema,
})

export const getV3ParentAdaptiveMtSentencesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAdaptiveMtSentencesResponseSchema,
})

export const getV3ParentDatasetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDatasetsResponseSchema,
})

export const postV3ParentDatasetsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatasetSchema,
  response: OperationSchema,
})

export const getV3ParentExamplesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListExamplesResponseSchema,
})

export const getV3ParentGlossariesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListGlossariesResponseSchema,
})

export const postV3ParentGlossariesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GlossarySchema,
  response: OperationSchema,
})

export const getV3ParentGlossaryEntriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListGlossaryEntriesResponseSchema,
})

export const postV3ParentGlossaryEntriesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GlossaryEntrySchema,
  response: GlossaryEntrySchema,
})

export const getV3ParentModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListModelsResponseSchema,
})

export const postV3ParentModelsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModelSchema,
  response: OperationSchema,
})

export const getV3ParentSupportedLanguagesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    displayLanguageCode: z.string().exactOptional(),
    model: z.string().exactOptional(),
  }),
  response: SupportedLanguagesSchema,
})

export const postV3ParentAdaptiveMtTranslateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AdaptiveMtTranslateRequestSchema,
  response: AdaptiveMtTranslateResponseSchema,
})

export const postV3ParentBatchTranslateDocumentHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchTranslateDocumentRequestSchema,
  response: OperationSchema,
})

export const postV3ParentBatchTranslateTextHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchTranslateTextRequestSchema,
  response: OperationSchema,
})

export const postV3ParentDetectLanguageHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DetectLanguageRequestSchema,
  response: DetectLanguageResponseSchema,
})

export const postV3ParentImportAdaptiveMtFileHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ImportAdaptiveMtFileRequestSchema,
  response: ImportAdaptiveMtFileResponseSchema,
})

export const postV3ParentRomanizeTextHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RomanizeTextRequestSchema,
  response: RomanizeTextResponseSchema,
})

export const postV3ParentTranslateDocumentHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TranslateDocumentRequestSchema,
  response: TranslateDocumentResponseSchema,
})

export const postV3ParentTranslateTextHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TranslateTextRequestSchema,
  response: TranslateTextResponseSchema,
})
