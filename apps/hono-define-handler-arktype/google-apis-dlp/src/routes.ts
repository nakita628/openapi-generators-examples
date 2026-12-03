import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GooglePrivacyDlpV2TransformationConfigSchema = type({
  'deidentifyTemplate?': type('string').describe(
    'De-identify template. If this template is specified, it will serve as the default de-identify template. This template cannot contain `record_transformations` since it can be used for unstructured content such as free-form text files. If this template is not set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify unstructured content.',
  ),
  'imageRedactTemplate?': type('string').describe(
    'Image redact template. If this template is specified, it will serve as the de-identify template for images. If this template is not set, all findings in the image will be redacted with a black box.',
  ),
  'structuredDeidentifyTemplate?': type('string').describe(
    'Structured de-identify template. If this template is specified, it will serve as the de-identify template for structured content such as delimited files and tables. If this template is not set but the `deidentify_template` is set, then `deidentify_template` will also apply to the structured content. If neither template is set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify structured content.',
  ),
}).describe(
  'User specified templates and configs for how to deidentify structured, unstructures, and image files. User must provide either a unstructured deidentify template or at least one redact image config.',
)

export type GooglePrivacyDlpV2TransformationConfig =
  typeof GooglePrivacyDlpV2TransformationConfigSchema.infer

export const GooglePrivacyDlpV2BigQueryTableSchema = type({
  'datasetId?': type('string').describe('Dataset ID of the table.'),
  'projectId?': type('string').describe(
    'The Google Cloud Platform project ID of the project containing the table. If omitted, project ID is inferred from the API call.',
  ),
  'tableId?': type('string').describe('Name of the table.'),
}).describe(
  'Message defining the location of a BigQuery table. A table is uniquely identified by its project_id, dataset_id, and table_name. Within a query a table is often referenced with a string in the format of: `:.` or `..`.',
)

export type GooglePrivacyDlpV2BigQueryTable = typeof GooglePrivacyDlpV2BigQueryTableSchema.infer

export const GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema = type({
  'table?': GooglePrivacyDlpV2BigQueryTableSchema.describe(
    'The BigQuery table in which to store the output. This may be an existing table or in a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_transformation_details_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details.',
  ),
}).describe('Config for storing transformation details.')

export type GooglePrivacyDlpV2TransformationDetailsStorageConfig =
  typeof GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema.infer

export const GooglePrivacyDlpV2DeidentifySchema = type({
  'cloudStorageOutput?': type('string').describe(
    'Required. User settable Cloud Storage bucket and folders to store de-identified files. This field must be set for cloud storage deidentification. The output Cloud Storage bucket must be different from the input bucket. De-identified files will overwrite files in the output path. Form of: gs://bucket/folder/ or gs://bucket',
  ),
  'fileTypesToTransform?': type(
    "'FILE_TYPE_UNSPECIFIED' | 'BINARY_FILE' | 'TEXT_FILE' | 'IMAGE' | 'WORD' | 'PDF' | 'AVRO' | 'CSV' | 'TSV' | 'POWERPOINT' | 'EXCEL'",
  )
    .array()
    .describe(
      "List of user-specified file type groups to transform. If specified, only the files with these filetypes will be transformed. If empty, all supported files will be transformed. Supported types may be automatically added over time. If a file type is set in this field that isn't supported by the Deidentify action then the job will fail and will not be successfully created/started. Currently the only filetypes supported are: IMAGES, TEXT_FILES, CSV, TSV.",
    ),
  'transformationConfig?': GooglePrivacyDlpV2TransformationConfigSchema.describe(
    'User specified deidentify templates and configs for structured, unstructured, and image files.',
  ),
  'transformationDetailsStorageConfig?':
    GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema.describe(
      'Config for storing transformation details. This is separate from the de-identified content, and contains metadata about the successful transformations and/or failures that occurred while de-identifying. This needs to be set in order for users to access information about the status of each transformation (see TransformationDetails message for more information about what is noted).',
    ),
}).describe(
  'Create a de-identified copy of the requested table or files. A TransformationDetail will be created for each transformation. If any rows in BigQuery are skipped during de-identification (transformation errors or row size exceeds BigQuery insert API limits) they are placed in the failure output table. If the original row exceeds the BigQuery insert API limit it will be truncated when written to the failure output table. The failure output table can be set in the action.deidentify.output.big_query_output.deidentified_failure_output_table field, if no table is set, a table will be automatically created in the same project and dataset as the original table. Compatible with: Inspect',
)

export type GooglePrivacyDlpV2Deidentify = typeof GooglePrivacyDlpV2DeidentifySchema.infer

export const GooglePrivacyDlpV2JobNotificationEmailsSchema = type({}).describe(
  'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
)

export type GooglePrivacyDlpV2JobNotificationEmails =
  typeof GooglePrivacyDlpV2JobNotificationEmailsSchema.infer

export const GooglePrivacyDlpV2PublishToPubSubSchema = type({
  'topic?': type('string').describe(
    'Cloud Pub/Sub topic to send notifications to. The topic must have given publishing access rights to the DLP API service account executing the long running DlpJob sending the notifications. Format is projects/{project}/topics/{topic}.',
  ),
}).describe(
  "Publish a message into a given Pub/Sub topic when DlpJob has completed. The message contains a single field, `DlpJobName`, which is equal to the finished job's [`DlpJob.name`](https://cloud.google.com/dlp/docs/reference/rest/v2/projects.dlpJobs#DlpJob). Compatible with: Inspect, Risk",
)

export type GooglePrivacyDlpV2PublishToPubSub = typeof GooglePrivacyDlpV2PublishToPubSubSchema.infer

export const GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema = type({}).describe(
  'Publish findings of a DlpJob to Data Catalog. In Data Catalog, tag templates are applied to the resource that Cloud DLP scanned. Data Catalog tag templates are stored in the same project and region where the BigQuery table exists. For Cloud DLP to create and apply the tag template, the Cloud DLP service agent must have the `roles/datacatalog.tagTemplateOwner` permission on the project. The tag template contains fields summarizing the results of the DlpJob. Any field values previously written by another DlpJob are deleted. InfoType naming patterns are strictly enforced when using this feature. Findings are persisted in Data Catalog storage and are governed by service-specific policies for Data Catalog. For more information, see [Service Specific Terms](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. This action is allowed only if all resources being scanned are BigQuery tables. Compatible with: Inspect',
)

export type GooglePrivacyDlpV2PublishFindingsToCloudDataCatalog =
  typeof GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema.infer

export const GooglePrivacyDlpV2PublishSummaryToCsccSchema = type({}).describe(
  'Publish the result summary of a DlpJob to [Security Command Center](https://cloud.google.com/security-command-center). This action is available for only projects that belong to an organization. This action publishes the count of finding instances and their infoTypes. The summary of findings are persisted in Security Command Center and are governed by [service-specific policies for Security Command Center](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. Compatible with: Inspect',
)

export type GooglePrivacyDlpV2PublishSummaryToCscc =
  typeof GooglePrivacyDlpV2PublishSummaryToCsccSchema.infer

export const GooglePrivacyDlpV2PublishToStackdriverSchema = type({}).describe(
  "Enable Stackdriver metric dlp.googleapis.com/finding_count. This will publish a metric to stack driver on each infotype requested and how many findings were found for it. CustomDetectors will be bucketed as 'Custom' under the Stackdriver label 'info_type'.",
)

export type GooglePrivacyDlpV2PublishToStackdriver =
  typeof GooglePrivacyDlpV2PublishToStackdriverSchema.infer

export const GooglePrivacyDlpV2OutputStorageConfigSchema = type({
  'outputSchema?': type(
    "'OUTPUT_SCHEMA_UNSPECIFIED' | 'BASIC_COLUMNS' | 'GCS_COLUMNS' | 'DATASTORE_COLUMNS' | 'BIG_QUERY_COLUMNS' | 'ALL_COLUMNS'",
  ).describe(
    'Schema used for writing the findings for Inspect jobs. This field is only used for Inspect and must be unspecified for Risk jobs. Columns are derived from the `Finding` object. If appending to an existing table, any columns from the predefined schema that are missing will be added. No columns in the existing table will be deleted. If unspecified, then all available columns will be used for a new table or an (existing) table with no schema, and no changes will be made to an existing table that has a schema. Only for use with external storage.',
  ),
  'table?': GooglePrivacyDlpV2BigQueryTableSchema.describe(
    'Store findings in an existing table or a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details. For Inspect, each column in an existing output table must have the same name, type, and mode of a field in the `Finding` object. For Risk, an existing output table should be the output of a previous Risk analysis job run on the same source table, with the same privacy metric and quasi-identifiers. Risk jobs that analyze the same table but compute a different privacy metric, or use different sets of quasi-identifiers, cannot store their results in the same table.',
  ),
}).describe('Cloud repository for storing output.')

export type GooglePrivacyDlpV2OutputStorageConfig =
  typeof GooglePrivacyDlpV2OutputStorageConfigSchema.infer

export const GooglePrivacyDlpV2SaveFindingsSchema = type({
  'outputConfig?': GooglePrivacyDlpV2OutputStorageConfigSchema.describe(
    'Location to store findings outside of DLP.',
  ),
}).describe(
  'If set, the detailed findings will be persisted to the specified OutputStorageConfig. Only a single instance of this action can be specified. Compatible with: Inspect, Risk',
)

export type GooglePrivacyDlpV2SaveFindings = typeof GooglePrivacyDlpV2SaveFindingsSchema.infer

export const GooglePrivacyDlpV2ActionSchema = type({
  'deidentify?': GooglePrivacyDlpV2DeidentifySchema.describe(
    'Create a de-identified copy of the input data.',
  ),
  'jobNotificationEmails?': GooglePrivacyDlpV2JobNotificationEmailsSchema.describe(
    'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
  ),
  'pubSub?': GooglePrivacyDlpV2PublishToPubSubSchema.describe(
    'Publish a notification to a Pub/Sub topic.',
  ),
  'publishFindingsToCloudDataCatalog?':
    GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema.describe(
      'Publish findings to Cloud Datahub.',
    ),
  'publishSummaryToCscc?': GooglePrivacyDlpV2PublishSummaryToCsccSchema.describe(
    'Publish summary to Cloud Security Command Center (Alpha).',
  ),
  'publishToStackdriver?': GooglePrivacyDlpV2PublishToStackdriverSchema.describe(
    'Enable Stackdriver metric dlp.googleapis.com/finding_count.',
  ),
  'saveFindings?': GooglePrivacyDlpV2SaveFindingsSchema.describe(
    'Save resulting findings in a provided location.',
  ),
}).describe(
  'A task to execute on the completion of a job. See https://cloud.google.com/dlp/docs/concepts-actions to learn more.',
)

export type GooglePrivacyDlpV2Action = typeof GooglePrivacyDlpV2ActionSchema.infer

export const GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema = type({
  'transformationCount?': type('string').describe(
    'Number of successfully applied transformations.',
  ),
  'transformationErrorCount?': type('string').describe(
    'Number of errors encountered while trying to apply transformations.',
  ),
  'transformedBytes?': type('string').describe(
    'Total size in bytes that were transformed in some way.',
  ),
}).describe('Summary of what was modified during a transformation.')

export type GooglePrivacyDlpV2DeidentifyDataSourceStats =
  typeof GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema.infer

export const GooglePrivacyDlpV2AllInfoTypesSchema = type({}).describe(
  'Apply transformation to all findings.',
)

export type GooglePrivacyDlpV2AllInfoTypes = typeof GooglePrivacyDlpV2AllInfoTypesSchema.infer

export const GooglePrivacyDlpV2AllTextSchema = type({}).describe('Apply to all text.')

export type GooglePrivacyDlpV2AllText = typeof GooglePrivacyDlpV2AllTextSchema.infer

export const GooglePrivacyDlpV2ColorSchema = type({
  'blue?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of blue in the color as a value in the interval [0, 1].'),
  'green?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of green in the color as a value in the interval [0, 1].'),
  'red?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The amount of red in the color as a value in the interval [0, 1].'),
}).describe('Represents a color in the RGB color space.')

export type GooglePrivacyDlpV2Color = typeof GooglePrivacyDlpV2ColorSchema.infer

export const GooglePrivacyDlpV2InfoTypeSchema = type({
  'name?': type('string').describe(
    'Name of the information type. Either a name of your choosing when creating a CustomInfoType, or one of the names listed at https://cloud.google.com/dlp/docs/infotypes-reference when specifying a built-in type. When sending Cloud DLP results to Data Catalog, infoType names should conform to the pattern `[A-Za-z0-9$_-]{1,64}`.',
  ),
  'version?': type('string').describe('Optional version name for this InfoType.'),
}).describe('Type of information detected by the API.')

export type GooglePrivacyDlpV2InfoType = typeof GooglePrivacyDlpV2InfoTypeSchema.infer

export const GooglePrivacyDlpV2SelectedInfoTypesSchema = type({
  'infoTypes?': type(GooglePrivacyDlpV2InfoTypeSchema)
    .array()
    .describe(
      'Required. InfoTypes to apply the transformation to. Required. Provided InfoType must be unique within the ImageTransformations message.',
    ),
}).describe('Apply transformation to the selected info_types.')

export type GooglePrivacyDlpV2SelectedInfoTypes =
  typeof GooglePrivacyDlpV2SelectedInfoTypesSchema.infer

export const GooglePrivacyDlpV2ImageTransformationSchema = type({
  'allInfoTypes?': GooglePrivacyDlpV2AllInfoTypesSchema.describe(
    "Apply transformation to all findings not specified in other ImageTransformation's selected_info_types. Only one instance is allowed within the ImageTransformations message.",
  ),
  'allText?': GooglePrivacyDlpV2AllTextSchema.describe(
    "Apply transformation to all text that doesn't match an infoType. Only one instance is allowed within the ImageTransformations message.",
  ),
  'redactionColor?': GooglePrivacyDlpV2ColorSchema.describe(
    'The color to use when redacting content from an image. If not specified, the default is black.',
  ),
  'selectedInfoTypes?': GooglePrivacyDlpV2SelectedInfoTypesSchema.describe(
    'Apply transformation to the selected info_types.',
  ),
}).describe('Configuration for determining how redaction of images should occur.')

export type GooglePrivacyDlpV2ImageTransformation =
  typeof GooglePrivacyDlpV2ImageTransformationSchema.infer

export const GooglePrivacyDlpV2ImageTransformationsSchema = type({
  'transforms?': type(GooglePrivacyDlpV2ImageTransformationSchema).array(),
}).describe('A type of transformation that is applied over images.')

export type GooglePrivacyDlpV2ImageTransformations =
  typeof GooglePrivacyDlpV2ImageTransformationsSchema.infer

export const GoogleTypeDateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type GoogleTypeDate = typeof GoogleTypeDateSchema.infer

export const GoogleTypeTimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type GoogleTypeTimeOfDay = typeof GoogleTypeTimeOfDaySchema.infer

export const GooglePrivacyDlpV2ValueSchema = type({
  'booleanValue?': type('boolean').describe('boolean'),
  'dateValue?': GoogleTypeDateSchema.describe('date'),
  'dayOfWeekValue?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('day of week'),
  'floatValue?': type('number').describe('float'),
  'integerValue?': type('string').describe('integer'),
  'stringValue?': type('string').describe('string'),
  'timeValue?': GoogleTypeTimeOfDaySchema.describe('time of day'),
  'timestampValue?': type('string').describe('timestamp'),
}).describe(
  "Set of primitive values supported by the system. Note that for the purposes of inspection or transformation, the number of bytes considered to comprise a 'Value' is based on its representation as a UTF-8 encoded string. For example, if 'integer_value' is set to 123456789, the number of bytes would be counted as 9, even though an int64 only holds up to 8 bytes of data.",
)

export type GooglePrivacyDlpV2Value = typeof GooglePrivacyDlpV2ValueSchema.infer

export const GooglePrivacyDlpV2BucketSchema = type({
  'max?': GooglePrivacyDlpV2ValueSchema.describe(
    'Upper bound of the range, exclusive; type must match min.',
  ),
  'min?': GooglePrivacyDlpV2ValueSchema.describe(
    'Lower bound of the range, inclusive. Type should be the same as max if used.',
  ),
  'replacementValue?': GooglePrivacyDlpV2ValueSchema.describe(
    'Required. Replacement value for this bucket.',
  ),
}).describe('Bucket is represented as a range, along with replacement values.')

export type GooglePrivacyDlpV2Bucket = typeof GooglePrivacyDlpV2BucketSchema.infer

export const GooglePrivacyDlpV2BucketingConfigSchema = type({
  'buckets?': type(GooglePrivacyDlpV2BucketSchema)
    .array()
    .describe('Set of buckets. Ranges must be non-overlapping.'),
}).describe(
  'Generalization function that buckets values based on ranges. The ranges and replacement values are dynamically provided by the user for custom behavior, such as 1-30 -> LOW 31-65 -> MEDIUM 66-100 -> HIGH This can be used on data of type: number, long, string, timestamp. If the bound `Value` type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
)

export type GooglePrivacyDlpV2BucketingConfig = typeof GooglePrivacyDlpV2BucketingConfigSchema.infer

export const GooglePrivacyDlpV2CharsToIgnoreSchema = type({
  'charactersToSkip?': type('string').describe('Characters to not transform when masking.'),
  'commonCharactersToIgnore?': type(
    "'COMMON_CHARS_TO_IGNORE_UNSPECIFIED' | 'NUMERIC' | 'ALPHA_UPPER_CASE' | 'ALPHA_LOWER_CASE' | 'PUNCTUATION' | 'WHITESPACE'",
  ).describe(
    'Common characters to not transform when masking. Useful to avoid removing punctuation.',
  ),
}).describe(
  'Characters to skip when doing deidentification of a value. These will be left alone and skipped.',
)

export type GooglePrivacyDlpV2CharsToIgnore = typeof GooglePrivacyDlpV2CharsToIgnoreSchema.infer

export const GooglePrivacyDlpV2CharacterMaskConfigSchema = type({
  'charactersToIgnore?': type(GooglePrivacyDlpV2CharsToIgnoreSchema)
    .array()
    .describe(
      'When masking a string, items in this list will be skipped when replacing characters. For example, if the input string is `555-555-5555` and you instruct Cloud DLP to skip `-` and mask 5 characters with `*`, Cloud DLP returns `***-**5-5555`.',
    ),
  'maskingCharacter?': type('string').describe(
    'Character to use to mask the sensitive values—for example, `*` for an alphabetic string such as a name, or `0` for a numeric string such as ZIP code or credit card number. This string must have a length of 1. If not supplied, this value defaults to `*` for strings, and `0` for digits.',
  ),
  'numberToMask?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of characters to mask. If not set, all matching chars will be masked. Skipped characters do not count towards this tally. If `number_to_mask` is negative, this denotes inverse masking. Cloud DLP masks all but a number of characters. For example, suppose you have the following values: - `masking_character` is `*` - `number_to_mask` is `-4` - `reverse_order` is `false` - `CharsToIgnore` includes `-` - Input string is `1234-5678-9012-3456` The resulting de-identified string is `****-****-****-3456`. Cloud DLP masks all but the last four characters. If `reverse_order` is `true`, all but the first four characters are masked as `1234-****-****-****`.',
  ),
  'reverseOrder?': type('boolean').describe(
    'Mask characters in reverse order. For example, if `masking_character` is `0`, `number_to_mask` is `14`, and `reverse_order` is `false`, then the input string `1234-5678-9012-3456` is masked as `00000000000000-3456`. If `masking_character` is `*`, `number_to_mask` is `3`, and `reverse_order` is `true`, then the string `12345` is masked as `12***`.',
  ),
}).describe(
  "Partially mask a string by replacing a given number of characters with a fixed character. Masking can start from the beginning or end of the string. This can be used on data of any type (numbers, longs, and so on) and when de-identifying structured data we'll attempt to preserve the original data's type. (This allows you to take a long like 123 and modify it to a string like **3.",
)

export type GooglePrivacyDlpV2CharacterMaskConfig =
  typeof GooglePrivacyDlpV2CharacterMaskConfigSchema.infer

export const GooglePrivacyDlpV2FieldIdSchema = type({
  'name?': type('string').describe('Name describing the field.'),
}).describe('General identifier of a data field in a storage service.')

export type GooglePrivacyDlpV2FieldId = typeof GooglePrivacyDlpV2FieldIdSchema.infer

export const GooglePrivacyDlpV2KmsWrappedCryptoKeySchema = type({
  'cryptoKeyName?': type('string').describe(
    'Required. The resource name of the KMS CryptoKey to use for unwrapping.',
  ),
  'wrappedKey?': type('string').describe('Required. The wrapped data crypto key.'),
}).describe(
  'Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. Authorization requires the following IAM permissions when sending a request to perform a crypto transformation using a KMS-wrapped crypto key: dlp.kms.encrypt For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key). Note: When you use Cloud KMS for cryptographic operations, [charges apply](https://cloud.google.com/kms/pricing).',
)

export type GooglePrivacyDlpV2KmsWrappedCryptoKey =
  typeof GooglePrivacyDlpV2KmsWrappedCryptoKeySchema.infer

export const GooglePrivacyDlpV2TransientCryptoKeySchema = type({
  'name?': type('string').describe(
    'Required. Name of the key. This is an arbitrary string used to differentiate different keys. A unique key is generated per name: two separate `TransientCryptoKey` protos share the same generated key if their names are the same. When the data crypto key is generated, this name is not used in any way (repeating the api call will result in a different key being generated).',
  ),
}).describe(
  'Use this to have a random data crypto key generated. It will be discarded after the request finishes.',
)

export type GooglePrivacyDlpV2TransientCryptoKey =
  typeof GooglePrivacyDlpV2TransientCryptoKeySchema.infer

export const GooglePrivacyDlpV2UnwrappedCryptoKeySchema = type({
  'key?': type('string').describe('Required. A 128/192/256 bit key.'),
}).describe(
  'Using raw keys is prone to security risks due to accidentally leaking the key. Choose another type of key if possible.',
)

export type GooglePrivacyDlpV2UnwrappedCryptoKey =
  typeof GooglePrivacyDlpV2UnwrappedCryptoKeySchema.infer

export const GooglePrivacyDlpV2CryptoKeySchema = type({
  'kmsWrapped?': GooglePrivacyDlpV2KmsWrappedCryptoKeySchema.describe(
    'Key wrapped using Cloud KMS',
  ),
  'transient?': GooglePrivacyDlpV2TransientCryptoKeySchema.describe('Transient crypto key'),
  'unwrapped?': GooglePrivacyDlpV2UnwrappedCryptoKeySchema.describe('Unwrapped crypto key'),
}).describe(
  'This is a data encryption key (DEK) (as opposed to a key encryption key (KEK) stored by Cloud Key Management Service (Cloud KMS). When using Cloud KMS to wrap or unwrap a DEK, be sure to set an appropriate IAM policy on the KEK to ensure an attacker cannot unwrap the DEK.',
)

export type GooglePrivacyDlpV2CryptoKey = typeof GooglePrivacyDlpV2CryptoKeySchema.infer

export const GooglePrivacyDlpV2CryptoDeterministicConfigSchema = type({
  'context?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'A context may be used for higher security and maintaining referential integrity such that the same identifier in two different contexts will be given a distinct surrogate. The context is appended to plaintext value being encrypted. On decryption the provided context is validated against the value used during encryption. If a context was provided during encryption, same context must be provided during decryption as well. If the context is not set, plaintext would be used as is for encryption. If the context is set but: 1. there is no record present when transforming a given value or 2. the field is not present when transforming a given value, plaintext would be used as is for encryption. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s.',
  ),
  'cryptoKey?': GooglePrivacyDlpV2CryptoKeySchema.describe(
    'The key used by the encryption function. For deterministic encryption using AES-SIV, the provided key is internally expanded to 64 bytes prior to use.',
  ),
  'surrogateInfoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    "The custom info type to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom info type followed by the number of characters comprising the surrogate. The following scheme defines the format: {info type name}({surrogate character count}):{surrogate} For example, if the name of custom info type is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom info type 'Surrogate'. This facilitates reversal of the surrogate when it occurs in free text. Note: For record transformations where the entire cell in a table is being transformed, surrogates are not mandatory. Surrogates are used to denote the location of the token and are necessary for re-identification in free form text. In order for inspection to work properly, the name of this info type must not occur naturally anywhere in your data; otherwise, inspection may either - reverse a surrogate that does not correspond to an actual identifier - be unable to parse the surrogate and result in an error Therefore, choose your custom info type name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE.",
  ),
}).describe(
  'Pseudonymization method that generates deterministic encryption for the given input. Outputs a base64 encoded representation of the encrypted output. Uses AES-SIV based on the RFC https://tools.ietf.org/html/rfc5297.',
)

export type GooglePrivacyDlpV2CryptoDeterministicConfig =
  typeof GooglePrivacyDlpV2CryptoDeterministicConfigSchema.infer

export const GooglePrivacyDlpV2CryptoHashConfigSchema = type({
  'cryptoKey?': GooglePrivacyDlpV2CryptoKeySchema.describe('The key used by the hash function.'),
}).describe(
  'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. The key size must be either 32 or 64 bytes. Outputs a base64 encoded representation of the hashed output (for example, L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=). Currently, only string and integer values can be hashed. See https://cloud.google.com/dlp/docs/pseudonymization to learn more.',
)

export type GooglePrivacyDlpV2CryptoHashConfig =
  typeof GooglePrivacyDlpV2CryptoHashConfigSchema.infer

export const GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema = type({
  'commonAlphabet?': type(
    "'FFX_COMMON_NATIVE_ALPHABET_UNSPECIFIED' | 'NUMERIC' | 'HEXADECIMAL' | 'UPPER_CASE_ALPHA_NUMERIC' | 'ALPHA_NUMERIC'",
  ).describe('Common alphabets.'),
  'context?': GooglePrivacyDlpV2FieldIdSchema.describe(
    "The 'tweak', a context may be used for higher security since the same identifier in two different contexts won't be given the same surrogate. If the context is not set, a default tweak will be used. If the context is set but: 1. there is no record present when transforming a given value or 1. the field is not present when transforming a given value, a default tweak will be used. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s. Currently, the referenced field may be of value type integer or string. The tweak is constructed as a sequence of bytes in big endian byte order such that: - a 64 bit integer is encoded followed by a single byte of value 1 - a string is encoded in UTF-8 format followed by a single byte of value 2",
  ),
  'cryptoKey?': GooglePrivacyDlpV2CryptoKeySchema.describe(
    'Required. The key used by the encryption algorithm.',
  ),
  'customAlphabet?': type('string').describe(
    'This is supported by mapping these to the alphanumeric characters that the FFX mode natively supports. This happens before/after encryption/decryption. Each character listed must appear only once. Number of characters must be in the range [2, 95]. This must be encoded as ASCII. The order of characters does not matter. The full list of allowed characters is: 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ~`!@#$%^&*()_-+={[}]|\\:;"\'<,>.?/',
  ),
  'radix?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The native way to select the alphabet. Must be in the range [2, 95].',
  ),
  'surrogateInfoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    "The custom infoType to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom infoType followed by the number of characters comprising the surrogate. The following scheme defines the format: info_type_name(surrogate_character_count):surrogate For example, if the name of custom infoType is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom infoType [`SurrogateType`](https://cloud.google.com/dlp/docs/reference/rest/v2/InspectConfig#surrogatetype). This facilitates reversal of the surrogate when it occurs in free text. In order for inspection to work properly, the name of this infoType must not occur naturally anywhere in your data; otherwise, inspection may find a surrogate that does not correspond to an actual identifier. Therefore, choose your custom infoType name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE",
  ),
}).describe(
  'Replaces an identifier with a surrogate using Format Preserving Encryption (FPE) with the FFX mode of operation; however when used in the `ReidentifyContent` API method, it serves the opposite function by reversing the surrogate back into the original identifier. The identifier must be encoded as ASCII. For a given crypto key and context, the same identifier will be replaced with the same surrogate. Identifiers must be at least two characters long. In the case that the identifier is the empty string, it will be skipped. See https://cloud.google.com/dlp/docs/pseudonymization to learn more. Note: We recommend using CryptoDeterministicConfig for all use cases which do not require preserving the input alphabet space and size, plus warrant referential integrity.',
)

export type GooglePrivacyDlpV2CryptoReplaceFfxFpeConfig =
  typeof GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema.infer

export const GooglePrivacyDlpV2DateShiftConfigSchema = type({
  'context?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Points to the field that contains the context, for example, an entity id. If set, must also set cryptoKey. If set, shift will be consistent for the given context.',
  ),
  'cryptoKey?': GooglePrivacyDlpV2CryptoKeySchema.describe(
    'Causes the shift to be computed based on this key and the context. This results in the same shift for the same context and crypto_key. If set, must also set context. Can only be applied to table items.',
  ),
  'lowerBoundDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. For example, -5 means shift date to at most 5 days back in the past.',
  ),
  'upperBoundDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Range of shift in days. Actual shift will be selected at random within this range (inclusive ends). Negative means shift to earlier in time. Must not be more than 365250 days (1000 years) each direction. For example, 3 means shift date to at most 3 days into the future.',
  ),
}).describe(
  'Shifts dates by random number of days, with option to be consistent for the same context. See https://cloud.google.com/dlp/docs/concepts-date-shifting to learn more.',
)

export type GooglePrivacyDlpV2DateShiftConfig = typeof GooglePrivacyDlpV2DateShiftConfigSchema.infer

export const GooglePrivacyDlpV2FixedSizeBucketingConfigSchema = type({
  'bucketSize?': type('number').describe(
    'Required. Size of each bucket (except for minimum and maximum buckets). So if `lower_bound` = 10, `upper_bound` = 89, and `bucket_size` = 10, then the following buckets would be used: -10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-89, 89+. Precision up to 2 decimals works.',
  ),
  'lowerBound?': GooglePrivacyDlpV2ValueSchema.describe(
    'Required. Lower bound value of buckets. All values less than `lower_bound` are grouped together into a single bucket; for example if `lower_bound` = 10, then all values less than 10 are replaced with the value "-10".',
  ),
  'upperBound?': GooglePrivacyDlpV2ValueSchema.describe(
    'Required. Upper bound value of buckets. All values greater than upper_bound are grouped together into a single bucket; for example if `upper_bound` = 89, then all values greater than 89 are replaced with the value "89+".',
  ),
}).describe(
  'Buckets values based on fixed size ranges. The Bucketing transformation can provide all of this functionality, but requires more configuration. This message is provided as a convenience to the user for simple bucketing strategies. The transformed value will be a hyphenated string of {lower_bound}-{upper_bound}. For example, if lower_bound = 10 and upper_bound = 20, all values that are within this bucket will be replaced with "10-20". This can be used on data of type: double, long. If the bound Value type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
)

export type GooglePrivacyDlpV2FixedSizeBucketingConfig =
  typeof GooglePrivacyDlpV2FixedSizeBucketingConfigSchema.infer

export const GooglePrivacyDlpV2RedactConfigSchema = type({}).describe(
  "Redact a given value. For example, if used with an `InfoTypeTransformation` transforming PHONE_NUMBER, and input 'My phone number is 206-555-0123', the output would be 'My phone number is '.",
)

export type GooglePrivacyDlpV2RedactConfig = typeof GooglePrivacyDlpV2RedactConfigSchema.infer

export const GooglePrivacyDlpV2ReplaceValueConfigSchema = type({
  'newValue?': GooglePrivacyDlpV2ValueSchema.describe('Value to replace it with.'),
}).describe('Replace each input value with a given `Value`.')

export type GooglePrivacyDlpV2ReplaceValueConfig =
  typeof GooglePrivacyDlpV2ReplaceValueConfigSchema.infer

export const GooglePrivacyDlpV2WordListSchema = type({
  'words?': type('string[]').describe(
    'Words or phrases defining the dictionary. The dictionary must contain at least one phrase and every phrase must contain at least 2 characters that are letters or digits. [required]',
  ),
}).describe('Message defining a list of words or phrases to search for in the data.')

export type GooglePrivacyDlpV2WordList = typeof GooglePrivacyDlpV2WordListSchema.infer

export const GooglePrivacyDlpV2ReplaceDictionaryConfigSchema = type({
  'wordList?': GooglePrivacyDlpV2WordListSchema.describe(
    'A list of words to select from for random replacement. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries.',
  ),
}).describe('Replace each input value with a value randomly selected from the dictionary.')

export type GooglePrivacyDlpV2ReplaceDictionaryConfig =
  typeof GooglePrivacyDlpV2ReplaceDictionaryConfigSchema.infer

export const GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema = type({}).describe(
  'Replace each matching finding with the name of the info_type.',
)

export type GooglePrivacyDlpV2ReplaceWithInfoTypeConfig =
  typeof GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema.infer

export const GooglePrivacyDlpV2TimePartConfigSchema = type({
  'partToExtract?': type(
    "'TIME_PART_UNSPECIFIED' | 'YEAR' | 'MONTH' | 'DAY_OF_MONTH' | 'DAY_OF_WEEK' | 'WEEK_OF_YEAR' | 'HOUR_OF_DAY'",
  ).describe('The part of the time to keep.'),
}).describe(
  'For use with `Date`, `Timestamp`, and `TimeOfDay`, extract or preserve a portion of the value.',
)

export type GooglePrivacyDlpV2TimePartConfig = typeof GooglePrivacyDlpV2TimePartConfigSchema.infer

export const GooglePrivacyDlpV2PrimitiveTransformationSchema = type({
  'bucketingConfig?': GooglePrivacyDlpV2BucketingConfigSchema.describe('Bucketing'),
  'characterMaskConfig?': GooglePrivacyDlpV2CharacterMaskConfigSchema.describe('Mask'),
  'cryptoDeterministicConfig?':
    GooglePrivacyDlpV2CryptoDeterministicConfigSchema.describe('Deterministic Crypto'),
  'cryptoHashConfig?': GooglePrivacyDlpV2CryptoHashConfigSchema.describe('Crypto'),
  'cryptoReplaceFfxFpeConfig?':
    GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema.describe('Ffx-Fpe'),
  'dateShiftConfig?': GooglePrivacyDlpV2DateShiftConfigSchema.describe('Date Shift'),
  'fixedSizeBucketingConfig?':
    GooglePrivacyDlpV2FixedSizeBucketingConfigSchema.describe('Fixed size bucketing'),
  'redactConfig?': GooglePrivacyDlpV2RedactConfigSchema.describe('Redact'),
  'replaceConfig?': GooglePrivacyDlpV2ReplaceValueConfigSchema.describe(
    'Replace with a specified value.',
  ),
  'replaceDictionaryConfig?': GooglePrivacyDlpV2ReplaceDictionaryConfigSchema.describe(
    'Replace with a value randomly drawn (with replacement) from a dictionary.',
  ),
  'replaceWithInfoTypeConfig?':
    GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema.describe('Replace with infotype'),
  'timePartConfig?': GooglePrivacyDlpV2TimePartConfigSchema.describe('Time extraction'),
}).describe('A rule for transforming a value.')

export type GooglePrivacyDlpV2PrimitiveTransformation =
  typeof GooglePrivacyDlpV2PrimitiveTransformationSchema.infer

export const GooglePrivacyDlpV2InfoTypeTransformationSchema = type({
  'infoTypes?': type(GooglePrivacyDlpV2InfoTypeSchema)
    .array()
    .describe(
      'InfoTypes to apply the transformation to. An empty list will cause this transformation to apply to all findings that correspond to infoTypes that were requested in `InspectConfig`.',
    ),
  'primitiveTransformation?': GooglePrivacyDlpV2PrimitiveTransformationSchema.describe(
    'Required. Primitive transformation to apply to the infoType.',
  ),
}).describe('A transformation to apply to text that is identified as a specific info_type.')

export type GooglePrivacyDlpV2InfoTypeTransformation =
  typeof GooglePrivacyDlpV2InfoTypeTransformationSchema.infer

export const GooglePrivacyDlpV2InfoTypeTransformationsSchema = type({
  'transformations?': type(GooglePrivacyDlpV2InfoTypeTransformationSchema)
    .array()
    .describe(
      'Required. Transformation for each infoType. Cannot specify more than one for a given infoType.',
    ),
}).describe(
  'A type of transformation that will scan unstructured text and apply various `PrimitiveTransformation`s to each finding, where the transformation is applied to only values that were identified as a specific info_type.',
)

export type GooglePrivacyDlpV2InfoTypeTransformations =
  typeof GooglePrivacyDlpV2InfoTypeTransformationsSchema.infer

export const GooglePrivacyDlpV2ConditionSchema = type({
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Required. Field within the record this condition is evaluated against.',
  ),
  'operator?': type(
    "'RELATIONAL_OPERATOR_UNSPECIFIED' | 'EQUAL_TO' | 'NOT_EQUAL_TO' | 'GREATER_THAN' | 'LESS_THAN' | 'GREATER_THAN_OR_EQUALS' | 'LESS_THAN_OR_EQUALS' | 'EXISTS'",
  ).describe('Required. Operator used to compare the field or infoType to the value.'),
  'value?': GooglePrivacyDlpV2ValueSchema.describe(
    'Value to compare against. [Mandatory, except for `EXISTS` tests.]',
  ),
}).describe(
  "The field type of `value` and `field` do not need to match to be considered equal, but not all comparisons are possible. EQUAL_TO and NOT_EQUAL_TO attempt to compare even with incompatible types, but all other comparisons are invalid with incompatible types. A `value` of type: - `string` can be compared against all other types - `boolean` can only be compared against other booleans - `integer` can be compared against doubles or a string if the string value can be parsed as an integer. - `double` can be compared against integers or a string if the string can be parsed as a double. - `Timestamp` can be compared against strings in RFC 3339 date string format. - `TimeOfDay` can be compared against timestamps and strings in the format of 'HH:mm:ss'. If we fail to compare do to type mismatch, a warning will be given and the condition will evaluate to false.",
)

export type GooglePrivacyDlpV2Condition = typeof GooglePrivacyDlpV2ConditionSchema.infer

export const GooglePrivacyDlpV2ConditionsSchema = type({
  'conditions?': type(GooglePrivacyDlpV2ConditionSchema)
    .array()
    .describe('A collection of conditions.'),
}).describe('A collection of conditions.')

export type GooglePrivacyDlpV2Conditions = typeof GooglePrivacyDlpV2ConditionsSchema.infer

export const GooglePrivacyDlpV2ExpressionsSchema = type({
  'conditions?': GooglePrivacyDlpV2ConditionsSchema.describe(
    'Conditions to apply to the expression.',
  ),
  'logicalOperator?': type("'LOGICAL_OPERATOR_UNSPECIFIED' | 'AND'").describe(
    'The operator to apply to the result of conditions. Default and currently only supported value is `AND`.',
  ),
}).describe('An expression, consisting of an operator and conditions.')

export type GooglePrivacyDlpV2Expressions = typeof GooglePrivacyDlpV2ExpressionsSchema.infer

export const GooglePrivacyDlpV2RecordConditionSchema = type({
  'expressions?': GooglePrivacyDlpV2ExpressionsSchema.describe('An expression.'),
}).describe('A condition for determining whether a transformation should be applied to a field.')

export type GooglePrivacyDlpV2RecordCondition = typeof GooglePrivacyDlpV2RecordConditionSchema.infer

export const GooglePrivacyDlpV2FieldTransformationSchema = type({
  'condition?': GooglePrivacyDlpV2RecordConditionSchema.describe(
    'Only apply the transformation if the condition evaluates to true for the given `RecordCondition`. The conditions are allowed to reference fields that are not used in the actual transformation. Example Use Cases: - Apply a different bucket transformation to an age column if the zip code column for the same record is within a specific range. - Redact a field if the date of birth field is greater than 85.',
  ),
  'fields?': type(GooglePrivacyDlpV2FieldIdSchema)
    .array()
    .describe(
      'Required. Input field(s) to apply the transformation to. When you have columns that reference their position within a list, omit the index from the FieldId. FieldId name matching ignores the index. For example, instead of "contact.nums[0].type", use "contact.nums.type".',
    ),
  'infoTypeTransformations?': GooglePrivacyDlpV2InfoTypeTransformationsSchema.describe(
    'Treat the contents of the field as free text, and selectively transform content that matches an `InfoType`.',
  ),
  'primitiveTransformation?': GooglePrivacyDlpV2PrimitiveTransformationSchema.describe(
    'Apply the transformation to the entire field.',
  ),
}).describe('The transformation to apply to the field.')

export type GooglePrivacyDlpV2FieldTransformation =
  typeof GooglePrivacyDlpV2FieldTransformationSchema.infer

export const GooglePrivacyDlpV2RecordSuppressionSchema = type({
  'condition?': GooglePrivacyDlpV2RecordConditionSchema.describe(
    'A condition that when it evaluates to true will result in the record being evaluated to be suppressed from the transformed content.',
  ),
}).describe('Configuration to suppress records whose suppression conditions evaluate to true.')

export type GooglePrivacyDlpV2RecordSuppression =
  typeof GooglePrivacyDlpV2RecordSuppressionSchema.infer

export const GooglePrivacyDlpV2RecordTransformationsSchema = type({
  'fieldTransformations?': type(GooglePrivacyDlpV2FieldTransformationSchema)
    .array()
    .describe('Transform the record by applying various field transformations.'),
  'recordSuppressions?': type(GooglePrivacyDlpV2RecordSuppressionSchema)
    .array()
    .describe(
      'Configuration defining which records get suppressed entirely. Records that match any suppression rule are omitted from the output.',
    ),
}).describe('A type of transformation that is applied over structured data such as a table.')

export type GooglePrivacyDlpV2RecordTransformations =
  typeof GooglePrivacyDlpV2RecordTransformationsSchema.infer

export const GooglePrivacyDlpV2LeaveUntransformedSchema = type({}).describe(
  'Skips the data without modifying it if the requested transformation would cause an error. For example, if a `DateShift` transformation were applied an an IP address, this mode would leave the IP address unchanged in the response.',
)

export type GooglePrivacyDlpV2LeaveUntransformed =
  typeof GooglePrivacyDlpV2LeaveUntransformedSchema.infer

export const GooglePrivacyDlpV2ThrowErrorSchema = type({}).describe(
  'Throw an error and fail the request when a transformation error occurs.',
)

export type GooglePrivacyDlpV2ThrowError = typeof GooglePrivacyDlpV2ThrowErrorSchema.infer

export const GooglePrivacyDlpV2TransformationErrorHandlingSchema = type({
  'leaveUntransformed?': GooglePrivacyDlpV2LeaveUntransformedSchema.describe('Ignore errors'),
  'throwError?': GooglePrivacyDlpV2ThrowErrorSchema.describe('Throw an error'),
}).describe(
  'How to handle transformation errors during de-identification. A transformation error occurs when the requested transformation is incompatible with the data. For example, trying to de-identify an IP address using a `DateShift` transformation would result in a transformation error, since date info cannot be extracted from an IP address. Information about any incompatible transformations, and how they were handled, is returned in the response as part of the `TransformationOverviews`.',
)

export type GooglePrivacyDlpV2TransformationErrorHandling =
  typeof GooglePrivacyDlpV2TransformationErrorHandlingSchema.infer

export const GooglePrivacyDlpV2DeidentifyConfigSchema = type({
  'imageTransformations?': GooglePrivacyDlpV2ImageTransformationsSchema.describe(
    'Treat the dataset as an image and redact.',
  ),
  'infoTypeTransformations?': GooglePrivacyDlpV2InfoTypeTransformationsSchema.describe(
    'Treat the dataset as free-form text and apply the same free text transformation everywhere.',
  ),
  'recordTransformations?': GooglePrivacyDlpV2RecordTransformationsSchema.describe(
    'Treat the dataset as structured. Transformations can be applied to specific locations within structured datasets, such as transforming a column within a table.',
  ),
  'transformationErrorHandling?': GooglePrivacyDlpV2TransformationErrorHandlingSchema.describe(
    'Mode for handling transformation errors. If left unspecified, the default mode is `TransformationErrorHandling.ThrowError`.',
  ),
}).describe('The configuration that controls how the data will change.')

export type GooglePrivacyDlpV2DeidentifyConfig =
  typeof GooglePrivacyDlpV2DeidentifyConfigSchema.infer

export const GooglePrivacyDlpV2DeidentifyTemplateSchema = type({
  'createTime?': type('string').describe(
    'Output only. The creation timestamp of an inspectTemplate.',
  ),
  'deidentifyConfig?': GooglePrivacyDlpV2DeidentifyConfigSchema.describe(
    'The core content of the template.',
  ),
  'description?': type('string').describe('Short description (max 256 chars).'),
  'displayName?': type('string').describe('Display name (max 256 chars).'),
  'name?': type('string').describe(
    'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of an inspectTemplate.',
  ),
}).describe(
  'DeidentifyTemplates contains instructions on how to de-identify content. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
)

export type GooglePrivacyDlpV2DeidentifyTemplate =
  typeof GooglePrivacyDlpV2DeidentifyTemplateSchema.infer

export const GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema = type({
  'snapshotDeidentifyTemplate?': GooglePrivacyDlpV2DeidentifyTemplateSchema.describe(
    'Snapshot of the state of the DeidentifyTemplate from the Deidentify action at the time this job was run.',
  ),
  'snapshotImageRedactTemplate?': GooglePrivacyDlpV2DeidentifyTemplateSchema.describe(
    'Snapshot of the state of the image redact DeidentifyTemplate from the Deidentify action at the time this job was run.',
  ),
  'snapshotStructuredDeidentifyTemplate?': GooglePrivacyDlpV2DeidentifyTemplateSchema.describe(
    'Snapshot of the state of the structured DeidentifyTemplate from the Deidentify action at the time this job was run.',
  ),
}).describe('De-id options.')

export type GooglePrivacyDlpV2RequestedDeidentifyOptions =
  typeof GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema.infer

export const GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema = type({
  'deidentifyStats?': GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema.describe(
    'Stats about de-identification.',
  ),
  'requestedOptions?': GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema.describe(
    'De-identification config used for the request.',
  ),
}).describe('The results of a Deidentify action from an Inspect job.')

export type GooglePrivacyDlpV2DeidentifyDataSourceDetails =
  typeof GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema.infer

export const GooglePrivacyDlpV2ActionDetailsSchema = type({
  'deidentifyDetails?': GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema.describe(
    'Outcome of a de-identification action.',
  ),
}).describe('The results of an Action.')

export type GooglePrivacyDlpV2ActionDetails = typeof GooglePrivacyDlpV2ActionDetailsSchema.infer

export const GooglePrivacyDlpV2ActivateJobTriggerRequestSchema = type({}).describe(
  'Request message for ActivateJobTrigger.',
)

export type GooglePrivacyDlpV2ActivateJobTriggerRequest =
  typeof GooglePrivacyDlpV2ActivateJobTriggerRequestSchema.infer

export const GooglePrivacyDlpV2ValueFrequencySchema = type({
  'count?': type('string').describe('How many times the value is contained in the field.'),
  'value?': GooglePrivacyDlpV2ValueSchema.describe('A value contained in the field in question.'),
}).describe('A value of a field, including its frequency.')

export type GooglePrivacyDlpV2ValueFrequency = typeof GooglePrivacyDlpV2ValueFrequencySchema.infer

export const GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema = type({
  'bucketSize?': type('string').describe('Total number of values in this bucket.'),
  'bucketValueCount?': type('string').describe('Total number of distinct values in this bucket.'),
  'bucketValues?': type(GooglePrivacyDlpV2ValueFrequencySchema)
    .array()
    .describe(
      'Sample of value frequencies in this bucket. The total number of values returned per bucket is capped at 20.',
    ),
  'valueFrequencyLowerBound?': type('string').describe(
    'Lower bound on the value frequency of the values in this bucket.',
  ),
  'valueFrequencyUpperBound?': type('string').describe(
    'Upper bound on the value frequency of the values in this bucket.',
  ),
}).describe('Histogram of value frequencies in the column.')

export type GooglePrivacyDlpV2CategoricalStatsHistogramBucket =
  typeof GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema.infer

export const GooglePrivacyDlpV2CategoricalStatsResultSchema = type({
  'valueFrequencyHistogramBuckets?': type(GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema)
    .array()
    .describe('Histogram of value frequencies in the column.'),
}).describe('Result of the categorical stats computation.')

export type GooglePrivacyDlpV2CategoricalStatsResult =
  typeof GooglePrivacyDlpV2CategoricalStatsResultSchema.infer

export const GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema = type({
  'estimatedProbability?': type('number').describe(
    'The estimated probability that a given individual sharing these quasi-identifier values is in the dataset. This value, typically called δ, is the ratio between the number of records in the dataset with these quasi-identifier values, and the total number of individuals (inside *and* outside the dataset) with these quasi-identifier values. For example, if there are 15 individuals in the dataset who share the same quasi-identifier values, and an estimated 100 people in the entire population with these values, then δ is 0.15.',
  ),
  'quasiIdsValues?': type(GooglePrivacyDlpV2ValueSchema)
    .array()
    .describe('The quasi-identifier values.'),
}).describe('A tuple of values for the quasi-identifier columns.')

export type GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValues =
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema.infer

export const GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema = type({
  'bucketSize?': type('string').describe('Number of records within these probability bounds.'),
  'bucketValueCount?': type('string').describe(
    'Total number of distinct quasi-identifier tuple values in this bucket.',
  ),
  'bucketValues?': type(GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema)
    .array()
    .describe(
      'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
    ),
  'maxProbability?': type('number').describe('Always greater than or equal to min_probability.'),
  'minProbability?': type('number').describe('Between 0 and 1.'),
}).describe(
  'A DeltaPresenceEstimationHistogramBucket message with the following values: min_probability: 0.1 max_probability: 0.2 frequency: 42 means that there are 42 records for which δ is in [0.1, 0.2). An important particular case is when min_probability = max_probability = 1: then, every individual who shares this quasi-identifier combination is in the dataset.',
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucket =
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema.infer

export const GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema = type({
  'deltaPresenceEstimationHistogram?': type(
    GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema,
  )
    .array()
    .describe(
      "The intervals [min_probability, max_probability) do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_probability: 0, max_probability: 0.1, frequency: 17} {min_probability: 0.2, max_probability: 0.3, frequency: 42} {min_probability: 0.3, max_probability: 0.4, frequency: 99} mean that there are no record with an estimated probability in [0.1, 0.2) nor larger or equal to 0.4.",
    ),
}).describe(
  'Result of the δ-presence computation. Note that these results are an estimation, not exact values.',
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationResult =
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema.infer

export const GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema = type({
  'equivalenceClassSize?': type('string').describe(
    'Size of the equivalence class, for example number of rows with the above set of values.',
  ),
  'quasiIdsValues?': type(GooglePrivacyDlpV2ValueSchema)
    .array()
    .describe(
      'Set of values defining the equivalence class. One value per quasi-identifier column in the original KAnonymity metric message. The order is always the same as the original request.',
    ),
}).describe("The set of columns' values that share the same ldiversity value")

export type GooglePrivacyDlpV2KAnonymityEquivalenceClass =
  typeof GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema.infer

export const GooglePrivacyDlpV2KAnonymityHistogramBucketSchema = type({
  'bucketSize?': type('string').describe('Total number of equivalence classes in this bucket.'),
  'bucketValueCount?': type('string').describe(
    'Total number of distinct equivalence classes in this bucket.',
  ),
  'bucketValues?': type(GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema)
    .array()
    .describe(
      'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
    ),
  'equivalenceClassSizeLowerBound?': type('string').describe(
    'Lower bound on the size of the equivalence classes in this bucket.',
  ),
  'equivalenceClassSizeUpperBound?': type('string').describe(
    'Upper bound on the size of the equivalence classes in this bucket.',
  ),
}).describe('Histogram of k-anonymity equivalence classes.')

export type GooglePrivacyDlpV2KAnonymityHistogramBucket =
  typeof GooglePrivacyDlpV2KAnonymityHistogramBucketSchema.infer

export const GooglePrivacyDlpV2KAnonymityResultSchema = type({
  'equivalenceClassHistogramBuckets?': type(GooglePrivacyDlpV2KAnonymityHistogramBucketSchema)
    .array()
    .describe('Histogram of k-anonymity equivalence classes.'),
}).describe('Result of the k-anonymity computation.')

export type GooglePrivacyDlpV2KAnonymityResult =
  typeof GooglePrivacyDlpV2KAnonymityResultSchema.infer

export const GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema = type({
  'estimatedAnonymity?': type('string').describe(
    'The estimated anonymity for these quasi-identifier values.',
  ),
  'quasiIdsValues?': type(GooglePrivacyDlpV2ValueSchema)
    .array()
    .describe('The quasi-identifier values.'),
}).describe('A tuple of values for the quasi-identifier columns.')

export type GooglePrivacyDlpV2KMapEstimationQuasiIdValues =
  typeof GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema.infer

export const GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema = type({
  'bucketSize?': type('string').describe('Number of records within these anonymity bounds.'),
  'bucketValueCount?': type('string').describe(
    'Total number of distinct quasi-identifier tuple values in this bucket.',
  ),
  'bucketValues?': type(GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema)
    .array()
    .describe(
      'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
    ),
  'maxAnonymity?': type('string').describe('Always greater than or equal to min_anonymity.'),
  'minAnonymity?': type('string').describe('Always positive.'),
}).describe(
  'A KMapEstimationHistogramBucket message with the following values: min_anonymity: 3 max_anonymity: 5 frequency: 42 means that there are 42 records whose quasi-identifier values correspond to 3, 4 or 5 people in the overlying population. An important particular case is when min_anonymity = max_anonymity = 1: the frequency field then corresponds to the number of uniquely identifiable records.',
)

export type GooglePrivacyDlpV2KMapEstimationHistogramBucket =
  typeof GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema.infer

export const GooglePrivacyDlpV2KMapEstimationResultSchema = type({
  'kMapEstimationHistogram?': type(GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema)
    .array()
    .describe(
      "The intervals [min_anonymity, max_anonymity] do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_anonymity: 1, max_anonymity: 1, frequency: 17} {min_anonymity: 2, max_anonymity: 3, frequency: 42} {min_anonymity: 5, max_anonymity: 10, frequency: 99} mean that there are no record with an estimated anonymity of 4, 5, or larger than 10.",
    ),
}).describe(
  'Result of the reidentifiability analysis. Note that these results are an estimation, not exact values.',
)

export type GooglePrivacyDlpV2KMapEstimationResult =
  typeof GooglePrivacyDlpV2KMapEstimationResultSchema.infer

export const GooglePrivacyDlpV2LDiversityEquivalenceClassSchema = type({
  'equivalenceClassSize?': type('string').describe('Size of the k-anonymity equivalence class.'),
  'numDistinctSensitiveValues?': type('string').describe(
    'Number of distinct sensitive values in this equivalence class.',
  ),
  'quasiIdsValues?': type(GooglePrivacyDlpV2ValueSchema)
    .array()
    .describe(
      'Quasi-identifier values defining the k-anonymity equivalence class. The order is always the same as the original request.',
    ),
  'topSensitiveValues?': type(GooglePrivacyDlpV2ValueFrequencySchema)
    .array()
    .describe('Estimated frequencies of top sensitive values.'),
}).describe("The set of columns' values that share the same ldiversity value.")

export type GooglePrivacyDlpV2LDiversityEquivalenceClass =
  typeof GooglePrivacyDlpV2LDiversityEquivalenceClassSchema.infer

export const GooglePrivacyDlpV2LDiversityHistogramBucketSchema = type({
  'bucketSize?': type('string').describe('Total number of equivalence classes in this bucket.'),
  'bucketValueCount?': type('string').describe(
    'Total number of distinct equivalence classes in this bucket.',
  ),
  'bucketValues?': type(GooglePrivacyDlpV2LDiversityEquivalenceClassSchema)
    .array()
    .describe(
      'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
    ),
  'sensitiveValueFrequencyLowerBound?': type('string').describe(
    'Lower bound on the sensitive value frequencies of the equivalence classes in this bucket.',
  ),
  'sensitiveValueFrequencyUpperBound?': type('string').describe(
    'Upper bound on the sensitive value frequencies of the equivalence classes in this bucket.',
  ),
}).describe('Histogram of l-diversity equivalence class sensitive value frequencies.')

export type GooglePrivacyDlpV2LDiversityHistogramBucket =
  typeof GooglePrivacyDlpV2LDiversityHistogramBucketSchema.infer

export const GooglePrivacyDlpV2LDiversityResultSchema = type({
  'sensitiveValueFrequencyHistogramBuckets?': type(
    GooglePrivacyDlpV2LDiversityHistogramBucketSchema,
  )
    .array()
    .describe('Histogram of l-diversity equivalence class sensitive value frequencies.'),
}).describe('Result of the l-diversity computation.')

export type GooglePrivacyDlpV2LDiversityResult =
  typeof GooglePrivacyDlpV2LDiversityResultSchema.infer

export const GooglePrivacyDlpV2NumericalStatsResultSchema = type({
  'maxValue?': GooglePrivacyDlpV2ValueSchema.describe('Maximum value appearing in the column.'),
  'minValue?': GooglePrivacyDlpV2ValueSchema.describe('Minimum value appearing in the column.'),
  'quantileValues?': type(GooglePrivacyDlpV2ValueSchema)
    .array()
    .describe(
      'List of 99 values that partition the set of field values into 100 equal sized buckets.',
    ),
}).describe('Result of the numerical stats computation.')

export type GooglePrivacyDlpV2NumericalStatsResult =
  typeof GooglePrivacyDlpV2NumericalStatsResultSchema.infer

export const GooglePrivacyDlpV2CategoricalStatsConfigSchema = type({
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Field to compute categorical stats on. All column types are supported except for arrays and structs. However, it may be more informative to use NumericalStats when the field type is supported, depending on the data.',
  ),
}).describe(
  'Compute numerical stats over an individual column, including number of distinct values and value count distribution.',
)

export type GooglePrivacyDlpV2CategoricalStatsConfig =
  typeof GooglePrivacyDlpV2CategoricalStatsConfigSchema.infer

export const GooglePrivacyDlpV2QuasiIdentifierFieldSchema = type({
  'customTag?': type('string').describe(
    'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
  ),
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe('Identifies the column.'),
}).describe(
  'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
)

export type GooglePrivacyDlpV2QuasiIdentifierField =
  typeof GooglePrivacyDlpV2QuasiIdentifierFieldSchema.infer

export const GooglePrivacyDlpV2StatisticalTableSchema = type({
  'quasiIds?': type(GooglePrivacyDlpV2QuasiIdentifierFieldSchema)
    .array()
    .describe('Required. Quasi-identifier columns.'),
  'relativeFrequency?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
  ),
  'table?': GooglePrivacyDlpV2BigQueryTableSchema.describe('Required. Auxiliary table location.'),
}).describe(
  'An auxiliary table containing statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
)

export type GooglePrivacyDlpV2StatisticalTable =
  typeof GooglePrivacyDlpV2StatisticalTableSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const GooglePrivacyDlpV2QuasiIdSchema = type({
  'customTag?': type('string').describe(
    'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
  ),
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe('Required. Identifies the column.'),
  'inferred?': GoogleProtobufEmptySchema.describe(
    'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
  ),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
  ),
}).describe('A column with a semantic tag attached.')

export type GooglePrivacyDlpV2QuasiId = typeof GooglePrivacyDlpV2QuasiIdSchema.infer

export const GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema = type({
  'auxiliaryTables?': type(GooglePrivacyDlpV2StatisticalTableSchema)
    .array()
    .describe(
      'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers field must appear in exactly one field of one auxiliary table.',
    ),
  'quasiIds?': type(GooglePrivacyDlpV2QuasiIdSchema)
    .array()
    .describe(
      'Required. Fields considered to be quasi-identifiers. No two fields can have the same tag.',
    ),
  'regionCode?': type('string').describe(
    'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
  ),
}).describe(
  'δ-presence metric, used to estimate how likely it is for an attacker to figure out that one given individual appears in a de-identified dataset. Similarly to the k-map metric, we cannot compute δ-presence exactly without knowing the attack dataset, so we use a statistical model instead.',
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationConfig =
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema.infer

export const GooglePrivacyDlpV2EntityIdSchema = type({
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Composite key indicating which field contains the entity identifier.',
  ),
}).describe(
  'An entity in a dataset is a field or set of fields that correspond to a single person. For example, in medical records the `EntityId` might be a patient identifier, or for financial records it might be an account identifier. This message is used when generalizations or analysis must take into account that multiple rows correspond to the same entity.',
)

export type GooglePrivacyDlpV2EntityId = typeof GooglePrivacyDlpV2EntityIdSchema.infer

export const GooglePrivacyDlpV2KAnonymityConfigSchema = type({
  'entityId?': GooglePrivacyDlpV2EntityIdSchema.describe(
    'Message indicating that multiple rows might be associated to a single individual. If the same entity_id is associated to multiple quasi-identifier tuples over distinct rows, we consider the entire collection of tuples as the composite quasi-identifier. This collection is a multiset: the order in which the different tuples appear in the dataset is ignored, but their frequency is taken into account. Important note: a maximum of 1000 rows can be associated to a single entity ID. If more rows are associated with the same entity ID, some might be ignored.',
  ),
  'quasiIds?': type(GooglePrivacyDlpV2FieldIdSchema)
    .array()
    .describe(
      'Set of fields to compute k-anonymity over. When multiple fields are specified, they are considered a single composite key. Structs and repeated data types are not supported; however, nested fields are supported so long as they are not structs themselves or nested within a repeated field.',
    ),
}).describe('k-anonymity metric, used for analysis of reidentification risk.')

export type GooglePrivacyDlpV2KAnonymityConfig =
  typeof GooglePrivacyDlpV2KAnonymityConfigSchema.infer

export const GooglePrivacyDlpV2QuasiIdFieldSchema = type({
  'customTag?': type('string').describe('A auxiliary field.'),
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe('Identifies the column.'),
}).describe(
  'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
)

export type GooglePrivacyDlpV2QuasiIdField = typeof GooglePrivacyDlpV2QuasiIdFieldSchema.infer

export const GooglePrivacyDlpV2AuxiliaryTableSchema = type({
  'quasiIds?': type(GooglePrivacyDlpV2QuasiIdFieldSchema)
    .array()
    .describe('Required. Quasi-identifier columns.'),
  'relativeFrequency?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
  ),
  'table?': GooglePrivacyDlpV2BigQueryTableSchema.describe('Required. Auxiliary table location.'),
}).describe(
  'An auxiliary table contains statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
)

export type GooglePrivacyDlpV2AuxiliaryTable = typeof GooglePrivacyDlpV2AuxiliaryTableSchema.infer

export const GooglePrivacyDlpV2TaggedFieldSchema = type({
  'customTag?': type('string').describe(
    'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
  ),
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe('Required. Identifies the column.'),
  'inferred?': GoogleProtobufEmptySchema.describe(
    'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
  ),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
  ),
}).describe('A column with a semantic tag attached.')

export type GooglePrivacyDlpV2TaggedField = typeof GooglePrivacyDlpV2TaggedFieldSchema.infer

export const GooglePrivacyDlpV2KMapEstimationConfigSchema = type({
  'auxiliaryTables?': type(GooglePrivacyDlpV2AuxiliaryTableSchema)
    .array()
    .describe(
      'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers column must appear in exactly one column of one auxiliary table.',
    ),
  'quasiIds?': type(GooglePrivacyDlpV2TaggedFieldSchema)
    .array()
    .describe(
      'Required. Fields considered to be quasi-identifiers. No two columns can have the same tag.',
    ),
  'regionCode?': type('string').describe(
    'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
  ),
}).describe(
  'Reidentifiability metric. This corresponds to a risk model similar to what is called "journalist risk" in the literature, except the attack dataset is statistically modeled instead of being perfectly known. This can be done using publicly available data (like the US Census), or using a custom statistical model (indicated as one or several BigQuery tables), or by extrapolating from the distribution of values in the input dataset.',
)

export type GooglePrivacyDlpV2KMapEstimationConfig =
  typeof GooglePrivacyDlpV2KMapEstimationConfigSchema.infer

export const GooglePrivacyDlpV2LDiversityConfigSchema = type({
  'quasiIds?': type(GooglePrivacyDlpV2FieldIdSchema)
    .array()
    .describe(
      'Set of quasi-identifiers indicating how equivalence classes are defined for the l-diversity computation. When multiple fields are specified, they are considered a single composite key.',
    ),
  'sensitiveAttribute?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Sensitive field for computing the l-value.',
  ),
}).describe('l-diversity metric, used for analysis of reidentification risk.')

export type GooglePrivacyDlpV2LDiversityConfig =
  typeof GooglePrivacyDlpV2LDiversityConfigSchema.infer

export const GooglePrivacyDlpV2NumericalStatsConfigSchema = type({
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Field to compute numerical stats on. Supported types are integer, float, date, datetime, timestamp, time.',
  ),
}).describe('Compute numerical stats over an individual column, including min, max, and quantiles.')

export type GooglePrivacyDlpV2NumericalStatsConfig =
  typeof GooglePrivacyDlpV2NumericalStatsConfigSchema.infer

export const GooglePrivacyDlpV2PrivacyMetricSchema = type({
  'categoricalStatsConfig?':
    GooglePrivacyDlpV2CategoricalStatsConfigSchema.describe('Categorical stats'),
  'deltaPresenceEstimationConfig?':
    GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema.describe('delta-presence'),
  'kAnonymityConfig?': GooglePrivacyDlpV2KAnonymityConfigSchema.describe('K-anonymity'),
  'kMapEstimationConfig?': GooglePrivacyDlpV2KMapEstimationConfigSchema.describe('k-map'),
  'lDiversityConfig?': GooglePrivacyDlpV2LDiversityConfigSchema.describe('l-diversity'),
  'numericalStatsConfig?': GooglePrivacyDlpV2NumericalStatsConfigSchema.describe('Numerical stats'),
}).describe('Privacy metric to compute for reidentification risk analysis.')

export type GooglePrivacyDlpV2PrivacyMetric = typeof GooglePrivacyDlpV2PrivacyMetricSchema.infer

export const GooglePrivacyDlpV2RiskAnalysisJobConfigSchema = type({
  'actions?': type(GooglePrivacyDlpV2ActionSchema)
    .array()
    .describe(
      'Actions to execute at the completion of the job. Are executed in the order provided.',
    ),
  'privacyMetric?': GooglePrivacyDlpV2PrivacyMetricSchema.describe('Privacy metric to compute.'),
  'sourceTable?': GooglePrivacyDlpV2BigQueryTableSchema.describe(
    'Input dataset to compute metrics over.',
  ),
}).describe(
  'Configuration for a risk analysis job. See https://cloud.google.com/dlp/docs/concepts-risk-analysis to learn more.',
)

export type GooglePrivacyDlpV2RiskAnalysisJobConfig =
  typeof GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.infer

export const GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema = type({
  'jobConfig?': GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.describe(
    'The job config for the risk job.',
  ),
}).describe('Risk analysis options.')

export type GooglePrivacyDlpV2RequestedRiskAnalysisOptions =
  typeof GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema.infer

export const GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema = type({
  'categoricalStatsResult?': GooglePrivacyDlpV2CategoricalStatsResultSchema.describe(
    'Categorical stats result',
  ),
  'deltaPresenceEstimationResult?':
    GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema.describe('Delta-presence result'),
  'kAnonymityResult?': GooglePrivacyDlpV2KAnonymityResultSchema.describe('K-anonymity result'),
  'kMapEstimationResult?': GooglePrivacyDlpV2KMapEstimationResultSchema.describe('K-map result'),
  'lDiversityResult?': GooglePrivacyDlpV2LDiversityResultSchema.describe('L-divesity result'),
  'numericalStatsResult?':
    GooglePrivacyDlpV2NumericalStatsResultSchema.describe('Numerical stats result'),
  'requestedOptions?': GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema.describe(
    'The configuration used for this job.',
  ),
  'requestedPrivacyMetric?': GooglePrivacyDlpV2PrivacyMetricSchema.describe(
    'Privacy metric to compute.',
  ),
  'requestedSourceTable?': GooglePrivacyDlpV2BigQueryTableSchema.describe(
    'Input dataset to compute metrics over.',
  ),
}).describe('Result of a risk analysis operation request.')

export type GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails =
  typeof GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema.infer

export const GooglePrivacyDlpV2BigQueryFieldSchema = type({
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe('Designated field in the BigQuery table.'),
  'table?': GooglePrivacyDlpV2BigQueryTableSchema.describe('Source table of the field.'),
}).describe('Message defining a field of a BigQuery table.')

export type GooglePrivacyDlpV2BigQueryField = typeof GooglePrivacyDlpV2BigQueryFieldSchema.infer

export const GooglePrivacyDlpV2BigQueryKeySchema = type({
  'rowNumber?': type('string').describe(
    'Row number inferred at the time the table was scanned. This value is nondeterministic, cannot be queried, and may be null for inspection jobs. To locate findings within a table, specify `inspect_job.storage_config.big_query_options.identifying_fields` in `CreateDlpJobRequest`.',
  ),
  'tableReference?': GooglePrivacyDlpV2BigQueryTableSchema.describe(
    'Complete BigQuery table reference.',
  ),
}).describe('Row key for identifying a record in BigQuery table.')

export type GooglePrivacyDlpV2BigQueryKey = typeof GooglePrivacyDlpV2BigQueryKeySchema.infer

export const GooglePrivacyDlpV2BigQueryOptionsSchema = type({
  'excludedFields?': type(GooglePrivacyDlpV2FieldIdSchema)
    .array()
    .describe(
      'References to fields excluded from scanning. This allows you to skip inspection of entire columns which you know have no findings.',
    ),
  'identifyingFields?': type(GooglePrivacyDlpV2FieldIdSchema)
    .array()
    .describe(
      'Table fields that may uniquely identify a row within the table. When `actions.saveFindings.outputConfig.table` is specified, the values of columns specified here are available in the output table under `location.content_locations.record_location.record_key.id_values`. Nested fields such as `person.birthdate.year` are allowed.',
    ),
  'includedFields?': type(GooglePrivacyDlpV2FieldIdSchema)
    .array()
    .describe('Limit scanning only to these fields.'),
  'rowsLimit?': type('string').describe(
    'Max number of rows to scan. If the table has more rows than this value, the rest of the rows are omitted. If not set, or if set to 0, all rows will be scanned. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
  ),
  'rowsLimitPercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max percentage of rows to scan. The rest are omitted. The number of rows scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
  ),
  'sampleMethod?': "'SAMPLE_METHOD_UNSPECIFIED' | 'TOP' | 'RANDOM_START'",
  'tableReference?': GooglePrivacyDlpV2BigQueryTableSchema.describe(
    'Complete BigQuery table reference.',
  ),
}).describe('Options defining BigQuery table and row identifiers.')

export type GooglePrivacyDlpV2BigQueryOptions = typeof GooglePrivacyDlpV2BigQueryOptionsSchema.infer

export const GooglePrivacyDlpV2BoundingBoxSchema = type({
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Height of the bounding box in pixels.',
  ),
  'left?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Left coordinate of the bounding box. (0,0) is upper left.',
  ),
  'top?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Top coordinate of the bounding box. (0,0) is upper left.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Width of the bounding box in pixels.',
  ),
}).describe('Bounding box encompassing detected text within an image.')

export type GooglePrivacyDlpV2BoundingBox = typeof GooglePrivacyDlpV2BoundingBoxSchema.infer

export const GooglePrivacyDlpV2ByteContentItemSchema = type({
  'data?': type('string').describe('Content data to inspect or redact.'),
  'type?': type(
    "'BYTES_TYPE_UNSPECIFIED' | 'IMAGE' | 'IMAGE_JPEG' | 'IMAGE_BMP' | 'IMAGE_PNG' | 'IMAGE_SVG' | 'TEXT_UTF8' | 'WORD_DOCUMENT' | 'PDF' | 'POWERPOINT_DOCUMENT' | 'EXCEL_DOCUMENT' | 'AVRO' | 'CSV' | 'TSV'",
  ).describe('The type of data stored in the bytes string. Default will be TEXT_UTF8.'),
}).describe('Container for bytes to inspect or redact.')

export type GooglePrivacyDlpV2ByteContentItem = typeof GooglePrivacyDlpV2ByteContentItemSchema.infer

export const GooglePrivacyDlpV2CancelDlpJobRequestSchema = type({}).describe(
  'The request message for canceling a DLP job.',
)

export type GooglePrivacyDlpV2CancelDlpJobRequest =
  typeof GooglePrivacyDlpV2CancelDlpJobRequestSchema.infer

export const GooglePrivacyDlpV2CloudStorageFileSetSchema = type({
  'url?': type('string').describe(
    'The url, in the format `gs:///`. Trailing wildcard in the path is allowed.',
  ),
}).describe('Message representing a set of files in Cloud Storage.')

export type GooglePrivacyDlpV2CloudStorageFileSet =
  typeof GooglePrivacyDlpV2CloudStorageFileSetSchema.infer

export const GooglePrivacyDlpV2CloudStorageRegexFileSetSchema = type({
  'bucketName?': type('string').describe('The name of a Cloud Storage bucket. Required.'),
  'excludeRegex?': type('string[]').describe(
    'A list of regular expressions matching file paths to exclude. All files in the bucket that match at least one of these regular expressions will be excluded from the scan. Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
  ),
  'includeRegex?': type('string[]').describe(
    'A list of regular expressions matching file paths to include. All files in the bucket that match at least one of these regular expressions will be included in the set of files, except for those that also match an item in `exclude_regex`. Leaving this field empty will match all files by default (this is equivalent to including `.*` in the list). Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
  ),
}).describe(
  'Message representing a set of files in a Cloud Storage bucket. Regular expressions are used to allow fine-grained control over which files in the bucket to include. Included files are those that match at least one item in `include_regex` and do not match any items in `exclude_regex`. Note that a file that matches items from both lists will _not_ be included. For a match to occur, the entire file path (i.e., everything in the url after the bucket name) must match the regular expression. For example, given the input `{bucket_name: "mybucket", include_regex: ["directory1/.*"], exclude_regex: ["directory1/excluded.*"]}`: * `gs://mybucket/directory1/myfile` will be included * `gs://mybucket/directory1/directory2/myfile` will be included (`.*` matches across `/`) * `gs://mybucket/directory0/directory1/myfile` will _not_ be included (the full path doesn\'t match any items in `include_regex`) * `gs://mybucket/directory1/excludedfile` will _not_ be included (the path matches an item in `exclude_regex`) If `include_regex` is left empty, it will match all files by default (this is equivalent to setting `include_regex: [".*"]`). Some other common use cases: * `{bucket_name: "mybucket", exclude_regex: [".*\\.pdf"]}` will include all files in `mybucket` except for .pdf files * `{bucket_name: "mybucket", include_regex: ["directory/[^/]+"]}` will include all files directly under `gs://mybucket/directory/`, without matching across `/`',
)

export type GooglePrivacyDlpV2CloudStorageRegexFileSet =
  typeof GooglePrivacyDlpV2CloudStorageRegexFileSetSchema.infer

export const GooglePrivacyDlpV2FileSetSchema = type({
  'regexFileSet?': GooglePrivacyDlpV2CloudStorageRegexFileSetSchema.describe(
    'The regex-filtered set of files to scan. Exactly one of `url` or `regex_file_set` must be set.',
  ),
  'url?': type('string').describe(
    'The Cloud Storage url of the file(s) to scan, in the format `gs:///`. Trailing wildcard in the path is allowed. If the url ends in a trailing slash, the bucket or directory represented by the url will be scanned non-recursively (content in sub-directories will not be scanned). This means that `gs://mybucket/` is equivalent to `gs://mybucket/*`, and `gs://mybucket/directory/` is equivalent to `gs://mybucket/directory/*`. Exactly one of `url` or `regex_file_set` must be set.',
  ),
}).describe('Set of files to scan.')

export type GooglePrivacyDlpV2FileSet = typeof GooglePrivacyDlpV2FileSetSchema.infer

export const GooglePrivacyDlpV2CloudStorageOptionsSchema = type({
  'bytesLimitPerFile?': type('string').describe(
    "Max number of bytes to scan from a file. If a scanned file's size is bigger than this value then the rest of the bytes are omitted. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.",
  ),
  'bytesLimitPerFilePercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Max percentage of bytes to scan from a file. The rest are omitted. The number of bytes scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.',
  ),
  'fileSet?': GooglePrivacyDlpV2FileSetSchema.describe('The set of one or more files to scan.'),
  'fileTypes?': type(
    "'FILE_TYPE_UNSPECIFIED' | 'BINARY_FILE' | 'TEXT_FILE' | 'IMAGE' | 'WORD' | 'PDF' | 'AVRO' | 'CSV' | 'TSV' | 'POWERPOINT' | 'EXCEL'",
  )
    .array()
    .describe(
      "List of file type groups to include in the scan. If empty, all files are scanned and available data format processors are applied. In addition, the binary content of the selected files is always scanned as well. Images are scanned only as binary if the specified region does not support image inspection and no file_types were specified. Image inspection is restricted to 'global', 'us', 'asia', and 'europe'.",
    ),
  'filesLimitPercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Limits the number of files to scan to this percentage of the input FileSet. Number of files scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0.',
  ),
  'sampleMethod?': "'SAMPLE_METHOD_UNSPECIFIED' | 'TOP' | 'RANDOM_START'",
}).describe('Options defining a file or a set of files within a Cloud Storage bucket.')

export type GooglePrivacyDlpV2CloudStorageOptions =
  typeof GooglePrivacyDlpV2CloudStorageOptionsSchema.infer

export const GooglePrivacyDlpV2CloudStoragePathSchema = type({
  'path?': type('string').describe(
    'A url representing a file or path (no wildcards) in Cloud Storage. Example: gs://[BUCKET_NAME]/dictionary.txt',
  ),
}).describe('Message representing a single file or path in Cloud Storage.')

export type GooglePrivacyDlpV2CloudStoragePath =
  typeof GooglePrivacyDlpV2CloudStoragePathSchema.infer

export const GooglePrivacyDlpV2ContainerSchema = type({
  'fullPath?': type('string').describe(
    "A string representation of the full container name. Examples: - BigQuery: 'Project:DataSetId.TableId' - Cloud Storage: 'gs://Bucket/folders/filename.txt'",
  ),
  'projectId?': type('string').describe(
    'Project where the finding was found. Can be different from the project that owns the finding.',
  ),
  'relativePath?': type('string').describe(
    'The rest of the path after the root. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the relative path is `table_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the relative path is `folder/filename.txt`',
  ),
  'rootPath?': type('string').describe(
    'The root of the container. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the root is `dataset_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the root is `gs://bucket`',
  ),
  'type?': type('string').describe('Container type, for example BigQuery or Cloud Storage.'),
  'updateTime?': type('string').describe(
    "Findings container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
  ),
  'version?': type('string').describe(
    'Findings container version, if available ("generation" for Cloud Storage).',
  ),
}).describe(
  'Represents a container that may contain DLP findings. Examples of a container include a file, table, or database record.',
)

export type GooglePrivacyDlpV2Container = typeof GooglePrivacyDlpV2ContainerSchema.infer

export const GooglePrivacyDlpV2RowSchema = type({
  'values?': type(GooglePrivacyDlpV2ValueSchema).array().describe('Individual cells.'),
}).describe('Values of the row.')

export type GooglePrivacyDlpV2Row = typeof GooglePrivacyDlpV2RowSchema.infer

export const GooglePrivacyDlpV2TableSchema = type({
  'headers?': type(GooglePrivacyDlpV2FieldIdSchema).array().describe('Headers of the table.'),
  'rows?': type(GooglePrivacyDlpV2RowSchema).array().describe('Rows of the table.'),
}).describe(
  'Structured content to inspect. Up to 50,000 `Value`s per request allowed. See https://cloud.google.com/dlp/docs/inspecting-structured-text#inspecting_a_table to learn more.',
)

export type GooglePrivacyDlpV2Table = typeof GooglePrivacyDlpV2TableSchema.infer

export const GooglePrivacyDlpV2ContentItemSchema = type({
  'byteItem?': GooglePrivacyDlpV2ByteContentItemSchema.describe(
    'Content data to inspect or redact. Replaces `type` and `data`.',
  ),
  'table?': GooglePrivacyDlpV2TableSchema.describe(
    'Structured content for inspection. See https://cloud.google.com/dlp/docs/inspecting-text#inspecting_a_table to learn more.',
  ),
  'value?': type('string').describe('String data to inspect or redact.'),
})

export type GooglePrivacyDlpV2ContentItem = typeof GooglePrivacyDlpV2ContentItemSchema.infer

export const GooglePrivacyDlpV2DocumentLocationSchema = type({
  'fileOffset?': type('string').describe(
    'Offset of the line, from the beginning of the file, where the finding is located.',
  ),
}).describe('Location of a finding within a document.')

export type GooglePrivacyDlpV2DocumentLocation =
  typeof GooglePrivacyDlpV2DocumentLocationSchema.infer

export const GooglePrivacyDlpV2ImageLocationSchema = type({
  'boundingBoxes?': type(GooglePrivacyDlpV2BoundingBoxSchema)
    .array()
    .describe('Bounding boxes locating the pixels within the image containing the finding.'),
}).describe('Location of the finding within an image.')

export type GooglePrivacyDlpV2ImageLocation = typeof GooglePrivacyDlpV2ImageLocationSchema.infer

export const GooglePrivacyDlpV2StorageMetadataLabelSchema = type({ 'key?': 'string' }).describe(
  'Storage metadata label to indicate which metadata entry contains findings.',
)

export type GooglePrivacyDlpV2StorageMetadataLabel =
  typeof GooglePrivacyDlpV2StorageMetadataLabelSchema.infer

export const GooglePrivacyDlpV2MetadataLocationSchema = type({
  'storageLabel?': GooglePrivacyDlpV2StorageMetadataLabelSchema.describe('Storage metadata.'),
  'type?': type("'METADATATYPE_UNSPECIFIED' | 'STORAGE_METADATA'").describe(
    'Type of metadata containing the finding.',
  ),
}).describe('Metadata Location')

export type GooglePrivacyDlpV2MetadataLocation =
  typeof GooglePrivacyDlpV2MetadataLocationSchema.infer

export const GooglePrivacyDlpV2PartitionIdSchema = type({
  'namespaceId?': type('string').describe(
    'If not empty, the ID of the namespace to which the entities belong.',
  ),
  'projectId?': type('string').describe('The ID of the project to which the entities belong.'),
}).describe(
  'Datastore partition ID. A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty. A partition ID contains several dimensions: project ID and namespace ID.',
)

export type GooglePrivacyDlpV2PartitionId = typeof GooglePrivacyDlpV2PartitionIdSchema.infer

export const GooglePrivacyDlpV2PathElementSchema = type({
  'id?': type('string').describe(
    'The auto-allocated ID of the entity. Never equal to zero. Values less than zero are discouraged and may not be supported in the future.',
  ),
  'kind?': type('string').describe(
    'The kind of the entity. A kind matching regex `__.*__` is reserved/read-only. A kind must not contain more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
  ),
  'name?': type('string').describe(
    'The name of the entity. A name matching regex `__.*__` is reserved/read-only. A name must not be more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
  ),
}).describe(
  'A (kind, ID/name) pair used to construct a key path. If either name or ID is set, the element is complete. If neither is set, the element is incomplete.',
)

export type GooglePrivacyDlpV2PathElement = typeof GooglePrivacyDlpV2PathElementSchema.infer

export const GooglePrivacyDlpV2KeySchema = type({
  'partitionId?': GooglePrivacyDlpV2PartitionIdSchema.describe(
    'Entities are partitioned into subsets, currently identified by a project ID and namespace ID. Queries are scoped to a single partition.',
  ),
  'path?': type(GooglePrivacyDlpV2PathElementSchema)
    .array()
    .describe(
      "The entity path. An entity path consists of one or more elements composed of a kind and a string or numerical identifier, which identify entities. The first element identifies a _root entity_, the second element identifies a _child_ of the root entity, the third element identifies a child of the second entity, and so forth. The entities identified by all prefixes of the path are called the element's _ancestors_. A path can never be empty, and a path can have at most 100 elements.",
    ),
}).describe(
  "A unique identifier for a Datastore entity. If a key's partition ID or any of its path kinds or names are reserved/read-only, the key is reserved/read-only. A reserved/read-only key is forbidden in certain documented contexts.",
)

export type GooglePrivacyDlpV2Key = typeof GooglePrivacyDlpV2KeySchema.infer

export const GooglePrivacyDlpV2DatastoreKeySchema = type({
  'entityKey?': GooglePrivacyDlpV2KeySchema.describe('Datastore entity key.'),
}).describe('Record key for a finding in Cloud Datastore.')

export type GooglePrivacyDlpV2DatastoreKey = typeof GooglePrivacyDlpV2DatastoreKeySchema.infer

export const GooglePrivacyDlpV2RecordKeySchema = type({
  'bigQueryKey?': GooglePrivacyDlpV2BigQueryKeySchema,
  'datastoreKey?': GooglePrivacyDlpV2DatastoreKeySchema,
  'idValues?': type('string[]').describe(
    'Values of identifying columns in the given row. Order of values matches the order of `identifying_fields` specified in the scanning request.',
  ),
}).describe('Message for a unique key indicating a record that contains a finding.')

export type GooglePrivacyDlpV2RecordKey = typeof GooglePrivacyDlpV2RecordKeySchema.infer

export const GooglePrivacyDlpV2TableLocationSchema = type({
  'rowIndex?': type('string').describe(
    'The zero-based index of the row where the finding is located. Only populated for resources that have a natural ordering, not BigQuery. In BigQuery, to identify the row a finding came from, populate BigQueryOptions.identifying_fields with your primary key column names and when you store the findings the value of those columns will be stored inside of Finding.',
  ),
}).describe('Location of a finding within a table.')

export type GooglePrivacyDlpV2TableLocation = typeof GooglePrivacyDlpV2TableLocationSchema.infer

export const GooglePrivacyDlpV2RecordLocationSchema = type({
  'fieldId?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Field id of the field containing the finding.',
  ),
  'recordKey?': GooglePrivacyDlpV2RecordKeySchema.describe('Key of the finding.'),
  'tableLocation?': GooglePrivacyDlpV2TableLocationSchema.describe(
    'Location within a `ContentItem.Table`.',
  ),
}).describe('Location of a finding within a row or record.')

export type GooglePrivacyDlpV2RecordLocation = typeof GooglePrivacyDlpV2RecordLocationSchema.infer

export const GooglePrivacyDlpV2ContentLocationSchema = type({
  'containerName?': type('string').describe(
    'Name of the container where the finding is located. The top level name is the source file name or table name. Names of some common storage containers are formatted as follows: * BigQuery tables: `{project_id}:{dataset_id}.{table_id}` * Cloud Storage files: `gs://{bucket}/{path}` * Datastore namespace: {namespace} Nested names could be absent if the embedded object has no string identifier (for example, an image contained within a document).',
  ),
  'containerTimestamp?': type('string').describe(
    "Finding container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
  ),
  'containerVersion?': type('string').describe(
    'Finding container version, if available ("generation" for Cloud Storage).',
  ),
  'documentLocation?': GooglePrivacyDlpV2DocumentLocationSchema.describe(
    'Location data for document files.',
  ),
  'imageLocation?': GooglePrivacyDlpV2ImageLocationSchema.describe(
    "Location within an image's pixels.",
  ),
  'metadataLocation?': GooglePrivacyDlpV2MetadataLocationSchema.describe(
    'Location within the metadata for inspected content.',
  ),
  'recordLocation?': GooglePrivacyDlpV2RecordLocationSchema.describe(
    'Location within a row or record of a database table.',
  ),
}).describe(
  'Precise location of the finding within a document, record, image, or metadata container.',
)

export type GooglePrivacyDlpV2ContentLocation = typeof GooglePrivacyDlpV2ContentLocationSchema.infer

export const GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema = type({
  'deidentifyTemplate?': GooglePrivacyDlpV2DeidentifyTemplateSchema.describe(
    'Required. The DeidentifyTemplate to create.',
  ),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
  'templateId?': type('string').describe(
    'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
  ),
}).describe('Request message for CreateDeidentifyTemplate.')

export type GooglePrivacyDlpV2CreateDeidentifyTemplateRequest =
  typeof GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema.infer

export const GooglePrivacyDlpV2RegexSchema = type({
  'groupIndexes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The index of the submatch to extract as findings. When not specified, the entire match is returned. No more than 3 may be included.',
    ),
  'pattern?': type('string').describe(
    'Pattern defining the regular expression. Its syntax (https://github.com/google/re2/wiki/Syntax) can be found under the google/re2 repository on GitHub.',
  ),
}).describe('Message defining a custom regular expression.')

export type GooglePrivacyDlpV2Regex = typeof GooglePrivacyDlpV2RegexSchema.infer

export const GooglePrivacyDlpV2LikelihoodAdjustmentSchema = type({
  'fixedLikelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Set the likelihood of a finding to a fixed value.'),
  'relativeLikelihood?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Increase or decrease the likelihood by the specified number of levels. For example, if a finding would be `POSSIBLE` without the detection rule and `relative_likelihood` is 1, then it is upgraded to `LIKELY`, while a value of -1 would downgrade it to `UNLIKELY`. Likelihood may never drop below `VERY_UNLIKELY` or exceed `VERY_LIKELY`, so applying an adjustment of 1 followed by an adjustment of -1 when base likelihood is `VERY_LIKELY` will result in a final likelihood of `LIKELY`.',
  ),
}).describe(
  'Message for specifying an adjustment to the likelihood of a finding as part of a detection rule.',
)

export type GooglePrivacyDlpV2LikelihoodAdjustment =
  typeof GooglePrivacyDlpV2LikelihoodAdjustmentSchema.infer

export const GooglePrivacyDlpV2ProximitySchema = type({
  'windowAfter?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of characters after the finding to consider.',
  ),
  'windowBefore?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of characters before the finding to consider. For tabular data, if you want to modify the likelihood of an entire column of findngs, set this to 1. For more information, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
  ),
}).describe('Message for specifying a window around a finding to apply a detection rule.')

export type GooglePrivacyDlpV2Proximity = typeof GooglePrivacyDlpV2ProximitySchema.infer

export const GooglePrivacyDlpV2HotwordRuleSchema = type({
  'hotwordRegex?': GooglePrivacyDlpV2RegexSchema.describe(
    'Regular expression pattern defining what qualifies as a hotword.',
  ),
  'likelihoodAdjustment?': GooglePrivacyDlpV2LikelihoodAdjustmentSchema.describe(
    'Likelihood adjustment to apply to all matching findings.',
  ),
  'proximity?': GooglePrivacyDlpV2ProximitySchema.describe(
    'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The finding itself will be included in the window, so that hotwords can be used to match substrings of the finding itself. Suppose you want Cloud DLP to promote the likelihood of the phone number regex "\\(\\d{3}\\) \\d{3}-\\d{4}" if the area code is known to be the area code of a company\'s office. In this case, use the hotword regex "\\(xxx\\)", where "xxx" is the area code in question. For tabular data, if you want to modify the likelihood of an entire column of findngs, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
  ),
}).describe(
  'The rule that adjusts the likelihood of findings within a certain proximity of hotwords.',
)

export type GooglePrivacyDlpV2HotwordRule = typeof GooglePrivacyDlpV2HotwordRuleSchema.infer

export const GooglePrivacyDlpV2DetectionRuleSchema = type({
  'hotwordRule?': GooglePrivacyDlpV2HotwordRuleSchema.describe('Hotword-based detection rule.'),
}).describe(
  'Deprecated; use `InspectionRuleSet` instead. Rule for modifying a `CustomInfoType` to alter behavior under certain circumstances, depending on the specific details of the rule. Not supported for the `surrogate_type` custom infoType.',
)

export type GooglePrivacyDlpV2DetectionRule = typeof GooglePrivacyDlpV2DetectionRuleSchema.infer

export const GooglePrivacyDlpV2DictionarySchema = type({
  'cloudStoragePath?': GooglePrivacyDlpV2CloudStoragePathSchema.describe(
    'Newline-delimited file of words in Cloud Storage. Only a single file is accepted.',
  ),
  'wordList?': GooglePrivacyDlpV2WordListSchema.describe('List of words or phrases to search for.'),
}).describe(
  'Custom information type based on a dictionary of words or phrases. This can be used to match sensitive information specific to the data, such as a list of employee IDs or job titles. Dictionary words are case-insensitive and all characters other than letters and digits in the unicode [Basic Multilingual Plane](https://en.wikipedia.org/wiki/Plane_%28Unicode%29#Basic_Multilingual_Plane) will be replaced with whitespace when scanning for matches, so the dictionary phrase "Sam Johnson" will match all three phrases "sam johnson", "Sam, Johnson", and "Sam (Johnson)". Additionally, the characters surrounding any match must be of a different type than the adjacent characters within the word, so letters must be next to non-letters and digits next to non-digits. For example, the dictionary word "jen" will match the first three letters of the text "jen123" but will return no matches for "jennifer". Dictionary words containing a large number of characters that are not letters or digits may result in unexpected findings because such characters are treated as whitespace. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries. For dictionaries that do not fit within these constraints, consider using `LargeCustomDictionaryConfig` in the `StoredInfoType` API.',
)

export type GooglePrivacyDlpV2Dictionary = typeof GooglePrivacyDlpV2DictionarySchema.infer

export const GooglePrivacyDlpV2StoredTypeSchema = type({
  'createTime?': type('string').describe(
    'Timestamp indicating when the version of the `StoredInfoType` used for inspection was created. Output-only field, populated by the system.',
  ),
  'name?': type('string').describe(
    'Resource name of the requested `StoredInfoType`, for example `organizations/433245324/storedInfoTypes/432452342` or `projects/project-id/storedInfoTypes/432452342`.',
  ),
}).describe('A reference to a StoredInfoType to use with scanning.')

export type GooglePrivacyDlpV2StoredType = typeof GooglePrivacyDlpV2StoredTypeSchema.infer

export const GooglePrivacyDlpV2SurrogateTypeSchema = type({}).describe(
  'Message for detecting output from deidentification transformations such as [`CryptoReplaceFfxFpeConfig`](https://cloud.google.com/dlp/docs/reference/rest/v2/organizations.deidentifyTemplates#cryptoreplaceffxfpeconfig). These types of transformations are those that perform pseudonymization, thereby producing a "surrogate" as output. This should be used in conjunction with a field on the transformation such as `surrogate_info_type`. This CustomInfoType does not support the use of `detection_rules`.',
)

export type GooglePrivacyDlpV2SurrogateType = typeof GooglePrivacyDlpV2SurrogateTypeSchema.infer

export const GooglePrivacyDlpV2CustomInfoTypeSchema = type({
  'detectionRules?': type(GooglePrivacyDlpV2DetectionRuleSchema)
    .array()
    .describe(
      'Set of detection rules to apply to all findings of this CustomInfoType. Rules are applied in order that they are specified. Not supported for the `surrogate_type` CustomInfoType.',
    ),
  'dictionary?': GooglePrivacyDlpV2DictionarySchema.describe(
    'A list of phrases to detect as a CustomInfoType.',
  ),
  'exclusionType?': type("'EXCLUSION_TYPE_UNSPECIFIED' | 'EXCLUSION_TYPE_EXCLUDE'").describe(
    'If set to EXCLUSION_TYPE_EXCLUDE this infoType will not cause a finding to be returned. It still can be used for rules matching.',
  ),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'CustomInfoType can either be a new infoType, or an extension of built-in infoType, when the name matches one of existing infoTypes and that infoType is specified in `InspectContent.info_types` field. Specifying the latter adds findings to the one detected by the system. If built-in info type is not specified in `InspectContent.info_types` list then the name is treated as a custom info type.',
  ),
  'likelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Likelihood to return for this CustomInfoType. This base value can be altered by a detection rule if the finding meets the criteria specified by the rule. Defaults to `VERY_LIKELY` if not specified.',
  ),
  'regex?': GooglePrivacyDlpV2RegexSchema.describe('Regular expression based CustomInfoType.'),
  'storedType?': GooglePrivacyDlpV2StoredTypeSchema.describe(
    'Load an existing `StoredInfoType` resource for use in `InspectDataSource`. Not currently supported in `InspectContent`.',
  ),
  'surrogateType?': GooglePrivacyDlpV2SurrogateTypeSchema.describe(
    'Message for detecting output from deidentification transformations that support reversing.',
  ),
}).describe(
  'Custom information type provided by the user. Used to find domain-specific sensitive information configurable to the data in question.',
)

export type GooglePrivacyDlpV2CustomInfoType = typeof GooglePrivacyDlpV2CustomInfoTypeSchema.infer

export const GooglePrivacyDlpV2InfoTypeLimitSchema = type({
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'Type of information the findings limit applies to. Only one limit per info_type should be provided. If InfoTypeLimit does not have an info_type, the DLP API applies the limit against all info_types that are found but not specified in another InfoTypeLimit.',
  ),
  'maxFindings?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max findings limit for the given infoType.',
  ),
}).describe('Max findings configuration per infoType, per content item or long running DlpJob.')

export type GooglePrivacyDlpV2InfoTypeLimit = typeof GooglePrivacyDlpV2InfoTypeLimitSchema.infer

export const GooglePrivacyDlpV2FindingLimitsSchema = type({
  'maxFindingsPerInfoType?': type(GooglePrivacyDlpV2InfoTypeLimitSchema)
    .array()
    .describe('Configuration of findings limit given for specified infoTypes.'),
  'maxFindingsPerItem?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Max number of findings that are returned for each item scanned. When set within an InspectContentRequest, this field is ignored. This value isn't a hard limit. If the number of findings for an item reaches this limit, the inspection of that item ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns for the item can be multiple times higher than this value.",
  ),
  'maxFindingsPerRequest?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Max number of findings that are returned per request or job. If you set this field in an InspectContentRequest, the resulting maximum value is the value that you set or 3,000, whichever is lower. This value isn't a hard limit. If an inspection reaches this limit, the inspection ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than this value.",
  ),
}).describe(
  "Configuration to control the number of findings returned for inspection. This is not used for de-identification or data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error.",
)

export type GooglePrivacyDlpV2FindingLimits = typeof GooglePrivacyDlpV2FindingLimitsSchema.infer

export const GooglePrivacyDlpV2ExcludeByHotwordSchema = type({
  'hotwordRegex?': GooglePrivacyDlpV2RegexSchema.describe(
    'Regular expression pattern defining what qualifies as a hotword.',
  ),
  'proximity?': GooglePrivacyDlpV2ProximitySchema.describe(
    'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The windowBefore property in proximity should be set to 1 if the hotword needs to be included in a column header.',
  ),
}).describe(
  'The rule to exclude findings based on a hotword. For record inspection of tables, column names are considered hotwords. An example of this is to exclude a finding if it belongs to a BigQuery column that matches a specific pattern.',
)

export type GooglePrivacyDlpV2ExcludeByHotword =
  typeof GooglePrivacyDlpV2ExcludeByHotwordSchema.infer

export const GooglePrivacyDlpV2ExcludeInfoTypesSchema = type({
  'infoTypes?': type(GooglePrivacyDlpV2InfoTypeSchema)
    .array()
    .describe(
      'InfoType list in ExclusionRule rule drops a finding when it overlaps or contained within with a finding of an infoType from this list. For example, for `InspectionRuleSet.info_types` containing "PHONE_NUMBER"` and `exclusion_rule` containing `exclude_info_types.info_types` with "EMAIL_ADDRESS" the phone number findings are dropped if they overlap with EMAIL_ADDRESS finding. That leads to "555-222-2222@example.org" to generate only a single finding, namely email address.',
    ),
}).describe('List of excluded infoTypes.')

export type GooglePrivacyDlpV2ExcludeInfoTypes =
  typeof GooglePrivacyDlpV2ExcludeInfoTypesSchema.infer

export const GooglePrivacyDlpV2ExclusionRuleSchema = type({
  'dictionary?': GooglePrivacyDlpV2DictionarySchema.describe('Dictionary which defines the rule.'),
  'excludeByHotword?': GooglePrivacyDlpV2ExcludeByHotwordSchema.describe(
    'Drop if the hotword rule is contained in the proximate context. For tabular data, the context includes the column name.',
  ),
  'excludeInfoTypes?': GooglePrivacyDlpV2ExcludeInfoTypesSchema.describe(
    'Set of infoTypes for which findings would affect this rule.',
  ),
  'matchingType?': type(
    "'MATCHING_TYPE_UNSPECIFIED' | 'MATCHING_TYPE_FULL_MATCH' | 'MATCHING_TYPE_PARTIAL_MATCH' | 'MATCHING_TYPE_INVERSE_MATCH'",
  ).describe('How the rule is applied, see MatchingType documentation for details.'),
  'regex?': GooglePrivacyDlpV2RegexSchema.describe('Regular expression which defines the rule.'),
}).describe(
  'The rule that specifies conditions when findings of infoTypes specified in `InspectionRuleSet` are removed from results.',
)

export type GooglePrivacyDlpV2ExclusionRule = typeof GooglePrivacyDlpV2ExclusionRuleSchema.infer

export const GooglePrivacyDlpV2InspectionRuleSchema = type({
  'exclusionRule?': GooglePrivacyDlpV2ExclusionRuleSchema.describe('Exclusion rule.'),
  'hotwordRule?': GooglePrivacyDlpV2HotwordRuleSchema.describe('Hotword-based detection rule.'),
}).describe(
  'A single inspection rule to be applied to infoTypes, specified in `InspectionRuleSet`.',
)

export type GooglePrivacyDlpV2InspectionRule = typeof GooglePrivacyDlpV2InspectionRuleSchema.infer

export const GooglePrivacyDlpV2InspectionRuleSetSchema = type({
  'infoTypes?': type(GooglePrivacyDlpV2InfoTypeSchema)
    .array()
    .describe('List of infoTypes this rule set is applied to.'),
  'rules?': type(GooglePrivacyDlpV2InspectionRuleSchema)
    .array()
    .describe('Set of rules to be applied to infoTypes. The rules are applied in order.'),
}).describe(
  'Rule set for modifying a set of infoTypes to alter behavior under certain circumstances, depending on the specific details of the rules within the set.',
)

export type GooglePrivacyDlpV2InspectionRuleSet =
  typeof GooglePrivacyDlpV2InspectionRuleSetSchema.infer

export const GooglePrivacyDlpV2InspectConfigSchema = type({
  'contentOptions?': type("'CONTENT_UNSPECIFIED' | 'CONTENT_TEXT' | 'CONTENT_IMAGE'")
    .array()
    .describe('Deprecated and unused.'),
  'customInfoTypes?': type(GooglePrivacyDlpV2CustomInfoTypeSchema)
    .array()
    .describe(
      'CustomInfoTypes provided by the user. See https://cloud.google.com/dlp/docs/creating-custom-infotypes to learn more.',
    ),
  'excludeInfoTypes?': type('boolean').describe(
    'When true, excludes type information of the findings. This is not used for data profiling.',
  ),
  'includeQuote?': type('boolean').describe(
    'When true, a contextual quote from the data that triggered a finding is included in the response; see Finding.quote. This is not used for data profiling.',
  ),
  'infoTypes?': type(GooglePrivacyDlpV2InfoTypeSchema)
    .array()
    .describe(
      'Restricts what info_types to look for. The values must correspond to InfoType values returned by ListInfoTypes or listed at https://cloud.google.com/dlp/docs/infotypes-reference. When no InfoTypes or CustomInfoTypes are specified in a request, the system may automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated. If you need precise control and predictability as to what detectors are run you should specify specific InfoTypes listed in the reference, otherwise a default list will be used, which may change over time.',
    ),
  'limits?': GooglePrivacyDlpV2FindingLimitsSchema.describe(
    "Configuration to control the number of findings returned. This is not used for data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error. When set within an InspectJobConfig, the specified maximum values aren't hard limits. If an inspection job reaches these limits, the job ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than these maximum values.",
  ),
  'minLikelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe(
    'Only returns findings equal or above this threshold. The default is POSSIBLE. See https://cloud.google.com/dlp/docs/likelihood to learn more.',
  ),
  'ruleSet?': type(GooglePrivacyDlpV2InspectionRuleSetSchema)
    .array()
    .describe(
      'Set of rules to apply to the findings for this InspectConfig. Exclusion rules, contained in the set are executed in the end, other rules are executed in the order they are specified for each info type.',
    ),
}).describe(
  'Configuration description of the scanning process. When used with redactContent only info_types and min_likelihood are currently used.',
)

export type GooglePrivacyDlpV2InspectConfig = typeof GooglePrivacyDlpV2InspectConfigSchema.infer

export const GooglePrivacyDlpV2KindExpressionSchema = type({
  'name?': type('string').describe('The name of the kind.'),
}).describe('A representation of a Datastore kind.')

export type GooglePrivacyDlpV2KindExpression = typeof GooglePrivacyDlpV2KindExpressionSchema.infer

export const GooglePrivacyDlpV2DatastoreOptionsSchema = type({
  'kind?': GooglePrivacyDlpV2KindExpressionSchema.describe('The kind to process.'),
  'partitionId?': GooglePrivacyDlpV2PartitionIdSchema.describe(
    'A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty.',
  ),
}).describe('Options defining a data set within Google Cloud Datastore.')

export type GooglePrivacyDlpV2DatastoreOptions =
  typeof GooglePrivacyDlpV2DatastoreOptionsSchema.infer

export const GooglePrivacyDlpV2TableOptionsSchema = type({
  'identifyingFields?': type(GooglePrivacyDlpV2FieldIdSchema)
    .array()
    .describe(
      "The columns that are the primary keys for table objects included in ContentItem. A copy of this cell's value will stored alongside alongside each finding so that the finding can be traced to the specific row it came from. No more than 3 may be provided.",
    ),
}).describe('Instructions regarding the table content being inspected.')

export type GooglePrivacyDlpV2TableOptions = typeof GooglePrivacyDlpV2TableOptionsSchema.infer

export const GooglePrivacyDlpV2HybridOptionsSchema = type({
  'description?': type('string').describe(
    'A short description of where the data is coming from. Will be stored once in the job. 256 max length.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'To organize findings, these labels will be added to each finding. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
  ),
  'requiredFindingLabelKeys?': type('string[]').describe(
    "These are labels that each inspection request must include within their 'finding_labels' map. Request may contain others, but any missing one of these will be rejected. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. No more than 10 keys can be required.",
  ),
  'tableOptions?': GooglePrivacyDlpV2TableOptionsSchema.describe(
    'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys.',
  ),
}).describe(
  'Configuration to control jobs where the content being inspected is outside of Google Cloud Platform.',
)

export type GooglePrivacyDlpV2HybridOptions = typeof GooglePrivacyDlpV2HybridOptionsSchema.infer

export const GooglePrivacyDlpV2TimespanConfigSchema = type({
  'enableAutoPopulationOfTimespanConfig?': type('boolean').describe(
    'When the job is started by a JobTrigger we will automatically figure out a valid start_time to avoid scanning files that have not been modified since the last time the JobTrigger executed. This will be based on the time of the execution of the last run of the JobTrigger or the timespan end_time used in the last run of the JobTrigger.',
  ),
  'endTime?': type('string').describe(
    'Exclude files, tables, or rows newer than this value. If not set, no upper time limit is applied.',
  ),
  'startTime?': type('string').describe(
    'Exclude files, tables, or rows older than this value. If not set, no lower time limit is applied.',
  ),
  'timestampField?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Specification of the field containing the timestamp of scanned items. Used for data sources like Datastore and BigQuery. *For BigQuery* If this value is not specified and the table was modified between the given start and end times, the entire table will be scanned. If this value is specified, then rows are filtered based on the given start and end times. Rows with a `NULL` value in the provided BigQuery column are skipped. Valid data types of the provided BigQuery column are: `INTEGER`, `DATE`, `TIMESTAMP`, and `DATETIME`. If your BigQuery table is [partitioned at ingestion time](https://cloud.google.com/bigquery/docs/partitioned-tables#ingestion_time), you can use any of the following pseudo-columns as your timestamp field. When used with Cloud DLP, these pseudo-column names are case sensitive. - _PARTITIONTIME - _PARTITIONDATE - _PARTITION_LOAD_TIME *For Datastore* If this value is specified, then entities are filtered based on the given start and end times. If an entity does not contain the provided timestamp property or contains empty or invalid values, then it is included. Valid data types of the provided timestamp property are: `TIMESTAMP`. See the [known issue](https://cloud.google.com/dlp/docs/known-issues#bq-timespan) related to this operation.',
  ),
}).describe(
  'Configuration of the timespan of the items to include in scanning. Currently only supported when inspecting Cloud Storage and BigQuery.',
)

export type GooglePrivacyDlpV2TimespanConfig = typeof GooglePrivacyDlpV2TimespanConfigSchema.infer

export const GooglePrivacyDlpV2StorageConfigSchema = type({
  'bigQueryOptions?': GooglePrivacyDlpV2BigQueryOptionsSchema.describe('BigQuery options.'),
  'cloudStorageOptions?':
    GooglePrivacyDlpV2CloudStorageOptionsSchema.describe('Cloud Storage options.'),
  'datastoreOptions?': GooglePrivacyDlpV2DatastoreOptionsSchema.describe(
    'Google Cloud Datastore options.',
  ),
  'hybridOptions?': GooglePrivacyDlpV2HybridOptionsSchema.describe('Hybrid inspection options.'),
  'timespanConfig?': GooglePrivacyDlpV2TimespanConfigSchema,
}).describe('Shared message indicating Cloud storage type.')

export type GooglePrivacyDlpV2StorageConfig = typeof GooglePrivacyDlpV2StorageConfigSchema.infer

export const GooglePrivacyDlpV2InspectJobConfigSchema = type({
  'actions?': type(GooglePrivacyDlpV2ActionSchema)
    .array()
    .describe('Actions to execute at the completion of the job.'),
  'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema.describe('How and what to scan for.'),
  'inspectTemplateName?': type('string').describe(
    'If provided, will be used as the default for all values in InspectConfig. `inspect_config` will be merged into the values persisted as part of the template.',
  ),
  'storageConfig?': GooglePrivacyDlpV2StorageConfigSchema.describe('The data to scan.'),
}).describe('Controls what and how to inspect for findings.')

export type GooglePrivacyDlpV2InspectJobConfig =
  typeof GooglePrivacyDlpV2InspectJobConfigSchema.infer

export const GooglePrivacyDlpV2CreateDlpJobRequestSchema = type({
  'inspectJob?': GooglePrivacyDlpV2InspectJobConfigSchema.describe(
    'An inspection job scans a storage repository for InfoTypes.',
  ),
  'jobId?': type('string').describe(
    'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
  ),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
  'riskJob?': GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.describe(
    'A risk analysis job calculates re-identification risk metrics for a BigQuery table.',
  ),
}).describe(
  'Request message for CreateDlpJobRequest. Used to initiate long running jobs such as calculating risk metrics or inspecting Google Cloud Storage.',
)

export type GooglePrivacyDlpV2CreateDlpJobRequest =
  typeof GooglePrivacyDlpV2CreateDlpJobRequestSchema.infer

export const GooglePrivacyDlpV2InspectTemplateSchema = type({
  'createTime?': type('string').describe(
    'Output only. The creation timestamp of an inspectTemplate.',
  ),
  'description?': type('string').describe('Short description (max 256 chars).'),
  'displayName?': type('string').describe('Display name (max 256 chars).'),
  'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema.describe(
    'The core content of the template. Configuration of the scanning process.',
  ),
  'name?': type('string').describe(
    'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of an inspectTemplate.',
  ),
}).describe(
  'The inspectTemplate contains a configuration (set of types of sensitive data to be detected) to be used anywhere you otherwise would normally specify InspectConfig. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
)

export type GooglePrivacyDlpV2InspectTemplate = typeof GooglePrivacyDlpV2InspectTemplateSchema.infer

export const GooglePrivacyDlpV2CreateInspectTemplateRequestSchema = type({
  'inspectTemplate?': GooglePrivacyDlpV2InspectTemplateSchema.describe(
    'Required. The InspectTemplate to create.',
  ),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
  'templateId?': type('string').describe(
    'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
  ),
}).describe('Request message for CreateInspectTemplate.')

export type GooglePrivacyDlpV2CreateInspectTemplateRequest =
  typeof GooglePrivacyDlpV2CreateInspectTemplateRequestSchema.infer

export const GoogleRpcStatusSchema = type({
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

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GooglePrivacyDlpV2ErrorSchema = type({
  'details?': GoogleRpcStatusSchema.describe('Detailed error codes and messages.'),
  'timestamps?': type('string[]').describe('The times the error occurred.'),
}).describe(
  'Details information about an error encountered during job execution or the results of an unsuccessful activation of the JobTrigger.',
)

export type GooglePrivacyDlpV2Error = typeof GooglePrivacyDlpV2ErrorSchema.infer

export const GooglePrivacyDlpV2ManualSchema = type({}).describe(
  'Job trigger option for hybrid jobs. Jobs must be manually created and finished.',
)

export type GooglePrivacyDlpV2Manual = typeof GooglePrivacyDlpV2ManualSchema.infer

export const GooglePrivacyDlpV2ScheduleSchema = type({
  'recurrencePeriodDuration?': type('string').describe(
    'With this option a job is started on a regular periodic basis. For example: every day (86400 seconds). A scheduled start time will be skipped if the previous execution has not ended when its scheduled time occurs. This value must be set to a time duration greater than or equal to 1 day and can be no longer than 60 days.',
  ),
}).describe('Schedule for inspect job triggers.')

export type GooglePrivacyDlpV2Schedule = typeof GooglePrivacyDlpV2ScheduleSchema.infer

export const GooglePrivacyDlpV2TriggerSchema = type({
  'manual?': GooglePrivacyDlpV2ManualSchema.describe(
    'For use with hybrid jobs. Jobs must be manually created and finished.',
  ),
  'schedule?': GooglePrivacyDlpV2ScheduleSchema.describe(
    'Create a job on a repeating basis based on the elapse of time.',
  ),
}).describe('What event needs to occur for a new job to be started.')

export type GooglePrivacyDlpV2Trigger = typeof GooglePrivacyDlpV2TriggerSchema.infer

export const GooglePrivacyDlpV2JobTriggerSchema = type({
  'createTime?': type('string').describe('Output only. The creation timestamp of a triggeredJob.'),
  'description?': type('string').describe('User provided description (max 256 chars)'),
  'displayName?': type('string').describe('Display name (max 100 chars)'),
  'errors?': type(GooglePrivacyDlpV2ErrorSchema)
    .array()
    .describe(
      'Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.',
    ),
  'inspectJob?': GooglePrivacyDlpV2InspectJobConfigSchema.describe(
    'For inspect jobs, a snapshot of the configuration.',
  ),
  'lastRunTime?': type('string').describe(
    'Output only. The timestamp of the last time this trigger executed.',
  ),
  'name?': type('string').describe(
    'Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.',
  ),
  'status?': type("'STATUS_UNSPECIFIED' | 'HEALTHY' | 'PAUSED' | 'CANCELLED'").describe(
    'Required. A status for this trigger.',
  ),
  'triggers?': type(GooglePrivacyDlpV2TriggerSchema)
    .array()
    .describe(
      "A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.",
    ),
  'updateTime?': type('string').describe(
    'Output only. The last update timestamp of a triggeredJob.',
  ),
}).describe(
  'Contains a configuration to make dlp api calls on a repeating basis. See https://cloud.google.com/dlp/docs/concepts-job-triggers to learn more.',
)

export type GooglePrivacyDlpV2JobTrigger = typeof GooglePrivacyDlpV2JobTriggerSchema.infer

export const GooglePrivacyDlpV2CreateJobTriggerRequestSchema = type({
  'jobTrigger?': GooglePrivacyDlpV2JobTriggerSchema.describe('Required. The JobTrigger to create.'),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
  'triggerId?': type('string').describe(
    'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
  ),
}).describe('Request message for CreateJobTrigger.')

export type GooglePrivacyDlpV2CreateJobTriggerRequest =
  typeof GooglePrivacyDlpV2CreateJobTriggerRequestSchema.infer

export const GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema = type({
  'bigQueryField?': GooglePrivacyDlpV2BigQueryFieldSchema.describe(
    'Field in a BigQuery table where each cell represents a dictionary phrase.',
  ),
  'cloudStorageFileSet?': GooglePrivacyDlpV2CloudStorageFileSetSchema.describe(
    'Set of files containing newline-delimited lists of dictionary phrases.',
  ),
  'outputPath?': GooglePrivacyDlpV2CloudStoragePathSchema.describe(
    'Location to store dictionary artifacts in Cloud Storage. These files will only be accessible by project owners and the DLP API. If any of these artifacts are modified, the dictionary is considered invalid and can no longer be used.',
  ),
}).describe(
  'Configuration for a custom dictionary created from a data source of any size up to the maximum size defined in the [limits](https://cloud.google.com/dlp/limits) page. The artifacts of dictionary creation are stored in the specified Cloud Storage location. Consider using `CustomInfoType.Dictionary` for smaller dictionaries that satisfy the size requirements.',
)

export type GooglePrivacyDlpV2LargeCustomDictionaryConfig =
  typeof GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema.infer

export const GooglePrivacyDlpV2StoredInfoTypeConfigSchema = type({
  'description?': type('string').describe(
    'Description of the StoredInfoType (max 256 characters).',
  ),
  'dictionary?': GooglePrivacyDlpV2DictionarySchema.describe(
    'Store dictionary-based CustomInfoType.',
  ),
  'displayName?': type('string').describe(
    'Display name of the StoredInfoType (max 256 characters).',
  ),
  'largeCustomDictionary?': GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema.describe(
    'StoredInfoType where findings are defined by a dictionary of phrases.',
  ),
  'regex?': GooglePrivacyDlpV2RegexSchema.describe(
    'Store regular expression-based StoredInfoType.',
  ),
}).describe(
  'Configuration for stored infoTypes. All fields and subfield are provided by the user. For more information, see https://cloud.google.com/dlp/docs/creating-custom-infotypes.',
)

export type GooglePrivacyDlpV2StoredInfoTypeConfig =
  typeof GooglePrivacyDlpV2StoredInfoTypeConfigSchema.infer

export const GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema = type({
  'config?': GooglePrivacyDlpV2StoredInfoTypeConfigSchema.describe(
    'Required. Configuration of the storedInfoType to create.',
  ),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
  'storedInfoTypeId?': type('string').describe(
    'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
  ),
}).describe('Request message for CreateStoredInfoType.')

export type GooglePrivacyDlpV2CreateStoredInfoTypeRequest =
  typeof GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema.infer

export const GooglePrivacyDlpV2ExportSchema = type({
  'profileTable?': GooglePrivacyDlpV2BigQueryTableSchema.describe(
    'Store all table and column profiles in an existing table or a new table in an existing dataset. Each re-generation will result in a new row in BigQuery.',
  ),
}).describe(
  'If set, the detailed data profiles will be persisted to the location of your choice whenever updated.',
)

export type GooglePrivacyDlpV2Export = typeof GooglePrivacyDlpV2ExportSchema.infer

export const GooglePrivacyDlpV2PubSubConditionSchema = type({
  'minimumRiskScore?': type(
    "'PROFILE_SCORE_BUCKET_UNSPECIFIED' | 'HIGH' | 'MEDIUM_OR_HIGH'",
  ).describe('The minimum data risk score that triggers the condition.'),
  'minimumSensitivityScore?': type(
    "'PROFILE_SCORE_BUCKET_UNSPECIFIED' | 'HIGH' | 'MEDIUM_OR_HIGH'",
  ).describe('The minimum sensitivity level that triggers the condition.'),
}).describe('A condition consisting of a value.')

export type GooglePrivacyDlpV2PubSubCondition = typeof GooglePrivacyDlpV2PubSubConditionSchema.infer

export const GooglePrivacyDlpV2PubSubExpressionsSchema = type({
  'conditions?': type(GooglePrivacyDlpV2PubSubConditionSchema)
    .array()
    .describe('Conditions to apply to the expression.'),
  'logicalOperator?': type("'LOGICAL_OPERATOR_UNSPECIFIED' | 'OR' | 'AND'").describe(
    'The operator to apply to the collection of conditions.',
  ),
}).describe('An expression, consisting of an operator and conditions.')

export type GooglePrivacyDlpV2PubSubExpressions =
  typeof GooglePrivacyDlpV2PubSubExpressionsSchema.infer

export const GooglePrivacyDlpV2DataProfilePubSubConditionSchema = type({
  'expressions?': GooglePrivacyDlpV2PubSubExpressionsSchema.describe('An expression.'),
}).describe('A condition for determining whether a Pub/Sub should be triggered.')

export type GooglePrivacyDlpV2DataProfilePubSubCondition =
  typeof GooglePrivacyDlpV2DataProfilePubSubConditionSchema.infer

export const GooglePrivacyDlpV2PubSubNotificationSchema = type({
  'detailOfMessage?': type(
    "'DETAIL_LEVEL_UNSPECIFIED' | 'TABLE_PROFILE' | 'RESOURCE_NAME'",
  ).describe(
    'How much data to include in the Pub/Sub message. If the user wishes to limit the size of the message, they can use resource_name and fetch the profile fields they wish to. Per table profile (not per column).',
  ),
  'event?': type(
    "'EVENT_TYPE_UNSPECIFIED' | 'NEW_PROFILE' | 'CHANGED_PROFILE' | 'SCORE_INCREASED' | 'ERROR_CHANGED'",
  ).describe(
    'The type of event that triggers a Pub/Sub. At most one `PubSubNotification` per EventType is permitted.',
  ),
  'pubsubCondition?': GooglePrivacyDlpV2DataProfilePubSubConditionSchema.describe(
    'Conditions (e.g., data risk or sensitivity level) for triggering a Pub/Sub.',
  ),
  'topic?': type('string').describe(
    'Cloud Pub/Sub topic to send notifications to. Format is projects/{project}/topics/{topic}.',
  ),
}).describe(
  'Send a Pub/Sub message into the given Pub/Sub topic to connect other systems to data profile generation. The message payload data will be the byte serialization of `DataProfilePubSubMessage`.',
)

export type GooglePrivacyDlpV2PubSubNotification =
  typeof GooglePrivacyDlpV2PubSubNotificationSchema.infer

export const GooglePrivacyDlpV2DataProfileActionSchema = type({
  'exportData?': GooglePrivacyDlpV2ExportSchema.describe(
    'Export data profiles into a provided location.',
  ),
  'pubSubNotification?': GooglePrivacyDlpV2PubSubNotificationSchema.describe(
    'Publish a message into the Pub/Sub topic.',
  ),
}).describe('A task to execute when a data profile has been generated.')

export type GooglePrivacyDlpV2DataProfileAction =
  typeof GooglePrivacyDlpV2DataProfileActionSchema.infer

export const GooglePrivacyDlpV2DataProfileLocationSchema = type({
  'folderId?': type('string').describe('The ID of the Folder within an organization to scan.'),
  'organizationId?': type('string').describe('The ID of an organization to scan.'),
}).describe('The data that will be profiled.')

export type GooglePrivacyDlpV2DataProfileLocation =
  typeof GooglePrivacyDlpV2DataProfileLocationSchema.infer

export const GooglePrivacyDlpV2DataProfileJobConfigSchema = type({
  'dataProfileActions?': type(GooglePrivacyDlpV2DataProfileActionSchema)
    .array()
    .describe('Actions to execute at the completion of the job.'),
  'inspectTemplates?': type('string[]').describe(
    'Detection logic for profile generation. Not all template features are used by profiles. FindingLimits, include_quote and exclude_info_types have no impact on data profiling. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region\'s data will not be scanned. For more information, see https://cloud.google.com/dlp/docs/data-profiles#data_residency.',
  ),
  'location?': GooglePrivacyDlpV2DataProfileLocationSchema.describe('The data to scan.'),
  'projectId?': type('string').describe(
    'The project that will run the scan. The DLP service account that exists within this project must have access to all resources that are profiled, and the Cloud DLP API must be enabled.',
  ),
}).describe(
  'Configuration for setting up a job to scan resources for profile generation. Only one data profile configuration may exist per organization, folder, or project. The generated data profiles are retained according to the [data retention policy] (https://cloud.google.com/dlp/docs/data-profiles#retention).',
)

export type GooglePrivacyDlpV2DataProfileJobConfig =
  typeof GooglePrivacyDlpV2DataProfileJobConfigSchema.infer

export const GooglePrivacyDlpV2DataProfileConfigSnapshotSchema = type({
  'dataProfileJob?': GooglePrivacyDlpV2DataProfileJobConfigSchema.describe(
    'A copy of the configuration used to generate this profile.',
  ),
  'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema.describe(
    'A copy of the inspection config used to generate this profile. This is a copy of the inspect_template specified in `DataProfileJobConfig`.',
  ),
}).describe('Snapshot of the configurations used to generate the profile.')

export type GooglePrivacyDlpV2DataProfileConfigSnapshot =
  typeof GooglePrivacyDlpV2DataProfileConfigSnapshotSchema.infer

export const GooglePrivacyDlpV2DataRiskLevelSchema = type({
  'score?': type("'RISK_SCORE_UNSPECIFIED' | 'RISK_LOW' | 'RISK_MODERATE' | 'RISK_HIGH'").describe(
    'The score applied to the resource.',
  ),
}).describe(
  'Score is a summary of all elements in the data profile. A higher number means more risk.',
)

export type GooglePrivacyDlpV2DataRiskLevel = typeof GooglePrivacyDlpV2DataRiskLevelSchema.infer

export const GooglePrivacyDlpV2OtherInfoTypeSummarySchema = type({
  'estimatedPrevalence?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Approximate percentage of non-null rows that contained data detected by this infotype.',
  ),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe('The other infoType.'),
}).describe('Infotype details for other infoTypes found within a column.')

export type GooglePrivacyDlpV2OtherInfoTypeSummary =
  typeof GooglePrivacyDlpV2OtherInfoTypeSummarySchema.infer

export const GooglePrivacyDlpV2InfoTypeSummarySchema = type({
  'estimatedPrevalence?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Not populated for predicted infotypes.'),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe('The infoType.'),
}).describe('The infoType details for this column.')

export type GooglePrivacyDlpV2InfoTypeSummary = typeof GooglePrivacyDlpV2InfoTypeSummarySchema.infer

export const GooglePrivacyDlpV2ProfileStatusSchema = type({
  'status?': GoogleRpcStatusSchema.describe('Profiling status code and optional message'),
  'timestamp?': type('string').describe('Time when the profile generation status was updated'),
})

export type GooglePrivacyDlpV2ProfileStatus = typeof GooglePrivacyDlpV2ProfileStatusSchema.infer

export const GooglePrivacyDlpV2SensitivityScoreSchema = type({
  'score?': type(
    "'SENSITIVITY_SCORE_UNSPECIFIED' | 'SENSITIVITY_LOW' | 'SENSITIVITY_MODERATE' | 'SENSITIVITY_HIGH'",
  ).describe('The score applied to the resource.'),
}).describe(
  'Score is a summary of all elements in the data profile. A higher number means more sensitive.',
)

export type GooglePrivacyDlpV2SensitivityScore =
  typeof GooglePrivacyDlpV2SensitivityScoreSchema.infer

export const GooglePrivacyDlpV2TableDataProfileSchema = type({
  'configSnapshot?': GooglePrivacyDlpV2DataProfileConfigSnapshotSchema.describe(
    'The snapshot of the configurations used to generate the profile.',
  ),
  'createTime?': type('string').describe('The time at which the table was created.'),
  'dataRiskLevel?': GooglePrivacyDlpV2DataRiskLevelSchema.describe(
    'The data risk level of this table.',
  ),
  'datasetId?': type('string').describe('The BigQuery dataset ID.'),
  'datasetLocation?': type('string').describe(
    "The BigQuery location where the dataset's data is stored. See https://cloud.google.com/bigquery/docs/locations for supported locations.",
  ),
  'datasetProjectId?': type('string').describe(
    'The GCP project ID that owns the BigQuery dataset.',
  ),
  'encryptionStatus?': type(
    "'ENCRYPTION_STATUS_UNSPECIFIED' | 'ENCRYPTION_GOOGLE_MANAGED' | 'ENCRYPTION_CUSTOMER_MANAGED'",
  ).describe('How the table is encrypted.'),
  'expirationTime?': type('string').describe('Optional. The time when this table expires.'),
  'failedColumnCount?': type('string').describe(
    'The number of columns skipped in the table because of an error.',
  ),
  'fullResource?': type('string').describe(
    'The resource name of the table. https://cloud.google.com/apis/design/resource_names#full_resource_name',
  ),
  'lastModifiedTime?': type('string').describe('The time when this table was last modified'),
  'name?': type('string').describe('The name of the profile.'),
  'otherInfoTypes?': type(GooglePrivacyDlpV2OtherInfoTypeSummarySchema)
    .array()
    .describe("Other infoTypes found in this table's data."),
  'predictedInfoTypes?': type(GooglePrivacyDlpV2InfoTypeSummarySchema)
    .array()
    .describe("The infoTypes predicted from this table's data."),
  'profileLastGenerated?': type('string').describe('The last time the profile was generated.'),
  'profileStatus?': GooglePrivacyDlpV2ProfileStatusSchema.describe(
    'Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated.',
  ),
  'projectDataProfile?': type('string').describe(
    'The resource name to the project data profile for this table.',
  ),
  'resourceLabels?': type({ '[string]': 'string' }).describe(
    'The labels applied to the resource at the time the profile was generated.',
  ),
  'resourceVisibility?': type(
    "'RESOURCE_VISIBILITY_UNSPECIFIED' | 'RESOURCE_VISIBILITY_PUBLIC' | 'RESOURCE_VISIBILITY_RESTRICTED'",
  ).describe('How broadly a resource has been shared.'),
  'rowCount?': type('string').describe(
    'Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.',
  ),
  'scannedColumnCount?': type('string').describe('The number of columns profiled in the table.'),
  'sensitivityScore?': GooglePrivacyDlpV2SensitivityScoreSchema.describe(
    'The sensitivity score of this table.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'DONE'").describe('State of a profile.'),
  'tableId?': type('string').describe('The BigQuery table ID.'),
  'tableSizeBytes?': type('string').describe(
    'The size of the table when the profile was generated.',
  ),
}).describe('The profile for a scanned table.')

export type GooglePrivacyDlpV2TableDataProfile =
  typeof GooglePrivacyDlpV2TableDataProfileSchema.infer

export const GooglePrivacyDlpV2DataProfilePubSubMessageSchema = type({
  'event?': type(
    "'EVENT_TYPE_UNSPECIFIED' | 'NEW_PROFILE' | 'CHANGED_PROFILE' | 'SCORE_INCREASED' | 'ERROR_CHANGED'",
  ).describe('The event that caused the Pub/Sub message to be sent.'),
  'profile?': GooglePrivacyDlpV2TableDataProfileSchema.describe(
    'If `DetailLevel` is `TABLE_PROFILE` this will be fully populated. Otherwise, if `DetailLevel` is `RESOURCE_NAME`, then only `name` and `full_resource` will be populated.',
  ),
}).describe(
  'Pub/Sub topic message for a DataProfileAction.PubSubNotification event. To receive a message of protocol buffer schema type, convert the message data to an object of this proto class.',
)

export type GooglePrivacyDlpV2DataProfilePubSubMessage =
  typeof GooglePrivacyDlpV2DataProfilePubSubMessageSchema.infer

export const GooglePrivacyDlpV2TimeZoneSchema = type({
  'offsetMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Set only if the offset can be determined. Positive for time ahead of UTC. E.g. For "UTC-9", this value is -540.',
  ),
}).describe('Time zone of the date time object.')

export type GooglePrivacyDlpV2TimeZone = typeof GooglePrivacyDlpV2TimeZoneSchema.infer

export const GooglePrivacyDlpV2DateTimeSchema = type({
  'date?': GoogleTypeDateSchema.describe(
    'One or more of the following must be set. Must be a valid date or time value.',
  ),
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Day of week'),
  'time?': GoogleTypeTimeOfDaySchema.describe('Time of day'),
  'timeZone?': GooglePrivacyDlpV2TimeZoneSchema.describe('Time zone'),
}).describe('Message for a date time object. e.g. 2018-01-01, 5th August.')

export type GooglePrivacyDlpV2DateTime = typeof GooglePrivacyDlpV2DateTimeSchema.infer

export const GooglePrivacyDlpV2DeidentifyContentRequestSchema = type({
  'deidentifyConfig?': GooglePrivacyDlpV2DeidentifyConfigSchema.describe(
    'Configuration for the de-identification of the content item. Items specified here will override the template referenced by the deidentify_template_name argument.',
  ),
  'deidentifyTemplateName?': type('string').describe(
    'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
  ),
  'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema.describe(
    'Configuration for the inspector. Items specified here will override the template referenced by the inspect_template_name argument.',
  ),
  'inspectTemplateName?': type('string').describe(
    'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
  ),
  'item?': GooglePrivacyDlpV2ContentItemSchema.describe(
    'The item to de-identify. Will be treated as text. This value must be of type Table if your deidentify_config is a RecordTransformations object.',
  ),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
}).describe('Request to de-identify a ContentItem.')

export type GooglePrivacyDlpV2DeidentifyContentRequest =
  typeof GooglePrivacyDlpV2DeidentifyContentRequestSchema.infer

export const GooglePrivacyDlpV2SummaryResultSchema = type({
  'code?': type("'TRANSFORMATION_RESULT_CODE_UNSPECIFIED' | 'SUCCESS' | 'ERROR'").describe(
    'Outcome of the transformation.',
  ),
  'count?': type('string').describe('Number of transformations counted by this result.'),
  'details?': type('string').describe(
    "A place for warnings or errors to show up if a transformation didn't work as expected.",
  ),
}).describe(
  'A collection that informs the user the number of times a particular `TransformationResultCode` and error details occurred.',
)

export type GooglePrivacyDlpV2SummaryResult = typeof GooglePrivacyDlpV2SummaryResultSchema.infer

export const GooglePrivacyDlpV2TransformationSummarySchema = type({
  'field?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'Set if the transformation was limited to a specific FieldId.',
  ),
  'fieldTransformations?': type(GooglePrivacyDlpV2FieldTransformationSchema)
    .array()
    .describe(
      'The field transformation that was applied. If multiple field transformations are requested for a single field, this list will contain all of them; otherwise, only one is supplied.',
    ),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'Set if the transformation was limited to a specific InfoType.',
  ),
  'recordSuppress?': GooglePrivacyDlpV2RecordSuppressionSchema.describe(
    'The specific suppression option these stats apply to.',
  ),
  'results?': type(GooglePrivacyDlpV2SummaryResultSchema)
    .array()
    .describe('Collection of all transformations that took place or had an error.'),
  'transformation?': GooglePrivacyDlpV2PrimitiveTransformationSchema.describe(
    'The specific transformation these stats apply to.',
  ),
  'transformedBytes?': type('string').describe(
    'Total size in bytes that were transformed in some way.',
  ),
}).describe(
  "Summary of a single transformation. Only one of 'transformation', 'field_transformation', or 'record_suppress' will be set.",
)

export type GooglePrivacyDlpV2TransformationSummary =
  typeof GooglePrivacyDlpV2TransformationSummarySchema.infer

export const GooglePrivacyDlpV2TransformationOverviewSchema = type({
  'transformationSummaries?': type(GooglePrivacyDlpV2TransformationSummarySchema)
    .array()
    .describe('Transformations applied to the dataset.'),
  'transformedBytes?': type('string').describe(
    'Total size in bytes that were transformed in some way.',
  ),
}).describe('Overview of the modifications that occurred.')

export type GooglePrivacyDlpV2TransformationOverview =
  typeof GooglePrivacyDlpV2TransformationOverviewSchema.infer

export const GooglePrivacyDlpV2DeidentifyContentResponseSchema = type({
  'item?': GooglePrivacyDlpV2ContentItemSchema.describe('The de-identified item.'),
  'overview?': GooglePrivacyDlpV2TransformationOverviewSchema.describe(
    'An overview of the changes that were made on the `item`.',
  ),
}).describe('Results of de-identifying a ContentItem.')

export type GooglePrivacyDlpV2DeidentifyContentResponse =
  typeof GooglePrivacyDlpV2DeidentifyContentResponseSchema.infer

export const GooglePrivacyDlpV2RequestedOptionsSchema = type({
  'jobConfig?': GooglePrivacyDlpV2InspectJobConfigSchema.describe('Inspect config.'),
  'snapshotInspectTemplate?': GooglePrivacyDlpV2InspectTemplateSchema.describe(
    'If run with an InspectTemplate, a snapshot of its state at the time of this run.',
  ),
}).describe('Snapshot of the inspection configuration.')

export type GooglePrivacyDlpV2RequestedOptions =
  typeof GooglePrivacyDlpV2RequestedOptionsSchema.infer

export const GooglePrivacyDlpV2HybridInspectStatisticsSchema = type({
  'abortedCount?': type('string').describe(
    'The number of hybrid inspection requests aborted because the job ran out of quota or was ended before they could be processed.',
  ),
  'pendingCount?': type('string').describe(
    'The number of hybrid requests currently being processed. Only populated when called via method `getDlpJob`. A burst of traffic may cause hybrid inspect requests to be enqueued. Processing will take place as quickly as possible, but resource limitations may impact how long a request is enqueued for.',
  ),
  'processedCount?': type('string').describe(
    'The number of hybrid inspection requests processed within this job.',
  ),
}).describe('Statistics related to processing hybrid inspect requests.')

export type GooglePrivacyDlpV2HybridInspectStatistics =
  typeof GooglePrivacyDlpV2HybridInspectStatisticsSchema.infer

export const GooglePrivacyDlpV2InfoTypeStatsSchema = type({
  'count?': type('string').describe('Number of findings for this infoType.'),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe('The type of finding this stat is for.'),
}).describe('Statistics regarding a specific InfoType.')

export type GooglePrivacyDlpV2InfoTypeStats = typeof GooglePrivacyDlpV2InfoTypeStatsSchema.infer

export const GooglePrivacyDlpV2ResultSchema = type({
  'hybridStats?': GooglePrivacyDlpV2HybridInspectStatisticsSchema.describe(
    'Statistics related to the processing of hybrid inspect.',
  ),
  'infoTypeStats?': type(GooglePrivacyDlpV2InfoTypeStatsSchema)
    .array()
    .describe('Statistics of how many instances of each info type were found during inspect job.'),
  'processedBytes?': type('string').describe('Total size in bytes that were processed.'),
  'totalEstimatedBytes?': type('string').describe('Estimate of the number of bytes to process.'),
}).describe('All result fields mentioned below are updated while the job is processing.')

export type GooglePrivacyDlpV2Result = typeof GooglePrivacyDlpV2ResultSchema.infer

export const GooglePrivacyDlpV2InspectDataSourceDetailsSchema = type({
  'requestedOptions?': GooglePrivacyDlpV2RequestedOptionsSchema.describe(
    'The configuration used for this job.',
  ),
  'result?': GooglePrivacyDlpV2ResultSchema.describe(
    'A summary of the outcome of this inspection job.',
  ),
}).describe('The results of an inspect DataSource job.')

export type GooglePrivacyDlpV2InspectDataSourceDetails =
  typeof GooglePrivacyDlpV2InspectDataSourceDetailsSchema.infer

export const GooglePrivacyDlpV2DlpJobSchema = type({
  'actionDetails?': type(GooglePrivacyDlpV2ActionDetailsSchema)
    .array()
    .describe('Events that should occur after the job has completed.'),
  'createTime?': type('string').describe('Time when the job was created.'),
  'endTime?': type('string').describe('Time when the job finished.'),
  'errors?': type(GooglePrivacyDlpV2ErrorSchema)
    .array()
    .describe('A stream of errors encountered running the job.'),
  'inspectDetails?': GooglePrivacyDlpV2InspectDataSourceDetailsSchema.describe(
    'Results from inspecting a data source.',
  ),
  'jobTriggerName?': type('string').describe(
    'If created by a job trigger, the resource name of the trigger that instantiated the job.',
  ),
  'name?': type('string').describe('The server-assigned name.'),
  'riskDetails?': GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema.describe(
    'Results from analyzing risk of a data source.',
  ),
  'startTime?': type('string').describe('Time when the job started.'),
  'state?': type(
    "'JOB_STATE_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE' | 'CANCELED' | 'FAILED' | 'ACTIVE'",
  ).describe('State of a job.'),
  'type?': type("'DLP_JOB_TYPE_UNSPECIFIED' | 'INSPECT_JOB' | 'RISK_ANALYSIS_JOB'").describe(
    'The type of job.',
  ),
}).describe('Combines all of the information about a DLP job.')

export type GooglePrivacyDlpV2DlpJob = typeof GooglePrivacyDlpV2DlpJobSchema.infer

export const GooglePrivacyDlpV2RangeSchema = type({
  'end?': type('string').describe('Index of the last character of the range (exclusive).'),
  'start?': type('string').describe('Index of the first character of the range (inclusive).'),
}).describe('Generic half-open interval [start, end)')

export type GooglePrivacyDlpV2Range = typeof GooglePrivacyDlpV2RangeSchema.infer

export const GooglePrivacyDlpV2LocationSchema = type({
  'byteRange?': GooglePrivacyDlpV2RangeSchema.describe(
    "Zero-based byte offsets delimiting the finding. These are relative to the finding's containing element. Note that when the content is not textual, this references the UTF-8 encoded textual representation of the content. Omitted if content is an image.",
  ),
  'codepointRange?': GooglePrivacyDlpV2RangeSchema.describe(
    "Unicode character offsets delimiting the finding. These are relative to the finding's containing element. Provided when the content is text.",
  ),
  'container?': GooglePrivacyDlpV2ContainerSchema.describe(
    'Information about the container where this finding occurred, if available.',
  ),
  'contentLocations?': type(GooglePrivacyDlpV2ContentLocationSchema)
    .array()
    .describe(
      'List of nested objects pointing to the precise location of the finding within the file or record.',
    ),
}).describe('Specifies the location of the finding.')

export type GooglePrivacyDlpV2Location = typeof GooglePrivacyDlpV2LocationSchema.infer

export const GooglePrivacyDlpV2QuoteInfoSchema = type({
  'dateTime?': GooglePrivacyDlpV2DateTimeSchema.describe('The date time indicated by the quote.'),
}).describe('Message for infoType-dependent details parsed from quote.')

export type GooglePrivacyDlpV2QuoteInfo = typeof GooglePrivacyDlpV2QuoteInfoSchema.infer

export const GooglePrivacyDlpV2FindingSchema = type({
  'createTime?': type('string').describe('Timestamp when finding was detected.'),
  'findingId?': type('string').describe('The unique finding id.'),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'The type of content that might have been found. Provided if `excluded_types` is false.',
  ),
  'jobCreateTime?': type('string').describe('Time the job started that produced this finding.'),
  'jobName?': type('string').describe('The job that stored the finding.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'The labels associated with this `Finding`. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
  ),
  'likelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Confidence of how likely it is that the `info_type` is correct.'),
  'location?': GooglePrivacyDlpV2LocationSchema.describe('Where the content was found.'),
  'name?': type('string').describe(
    'Resource name in format projects/{project}/locations/{location}/findings/{finding} Populated only when viewing persisted findings.',
  ),
  'quote?': type('string').describe(
    'The content that was found. Even if the content is not textual, it may be converted to a textual representation here. Provided if `include_quote` is true and the finding is less than or equal to 4096 bytes long. If the finding exceeds 4096 bytes in length, the quote may be omitted.',
  ),
  'quoteInfo?': GooglePrivacyDlpV2QuoteInfoSchema.describe(
    'Contains data parsed from quotes. Only populated if include_quote was set to true and a supported infoType was requested. Currently supported infoTypes: DATE, DATE_OF_BIRTH and TIME.',
  ),
  'resourceName?': type('string').describe('The job that stored the finding.'),
  'triggerName?': type('string').describe('Job trigger name, if applicable, for this finding.'),
}).describe('Represents a piece of potentially sensitive content.')

export type GooglePrivacyDlpV2Finding = typeof GooglePrivacyDlpV2FindingSchema.infer

export const GooglePrivacyDlpV2FinishDlpJobRequestSchema = type({}).describe(
  'The request message for finishing a DLP hybrid job.',
)

export type GooglePrivacyDlpV2FinishDlpJobRequest =
  typeof GooglePrivacyDlpV2FinishDlpJobRequestSchema.infer

export const GooglePrivacyDlpV2HybridFindingDetailsSchema = type({
  'containerDetails?': GooglePrivacyDlpV2ContainerSchema.describe(
    'Details about the container where the content being inspected is from.',
  ),
  'fileOffset?': type('string').describe(
    'Offset in bytes of the line, from the beginning of the file, where the finding is located. Populate if the item being scanned is only part of a bigger item, such as a shard of a file and you want to track the absolute position of the finding.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels to represent user provided metadata about the data being inspected. If configured by the job, some key values may be required. The labels associated with `Finding`\'s produced by hybrid inspection. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
  ),
  'rowOffset?': type('string').describe(
    'Offset of the row for tables. Populate if the row(s) being scanned are part of a bigger dataset and you want to keep track of their absolute position.',
  ),
  'tableOptions?': GooglePrivacyDlpV2TableOptionsSchema.describe(
    'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys. If not known ahead of time, can also be set within each inspect hybrid call and the two will be merged. Note that identifying_fields will only be stored to BigQuery, and only if the BigQuery action has been included.',
  ),
}).describe('Populate to associate additional data with each finding.')

export type GooglePrivacyDlpV2HybridFindingDetails =
  typeof GooglePrivacyDlpV2HybridFindingDetailsSchema.infer

export const GooglePrivacyDlpV2HybridContentItemSchema = type({
  'findingDetails?': GooglePrivacyDlpV2HybridFindingDetailsSchema.describe(
    'Supplementary information that will be added to each finding.',
  ),
  'item?': GooglePrivacyDlpV2ContentItemSchema.describe('The item to inspect.'),
}).describe('An individual hybrid item to inspect. Will be stored temporarily during processing.')

export type GooglePrivacyDlpV2HybridContentItem =
  typeof GooglePrivacyDlpV2HybridContentItemSchema.infer

export const GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema = type({
  'hybridItem?': GooglePrivacyDlpV2HybridContentItemSchema.describe('The item to inspect.'),
}).describe('Request to search for potentially sensitive info in a custom location.')

export type GooglePrivacyDlpV2HybridInspectDlpJobRequest =
  typeof GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema.infer

export const GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema = type({
  'hybridItem?': GooglePrivacyDlpV2HybridContentItemSchema.describe('The item to inspect.'),
}).describe('Request to search for potentially sensitive info in a custom location.')

export type GooglePrivacyDlpV2HybridInspectJobTriggerRequest =
  typeof GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema.infer

export const GooglePrivacyDlpV2HybridInspectResponseSchema = type({}).describe(
  'Quota exceeded errors will be thrown once quota has been met.',
)

export type GooglePrivacyDlpV2HybridInspectResponse =
  typeof GooglePrivacyDlpV2HybridInspectResponseSchema.infer

export const GooglePrivacyDlpV2ImageRedactionConfigSchema = type({
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'Only one per info_type should be provided per request. If not specified, and redact_all_text is false, the DLP API will redact all text that it matches against all info_types that are found, but not specified in another ImageRedactionConfig.',
  ),
  'redactAllText?': type('boolean').describe(
    'If true, all text found in the image, regardless whether it matches an info_type, is redacted. Only one should be provided.',
  ),
  'redactionColor?': GooglePrivacyDlpV2ColorSchema.describe(
    'The color to use when redacting content from an image. If not specified, the default is black.',
  ),
}).describe('Configuration for determining how redaction of images should occur.')

export type GooglePrivacyDlpV2ImageRedactionConfig =
  typeof GooglePrivacyDlpV2ImageRedactionConfigSchema.infer

export const GooglePrivacyDlpV2InfoTypeCategorySchema = type({
  'industryCategory?': type(
    "'INDUSTRY_UNSPECIFIED' | 'FINANCE' | 'HEALTH' | 'TELECOMMUNICATIONS'",
  ).describe('The group of relevant businesses where this infoType is commonly used'),
  'locationCategory?': type
    .enumerated(
      'LOCATION_UNSPECIFIED',
      'GLOBAL',
      'ARGENTINA',
      'AUSTRALIA',
      'BELGIUM',
      'BRAZIL',
      'CANADA',
      'CHILE',
      'CHINA',
      'COLOMBIA',
      'CROATIA',
      'DENMARK',
      'FRANCE',
      'FINLAND',
      'GERMANY',
      'HONG_KONG',
      'INDIA',
      'INDONESIA',
      'IRELAND',
      'ISRAEL',
      'ITALY',
      'JAPAN',
      'KOREA',
      'MEXICO',
      'NEW_ZEALAND',
      'THE_NETHERLANDS',
      'NORWAY',
      'PARAGUAY',
      'PERU',
      'POLAND',
      'PORTUGAL',
      'SINGAPORE',
      'SOUTH_AFRICA',
      'SPAIN',
      'SWEDEN',
      'TAIWAN',
      'THAILAND',
      'TURKEY',
      'UNITED_KINGDOM',
      'UNITED_STATES',
      'URUGUAY',
      'VENEZUELA',
      'INTERNAL',
    )
    .describe('The region or country that issued the ID or document represented by the infoType.'),
  'typeCategory?': type(
    "'TYPE_UNSPECIFIED' | 'PII' | 'SPII' | 'DEMOGRAPHIC' | 'CREDENTIAL' | 'GOVERNMENT_ID' | 'DOCUMENT' | 'CONTEXTUAL_INFORMATION'",
  ).describe('The class of identifiers where this infoType belongs'),
}).describe(
  'Classification of infoTypes to organize them according to geographic location, industry, and data type.',
)

export type GooglePrivacyDlpV2InfoTypeCategory =
  typeof GooglePrivacyDlpV2InfoTypeCategorySchema.infer

export const GooglePrivacyDlpV2VersionDescriptionSchema = type({
  'description?': type('string').describe('Description of the version.'),
  'version?': type('string').describe('Name of the version'),
}).describe('Details about each available version for an infotype.')

export type GooglePrivacyDlpV2VersionDescription =
  typeof GooglePrivacyDlpV2VersionDescriptionSchema.infer

export const GooglePrivacyDlpV2InfoTypeDescriptionSchema = type({
  'categories?': type(GooglePrivacyDlpV2InfoTypeCategorySchema)
    .array()
    .describe('The category of the infoType.'),
  'description?': type('string').describe(
    'Description of the infotype. Translated when language is provided in the request.',
  ),
  'displayName?': type('string').describe('Human readable form of the infoType name.'),
  'name?': type('string').describe('Internal name of the infoType.'),
  'sensitivityScore?': GooglePrivacyDlpV2SensitivityScoreSchema.describe(
    'The default sensitivity of the infoType.',
  ),
  'supportedBy?': type("'ENUM_TYPE_UNSPECIFIED' | 'INSPECT' | 'RISK_ANALYSIS'")
    .array()
    .describe('Which parts of the API supports this InfoType.'),
  'versions?': type(GooglePrivacyDlpV2VersionDescriptionSchema)
    .array()
    .describe('A list of available versions for the infotype.'),
}).describe('InfoType description.')

export type GooglePrivacyDlpV2InfoTypeDescription =
  typeof GooglePrivacyDlpV2InfoTypeDescriptionSchema.infer

export const GooglePrivacyDlpV2InspectContentRequestSchema = type({
  'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema.describe(
    'Configuration for the inspector. What specified here will override the template referenced by the inspect_template_name argument.',
  ),
  'inspectTemplateName?': type('string').describe(
    'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
  ),
  'item?': GooglePrivacyDlpV2ContentItemSchema.describe('The item to inspect.'),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
}).describe('Request to search for potentially sensitive info in a ContentItem.')

export type GooglePrivacyDlpV2InspectContentRequest =
  typeof GooglePrivacyDlpV2InspectContentRequestSchema.infer

export const GooglePrivacyDlpV2InspectResultSchema = type({
  'findings?': type(GooglePrivacyDlpV2FindingSchema)
    .array()
    .describe('List of findings for an item.'),
  'findingsTruncated?': type('boolean').describe(
    'If true, then this item might have more findings than were returned, and the findings returned are an arbitrary subset of all findings. The findings list might be truncated because the input items were too large, or because the server reached the maximum amount of resources allowed for a single API call. For best results, divide the input into smaller batches.',
  ),
}).describe('All the findings for a single scanned item.')

export type GooglePrivacyDlpV2InspectResult = typeof GooglePrivacyDlpV2InspectResultSchema.infer

export const GooglePrivacyDlpV2InspectContentResponseSchema = type({
  'result?': GooglePrivacyDlpV2InspectResultSchema.describe('The findings.'),
}).describe('Results of inspecting an item.')

export type GooglePrivacyDlpV2InspectContentResponse =
  typeof GooglePrivacyDlpV2InspectContentResponseSchema.infer

export const GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema = type({
  'approxNumPhrases?': type('string').describe(
    'Approximate number of distinct phrases in the dictionary.',
  ),
}).describe('Summary statistics of a custom dictionary.')

export type GooglePrivacyDlpV2LargeCustomDictionaryStats =
  typeof GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema.infer

export const GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema = type({
  'deidentifyTemplates?': type(GooglePrivacyDlpV2DeidentifyTemplateSchema)
    .array()
    .describe('List of deidentify templates, up to page_size in ListDeidentifyTemplatesRequest.'),
  'nextPageToken?': type('string').describe(
    'If the next page is available then the next page token to be used in following ListDeidentifyTemplates request.',
  ),
}).describe('Response message for ListDeidentifyTemplates.')

export type GooglePrivacyDlpV2ListDeidentifyTemplatesResponse =
  typeof GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema.infer

export const GooglePrivacyDlpV2ListDlpJobsResponseSchema = type({
  'jobs?': type(GooglePrivacyDlpV2DlpJobSchema)
    .array()
    .describe('A list of DlpJobs that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for listing DLP jobs.')

export type GooglePrivacyDlpV2ListDlpJobsResponse =
  typeof GooglePrivacyDlpV2ListDlpJobsResponseSchema.infer

export const GooglePrivacyDlpV2ListInfoTypesResponseSchema = type({
  'infoTypes?': type(GooglePrivacyDlpV2InfoTypeDescriptionSchema)
    .array()
    .describe('Set of sensitive infoTypes.'),
}).describe('Response to the ListInfoTypes request.')

export type GooglePrivacyDlpV2ListInfoTypesResponse =
  typeof GooglePrivacyDlpV2ListInfoTypesResponseSchema.infer

export const GooglePrivacyDlpV2ListInspectTemplatesResponseSchema = type({
  'inspectTemplates?': type(GooglePrivacyDlpV2InspectTemplateSchema)
    .array()
    .describe('List of inspectTemplates, up to page_size in ListInspectTemplatesRequest.'),
  'nextPageToken?': type('string').describe(
    'If the next page is available then the next page token to be used in following ListInspectTemplates request.',
  ),
}).describe('Response message for ListInspectTemplates.')

export type GooglePrivacyDlpV2ListInspectTemplatesResponse =
  typeof GooglePrivacyDlpV2ListInspectTemplatesResponseSchema.infer

export const GooglePrivacyDlpV2ListJobTriggersResponseSchema = type({
  'jobTriggers?': type(GooglePrivacyDlpV2JobTriggerSchema)
    .array()
    .describe('List of triggeredJobs, up to page_size in ListJobTriggersRequest.'),
  'nextPageToken?': type('string').describe(
    'If the next page is available then the next page token to be used in following ListJobTriggers request.',
  ),
}).describe('Response message for ListJobTriggers.')

export type GooglePrivacyDlpV2ListJobTriggersResponse =
  typeof GooglePrivacyDlpV2ListJobTriggersResponseSchema.infer

export const GooglePrivacyDlpV2StoredInfoTypeStatsSchema = type({
  'largeCustomDictionary?': GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema.describe(
    'StoredInfoType where findings are defined by a dictionary of phrases.',
  ),
}).describe('Statistics for a StoredInfoType.')

export type GooglePrivacyDlpV2StoredInfoTypeStats =
  typeof GooglePrivacyDlpV2StoredInfoTypeStatsSchema.infer

export const GooglePrivacyDlpV2StoredInfoTypeVersionSchema = type({
  'config?': GooglePrivacyDlpV2StoredInfoTypeConfigSchema.describe('StoredInfoType configuration.'),
  'createTime?': type('string').describe(
    'Create timestamp of the version. Read-only, determined by the system when the version is created.',
  ),
  'errors?': type(GooglePrivacyDlpV2ErrorSchema)
    .array()
    .describe(
      "Errors that occurred when creating this storedInfoType version, or anomalies detected in the storedInfoType data that render it unusable. Only the five most recent errors will be displayed, with the most recent error appearing first. For example, some of the data for stored custom dictionaries is put in the user's Cloud Storage bucket, and if this data is modified or deleted by the user or another system, the dictionary becomes invalid. If any errors occur, fix the problem indicated by the error message and use the UpdateStoredInfoType API method to create another version of the storedInfoType to continue using it, reusing the same `config` if it was not the source of the error.",
    ),
  'state?': type(
    "'STORED_INFO_TYPE_STATE_UNSPECIFIED' | 'PENDING' | 'READY' | 'FAILED' | 'INVALID'",
  ).describe(
    'Stored info type version state. Read-only, updated by the system during dictionary creation.',
  ),
  'stats?': GooglePrivacyDlpV2StoredInfoTypeStatsSchema.describe(
    'Statistics about this storedInfoType version.',
  ),
}).describe(
  'Version of a StoredInfoType, including the configuration used to build it, create timestamp, and current state.',
)

export type GooglePrivacyDlpV2StoredInfoTypeVersion =
  typeof GooglePrivacyDlpV2StoredInfoTypeVersionSchema.infer

export const GooglePrivacyDlpV2StoredInfoTypeSchema = type({
  'currentVersion?': GooglePrivacyDlpV2StoredInfoTypeVersionSchema.describe(
    'Current version of the stored info type.',
  ),
  'name?': type('string').describe('Resource name.'),
  'pendingVersions?': type(GooglePrivacyDlpV2StoredInfoTypeVersionSchema)
    .array()
    .describe('Pending versions of the stored info type. Empty if no versions are pending.'),
}).describe(
  'StoredInfoType resource message that contains information about the current version and any pending updates.',
)

export type GooglePrivacyDlpV2StoredInfoType = typeof GooglePrivacyDlpV2StoredInfoTypeSchema.infer

export const GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If the next page is available then the next page token to be used in following ListStoredInfoTypes request.',
  ),
  'storedInfoTypes?': type(GooglePrivacyDlpV2StoredInfoTypeSchema)
    .array()
    .describe('List of storedInfoTypes, up to page_size in ListStoredInfoTypesRequest.'),
}).describe('Response message for ListStoredInfoTypes.')

export type GooglePrivacyDlpV2ListStoredInfoTypesResponse =
  typeof GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema.infer

export const GooglePrivacyDlpV2RecordTransformationSchema = type({
  'containerTimestamp?': type('string').describe(
    'Findings container modification timestamp, if applicable.',
  ),
  'containerVersion?': type('string').describe(
    'Container version, if available ("generation" for Cloud Storage).',
  ),
  'fieldId?': GooglePrivacyDlpV2FieldIdSchema.describe(
    'For record transformations, provide a field.',
  ),
})

export type GooglePrivacyDlpV2RecordTransformation =
  typeof GooglePrivacyDlpV2RecordTransformationSchema.infer

export const GooglePrivacyDlpV2RedactImageRequestSchema = type({
  'byteItem?': GooglePrivacyDlpV2ByteContentItemSchema.describe(
    'The content must be PNG, JPEG, SVG or BMP.',
  ),
  'imageRedactionConfigs?': type(GooglePrivacyDlpV2ImageRedactionConfigSchema)
    .array()
    .describe('The configuration for specifying what content to redact from images.'),
  'includeFindings?': type('boolean').describe(
    'Whether the response should include findings along with the redacted image.',
  ),
  'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema.describe(
    'Configuration for the inspector.',
  ),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
}).describe(
  'Request to search for potentially sensitive info in an image and redact it by covering it with a colored rectangle.',
)

export type GooglePrivacyDlpV2RedactImageRequest =
  typeof GooglePrivacyDlpV2RedactImageRequestSchema.infer

export const GooglePrivacyDlpV2RedactImageResponseSchema = type({
  'extractedText?': type('string').describe(
    "If an image was being inspected and the InspectConfig's include_quote was set to true, then this field will include all text, if any, that was found in the image.",
  ),
  'inspectResult?': GooglePrivacyDlpV2InspectResultSchema.describe(
    'The findings. Populated when include_findings in the request is true.',
  ),
  'redactedImage?': type('string').describe(
    'The redacted image. The type will be the same as the original image.',
  ),
}).describe('Results of redacting an image.')

export type GooglePrivacyDlpV2RedactImageResponse =
  typeof GooglePrivacyDlpV2RedactImageResponseSchema.infer

export const GooglePrivacyDlpV2ReidentifyContentRequestSchema = type({
  'inspectConfig?': GooglePrivacyDlpV2InspectConfigSchema.describe(
    'Configuration for the inspector.',
  ),
  'inspectTemplateName?': type('string').describe(
    'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
  ),
  'item?': GooglePrivacyDlpV2ContentItemSchema.describe(
    'The item to re-identify. Will be treated as text.',
  ),
  'locationId?': type('string').describe('Deprecated. This field has no effect.'),
  'reidentifyConfig?': GooglePrivacyDlpV2DeidentifyConfigSchema.describe(
    'Configuration for the re-identification of the content item. This field shares the same proto message type that is used for de-identification, however its usage here is for the reversal of the previous de-identification. Re-identification is performed by examining the transformations used to de-identify the items and executing the reverse. This requires that only reversible transformations be provided here. The reversible transformations are: - `CryptoDeterministicConfig` - `CryptoReplaceFfxFpeConfig`',
  ),
  'reidentifyTemplateName?': type('string').describe(
    'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
  ),
}).describe('Request to re-identify an item.')

export type GooglePrivacyDlpV2ReidentifyContentRequest =
  typeof GooglePrivacyDlpV2ReidentifyContentRequestSchema.infer

export const GooglePrivacyDlpV2ReidentifyContentResponseSchema = type({
  'item?': GooglePrivacyDlpV2ContentItemSchema.describe('The re-identified item.'),
  'overview?': GooglePrivacyDlpV2TransformationOverviewSchema.describe(
    'An overview of the changes that were made to the `item`.',
  ),
}).describe('Results of re-identifying an item.')

export type GooglePrivacyDlpV2ReidentifyContentResponse =
  typeof GooglePrivacyDlpV2ReidentifyContentResponseSchema.infer

export const GooglePrivacyDlpV2TransformationDescriptionSchema = type({
  'condition?': type('string').describe(
    'A human-readable string representation of the `RecordCondition` corresponding to this transformation. Set if a `RecordCondition` was used to determine whether or not to apply this transformation. Examples: * (age_field > 85) * (age_field <= 18) * (zip_field exists) * (zip_field == 01234) && (city_field != "Springville") * (zip_field == 01234) && (age_field <= 18) && (city_field exists)',
  ),
  'description?': type('string').describe(
    'A description of the transformation. This is empty for a RECORD_SUPPRESSION, or is the output of calling toString() on the `PrimitiveTransformation` protocol buffer message for any other type of transformation.',
  ),
  'infoType?': GooglePrivacyDlpV2InfoTypeSchema.describe(
    'Set if the transformation was limited to a specific `InfoType`.',
  ),
  'type?': type(
    "'TRANSFORMATION_TYPE_UNSPECIFIED' | 'RECORD_SUPPRESSION' | 'REPLACE_VALUE' | 'REPLACE_DICTIONARY' | 'REDACT' | 'CHARACTER_MASK' | 'CRYPTO_REPLACE_FFX_FPE' | 'FIXED_SIZE_BUCKETING' | 'BUCKETING' | 'REPLACE_WITH_INFO_TYPE' | 'TIME_PART' | 'CRYPTO_HASH' | 'DATE_SHIFT' | 'CRYPTO_DETERMINISTIC_CONFIG' | 'REDACT_IMAGE'",
  ).describe('The transformation type.'),
}).describe('A flattened description of a `PrimitiveTransformation` or `RecordSuppression`.')

export type GooglePrivacyDlpV2TransformationDescription =
  typeof GooglePrivacyDlpV2TransformationDescriptionSchema.infer

export const GooglePrivacyDlpV2TransformationResultStatusSchema = type({
  'details?': GoogleRpcStatusSchema.describe('Detailed error codes and messages'),
  'resultStatusType?': type(
    "'STATE_TYPE_UNSPECIFIED' | 'INVALID_TRANSFORM' | 'BIGQUERY_MAX_ROW_SIZE_EXCEEDED' | 'METADATA_UNRETRIEVABLE' | 'SUCCESS'",
  ).describe(
    'Transformation result status type, this will be either SUCCESS, or it will be the reason for why the transformation was not completely successful.',
  ),
})

export type GooglePrivacyDlpV2TransformationResultStatus =
  typeof GooglePrivacyDlpV2TransformationResultStatusSchema.infer

export const GooglePrivacyDlpV2TransformationLocationSchema = type({
  'containerType?': type(
    "'TRANSFORM_UNKNOWN_CONTAINER' | 'TRANSFORM_BODY' | 'TRANSFORM_METADATA' | 'TRANSFORM_TABLE'",
  ).describe(
    'Information about the functionality of the container where this finding occurred, if available.',
  ),
  'findingId?': type('string').describe(
    'For infotype transformations, link to the corresponding findings ID so that location information does not need to be duplicated. Each findings ID correlates to an entry in the findings output table, this table only gets created when users specify to save findings (add the save findings action to the request).',
  ),
  'recordTransformation?': GooglePrivacyDlpV2RecordTransformationSchema.describe(
    'For record transformations, provide a field and container information.',
  ),
}).describe('Specifies the location of a transformation.')

export type GooglePrivacyDlpV2TransformationLocation =
  typeof GooglePrivacyDlpV2TransformationLocationSchema.infer

export const GooglePrivacyDlpV2TransformationDetailsSchema = type({
  'containerName?': type('string').describe(
    'The top level name of the container where the transformation is located (this will be the source file name or table name).',
  ),
  'resourceName?': type('string').describe(
    'The name of the job that completed the transformation.',
  ),
  'statusDetails?': GooglePrivacyDlpV2TransformationResultStatusSchema.describe(
    'Status of the transformation, if transformation was not successful, this will specify what caused it to fail, otherwise it will show that the transformation was successful.',
  ),
  'transformation?': type(GooglePrivacyDlpV2TransformationDescriptionSchema)
    .array()
    .describe(
      'Description of transformation. This would only contain more than one element if there were multiple matching transformations and which one to apply was ambiguous. Not set for states that contain no transformation, currently only state that contains no transformation is TransformationResultStateType.METADATA_UNRETRIEVABLE.',
    ),
  'transformationLocation?': GooglePrivacyDlpV2TransformationLocationSchema.describe(
    'The precise location of the transformed content in the original container.',
  ),
  'transformedBytes?': type('string').describe(
    'The number of bytes that were transformed. If transformation was unsuccessful or did not take place because there was no content to transform, this will be zero.',
  ),
}).describe(
  'Details about a single transformation. This object contains a description of the transformation, information about whether the transformation was successfully applied, and the precise location where the transformation occurred. These details are stored in a user-specified BigQuery table.',
)

export type GooglePrivacyDlpV2TransformationDetails =
  typeof GooglePrivacyDlpV2TransformationDetailsSchema.infer

export const GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema = type({
  'deidentifyTemplate?': GooglePrivacyDlpV2DeidentifyTemplateSchema.describe(
    'New DeidentifyTemplate value.',
  ),
  'updateMask?': type('string').describe('Mask to control which fields get updated.'),
}).describe('Request message for UpdateDeidentifyTemplate.')

export type GooglePrivacyDlpV2UpdateDeidentifyTemplateRequest =
  typeof GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema.infer

export const GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema = type({
  'inspectTemplate?': GooglePrivacyDlpV2InspectTemplateSchema.describe(
    'New InspectTemplate value.',
  ),
  'updateMask?': type('string').describe('Mask to control which fields get updated.'),
}).describe('Request message for UpdateInspectTemplate.')

export type GooglePrivacyDlpV2UpdateInspectTemplateRequest =
  typeof GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema.infer

export const GooglePrivacyDlpV2UpdateJobTriggerRequestSchema = type({
  'jobTrigger?': GooglePrivacyDlpV2JobTriggerSchema.describe('New JobTrigger value.'),
  'updateMask?': type('string').describe('Mask to control which fields get updated.'),
}).describe('Request message for UpdateJobTrigger.')

export type GooglePrivacyDlpV2UpdateJobTriggerRequest =
  typeof GooglePrivacyDlpV2UpdateJobTriggerRequestSchema.infer

export const GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema = type({
  'config?': GooglePrivacyDlpV2StoredInfoTypeConfigSchema.describe(
    'Updated configuration for the storedInfoType. If not provided, a new version of the storedInfoType will be created with the existing configuration.',
  ),
  'updateMask?': type('string').describe('Mask to control which fields get updated.'),
}).describe('Request message for UpdateStoredInfoType.')

export type GooglePrivacyDlpV2UpdateStoredInfoTypeRequest =
  typeof GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema.infer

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

export const getV2InfoTypesHandler = defineHandler({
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
      'languageCode?': 'string',
      'locationId?': 'string',
      'parent?': 'string',
    })['~standard'],
  },
  response: { '~standard': GooglePrivacyDlpV2ListInfoTypesResponseSchema['~standard'] },
})

export const getV2NameHandler = defineHandler({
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
  response: { '~standard': GooglePrivacyDlpV2StoredInfoTypeSchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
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
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2StoredInfoTypeSchema['~standard'] },
})

export const postV2NameActivateHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2ActivateJobTriggerRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2DlpJobSchema['~standard'] },
})

export const postV2NameCancelHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2CancelDlpJobRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV2NameFinishHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2FinishDlpJobRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV2NameHybridInspectHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2HybridInspectResponseSchema['~standard'] },
})

export const postV2ParentContentDeidentifyHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2DeidentifyContentRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2DeidentifyContentResponseSchema['~standard'] },
})

export const postV2ParentContentInspectHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2InspectContentRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2InspectContentResponseSchema['~standard'] },
})

export const postV2ParentContentReidentifyHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2ReidentifyContentRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2ReidentifyContentResponseSchema['~standard'] },
})

export const getV2ParentDeidentifyTemplatesHandler = defineHandler({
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
      'locationId?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema['~standard'] },
})

export const postV2ParentDeidentifyTemplatesHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2DeidentifyTemplateSchema['~standard'] },
})

export const getV2ParentDlpJobsHandler = defineHandler({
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
      'locationId?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'type?': "'DLP_JOB_TYPE_UNSPECIFIED' | 'INSPECT_JOB' | 'RISK_ANALYSIS_JOB'",
    })['~standard'],
  },
  response: { '~standard': GooglePrivacyDlpV2ListDlpJobsResponseSchema['~standard'] },
})

export const postV2ParentDlpJobsHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2CreateDlpJobRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2DlpJobSchema['~standard'] },
})

export const postV2ParentImageRedactHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2RedactImageRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2RedactImageResponseSchema['~standard'] },
})

export const getV2ParentInfoTypesHandler = defineHandler({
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
      'languageCode?': 'string',
      'locationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': GooglePrivacyDlpV2ListInfoTypesResponseSchema['~standard'] },
})

export const getV2ParentInspectTemplatesHandler = defineHandler({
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
      'locationId?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GooglePrivacyDlpV2ListInspectTemplatesResponseSchema['~standard'] },
})

export const postV2ParentInspectTemplatesHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2CreateInspectTemplateRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2InspectTemplateSchema['~standard'] },
})

export const getV2ParentJobTriggersHandler = defineHandler({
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
      'locationId?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'type?': "'DLP_JOB_TYPE_UNSPECIFIED' | 'INSPECT_JOB' | 'RISK_ANALYSIS_JOB'",
    })['~standard'],
  },
  response: { '~standard': GooglePrivacyDlpV2ListJobTriggersResponseSchema['~standard'] },
})

export const postV2ParentJobTriggersHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2CreateJobTriggerRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2JobTriggerSchema['~standard'] },
})

export const getV2ParentStoredInfoTypesHandler = defineHandler({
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
      'locationId?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema['~standard'] },
})

export const postV2ParentStoredInfoTypesHandler = defineHandler({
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
  json: { '~standard': GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema['~standard'] },
  response: { '~standard': GooglePrivacyDlpV2StoredInfoTypeSchema['~standard'] },
})
