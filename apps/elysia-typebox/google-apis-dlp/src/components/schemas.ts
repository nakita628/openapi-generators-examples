import { t } from 'elysia'

export const GooglePrivacyDlpV2TransformationConfigSchema = t.Object(
  {
    deidentifyTemplate: t.Optional(
      t.String({
        description:
          'De-identify template. If this template is specified, it will serve as the default de-identify template. This template cannot contain `record_transformations` since it can be used for unstructured content such as free-form text files. If this template is not set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify unstructured content.',
      }),
    ),
    imageRedactTemplate: t.Optional(
      t.String({
        description:
          'Image redact template. If this template is specified, it will serve as the de-identify template for images. If this template is not set, all findings in the image will be redacted with a black box.',
      }),
    ),
    structuredDeidentifyTemplate: t.Optional(
      t.String({
        description:
          'Structured de-identify template. If this template is specified, it will serve as the de-identify template for structured content such as delimited files and tables. If this template is not set but the `deidentify_template` is set, then `deidentify_template` will also apply to the structured content. If neither template is set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify structured content.',
      }),
    ),
  },
  {
    description:
      'User specified templates and configs for how to deidentify structured, unstructures, and image files. User must provide either a unstructured deidentify template or at least one redact image config.',
  },
)

export const GooglePrivacyDlpV2BigQueryTableSchema = t.Object(
  {
    datasetId: t.Optional(t.String({ description: 'Dataset ID of the table.' })),
    projectId: t.Optional(
      t.String({
        description:
          'The Google Cloud Platform project ID of the project containing the table. If omitted, project ID is inferred from the API call.',
      }),
    ),
    tableId: t.Optional(t.String({ description: 'Name of the table.' })),
  },
  {
    description:
      'Message defining the location of a BigQuery table. A table is uniquely identified by its project_id, dataset_id, and table_name. Within a query a table is often referenced with a string in the format of: `:.` or `..`.',
  },
)

export const GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema = t.Object(
  { table: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema) },
  { description: 'Config for storing transformation details.' },
)

export const GooglePrivacyDlpV2DeidentifySchema = t.Object(
  {
    cloudStorageOutput: t.Optional(
      t.String({
        description:
          'Required. User settable Cloud Storage bucket and folders to store de-identified files. This field must be set for cloud storage deidentification. The output Cloud Storage bucket must be different from the input bucket. De-identified files will overwrite files in the output path. Form of: gs://bucket/folder/ or gs://bucket',
      }),
    ),
    fileTypesToTransform: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'FILE_TYPE_UNSPECIFIED',
            'BINARY_FILE',
            'TEXT_FILE',
            'IMAGE',
            'WORD',
            'PDF',
            'AVRO',
            'CSV',
            'TSV',
            'POWERPOINT',
            'EXCEL',
          ],
          { default: undefined },
        ),
        {
          description:
            "List of user-specified file type groups to transform. If specified, only the files with these filetypes will be transformed. If empty, all supported files will be transformed. Supported types may be automatically added over time. If a file type is set in this field that isn't supported by the Deidentify action then the job will fail and will not be successfully created/started. Currently the only filetypes supported are: IMAGES, TEXT_FILES, CSV, TSV.",
        },
      ),
    ),
    transformationConfig: t.Optional(GooglePrivacyDlpV2TransformationConfigSchema),
    transformationDetailsStorageConfig: t.Optional(
      GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema,
    ),
  },
  {
    description:
      'Create a de-identified copy of the requested table or files. A TransformationDetail will be created for each transformation. If any rows in BigQuery are skipped during de-identification (transformation errors or row size exceeds BigQuery insert API limits) they are placed in the failure output table. If the original row exceeds the BigQuery insert API limit it will be truncated when written to the failure output table. The failure output table can be set in the action.deidentify.output.big_query_output.deidentified_failure_output_table field, if no table is set, a table will be automatically created in the same project and dataset as the original table. Compatible with: Inspect',
  },
)

export const GooglePrivacyDlpV2JobNotificationEmailsSchema = t.Object(
  {},
  {
    description:
      'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
  },
)

export const GooglePrivacyDlpV2PublishToPubSubSchema = t.Object(
  {
    topic: t.Optional(
      t.String({
        description:
          'Cloud Pub/Sub topic to send notifications to. The topic must have given publishing access rights to the DLP API service account executing the long running DlpJob sending the notifications. Format is projects/{project}/topics/{topic}.',
      }),
    ),
  },
  {
    description:
      "Publish a message into a given Pub/Sub topic when DlpJob has completed. The message contains a single field, `DlpJobName`, which is equal to the finished job's [`DlpJob.name`](https://cloud.google.com/dlp/docs/reference/rest/v2/projects.dlpJobs#DlpJob). Compatible with: Inspect, Risk",
  },
)

export const GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema = t.Object(
  {},
  {
    description:
      'Publish findings of a DlpJob to Data Catalog. In Data Catalog, tag templates are applied to the resource that Cloud DLP scanned. Data Catalog tag templates are stored in the same project and region where the BigQuery table exists. For Cloud DLP to create and apply the tag template, the Cloud DLP service agent must have the `roles/datacatalog.tagTemplateOwner` permission on the project. The tag template contains fields summarizing the results of the DlpJob. Any field values previously written by another DlpJob are deleted. InfoType naming patterns are strictly enforced when using this feature. Findings are persisted in Data Catalog storage and are governed by service-specific policies for Data Catalog. For more information, see [Service Specific Terms](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. This action is allowed only if all resources being scanned are BigQuery tables. Compatible with: Inspect',
  },
)

export const GooglePrivacyDlpV2PublishSummaryToCsccSchema = t.Object(
  {},
  {
    description:
      'Publish the result summary of a DlpJob to [Security Command Center](https://cloud.google.com/security-command-center). This action is available for only projects that belong to an organization. This action publishes the count of finding instances and their infoTypes. The summary of findings are persisted in Security Command Center and are governed by [service-specific policies for Security Command Center](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. Compatible with: Inspect',
  },
)

export const GooglePrivacyDlpV2PublishToStackdriverSchema = t.Object(
  {},
  {
    description:
      "Enable Stackdriver metric dlp.googleapis.com/finding_count. This will publish a metric to stack driver on each infotype requested and how many findings were found for it. CustomDetectors will be bucketed as 'Custom' under the Stackdriver label 'info_type'.",
  },
)

export const GooglePrivacyDlpV2OutputStorageConfigSchema = t.Object(
  {
    outputSchema: t.Optional(
      t.UnionEnum(
        [
          'OUTPUT_SCHEMA_UNSPECIFIED',
          'BASIC_COLUMNS',
          'GCS_COLUMNS',
          'DATASTORE_COLUMNS',
          'BIG_QUERY_COLUMNS',
          'ALL_COLUMNS',
        ],
        {
          description:
            'Schema used for writing the findings for Inspect jobs. This field is only used for Inspect and must be unspecified for Risk jobs. Columns are derived from the `Finding` object. If appending to an existing table, any columns from the predefined schema that are missing will be added. No columns in the existing table will be deleted. If unspecified, then all available columns will be used for a new table or an (existing) table with no schema, and no changes will be made to an existing table that has a schema. Only for use with external storage.',
          default: undefined,
        },
      ),
    ),
    table: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  { description: 'Cloud repository for storing output.' },
)

export const GooglePrivacyDlpV2SaveFindingsSchema = t.Object(
  { outputConfig: t.Optional(GooglePrivacyDlpV2OutputStorageConfigSchema) },
  {
    description:
      'If set, the detailed findings will be persisted to the specified OutputStorageConfig. Only a single instance of this action can be specified. Compatible with: Inspect, Risk',
  },
)

export const GooglePrivacyDlpV2ActionSchema = t.Object(
  {
    deidentify: t.Optional(GooglePrivacyDlpV2DeidentifySchema),
    jobNotificationEmails: t.Optional(GooglePrivacyDlpV2JobNotificationEmailsSchema),
    pubSub: t.Optional(GooglePrivacyDlpV2PublishToPubSubSchema),
    publishFindingsToCloudDataCatalog: t.Optional(
      GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema,
    ),
    publishSummaryToCscc: t.Optional(GooglePrivacyDlpV2PublishSummaryToCsccSchema),
    publishToStackdriver: t.Optional(GooglePrivacyDlpV2PublishToStackdriverSchema),
    saveFindings: t.Optional(GooglePrivacyDlpV2SaveFindingsSchema),
  },
  {
    description:
      'A task to execute on the completion of a job. See https://cloud.google.com/dlp/docs/concepts-actions to learn more.',
  },
)

export const GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema = t.Object(
  {
    transformationCount: t.Optional(
      t.String({ description: 'Number of successfully applied transformations.' }),
    ),
    transformationErrorCount: t.Optional(
      t.String({
        description: 'Number of errors encountered while trying to apply transformations.',
      }),
    ),
    transformedBytes: t.Optional(
      t.String({ description: 'Total size in bytes that were transformed in some way.' }),
    ),
  },
  { description: 'Summary of what was modified during a transformation.' },
)

export const GooglePrivacyDlpV2AllInfoTypesSchema = t.Object(
  {},
  { description: 'Apply transformation to all findings.' },
)

export const GooglePrivacyDlpV2AllTextSchema = t.Object({}, { description: 'Apply to all text.' })

export const GooglePrivacyDlpV2ColorSchema = t.Object(
  {
    blue: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: t.Optional(
      t.Number({
        format: 'float',
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  { description: 'Represents a color in the RGB color space.' },
)

export const GooglePrivacyDlpV2InfoTypeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Name of the information type. Either a name of your choosing when creating a CustomInfoType, or one of the names listed at https://cloud.google.com/dlp/docs/infotypes-reference when specifying a built-in type. When sending Cloud DLP results to Data Catalog, infoType names should conform to the pattern `[A-Za-z0-9$_-]{1,64}`.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Optional version name for this InfoType.' })),
  },
  { description: 'Type of information detected by the API.' },
)

export const GooglePrivacyDlpV2SelectedInfoTypesSchema = t.Object(
  {
    infoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'Required. InfoTypes to apply the transformation to. Required. Provided InfoType must be unique within the ImageTransformations message.',
      }),
    ),
  },
  { description: 'Apply transformation to the selected info_types.' },
)

export const GooglePrivacyDlpV2ImageTransformationSchema = t.Object(
  {
    allInfoTypes: t.Optional(GooglePrivacyDlpV2AllInfoTypesSchema),
    allText: t.Optional(GooglePrivacyDlpV2AllTextSchema),
    redactionColor: t.Optional(GooglePrivacyDlpV2ColorSchema),
    selectedInfoTypes: t.Optional(GooglePrivacyDlpV2SelectedInfoTypesSchema),
  },
  { description: 'Configuration for determining how redaction of images should occur.' },
)

export const GooglePrivacyDlpV2ImageTransformationsSchema = t.Object(
  { transforms: t.Optional(t.Array(GooglePrivacyDlpV2ImageTransformationSchema)) },
  { description: 'A type of transformation that is applied over images.' },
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

export const GoogleTypeTimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const GooglePrivacyDlpV2ValueSchema = t.Object(
  {
    booleanValue: t.Optional(t.Boolean({ description: 'boolean' })),
    dateValue: t.Optional(GoogleTypeDateSchema),
    dayOfWeekValue: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'day of week', default: undefined },
      ),
    ),
    floatValue: t.Optional(t.Number({ format: 'double', description: 'float' })),
    integerValue: t.Optional(t.String({ description: 'integer' })),
    stringValue: t.Optional(t.String({ description: 'string' })),
    timeValue: t.Optional(GoogleTypeTimeOfDaySchema),
    timestampValue: t.Optional(t.String({ description: 'timestamp' })),
  },
  {
    description:
      "Set of primitive values supported by the system. Note that for the purposes of inspection or transformation, the number of bytes considered to comprise a 'Value' is based on its representation as a UTF-8 encoded string. For example, if 'integer_value' is set to 123456789, the number of bytes would be counted as 9, even though an int64 only holds up to 8 bytes of data.",
  },
)

export const GooglePrivacyDlpV2BucketSchema = t.Object(
  {
    max: t.Optional(GooglePrivacyDlpV2ValueSchema),
    min: t.Optional(GooglePrivacyDlpV2ValueSchema),
    replacementValue: t.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  { description: 'Bucket is represented as a range, along with replacement values.' },
)

export const GooglePrivacyDlpV2BucketingConfigSchema = t.Object(
  {
    buckets: t.Optional(
      t.Array(GooglePrivacyDlpV2BucketSchema, {
        description: 'Set of buckets. Ranges must be non-overlapping.',
      }),
    ),
  },
  {
    description:
      'Generalization function that buckets values based on ranges. The ranges and replacement values are dynamically provided by the user for custom behavior, such as 1-30 -> LOW 31-65 -> MEDIUM 66-100 -> HIGH This can be used on data of type: number, long, string, timestamp. If the bound `Value` type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
  },
)

export const GooglePrivacyDlpV2CharsToIgnoreSchema = t.Object(
  {
    charactersToSkip: t.Optional(
      t.String({ description: 'Characters to not transform when masking.' }),
    ),
    commonCharactersToIgnore: t.Optional(
      t.UnionEnum(
        [
          'COMMON_CHARS_TO_IGNORE_UNSPECIFIED',
          'NUMERIC',
          'ALPHA_UPPER_CASE',
          'ALPHA_LOWER_CASE',
          'PUNCTUATION',
          'WHITESPACE',
        ],
        {
          description:
            'Common characters to not transform when masking. Useful to avoid removing punctuation.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Characters to skip when doing deidentification of a value. These will be left alone and skipped.',
  },
)

export const GooglePrivacyDlpV2CharacterMaskConfigSchema = t.Object(
  {
    charactersToIgnore: t.Optional(
      t.Array(GooglePrivacyDlpV2CharsToIgnoreSchema, {
        description:
          'When masking a string, items in this list will be skipped when replacing characters. For example, if the input string is `555-555-5555` and you instruct Cloud DLP to skip `-` and mask 5 characters with `*`, Cloud DLP returns `***-**5-5555`.',
      }),
    ),
    maskingCharacter: t.Optional(
      t.String({
        description:
          'Character to use to mask the sensitive values—for example, `*` for an alphabetic string such as a name, or `0` for a numeric string such as ZIP code or credit card number. This string must have a length of 1. If not supplied, this value defaults to `*` for strings, and `0` for digits.',
      }),
    ),
    numberToMask: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of characters to mask. If not set, all matching chars will be masked. Skipped characters do not count towards this tally. If `number_to_mask` is negative, this denotes inverse masking. Cloud DLP masks all but a number of characters. For example, suppose you have the following values: - `masking_character` is `*` - `number_to_mask` is `-4` - `reverse_order` is `false` - `CharsToIgnore` includes `-` - Input string is `1234-5678-9012-3456` The resulting de-identified string is `****-****-****-3456`. Cloud DLP masks all but the last four characters. If `reverse_order` is `true`, all but the first four characters are masked as `1234-****-****-****`.',
      }),
    ),
    reverseOrder: t.Optional(
      t.Boolean({
        description:
          'Mask characters in reverse order. For example, if `masking_character` is `0`, `number_to_mask` is `14`, and `reverse_order` is `false`, then the input string `1234-5678-9012-3456` is masked as `00000000000000-3456`. If `masking_character` is `*`, `number_to_mask` is `3`, and `reverse_order` is `true`, then the string `12345` is masked as `12***`.',
      }),
    ),
  },
  {
    description:
      "Partially mask a string by replacing a given number of characters with a fixed character. Masking can start from the beginning or end of the string. This can be used on data of any type (numbers, longs, and so on) and when de-identifying structured data we'll attempt to preserve the original data's type. (This allows you to take a long like 123 and modify it to a string like **3.",
  },
)

export const GooglePrivacyDlpV2FieldIdSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Name describing the field.' })) },
  { description: 'General identifier of a data field in a storage service.' },
)

export const GooglePrivacyDlpV2KmsWrappedCryptoKeySchema = t.Object(
  {
    cryptoKeyName: t.Optional(
      t.String({
        description: 'Required. The resource name of the KMS CryptoKey to use for unwrapping.',
      }),
    ),
    wrappedKey: t.Optional(
      t.String({ format: 'byte', description: 'Required. The wrapped data crypto key.' }),
    ),
  },
  {
    description:
      'Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. Authorization requires the following IAM permissions when sending a request to perform a crypto transformation using a KMS-wrapped crypto key: dlp.kms.encrypt For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key). Note: When you use Cloud KMS for cryptographic operations, [charges apply](https://cloud.google.com/kms/pricing).',
  },
)

export const GooglePrivacyDlpV2TransientCryptoKeySchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the key. This is an arbitrary string used to differentiate different keys. A unique key is generated per name: two separate `TransientCryptoKey` protos share the same generated key if their names are the same. When the data crypto key is generated, this name is not used in any way (repeating the api call will result in a different key being generated).',
      }),
    ),
  },
  {
    description:
      'Use this to have a random data crypto key generated. It will be discarded after the request finishes.',
  },
)

export const GooglePrivacyDlpV2UnwrappedCryptoKeySchema = t.Object(
  {
    key: t.Optional(t.String({ format: 'byte', description: 'Required. A 128/192/256 bit key.' })),
  },
  {
    description:
      'Using raw keys is prone to security risks due to accidentally leaking the key. Choose another type of key if possible.',
  },
)

export const GooglePrivacyDlpV2CryptoKeySchema = t.Object(
  {
    kmsWrapped: t.Optional(GooglePrivacyDlpV2KmsWrappedCryptoKeySchema),
    transient: t.Optional(GooglePrivacyDlpV2TransientCryptoKeySchema),
    unwrapped: t.Optional(GooglePrivacyDlpV2UnwrappedCryptoKeySchema),
  },
  {
    description:
      'This is a data encryption key (DEK) (as opposed to a key encryption key (KEK) stored by Cloud Key Management Service (Cloud KMS). When using Cloud KMS to wrap or unwrap a DEK, be sure to set an appropriate IAM policy on the KEK to ensure an attacker cannot unwrap the DEK.',
  },
)

export const GooglePrivacyDlpV2CryptoDeterministicConfigSchema = t.Object(
  {
    context: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    cryptoKey: t.Optional(GooglePrivacyDlpV2CryptoKeySchema),
    surrogateInfoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  {
    description:
      'Pseudonymization method that generates deterministic encryption for the given input. Outputs a base64 encoded representation of the encrypted output. Uses AES-SIV based on the RFC https://tools.ietf.org/html/rfc5297.',
  },
)

export const GooglePrivacyDlpV2CryptoHashConfigSchema = t.Object(
  { cryptoKey: t.Optional(GooglePrivacyDlpV2CryptoKeySchema) },
  {
    description:
      'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. The key size must be either 32 or 64 bytes. Outputs a base64 encoded representation of the hashed output (for example, L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=). Currently, only string and integer values can be hashed. See https://cloud.google.com/dlp/docs/pseudonymization to learn more.',
  },
)

export const GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema = t.Object(
  {
    commonAlphabet: t.Optional(
      t.UnionEnum(
        [
          'FFX_COMMON_NATIVE_ALPHABET_UNSPECIFIED',
          'NUMERIC',
          'HEXADECIMAL',
          'UPPER_CASE_ALPHA_NUMERIC',
          'ALPHA_NUMERIC',
        ],
        { description: 'Common alphabets.', default: undefined },
      ),
    ),
    context: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    cryptoKey: t.Optional(GooglePrivacyDlpV2CryptoKeySchema),
    customAlphabet: t.Optional(
      t.String({
        description:
          'This is supported by mapping these to the alphanumeric characters that the FFX mode natively supports. This happens before/after encryption/decryption. Each character listed must appear only once. Number of characters must be in the range [2, 95]. This must be encoded as ASCII. The order of characters does not matter. The full list of allowed characters is: 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ~`!@#$%^&*()_-+={[}]|\\:;"\'<,>.?/',
      }),
    ),
    radix: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The native way to select the alphabet. Must be in the range [2, 95].',
      }),
    ),
    surrogateInfoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  {
    description:
      'Replaces an identifier with a surrogate using Format Preserving Encryption (FPE) with the FFX mode of operation; however when used in the `ReidentifyContent` API method, it serves the opposite function by reversing the surrogate back into the original identifier. The identifier must be encoded as ASCII. For a given crypto key and context, the same identifier will be replaced with the same surrogate. Identifiers must be at least two characters long. In the case that the identifier is the empty string, it will be skipped. See https://cloud.google.com/dlp/docs/pseudonymization to learn more. Note: We recommend using CryptoDeterministicConfig for all use cases which do not require preserving the input alphabet space and size, plus warrant referential integrity.',
  },
)

export const GooglePrivacyDlpV2DateShiftConfigSchema = t.Object(
  {
    context: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    cryptoKey: t.Optional(GooglePrivacyDlpV2CryptoKeySchema),
    lowerBoundDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. For example, -5 means shift date to at most 5 days back in the past.',
      }),
    ),
    upperBoundDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. Range of shift in days. Actual shift will be selected at random within this range (inclusive ends). Negative means shift to earlier in time. Must not be more than 365250 days (1000 years) each direction. For example, 3 means shift date to at most 3 days into the future.',
      }),
    ),
  },
  {
    description:
      'Shifts dates by random number of days, with option to be consistent for the same context. See https://cloud.google.com/dlp/docs/concepts-date-shifting to learn more.',
  },
)

export const GooglePrivacyDlpV2FixedSizeBucketingConfigSchema = t.Object(
  {
    bucketSize: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. Size of each bucket (except for minimum and maximum buckets). So if `lower_bound` = 10, `upper_bound` = 89, and `bucket_size` = 10, then the following buckets would be used: -10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-89, 89+. Precision up to 2 decimals works.',
      }),
    ),
    lowerBound: t.Optional(GooglePrivacyDlpV2ValueSchema),
    upperBound: t.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  {
    description:
      'Buckets values based on fixed size ranges. The Bucketing transformation can provide all of this functionality, but requires more configuration. This message is provided as a convenience to the user for simple bucketing strategies. The transformed value will be a hyphenated string of {lower_bound}-{upper_bound}. For example, if lower_bound = 10 and upper_bound = 20, all values that are within this bucket will be replaced with "10-20". This can be used on data of type: double, long. If the bound Value type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
  },
)

export const GooglePrivacyDlpV2RedactConfigSchema = t.Object(
  {},
  {
    description:
      "Redact a given value. For example, if used with an `InfoTypeTransformation` transforming PHONE_NUMBER, and input 'My phone number is 206-555-0123', the output would be 'My phone number is '.",
  },
)

export const GooglePrivacyDlpV2ReplaceValueConfigSchema = t.Object(
  { newValue: t.Optional(GooglePrivacyDlpV2ValueSchema) },
  { description: 'Replace each input value with a given `Value`.' },
)

export const GooglePrivacyDlpV2WordListSchema = t.Object(
  {
    words: t.Optional(
      t.Array(t.String(), {
        description:
          'Words or phrases defining the dictionary. The dictionary must contain at least one phrase and every phrase must contain at least 2 characters that are letters or digits. [required]',
      }),
    ),
  },
  { description: 'Message defining a list of words or phrases to search for in the data.' },
)

export const GooglePrivacyDlpV2ReplaceDictionaryConfigSchema = t.Object(
  { wordList: t.Optional(GooglePrivacyDlpV2WordListSchema) },
  { description: 'Replace each input value with a value randomly selected from the dictionary.' },
)

export const GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema = t.Object(
  {},
  { description: 'Replace each matching finding with the name of the info_type.' },
)

export const GooglePrivacyDlpV2TimePartConfigSchema = t.Object(
  {
    partToExtract: t.Optional(
      t.UnionEnum(
        [
          'TIME_PART_UNSPECIFIED',
          'YEAR',
          'MONTH',
          'DAY_OF_MONTH',
          'DAY_OF_WEEK',
          'WEEK_OF_YEAR',
          'HOUR_OF_DAY',
        ],
        { description: 'The part of the time to keep.', default: undefined },
      ),
    ),
  },
  {
    description:
      'For use with `Date`, `Timestamp`, and `TimeOfDay`, extract or preserve a portion of the value.',
  },
)

export const GooglePrivacyDlpV2PrimitiveTransformationSchema = t.Object(
  {
    bucketingConfig: t.Optional(GooglePrivacyDlpV2BucketingConfigSchema),
    characterMaskConfig: t.Optional(GooglePrivacyDlpV2CharacterMaskConfigSchema),
    cryptoDeterministicConfig: t.Optional(GooglePrivacyDlpV2CryptoDeterministicConfigSchema),
    cryptoHashConfig: t.Optional(GooglePrivacyDlpV2CryptoHashConfigSchema),
    cryptoReplaceFfxFpeConfig: t.Optional(GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema),
    dateShiftConfig: t.Optional(GooglePrivacyDlpV2DateShiftConfigSchema),
    fixedSizeBucketingConfig: t.Optional(GooglePrivacyDlpV2FixedSizeBucketingConfigSchema),
    redactConfig: t.Optional(GooglePrivacyDlpV2RedactConfigSchema),
    replaceConfig: t.Optional(GooglePrivacyDlpV2ReplaceValueConfigSchema),
    replaceDictionaryConfig: t.Optional(GooglePrivacyDlpV2ReplaceDictionaryConfigSchema),
    replaceWithInfoTypeConfig: t.Optional(GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema),
    timePartConfig: t.Optional(GooglePrivacyDlpV2TimePartConfigSchema),
  },
  { description: 'A rule for transforming a value.' },
)

export const GooglePrivacyDlpV2InfoTypeTransformationSchema = t.Object(
  {
    infoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'InfoTypes to apply the transformation to. An empty list will cause this transformation to apply to all findings that correspond to infoTypes that were requested in `InspectConfig`.',
      }),
    ),
    primitiveTransformation: t.Optional(GooglePrivacyDlpV2PrimitiveTransformationSchema),
  },
  { description: 'A transformation to apply to text that is identified as a specific info_type.' },
)

export const GooglePrivacyDlpV2InfoTypeTransformationsSchema = t.Object(
  {
    transformations: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeTransformationSchema, {
        description:
          'Required. Transformation for each infoType. Cannot specify more than one for a given infoType.',
      }),
    ),
  },
  {
    description:
      'A type of transformation that will scan unstructured text and apply various `PrimitiveTransformation`s to each finding, where the transformation is applied to only values that were identified as a specific info_type.',
  },
)

export const GooglePrivacyDlpV2ConditionSchema = t.Object(
  {
    field: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    operator: t.Optional(
      t.UnionEnum(
        [
          'RELATIONAL_OPERATOR_UNSPECIFIED',
          'EQUAL_TO',
          'NOT_EQUAL_TO',
          'GREATER_THAN',
          'LESS_THAN',
          'GREATER_THAN_OR_EQUALS',
          'LESS_THAN_OR_EQUALS',
          'EXISTS',
        ],
        {
          description: 'Required. Operator used to compare the field or infoType to the value.',
          default: undefined,
        },
      ),
    ),
    value: t.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  {
    description:
      "The field type of `value` and `field` do not need to match to be considered equal, but not all comparisons are possible. EQUAL_TO and NOT_EQUAL_TO attempt to compare even with incompatible types, but all other comparisons are invalid with incompatible types. A `value` of type: - `string` can be compared against all other types - `boolean` can only be compared against other booleans - `integer` can be compared against doubles or a string if the string value can be parsed as an integer. - `double` can be compared against integers or a string if the string can be parsed as a double. - `Timestamp` can be compared against strings in RFC 3339 date string format. - `TimeOfDay` can be compared against timestamps and strings in the format of 'HH:mm:ss'. If we fail to compare do to type mismatch, a warning will be given and the condition will evaluate to false.",
  },
)

export const GooglePrivacyDlpV2ConditionsSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(GooglePrivacyDlpV2ConditionSchema, { description: 'A collection of conditions.' }),
    ),
  },
  { description: 'A collection of conditions.' },
)

export const GooglePrivacyDlpV2ExpressionsSchema = t.Object(
  {
    conditions: t.Optional(GooglePrivacyDlpV2ConditionsSchema),
    logicalOperator: t.Optional(
      t.UnionEnum(['LOGICAL_OPERATOR_UNSPECIFIED', 'AND'], {
        description:
          'The operator to apply to the result of conditions. Default and currently only supported value is `AND`.',
        default: undefined,
      }),
    ),
  },
  { description: 'An expression, consisting of an operator and conditions.' },
)

export const GooglePrivacyDlpV2RecordConditionSchema = t.Object(
  { expressions: t.Optional(GooglePrivacyDlpV2ExpressionsSchema) },
  {
    description:
      'A condition for determining whether a transformation should be applied to a field.',
  },
)

export const GooglePrivacyDlpV2FieldTransformationSchema = t.Object(
  {
    condition: t.Optional(GooglePrivacyDlpV2RecordConditionSchema),
    fields: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Required. Input field(s) to apply the transformation to. When you have columns that reference their position within a list, omit the index from the FieldId. FieldId name matching ignores the index. For example, instead of "contact.nums[0].type", use "contact.nums.type".',
      }),
    ),
    infoTypeTransformations: t.Optional(GooglePrivacyDlpV2InfoTypeTransformationsSchema),
    primitiveTransformation: t.Optional(GooglePrivacyDlpV2PrimitiveTransformationSchema),
  },
  { description: 'The transformation to apply to the field.' },
)

export const GooglePrivacyDlpV2RecordSuppressionSchema = t.Object(
  { condition: t.Optional(GooglePrivacyDlpV2RecordConditionSchema) },
  {
    description: 'Configuration to suppress records whose suppression conditions evaluate to true.',
  },
)

export const GooglePrivacyDlpV2RecordTransformationsSchema = t.Object(
  {
    fieldTransformations: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldTransformationSchema, {
        description: 'Transform the record by applying various field transformations.',
      }),
    ),
    recordSuppressions: t.Optional(
      t.Array(GooglePrivacyDlpV2RecordSuppressionSchema, {
        description:
          'Configuration defining which records get suppressed entirely. Records that match any suppression rule are omitted from the output.',
      }),
    ),
  },
  { description: 'A type of transformation that is applied over structured data such as a table.' },
)

export const GooglePrivacyDlpV2LeaveUntransformedSchema = t.Object(
  {},
  {
    description:
      'Skips the data without modifying it if the requested transformation would cause an error. For example, if a `DateShift` transformation were applied an an IP address, this mode would leave the IP address unchanged in the response.',
  },
)

export const GooglePrivacyDlpV2ThrowErrorSchema = t.Object(
  {},
  { description: 'Throw an error and fail the request when a transformation error occurs.' },
)

export const GooglePrivacyDlpV2TransformationErrorHandlingSchema = t.Object(
  {
    leaveUntransformed: t.Optional(GooglePrivacyDlpV2LeaveUntransformedSchema),
    throwError: t.Optional(GooglePrivacyDlpV2ThrowErrorSchema),
  },
  {
    description:
      'How to handle transformation errors during de-identification. A transformation error occurs when the requested transformation is incompatible with the data. For example, trying to de-identify an IP address using a `DateShift` transformation would result in a transformation error, since date info cannot be extracted from an IP address. Information about any incompatible transformations, and how they were handled, is returned in the response as part of the `TransformationOverviews`.',
  },
)

export const GooglePrivacyDlpV2DeidentifyConfigSchema = t.Object(
  {
    imageTransformations: t.Optional(GooglePrivacyDlpV2ImageTransformationsSchema),
    infoTypeTransformations: t.Optional(GooglePrivacyDlpV2InfoTypeTransformationsSchema),
    recordTransformations: t.Optional(GooglePrivacyDlpV2RecordTransformationsSchema),
    transformationErrorHandling: t.Optional(GooglePrivacyDlpV2TransformationErrorHandlingSchema),
  },
  { description: 'The configuration that controls how the data will change.' },
)

export const GooglePrivacyDlpV2DeidentifyTemplateSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
    deidentifyConfig: t.Optional(GooglePrivacyDlpV2DeidentifyConfigSchema),
    description: t.Optional(t.String({ description: 'Short description (max 256 chars).' })),
    displayName: t.Optional(t.String({ description: 'Display name (max 256 chars).' })),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'DeidentifyTemplates contains instructions on how to de-identify content. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
  },
)

export const GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema = t.Object(
  {
    snapshotDeidentifyTemplate: t.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    snapshotImageRedactTemplate: t.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    snapshotStructuredDeidentifyTemplate: t.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
  },
  { description: 'De-id options.' },
)

export const GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema = t.Object(
  {
    deidentifyStats: t.Optional(GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema),
    requestedOptions: t.Optional(GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema),
  },
  { description: 'The results of a Deidentify action from an Inspect job.' },
)

export const GooglePrivacyDlpV2ActionDetailsSchema = t.Object(
  { deidentifyDetails: t.Optional(GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema) },
  { description: 'The results of an Action.' },
)

export const GooglePrivacyDlpV2ActivateJobTriggerRequestSchema = t.Object(
  {},
  { description: 'Request message for ActivateJobTrigger.' },
)

export const GooglePrivacyDlpV2ValueFrequencySchema = t.Object(
  {
    count: t.Optional(
      t.String({ description: 'How many times the value is contained in the field.' }),
    ),
    value: t.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  { description: 'A value of a field, including its frequency.' },
)

export const GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema = t.Object(
  {
    bucketSize: t.Optional(t.String({ description: 'Total number of values in this bucket.' })),
    bucketValueCount: t.Optional(
      t.String({ description: 'Total number of distinct values in this bucket.' }),
    ),
    bucketValues: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueFrequencySchema, {
        description:
          'Sample of value frequencies in this bucket. The total number of values returned per bucket is capped at 20.',
      }),
    ),
    valueFrequencyLowerBound: t.Optional(
      t.String({ description: 'Lower bound on the value frequency of the values in this bucket.' }),
    ),
    valueFrequencyUpperBound: t.Optional(
      t.String({ description: 'Upper bound on the value frequency of the values in this bucket.' }),
    ),
  },
  { description: 'Histogram of value frequencies in the column.' },
)

export const GooglePrivacyDlpV2CategoricalStatsResultSchema = t.Object(
  {
    valueFrequencyHistogramBuckets: t.Optional(
      t.Array(GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema, {
        description: 'Histogram of value frequencies in the column.',
      }),
    ),
  },
  { description: 'Result of the categorical stats computation.' },
)

export const GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema = t.Object(
  {
    estimatedProbability: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The estimated probability that a given individual sharing these quasi-identifier values is in the dataset. This value, typically called δ, is the ratio between the number of records in the dataset with these quasi-identifier values, and the total number of individuals (inside *and* outside the dataset) with these quasi-identifier values. For example, if there are 15 individuals in the dataset who share the same quasi-identifier values, and an estimated 100 people in the entire population with these values, then δ is 0.15.',
      }),
    ),
    quasiIdsValues: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueSchema, { description: 'The quasi-identifier values.' }),
    ),
  },
  { description: 'A tuple of values for the quasi-identifier columns.' },
)

export const GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema = t.Object(
  {
    bucketSize: t.Optional(
      t.String({ description: 'Number of records within these probability bounds.' }),
    ),
    bucketValueCount: t.Optional(
      t.String({
        description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
      }),
    ),
    bucketValues: t.Optional(
      t.Array(GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema, {
        description:
          'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    maxProbability: t.Optional(
      t.Number({
        format: 'double',
        description: 'Always greater than or equal to min_probability.',
      }),
    ),
    minProbability: t.Optional(t.Number({ format: 'double', description: 'Between 0 and 1.' })),
  },
  {
    description:
      'A DeltaPresenceEstimationHistogramBucket message with the following values: min_probability: 0.1 max_probability: 0.2 frequency: 42 means that there are 42 records for which δ is in [0.1, 0.2). An important particular case is when min_probability = max_probability = 1: then, every individual who shares this quasi-identifier combination is in the dataset.',
  },
)

export const GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema = t.Object(
  {
    deltaPresenceEstimationHistogram: t.Optional(
      t.Array(GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema, {
        description:
          "The intervals [min_probability, max_probability) do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_probability: 0, max_probability: 0.1, frequency: 17} {min_probability: 0.2, max_probability: 0.3, frequency: 42} {min_probability: 0.3, max_probability: 0.4, frequency: 99} mean that there are no record with an estimated probability in [0.1, 0.2) nor larger or equal to 0.4.",
      }),
    ),
  },
  {
    description:
      'Result of the δ-presence computation. Note that these results are an estimation, not exact values.',
  },
)

export const GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema = t.Object(
  {
    equivalenceClassSize: t.Optional(
      t.String({
        description:
          'Size of the equivalence class, for example number of rows with the above set of values.',
      }),
    ),
    quasiIdsValues: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueSchema, {
        description:
          'Set of values defining the equivalence class. One value per quasi-identifier column in the original KAnonymity metric message. The order is always the same as the original request.',
      }),
    ),
  },
  { description: "The set of columns' values that share the same ldiversity value" },
)

export const GooglePrivacyDlpV2KAnonymityHistogramBucketSchema = t.Object(
  {
    bucketSize: t.Optional(
      t.String({ description: 'Total number of equivalence classes in this bucket.' }),
    ),
    bucketValueCount: t.Optional(
      t.String({ description: 'Total number of distinct equivalence classes in this bucket.' }),
    ),
    bucketValues: t.Optional(
      t.Array(GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema, {
        description:
          'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    equivalenceClassSizeLowerBound: t.Optional(
      t.String({
        description: 'Lower bound on the size of the equivalence classes in this bucket.',
      }),
    ),
    equivalenceClassSizeUpperBound: t.Optional(
      t.String({
        description: 'Upper bound on the size of the equivalence classes in this bucket.',
      }),
    ),
  },
  { description: 'Histogram of k-anonymity equivalence classes.' },
)

export const GooglePrivacyDlpV2KAnonymityResultSchema = t.Object(
  {
    equivalenceClassHistogramBuckets: t.Optional(
      t.Array(GooglePrivacyDlpV2KAnonymityHistogramBucketSchema, {
        description: 'Histogram of k-anonymity equivalence classes.',
      }),
    ),
  },
  { description: 'Result of the k-anonymity computation.' },
)

export const GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema = t.Object(
  {
    estimatedAnonymity: t.Optional(
      t.String({ description: 'The estimated anonymity for these quasi-identifier values.' }),
    ),
    quasiIdsValues: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueSchema, { description: 'The quasi-identifier values.' }),
    ),
  },
  { description: 'A tuple of values for the quasi-identifier columns.' },
)

export const GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema = t.Object(
  {
    bucketSize: t.Optional(
      t.String({ description: 'Number of records within these anonymity bounds.' }),
    ),
    bucketValueCount: t.Optional(
      t.String({
        description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
      }),
    ),
    bucketValues: t.Optional(
      t.Array(GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema, {
        description:
          'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    maxAnonymity: t.Optional(
      t.String({ description: 'Always greater than or equal to min_anonymity.' }),
    ),
    minAnonymity: t.Optional(t.String({ description: 'Always positive.' })),
  },
  {
    description:
      'A KMapEstimationHistogramBucket message with the following values: min_anonymity: 3 max_anonymity: 5 frequency: 42 means that there are 42 records whose quasi-identifier values correspond to 3, 4 or 5 people in the overlying population. An important particular case is when min_anonymity = max_anonymity = 1: the frequency field then corresponds to the number of uniquely identifiable records.',
  },
)

export const GooglePrivacyDlpV2KMapEstimationResultSchema = t.Object(
  {
    kMapEstimationHistogram: t.Optional(
      t.Array(GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema, {
        description:
          "The intervals [min_anonymity, max_anonymity] do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_anonymity: 1, max_anonymity: 1, frequency: 17} {min_anonymity: 2, max_anonymity: 3, frequency: 42} {min_anonymity: 5, max_anonymity: 10, frequency: 99} mean that there are no record with an estimated anonymity of 4, 5, or larger than 10.",
      }),
    ),
  },
  {
    description:
      'Result of the reidentifiability analysis. Note that these results are an estimation, not exact values.',
  },
)

export const GooglePrivacyDlpV2LDiversityEquivalenceClassSchema = t.Object(
  {
    equivalenceClassSize: t.Optional(
      t.String({ description: 'Size of the k-anonymity equivalence class.' }),
    ),
    numDistinctSensitiveValues: t.Optional(
      t.String({ description: 'Number of distinct sensitive values in this equivalence class.' }),
    ),
    quasiIdsValues: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueSchema, {
        description:
          'Quasi-identifier values defining the k-anonymity equivalence class. The order is always the same as the original request.',
      }),
    ),
    topSensitiveValues: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueFrequencySchema, {
        description: 'Estimated frequencies of top sensitive values.',
      }),
    ),
  },
  { description: "The set of columns' values that share the same ldiversity value." },
)

export const GooglePrivacyDlpV2LDiversityHistogramBucketSchema = t.Object(
  {
    bucketSize: t.Optional(
      t.String({ description: 'Total number of equivalence classes in this bucket.' }),
    ),
    bucketValueCount: t.Optional(
      t.String({ description: 'Total number of distinct equivalence classes in this bucket.' }),
    ),
    bucketValues: t.Optional(
      t.Array(GooglePrivacyDlpV2LDiversityEquivalenceClassSchema, {
        description:
          'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    sensitiveValueFrequencyLowerBound: t.Optional(
      t.String({
        description:
          'Lower bound on the sensitive value frequencies of the equivalence classes in this bucket.',
      }),
    ),
    sensitiveValueFrequencyUpperBound: t.Optional(
      t.String({
        description:
          'Upper bound on the sensitive value frequencies of the equivalence classes in this bucket.',
      }),
    ),
  },
  { description: 'Histogram of l-diversity equivalence class sensitive value frequencies.' },
)

export const GooglePrivacyDlpV2LDiversityResultSchema = t.Object(
  {
    sensitiveValueFrequencyHistogramBuckets: t.Optional(
      t.Array(GooglePrivacyDlpV2LDiversityHistogramBucketSchema, {
        description: 'Histogram of l-diversity equivalence class sensitive value frequencies.',
      }),
    ),
  },
  { description: 'Result of the l-diversity computation.' },
)

export const GooglePrivacyDlpV2NumericalStatsResultSchema = t.Object(
  {
    maxValue: t.Optional(GooglePrivacyDlpV2ValueSchema),
    minValue: t.Optional(GooglePrivacyDlpV2ValueSchema),
    quantileValues: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueSchema, {
        description:
          'List of 99 values that partition the set of field values into 100 equal sized buckets.',
      }),
    ),
  },
  { description: 'Result of the numerical stats computation.' },
)

export const GooglePrivacyDlpV2CategoricalStatsConfigSchema = t.Object(
  { field: t.Optional(GooglePrivacyDlpV2FieldIdSchema) },
  {
    description:
      'Compute numerical stats over an individual column, including number of distinct values and value count distribution.',
  },
)

export const GooglePrivacyDlpV2QuasiIdentifierFieldSchema = t.Object(
  {
    customTag: t.Optional(
      t.String({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      }),
    ),
    field: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  {
    description:
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
  },
)

export const GooglePrivacyDlpV2StatisticalTableSchema = t.Object(
  {
    quasiIds: t.Optional(
      t.Array(GooglePrivacyDlpV2QuasiIdentifierFieldSchema, {
        description: 'Required. Quasi-identifier columns.',
      }),
    ),
    relativeFrequency: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    table: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    description:
      'An auxiliary table containing statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
  },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GooglePrivacyDlpV2QuasiIdSchema = t.Object(
  {
    customTag: t.Optional(
      t.String({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      }),
    ),
    field: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    inferred: t.Optional(GoogleProtobufEmptySchema),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  { description: 'A column with a semantic tag attached.' },
)

export const GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema = t.Object(
  {
    auxiliaryTables: t.Optional(
      t.Array(GooglePrivacyDlpV2StatisticalTableSchema, {
        description:
          'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers field must appear in exactly one field of one auxiliary table.',
      }),
    ),
    quasiIds: t.Optional(
      t.Array(GooglePrivacyDlpV2QuasiIdSchema, {
        description:
          'Required. Fields considered to be quasi-identifiers. No two fields can have the same tag.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
      }),
    ),
  },
  {
    description:
      'δ-presence metric, used to estimate how likely it is for an attacker to figure out that one given individual appears in a de-identified dataset. Similarly to the k-map metric, we cannot compute δ-presence exactly without knowing the attack dataset, so we use a statistical model instead.',
  },
)

export const GooglePrivacyDlpV2EntityIdSchema = t.Object(
  { field: t.Optional(GooglePrivacyDlpV2FieldIdSchema) },
  {
    description:
      'An entity in a dataset is a field or set of fields that correspond to a single person. For example, in medical records the `EntityId` might be a patient identifier, or for financial records it might be an account identifier. This message is used when generalizations or analysis must take into account that multiple rows correspond to the same entity.',
  },
)

export const GooglePrivacyDlpV2KAnonymityConfigSchema = t.Object(
  {
    entityId: t.Optional(GooglePrivacyDlpV2EntityIdSchema),
    quasiIds: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Set of fields to compute k-anonymity over. When multiple fields are specified, they are considered a single composite key. Structs and repeated data types are not supported; however, nested fields are supported so long as they are not structs themselves or nested within a repeated field.',
      }),
    ),
  },
  { description: 'k-anonymity metric, used for analysis of reidentification risk.' },
)

export const GooglePrivacyDlpV2QuasiIdFieldSchema = t.Object(
  {
    customTag: t.Optional(t.String({ description: 'A auxiliary field.' })),
    field: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  {
    description:
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
  },
)

export const GooglePrivacyDlpV2AuxiliaryTableSchema = t.Object(
  {
    quasiIds: t.Optional(
      t.Array(GooglePrivacyDlpV2QuasiIdFieldSchema, {
        description: 'Required. Quasi-identifier columns.',
      }),
    ),
    relativeFrequency: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    table: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    description:
      'An auxiliary table contains statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
  },
)

export const GooglePrivacyDlpV2TaggedFieldSchema = t.Object(
  {
    customTag: t.Optional(
      t.String({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      }),
    ),
    field: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    inferred: t.Optional(GoogleProtobufEmptySchema),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  { description: 'A column with a semantic tag attached.' },
)

export const GooglePrivacyDlpV2KMapEstimationConfigSchema = t.Object(
  {
    auxiliaryTables: t.Optional(
      t.Array(GooglePrivacyDlpV2AuxiliaryTableSchema, {
        description:
          'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers column must appear in exactly one column of one auxiliary table.',
      }),
    ),
    quasiIds: t.Optional(
      t.Array(GooglePrivacyDlpV2TaggedFieldSchema, {
        description:
          'Required. Fields considered to be quasi-identifiers. No two columns can have the same tag.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
      }),
    ),
  },
  {
    description:
      'Reidentifiability metric. This corresponds to a risk model similar to what is called "journalist risk" in the literature, except the attack dataset is statistically modeled instead of being perfectly known. This can be done using publicly available data (like the US Census), or using a custom statistical model (indicated as one or several BigQuery tables), or by extrapolating from the distribution of values in the input dataset.',
  },
)

export const GooglePrivacyDlpV2LDiversityConfigSchema = t.Object(
  {
    quasiIds: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Set of quasi-identifiers indicating how equivalence classes are defined for the l-diversity computation. When multiple fields are specified, they are considered a single composite key.',
      }),
    ),
    sensitiveAttribute: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  { description: 'l-diversity metric, used for analysis of reidentification risk.' },
)

export const GooglePrivacyDlpV2NumericalStatsConfigSchema = t.Object(
  { field: t.Optional(GooglePrivacyDlpV2FieldIdSchema) },
  {
    description:
      'Compute numerical stats over an individual column, including min, max, and quantiles.',
  },
)

export const GooglePrivacyDlpV2PrivacyMetricSchema = t.Object(
  {
    categoricalStatsConfig: t.Optional(GooglePrivacyDlpV2CategoricalStatsConfigSchema),
    deltaPresenceEstimationConfig: t.Optional(
      GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema,
    ),
    kAnonymityConfig: t.Optional(GooglePrivacyDlpV2KAnonymityConfigSchema),
    kMapEstimationConfig: t.Optional(GooglePrivacyDlpV2KMapEstimationConfigSchema),
    lDiversityConfig: t.Optional(GooglePrivacyDlpV2LDiversityConfigSchema),
    numericalStatsConfig: t.Optional(GooglePrivacyDlpV2NumericalStatsConfigSchema),
  },
  { description: 'Privacy metric to compute for reidentification risk analysis.' },
)

export const GooglePrivacyDlpV2RiskAnalysisJobConfigSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(GooglePrivacyDlpV2ActionSchema, {
        description:
          'Actions to execute at the completion of the job. Are executed in the order provided.',
      }),
    ),
    privacyMetric: t.Optional(GooglePrivacyDlpV2PrivacyMetricSchema),
    sourceTable: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    description:
      'Configuration for a risk analysis job. See https://cloud.google.com/dlp/docs/concepts-risk-analysis to learn more.',
  },
)

export const GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema = t.Object(
  { jobConfig: t.Optional(GooglePrivacyDlpV2RiskAnalysisJobConfigSchema) },
  { description: 'Risk analysis options.' },
)

export const GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema = t.Object(
  {
    categoricalStatsResult: t.Optional(GooglePrivacyDlpV2CategoricalStatsResultSchema),
    deltaPresenceEstimationResult: t.Optional(
      GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema,
    ),
    kAnonymityResult: t.Optional(GooglePrivacyDlpV2KAnonymityResultSchema),
    kMapEstimationResult: t.Optional(GooglePrivacyDlpV2KMapEstimationResultSchema),
    lDiversityResult: t.Optional(GooglePrivacyDlpV2LDiversityResultSchema),
    numericalStatsResult: t.Optional(GooglePrivacyDlpV2NumericalStatsResultSchema),
    requestedOptions: t.Optional(GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema),
    requestedPrivacyMetric: t.Optional(GooglePrivacyDlpV2PrivacyMetricSchema),
    requestedSourceTable: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  { description: 'Result of a risk analysis operation request.' },
)

export const GooglePrivacyDlpV2BigQueryFieldSchema = t.Object(
  {
    field: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    table: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  { description: 'Message defining a field of a BigQuery table.' },
)

export const GooglePrivacyDlpV2BigQueryKeySchema = t.Object(
  {
    rowNumber: t.Optional(
      t.String({
        description:
          'Row number inferred at the time the table was scanned. This value is nondeterministic, cannot be queried, and may be null for inspection jobs. To locate findings within a table, specify `inspect_job.storage_config.big_query_options.identifying_fields` in `CreateDlpJobRequest`.',
      }),
    ),
    tableReference: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  { description: 'Row key for identifying a record in BigQuery table.' },
)

export const GooglePrivacyDlpV2BigQueryOptionsSchema = t.Object(
  {
    excludedFields: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'References to fields excluded from scanning. This allows you to skip inspection of entire columns which you know have no findings.',
      }),
    ),
    identifyingFields: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Table fields that may uniquely identify a row within the table. When `actions.saveFindings.outputConfig.table` is specified, the values of columns specified here are available in the output table under `location.content_locations.record_location.record_key.id_values`. Nested fields such as `person.birthdate.year` are allowed.',
      }),
    ),
    includedFields: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description: 'Limit scanning only to these fields.',
      }),
    ),
    rowsLimit: t.Optional(
      t.String({
        description:
          'Max number of rows to scan. If the table has more rows than this value, the rest of the rows are omitted. If not set, or if set to 0, all rows will be scanned. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
      }),
    ),
    rowsLimitPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max percentage of rows to scan. The rest are omitted. The number of rows scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
      }),
    ),
    sampleMethod: t.Optional(
      t.UnionEnum(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START'], { default: undefined }),
    ),
    tableReference: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  { description: 'Options defining BigQuery table and row identifiers.' },
)

export const GooglePrivacyDlpV2BoundingBoxSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Height of the bounding box in pixels.',
      }),
    ),
    left: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Left coordinate of the bounding box. (0,0) is upper left.',
      }),
    ),
    top: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Top coordinate of the bounding box. (0,0) is upper left.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Width of the bounding box in pixels.',
      }),
    ),
  },
  { description: 'Bounding box encompassing detected text within an image.' },
)

export const GooglePrivacyDlpV2ByteContentItemSchema = t.Object(
  {
    data: t.Optional(
      t.String({ format: 'byte', description: 'Content data to inspect or redact.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'BYTES_TYPE_UNSPECIFIED',
          'IMAGE',
          'IMAGE_JPEG',
          'IMAGE_BMP',
          'IMAGE_PNG',
          'IMAGE_SVG',
          'TEXT_UTF8',
          'WORD_DOCUMENT',
          'PDF',
          'POWERPOINT_DOCUMENT',
          'EXCEL_DOCUMENT',
          'AVRO',
          'CSV',
          'TSV',
        ],
        {
          description: 'The type of data stored in the bytes string. Default will be TEXT_UTF8.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Container for bytes to inspect or redact.' },
)

export const GooglePrivacyDlpV2CancelDlpJobRequestSchema = t.Object(
  {},
  { description: 'The request message for canceling a DLP job.' },
)

export const GooglePrivacyDlpV2CloudStorageFileSetSchema = t.Object(
  {
    url: t.Optional(
      t.String({
        description: 'The url, in the format `gs:///`. Trailing wildcard in the path is allowed.',
      }),
    ),
  },
  { description: 'Message representing a set of files in Cloud Storage.' },
)

export const GooglePrivacyDlpV2CloudStorageRegexFileSetSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({ description: 'The name of a Cloud Storage bucket. Required.' }),
    ),
    excludeRegex: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of regular expressions matching file paths to exclude. All files in the bucket that match at least one of these regular expressions will be excluded from the scan. Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
      }),
    ),
    includeRegex: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of regular expressions matching file paths to include. All files in the bucket that match at least one of these regular expressions will be included in the set of files, except for those that also match an item in `exclude_regex`. Leaving this field empty will match all files by default (this is equivalent to including `.*` in the list). Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
      }),
    ),
  },
  {
    description:
      'Message representing a set of files in a Cloud Storage bucket. Regular expressions are used to allow fine-grained control over which files in the bucket to include. Included files are those that match at least one item in `include_regex` and do not match any items in `exclude_regex`. Note that a file that matches items from both lists will _not_ be included. For a match to occur, the entire file path (i.e., everything in the url after the bucket name) must match the regular expression. For example, given the input `{bucket_name: "mybucket", include_regex: ["directory1/.*"], exclude_regex: ["directory1/excluded.*"]}`: * `gs://mybucket/directory1/myfile` will be included * `gs://mybucket/directory1/directory2/myfile` will be included (`.*` matches across `/`) * `gs://mybucket/directory0/directory1/myfile` will _not_ be included (the full path doesn\'t match any items in `include_regex`) * `gs://mybucket/directory1/excludedfile` will _not_ be included (the path matches an item in `exclude_regex`) If `include_regex` is left empty, it will match all files by default (this is equivalent to setting `include_regex: [".*"]`). Some other common use cases: * `{bucket_name: "mybucket", exclude_regex: [".*\\.pdf"]}` will include all files in `mybucket` except for .pdf files * `{bucket_name: "mybucket", include_regex: ["directory/[^/]+"]}` will include all files directly under `gs://mybucket/directory/`, without matching across `/`',
  },
)

export const GooglePrivacyDlpV2FileSetSchema = t.Object(
  {
    regexFileSet: t.Optional(GooglePrivacyDlpV2CloudStorageRegexFileSetSchema),
    url: t.Optional(
      t.String({
        description:
          'The Cloud Storage url of the file(s) to scan, in the format `gs:///`. Trailing wildcard in the path is allowed. If the url ends in a trailing slash, the bucket or directory represented by the url will be scanned non-recursively (content in sub-directories will not be scanned). This means that `gs://mybucket/` is equivalent to `gs://mybucket/*`, and `gs://mybucket/directory/` is equivalent to `gs://mybucket/directory/*`. Exactly one of `url` or `regex_file_set` must be set.',
      }),
    ),
  },
  { description: 'Set of files to scan.' },
)

export const GooglePrivacyDlpV2CloudStorageOptionsSchema = t.Object(
  {
    bytesLimitPerFile: t.Optional(
      t.String({
        description:
          "Max number of bytes to scan from a file. If a scanned file's size is bigger than this value then the rest of the bytes are omitted. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.",
      }),
    ),
    bytesLimitPerFilePercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Max percentage of bytes to scan from a file. The rest are omitted. The number of bytes scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.',
      }),
    ),
    fileSet: t.Optional(GooglePrivacyDlpV2FileSetSchema),
    fileTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'FILE_TYPE_UNSPECIFIED',
            'BINARY_FILE',
            'TEXT_FILE',
            'IMAGE',
            'WORD',
            'PDF',
            'AVRO',
            'CSV',
            'TSV',
            'POWERPOINT',
            'EXCEL',
          ],
          { default: undefined },
        ),
        {
          description:
            "List of file type groups to include in the scan. If empty, all files are scanned and available data format processors are applied. In addition, the binary content of the selected files is always scanned as well. Images are scanned only as binary if the specified region does not support image inspection and no file_types were specified. Image inspection is restricted to 'global', 'us', 'asia', and 'europe'.",
        },
      ),
    ),
    filesLimitPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Limits the number of files to scan to this percentage of the input FileSet. Number of files scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0.',
      }),
    ),
    sampleMethod: t.Optional(
      t.UnionEnum(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START'], { default: undefined }),
    ),
  },
  { description: 'Options defining a file or a set of files within a Cloud Storage bucket.' },
)

export const GooglePrivacyDlpV2CloudStoragePathSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description:
          'A url representing a file or path (no wildcards) in Cloud Storage. Example: gs://[BUCKET_NAME]/dictionary.txt',
      }),
    ),
  },
  { description: 'Message representing a single file or path in Cloud Storage.' },
)

export const GooglePrivacyDlpV2ContainerSchema = t.Object(
  {
    fullPath: t.Optional(
      t.String({
        description:
          "A string representation of the full container name. Examples: - BigQuery: 'Project:DataSetId.TableId' - Cloud Storage: 'gs://Bucket/folders/filename.txt'",
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Project where the finding was found. Can be different from the project that owns the finding.',
      }),
    ),
    relativePath: t.Optional(
      t.String({
        description:
          'The rest of the path after the root. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the relative path is `table_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the relative path is `folder/filename.txt`',
      }),
    ),
    rootPath: t.Optional(
      t.String({
        description:
          'The root of the container. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the root is `dataset_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the root is `gs://bucket`',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'Container type, for example BigQuery or Cloud Storage.' }),
    ),
    updateTime: t.Optional(
      t.String({
        description:
          "Findings container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
      }),
    ),
    version: t.Optional(
      t.String({
        description: 'Findings container version, if available ("generation" for Cloud Storage).',
      }),
    ),
  },
  {
    description:
      'Represents a container that may contain DLP findings. Examples of a container include a file, table, or database record.',
  },
)

export const GooglePrivacyDlpV2RowSchema = t.Object(
  {
    values: t.Optional(
      t.Array(GooglePrivacyDlpV2ValueSchema, { description: 'Individual cells.' }),
    ),
  },
  { description: 'Values of the row.' },
)

export const GooglePrivacyDlpV2TableSchema = t.Object(
  {
    headers: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, { description: 'Headers of the table.' }),
    ),
    rows: t.Optional(t.Array(GooglePrivacyDlpV2RowSchema, { description: 'Rows of the table.' })),
  },
  {
    description:
      'Structured content to inspect. Up to 50,000 `Value`s per request allowed. See https://cloud.google.com/dlp/docs/inspecting-structured-text#inspecting_a_table to learn more.',
  },
)

export const GooglePrivacyDlpV2ContentItemSchema = t.Object({
  byteItem: t.Optional(GooglePrivacyDlpV2ByteContentItemSchema),
  table: t.Optional(GooglePrivacyDlpV2TableSchema),
  value: t.Optional(t.String({ description: 'String data to inspect or redact.' })),
})

export const GooglePrivacyDlpV2DocumentLocationSchema = t.Object(
  {
    fileOffset: t.Optional(
      t.String({
        description:
          'Offset of the line, from the beginning of the file, where the finding is located.',
      }),
    ),
  },
  { description: 'Location of a finding within a document.' },
)

export const GooglePrivacyDlpV2ImageLocationSchema = t.Object(
  {
    boundingBoxes: t.Optional(
      t.Array(GooglePrivacyDlpV2BoundingBoxSchema, {
        description: 'Bounding boxes locating the pixels within the image containing the finding.',
      }),
    ),
  },
  { description: 'Location of the finding within an image.' },
)

export const GooglePrivacyDlpV2StorageMetadataLabelSchema = t.Object(
  { key: t.Optional(t.String()) },
  { description: 'Storage metadata label to indicate which metadata entry contains findings.' },
)

export const GooglePrivacyDlpV2MetadataLocationSchema = t.Object(
  {
    storageLabel: t.Optional(GooglePrivacyDlpV2StorageMetadataLabelSchema),
    type: t.Optional(
      t.UnionEnum(['METADATATYPE_UNSPECIFIED', 'STORAGE_METADATA'], {
        description: 'Type of metadata containing the finding.',
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata Location' },
)

export const GooglePrivacyDlpV2PartitionIdSchema = t.Object(
  {
    namespaceId: t.Optional(
      t.String({
        description: 'If not empty, the ID of the namespace to which the entities belong.',
      }),
    ),
    projectId: t.Optional(
      t.String({ description: 'The ID of the project to which the entities belong.' }),
    ),
  },
  {
    description:
      'Datastore partition ID. A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty. A partition ID contains several dimensions: project ID and namespace ID.',
  },
)

export const GooglePrivacyDlpV2PathElementSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          'The auto-allocated ID of the entity. Never equal to zero. Values less than zero are discouraged and may not be supported in the future.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind of the entity. A kind matching regex `__.*__` is reserved/read-only. A kind must not contain more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the entity. A name matching regex `__.*__` is reserved/read-only. A name must not be more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
      }),
    ),
  },
  {
    description:
      'A (kind, ID/name) pair used to construct a key path. If either name or ID is set, the element is complete. If neither is set, the element is incomplete.',
  },
)

export const GooglePrivacyDlpV2KeySchema = t.Object(
  {
    partitionId: t.Optional(GooglePrivacyDlpV2PartitionIdSchema),
    path: t.Optional(
      t.Array(GooglePrivacyDlpV2PathElementSchema, {
        description:
          "The entity path. An entity path consists of one or more elements composed of a kind and a string or numerical identifier, which identify entities. The first element identifies a _root entity_, the second element identifies a _child_ of the root entity, the third element identifies a child of the second entity, and so forth. The entities identified by all prefixes of the path are called the element's _ancestors_. A path can never be empty, and a path can have at most 100 elements.",
      }),
    ),
  },
  {
    description:
      "A unique identifier for a Datastore entity. If a key's partition ID or any of its path kinds or names are reserved/read-only, the key is reserved/read-only. A reserved/read-only key is forbidden in certain documented contexts.",
  },
)

export const GooglePrivacyDlpV2DatastoreKeySchema = t.Object(
  { entityKey: t.Optional(GooglePrivacyDlpV2KeySchema) },
  { description: 'Record key for a finding in Cloud Datastore.' },
)

export const GooglePrivacyDlpV2RecordKeySchema = t.Object(
  {
    bigQueryKey: t.Optional(GooglePrivacyDlpV2BigQueryKeySchema),
    datastoreKey: t.Optional(GooglePrivacyDlpV2DatastoreKeySchema),
    idValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Values of identifying columns in the given row. Order of values matches the order of `identifying_fields` specified in the scanning request.',
      }),
    ),
  },
  { description: 'Message for a unique key indicating a record that contains a finding.' },
)

export const GooglePrivacyDlpV2TableLocationSchema = t.Object(
  {
    rowIndex: t.Optional(
      t.String({
        description:
          'The zero-based index of the row where the finding is located. Only populated for resources that have a natural ordering, not BigQuery. In BigQuery, to identify the row a finding came from, populate BigQueryOptions.identifying_fields with your primary key column names and when you store the findings the value of those columns will be stored inside of Finding.',
      }),
    ),
  },
  { description: 'Location of a finding within a table.' },
)

export const GooglePrivacyDlpV2RecordLocationSchema = t.Object(
  {
    fieldId: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    recordKey: t.Optional(GooglePrivacyDlpV2RecordKeySchema),
    tableLocation: t.Optional(GooglePrivacyDlpV2TableLocationSchema),
  },
  { description: 'Location of a finding within a row or record.' },
)

export const GooglePrivacyDlpV2ContentLocationSchema = t.Object(
  {
    containerName: t.Optional(
      t.String({
        description:
          'Name of the container where the finding is located. The top level name is the source file name or table name. Names of some common storage containers are formatted as follows: * BigQuery tables: `{project_id}:{dataset_id}.{table_id}` * Cloud Storage files: `gs://{bucket}/{path}` * Datastore namespace: {namespace} Nested names could be absent if the embedded object has no string identifier (for example, an image contained within a document).',
      }),
    ),
    containerTimestamp: t.Optional(
      t.String({
        description:
          "Finding container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
      }),
    ),
    containerVersion: t.Optional(
      t.String({
        description: 'Finding container version, if available ("generation" for Cloud Storage).',
      }),
    ),
    documentLocation: t.Optional(GooglePrivacyDlpV2DocumentLocationSchema),
    imageLocation: t.Optional(GooglePrivacyDlpV2ImageLocationSchema),
    metadataLocation: t.Optional(GooglePrivacyDlpV2MetadataLocationSchema),
    recordLocation: t.Optional(GooglePrivacyDlpV2RecordLocationSchema),
  },
  {
    description:
      'Precise location of the finding within a document, record, image, or metadata container.',
  },
)

export const GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema = t.Object(
  {
    deidentifyTemplate: t.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
    templateId: t.Optional(
      t.String({
        description:
          'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  { description: 'Request message for CreateDeidentifyTemplate.' },
)

export const GooglePrivacyDlpV2RegexSchema = t.Object(
  {
    groupIndexes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'The index of the submatch to extract as findings. When not specified, the entire match is returned. No more than 3 may be included.',
      }),
    ),
    pattern: t.Optional(
      t.String({
        description:
          'Pattern defining the regular expression. Its syntax (https://github.com/google/re2/wiki/Syntax) can be found under the google/re2 repository on GitHub.',
      }),
    ),
  },
  { description: 'Message defining a custom regular expression.' },
)

export const GooglePrivacyDlpV2LikelihoodAdjustmentSchema = t.Object(
  {
    fixedLikelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        { description: 'Set the likelihood of a finding to a fixed value.', default: undefined },
      ),
    ),
    relativeLikelihood: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Increase or decrease the likelihood by the specified number of levels. For example, if a finding would be `POSSIBLE` without the detection rule and `relative_likelihood` is 1, then it is upgraded to `LIKELY`, while a value of -1 would downgrade it to `UNLIKELY`. Likelihood may never drop below `VERY_UNLIKELY` or exceed `VERY_LIKELY`, so applying an adjustment of 1 followed by an adjustment of -1 when base likelihood is `VERY_LIKELY` will result in a final likelihood of `LIKELY`.',
      }),
    ),
  },
  {
    description:
      'Message for specifying an adjustment to the likelihood of a finding as part of a detection rule.',
  },
)

export const GooglePrivacyDlpV2ProximitySchema = t.Object(
  {
    windowAfter: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of characters after the finding to consider.',
      }),
    ),
    windowBefore: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of characters before the finding to consider. For tabular data, if you want to modify the likelihood of an entire column of findngs, set this to 1. For more information, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
      }),
    ),
  },
  { description: 'Message for specifying a window around a finding to apply a detection rule.' },
)

export const GooglePrivacyDlpV2HotwordRuleSchema = t.Object(
  {
    hotwordRegex: t.Optional(GooglePrivacyDlpV2RegexSchema),
    likelihoodAdjustment: t.Optional(GooglePrivacyDlpV2LikelihoodAdjustmentSchema),
    proximity: t.Optional(GooglePrivacyDlpV2ProximitySchema),
  },
  {
    description:
      'The rule that adjusts the likelihood of findings within a certain proximity of hotwords.',
  },
)

export const GooglePrivacyDlpV2DetectionRuleSchema = t.Object(
  { hotwordRule: t.Optional(GooglePrivacyDlpV2HotwordRuleSchema) },
  {
    description:
      'Deprecated; use `InspectionRuleSet` instead. Rule for modifying a `CustomInfoType` to alter behavior under certain circumstances, depending on the specific details of the rule. Not supported for the `surrogate_type` custom infoType.',
  },
)

export const GooglePrivacyDlpV2DictionarySchema = t.Object(
  {
    cloudStoragePath: t.Optional(GooglePrivacyDlpV2CloudStoragePathSchema),
    wordList: t.Optional(GooglePrivacyDlpV2WordListSchema),
  },
  {
    description:
      'Custom information type based on a dictionary of words or phrases. This can be used to match sensitive information specific to the data, such as a list of employee IDs or job titles. Dictionary words are case-insensitive and all characters other than letters and digits in the unicode [Basic Multilingual Plane](https://en.wikipedia.org/wiki/Plane_%28Unicode%29#Basic_Multilingual_Plane) will be replaced with whitespace when scanning for matches, so the dictionary phrase "Sam Johnson" will match all three phrases "sam johnson", "Sam, Johnson", and "Sam (Johnson)". Additionally, the characters surrounding any match must be of a different type than the adjacent characters within the word, so letters must be next to non-letters and digits next to non-digits. For example, the dictionary word "jen" will match the first three letters of the text "jen123" but will return no matches for "jennifer". Dictionary words containing a large number of characters that are not letters or digits may result in unexpected findings because such characters are treated as whitespace. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries. For dictionaries that do not fit within these constraints, consider using `LargeCustomDictionaryConfig` in the `StoredInfoType` API.',
  },
)

export const GooglePrivacyDlpV2StoredTypeSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({
        description:
          'Timestamp indicating when the version of the `StoredInfoType` used for inspection was created. Output-only field, populated by the system.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name of the requested `StoredInfoType`, for example `organizations/433245324/storedInfoTypes/432452342` or `projects/project-id/storedInfoTypes/432452342`.',
      }),
    ),
  },
  { description: 'A reference to a StoredInfoType to use with scanning.' },
)

export const GooglePrivacyDlpV2SurrogateTypeSchema = t.Object(
  {},
  {
    description:
      'Message for detecting output from deidentification transformations such as [`CryptoReplaceFfxFpeConfig`](https://cloud.google.com/dlp/docs/reference/rest/v2/organizations.deidentifyTemplates#cryptoreplaceffxfpeconfig). These types of transformations are those that perform pseudonymization, thereby producing a "surrogate" as output. This should be used in conjunction with a field on the transformation such as `surrogate_info_type`. This CustomInfoType does not support the use of `detection_rules`.',
  },
)

export const GooglePrivacyDlpV2CustomInfoTypeSchema = t.Object(
  {
    detectionRules: t.Optional(
      t.Array(GooglePrivacyDlpV2DetectionRuleSchema, {
        description:
          'Set of detection rules to apply to all findings of this CustomInfoType. Rules are applied in order that they are specified. Not supported for the `surrogate_type` CustomInfoType.',
      }),
    ),
    dictionary: t.Optional(GooglePrivacyDlpV2DictionarySchema),
    exclusionType: t.Optional(
      t.UnionEnum(['EXCLUSION_TYPE_UNSPECIFIED', 'EXCLUSION_TYPE_EXCLUDE'], {
        description:
          'If set to EXCLUSION_TYPE_EXCLUDE this infoType will not cause a finding to be returned. It still can be used for rules matching.',
        default: undefined,
      }),
    ),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    likelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        {
          description:
            'Likelihood to return for this CustomInfoType. This base value can be altered by a detection rule if the finding meets the criteria specified by the rule. Defaults to `VERY_LIKELY` if not specified.',
          default: undefined,
        },
      ),
    ),
    regex: t.Optional(GooglePrivacyDlpV2RegexSchema),
    storedType: t.Optional(GooglePrivacyDlpV2StoredTypeSchema),
    surrogateType: t.Optional(GooglePrivacyDlpV2SurrogateTypeSchema),
  },
  {
    description:
      'Custom information type provided by the user. Used to find domain-specific sensitive information configurable to the data in question.',
  },
)

export const GooglePrivacyDlpV2InfoTypeLimitSchema = t.Object(
  {
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    maxFindings: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max findings limit for the given infoType.',
      }),
    ),
  },
  {
    description:
      'Max findings configuration per infoType, per content item or long running DlpJob.',
  },
)

export const GooglePrivacyDlpV2FindingLimitsSchema = t.Object(
  {
    maxFindingsPerInfoType: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeLimitSchema, {
        description: 'Configuration of findings limit given for specified infoTypes.',
      }),
    ),
    maxFindingsPerItem: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Max number of findings that are returned for each item scanned. When set within an InspectContentRequest, this field is ignored. This value isn't a hard limit. If the number of findings for an item reaches this limit, the inspection of that item ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns for the item can be multiple times higher than this value.",
      }),
    ),
    maxFindingsPerRequest: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Max number of findings that are returned per request or job. If you set this field in an InspectContentRequest, the resulting maximum value is the value that you set or 3,000, whichever is lower. This value isn't a hard limit. If an inspection reaches this limit, the inspection ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than this value.",
      }),
    ),
  },
  {
    description:
      "Configuration to control the number of findings returned for inspection. This is not used for de-identification or data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error.",
  },
)

export const GooglePrivacyDlpV2ExcludeByHotwordSchema = t.Object(
  {
    hotwordRegex: t.Optional(GooglePrivacyDlpV2RegexSchema),
    proximity: t.Optional(GooglePrivacyDlpV2ProximitySchema),
  },
  {
    description:
      'The rule to exclude findings based on a hotword. For record inspection of tables, column names are considered hotwords. An example of this is to exclude a finding if it belongs to a BigQuery column that matches a specific pattern.',
  },
)

export const GooglePrivacyDlpV2ExcludeInfoTypesSchema = t.Object(
  {
    infoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'InfoType list in ExclusionRule rule drops a finding when it overlaps or contained within with a finding of an infoType from this list. For example, for `InspectionRuleSet.info_types` containing "PHONE_NUMBER"` and `exclusion_rule` containing `exclude_info_types.info_types` with "EMAIL_ADDRESS" the phone number findings are dropped if they overlap with EMAIL_ADDRESS finding. That leads to "555-222-2222@example.org" to generate only a single finding, namely email address.',
      }),
    ),
  },
  { description: 'List of excluded infoTypes.' },
)

export const GooglePrivacyDlpV2ExclusionRuleSchema = t.Object(
  {
    dictionary: t.Optional(GooglePrivacyDlpV2DictionarySchema),
    excludeByHotword: t.Optional(GooglePrivacyDlpV2ExcludeByHotwordSchema),
    excludeInfoTypes: t.Optional(GooglePrivacyDlpV2ExcludeInfoTypesSchema),
    matchingType: t.Optional(
      t.UnionEnum(
        [
          'MATCHING_TYPE_UNSPECIFIED',
          'MATCHING_TYPE_FULL_MATCH',
          'MATCHING_TYPE_PARTIAL_MATCH',
          'MATCHING_TYPE_INVERSE_MATCH',
        ],
        {
          description: 'How the rule is applied, see MatchingType documentation for details.',
          default: undefined,
        },
      ),
    ),
    regex: t.Optional(GooglePrivacyDlpV2RegexSchema),
  },
  {
    description:
      'The rule that specifies conditions when findings of infoTypes specified in `InspectionRuleSet` are removed from results.',
  },
)

export const GooglePrivacyDlpV2InspectionRuleSchema = t.Object(
  {
    exclusionRule: t.Optional(GooglePrivacyDlpV2ExclusionRuleSchema),
    hotwordRule: t.Optional(GooglePrivacyDlpV2HotwordRuleSchema),
  },
  {
    description:
      'A single inspection rule to be applied to infoTypes, specified in `InspectionRuleSet`.',
  },
)

export const GooglePrivacyDlpV2InspectionRuleSetSchema = t.Object(
  {
    infoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description: 'List of infoTypes this rule set is applied to.',
      }),
    ),
    rules: t.Optional(
      t.Array(GooglePrivacyDlpV2InspectionRuleSchema, {
        description: 'Set of rules to be applied to infoTypes. The rules are applied in order.',
      }),
    ),
  },
  {
    description:
      'Rule set for modifying a set of infoTypes to alter behavior under certain circumstances, depending on the specific details of the rules within the set.',
  },
)

export const GooglePrivacyDlpV2InspectConfigSchema = t.Object(
  {
    contentOptions: t.Optional(
      t.Array(
        t.UnionEnum(['CONTENT_UNSPECIFIED', 'CONTENT_TEXT', 'CONTENT_IMAGE'], {
          default: undefined,
        }),
        { description: 'Deprecated and unused.' },
      ),
    ),
    customInfoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2CustomInfoTypeSchema, {
        description:
          'CustomInfoTypes provided by the user. See https://cloud.google.com/dlp/docs/creating-custom-infotypes to learn more.',
      }),
    ),
    excludeInfoTypes: t.Optional(
      t.Boolean({
        description:
          'When true, excludes type information of the findings. This is not used for data profiling.',
      }),
    ),
    includeQuote: t.Optional(
      t.Boolean({
        description:
          'When true, a contextual quote from the data that triggered a finding is included in the response; see Finding.quote. This is not used for data profiling.',
      }),
    ),
    infoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'Restricts what info_types to look for. The values must correspond to InfoType values returned by ListInfoTypes or listed at https://cloud.google.com/dlp/docs/infotypes-reference. When no InfoTypes or CustomInfoTypes are specified in a request, the system may automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated. If you need precise control and predictability as to what detectors are run you should specify specific InfoTypes listed in the reference, otherwise a default list will be used, which may change over time.',
      }),
    ),
    limits: t.Optional(GooglePrivacyDlpV2FindingLimitsSchema),
    minLikelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        {
          description:
            'Only returns findings equal or above this threshold. The default is POSSIBLE. See https://cloud.google.com/dlp/docs/likelihood to learn more.',
          default: undefined,
        },
      ),
    ),
    ruleSet: t.Optional(
      t.Array(GooglePrivacyDlpV2InspectionRuleSetSchema, {
        description:
          'Set of rules to apply to the findings for this InspectConfig. Exclusion rules, contained in the set are executed in the end, other rules are executed in the order they are specified for each info type.',
      }),
    ),
  },
  {
    description:
      'Configuration description of the scanning process. When used with redactContent only info_types and min_likelihood are currently used.',
  },
)

export const GooglePrivacyDlpV2KindExpressionSchema = t.Object(
  { name: t.Optional(t.String({ description: 'The name of the kind.' })) },
  { description: 'A representation of a Datastore kind.' },
)

export const GooglePrivacyDlpV2DatastoreOptionsSchema = t.Object(
  {
    kind: t.Optional(GooglePrivacyDlpV2KindExpressionSchema),
    partitionId: t.Optional(GooglePrivacyDlpV2PartitionIdSchema),
  },
  { description: 'Options defining a data set within Google Cloud Datastore.' },
)

export const GooglePrivacyDlpV2TableOptionsSchema = t.Object(
  {
    identifyingFields: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          "The columns that are the primary keys for table objects included in ContentItem. A copy of this cell's value will stored alongside alongside each finding so that the finding can be traced to the specific row it came from. No more than 3 may be provided.",
      }),
    ),
  },
  { description: 'Instructions regarding the table content being inspected.' },
)

export const GooglePrivacyDlpV2HybridOptionsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'A short description of where the data is coming from. Will be stored once in the job. 256 max length.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'To organize findings, these labels will be added to each finding. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      }),
    ),
    requiredFindingLabelKeys: t.Optional(
      t.Array(t.String(), {
        description:
          "These are labels that each inspection request must include within their 'finding_labels' map. Request may contain others, but any missing one of these will be rejected. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. No more than 10 keys can be required.",
      }),
    ),
    tableOptions: t.Optional(GooglePrivacyDlpV2TableOptionsSchema),
  },
  {
    description:
      'Configuration to control jobs where the content being inspected is outside of Google Cloud Platform.',
  },
)

export const GooglePrivacyDlpV2TimespanConfigSchema = t.Object(
  {
    enableAutoPopulationOfTimespanConfig: t.Optional(
      t.Boolean({
        description:
          'When the job is started by a JobTrigger we will automatically figure out a valid start_time to avoid scanning files that have not been modified since the last time the JobTrigger executed. This will be based on the time of the execution of the last run of the JobTrigger or the timespan end_time used in the last run of the JobTrigger.',
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Exclude files, tables, or rows newer than this value. If not set, no upper time limit is applied.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Exclude files, tables, or rows older than this value. If not set, no lower time limit is applied.',
      }),
    ),
    timestampField: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  {
    description:
      'Configuration of the timespan of the items to include in scanning. Currently only supported when inspecting Cloud Storage and BigQuery.',
  },
)

export const GooglePrivacyDlpV2StorageConfigSchema = t.Object(
  {
    bigQueryOptions: t.Optional(GooglePrivacyDlpV2BigQueryOptionsSchema),
    cloudStorageOptions: t.Optional(GooglePrivacyDlpV2CloudStorageOptionsSchema),
    datastoreOptions: t.Optional(GooglePrivacyDlpV2DatastoreOptionsSchema),
    hybridOptions: t.Optional(GooglePrivacyDlpV2HybridOptionsSchema),
    timespanConfig: t.Optional(GooglePrivacyDlpV2TimespanConfigSchema),
  },
  { description: 'Shared message indicating Cloud storage type.' },
)

export const GooglePrivacyDlpV2InspectJobConfigSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(GooglePrivacyDlpV2ActionSchema, {
        description: 'Actions to execute at the completion of the job.',
      }),
    ),
    inspectConfig: t.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: t.Optional(
      t.String({
        description:
          'If provided, will be used as the default for all values in InspectConfig. `inspect_config` will be merged into the values persisted as part of the template.',
      }),
    ),
    storageConfig: t.Optional(GooglePrivacyDlpV2StorageConfigSchema),
  },
  { description: 'Controls what and how to inspect for findings.' },
)

export const GooglePrivacyDlpV2CreateDlpJobRequestSchema = t.Object(
  {
    inspectJob: t.Optional(GooglePrivacyDlpV2InspectJobConfigSchema),
    jobId: t.Optional(
      t.String({
        description:
          'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
    riskJob: t.Optional(GooglePrivacyDlpV2RiskAnalysisJobConfigSchema),
  },
  {
    description:
      'Request message for CreateDlpJobRequest. Used to initiate long running jobs such as calculating risk metrics or inspecting Google Cloud Storage.',
  },
)

export const GooglePrivacyDlpV2InspectTemplateSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Short description (max 256 chars).' })),
    displayName: t.Optional(t.String({ description: 'Display name (max 256 chars).' })),
    inspectConfig: t.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The inspectTemplate contains a configuration (set of types of sensitive data to be detected) to be used anywhere you otherwise would normally specify InspectConfig. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
  },
)

export const GooglePrivacyDlpV2CreateInspectTemplateRequestSchema = t.Object(
  {
    inspectTemplate: t.Optional(GooglePrivacyDlpV2InspectTemplateSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
    templateId: t.Optional(
      t.String({
        description:
          'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  { description: 'Request message for CreateInspectTemplate.' },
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

export const GooglePrivacyDlpV2ErrorSchema = t.Object(
  {
    details: t.Optional(GoogleRpcStatusSchema),
    timestamps: t.Optional(t.Array(t.String(), { description: 'The times the error occurred.' })),
  },
  {
    description:
      'Details information about an error encountered during job execution or the results of an unsuccessful activation of the JobTrigger.',
  },
)

export const GooglePrivacyDlpV2ManualSchema = t.Object(
  {},
  {
    description: 'Job trigger option for hybrid jobs. Jobs must be manually created and finished.',
  },
)

export const GooglePrivacyDlpV2ScheduleSchema = t.Object(
  {
    recurrencePeriodDuration: t.Optional(
      t.String({
        description:
          'With this option a job is started on a regular periodic basis. For example: every day (86400 seconds). A scheduled start time will be skipped if the previous execution has not ended when its scheduled time occurs. This value must be set to a time duration greater than or equal to 1 day and can be no longer than 60 days.',
      }),
    ),
  },
  { description: 'Schedule for inspect job triggers.' },
)

export const GooglePrivacyDlpV2TriggerSchema = t.Object(
  {
    manual: t.Optional(GooglePrivacyDlpV2ManualSchema),
    schedule: t.Optional(GooglePrivacyDlpV2ScheduleSchema),
  },
  { description: 'What event needs to occur for a new job to be started.' },
)

export const GooglePrivacyDlpV2JobTriggerSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The creation timestamp of a triggeredJob.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'User provided description (max 256 chars)' })),
    displayName: t.Optional(t.String({ description: 'Display name (max 100 chars)' })),
    errors: t.ReadonlyOptional(
      t.Array(GooglePrivacyDlpV2ErrorSchema, {
        description:
          'Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.',
        readOnly: true,
      }),
    ),
    inspectJob: t.Optional(GooglePrivacyDlpV2InspectJobConfigSchema),
    lastRunTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp of the last time this trigger executed.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['STATUS_UNSPECIFIED', 'HEALTHY', 'PAUSED', 'CANCELLED'], {
        description: 'Required. A status for this trigger.',
        default: undefined,
      }),
    ),
    triggers: t.Optional(
      t.Array(GooglePrivacyDlpV2TriggerSchema, {
        description:
          "A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.",
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last update timestamp of a triggeredJob.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Contains a configuration to make dlp api calls on a repeating basis. See https://cloud.google.com/dlp/docs/concepts-job-triggers to learn more.',
  },
)

export const GooglePrivacyDlpV2CreateJobTriggerRequestSchema = t.Object(
  {
    jobTrigger: t.Optional(GooglePrivacyDlpV2JobTriggerSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
    triggerId: t.Optional(
      t.String({
        description:
          'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  { description: 'Request message for CreateJobTrigger.' },
)

export const GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema = t.Object(
  {
    bigQueryField: t.Optional(GooglePrivacyDlpV2BigQueryFieldSchema),
    cloudStorageFileSet: t.Optional(GooglePrivacyDlpV2CloudStorageFileSetSchema),
    outputPath: t.Optional(GooglePrivacyDlpV2CloudStoragePathSchema),
  },
  {
    description:
      'Configuration for a custom dictionary created from a data source of any size up to the maximum size defined in the [limits](https://cloud.google.com/dlp/limits) page. The artifacts of dictionary creation are stored in the specified Cloud Storage location. Consider using `CustomInfoType.Dictionary` for smaller dictionaries that satisfy the size requirements.',
  },
)

export const GooglePrivacyDlpV2StoredInfoTypeConfigSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Description of the StoredInfoType (max 256 characters).' }),
    ),
    dictionary: t.Optional(GooglePrivacyDlpV2DictionarySchema),
    displayName: t.Optional(
      t.String({ description: 'Display name of the StoredInfoType (max 256 characters).' }),
    ),
    largeCustomDictionary: t.Optional(GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema),
    regex: t.Optional(GooglePrivacyDlpV2RegexSchema),
  },
  {
    description:
      'Configuration for stored infoTypes. All fields and subfield are provided by the user. For more information, see https://cloud.google.com/dlp/docs/creating-custom-infotypes.',
  },
)

export const GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema = t.Object(
  {
    config: t.Optional(GooglePrivacyDlpV2StoredInfoTypeConfigSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
    storedInfoTypeId: t.Optional(
      t.String({
        description:
          'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  { description: 'Request message for CreateStoredInfoType.' },
)

export const GooglePrivacyDlpV2ExportSchema = t.Object(
  { profileTable: t.Optional(GooglePrivacyDlpV2BigQueryTableSchema) },
  {
    description:
      'If set, the detailed data profiles will be persisted to the location of your choice whenever updated.',
  },
)

export const GooglePrivacyDlpV2PubSubConditionSchema = t.Object(
  {
    minimumRiskScore: t.Optional(
      t.UnionEnum(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH'], {
        description: 'The minimum data risk score that triggers the condition.',
        default: undefined,
      }),
    ),
    minimumSensitivityScore: t.Optional(
      t.UnionEnum(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH'], {
        description: 'The minimum sensitivity level that triggers the condition.',
        default: undefined,
      }),
    ),
  },
  { description: 'A condition consisting of a value.' },
)

export const GooglePrivacyDlpV2PubSubExpressionsSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(GooglePrivacyDlpV2PubSubConditionSchema, {
        description: 'Conditions to apply to the expression.',
      }),
    ),
    logicalOperator: t.Optional(
      t.UnionEnum(['LOGICAL_OPERATOR_UNSPECIFIED', 'OR', 'AND'], {
        description: 'The operator to apply to the collection of conditions.',
        default: undefined,
      }),
    ),
  },
  { description: 'An expression, consisting of an operator and conditions.' },
)

export const GooglePrivacyDlpV2DataProfilePubSubConditionSchema = t.Object(
  { expressions: t.Optional(GooglePrivacyDlpV2PubSubExpressionsSchema) },
  { description: 'A condition for determining whether a Pub/Sub should be triggered.' },
)

export const GooglePrivacyDlpV2PubSubNotificationSchema = t.Object(
  {
    detailOfMessage: t.Optional(
      t.UnionEnum(['DETAIL_LEVEL_UNSPECIFIED', 'TABLE_PROFILE', 'RESOURCE_NAME'], {
        description:
          'How much data to include in the Pub/Sub message. If the user wishes to limit the size of the message, they can use resource_name and fetch the profile fields they wish to. Per table profile (not per column).',
        default: undefined,
      }),
    ),
    event: t.Optional(
      t.UnionEnum(
        [
          'EVENT_TYPE_UNSPECIFIED',
          'NEW_PROFILE',
          'CHANGED_PROFILE',
          'SCORE_INCREASED',
          'ERROR_CHANGED',
        ],
        {
          description:
            'The type of event that triggers a Pub/Sub. At most one `PubSubNotification` per EventType is permitted.',
          default: undefined,
        },
      ),
    ),
    pubsubCondition: t.Optional(GooglePrivacyDlpV2DataProfilePubSubConditionSchema),
    topic: t.Optional(
      t.String({
        description:
          'Cloud Pub/Sub topic to send notifications to. Format is projects/{project}/topics/{topic}.',
      }),
    ),
  },
  {
    description:
      'Send a Pub/Sub message into the given Pub/Sub topic to connect other systems to data profile generation. The message payload data will be the byte serialization of `DataProfilePubSubMessage`.',
  },
)

export const GooglePrivacyDlpV2DataProfileActionSchema = t.Object(
  {
    exportData: t.Optional(GooglePrivacyDlpV2ExportSchema),
    pubSubNotification: t.Optional(GooglePrivacyDlpV2PubSubNotificationSchema),
  },
  { description: 'A task to execute when a data profile has been generated.' },
)

export const GooglePrivacyDlpV2DataProfileLocationSchema = t.Object(
  {
    folderId: t.Optional(
      t.String({ description: 'The ID of the Folder within an organization to scan.' }),
    ),
    organizationId: t.Optional(t.String({ description: 'The ID of an organization to scan.' })),
  },
  { description: 'The data that will be profiled.' },
)

export const GooglePrivacyDlpV2DataProfileJobConfigSchema = t.Object(
  {
    dataProfileActions: t.Optional(
      t.Array(GooglePrivacyDlpV2DataProfileActionSchema, {
        description: 'Actions to execute at the completion of the job.',
      }),
    ),
    inspectTemplates: t.Optional(
      t.Array(t.String(), {
        description:
          'Detection logic for profile generation. Not all template features are used by profiles. FindingLimits, include_quote and exclude_info_types have no impact on data profiling. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region\'s data will not be scanned. For more information, see https://cloud.google.com/dlp/docs/data-profiles#data_residency.',
      }),
    ),
    location: t.Optional(GooglePrivacyDlpV2DataProfileLocationSchema),
    projectId: t.Optional(
      t.String({
        description:
          'The project that will run the scan. The DLP service account that exists within this project must have access to all resources that are profiled, and the Cloud DLP API must be enabled.',
      }),
    ),
  },
  {
    description:
      'Configuration for setting up a job to scan resources for profile generation. Only one data profile configuration may exist per organization, folder, or project. The generated data profiles are retained according to the [data retention policy] (https://cloud.google.com/dlp/docs/data-profiles#retention).',
  },
)

export const GooglePrivacyDlpV2DataProfileConfigSnapshotSchema = t.Object(
  {
    dataProfileJob: t.Optional(GooglePrivacyDlpV2DataProfileJobConfigSchema),
    inspectConfig: t.Optional(GooglePrivacyDlpV2InspectConfigSchema),
  },
  { description: 'Snapshot of the configurations used to generate the profile.' },
)

export const GooglePrivacyDlpV2DataRiskLevelSchema = t.Object(
  {
    score: t.Optional(
      t.UnionEnum(['RISK_SCORE_UNSPECIFIED', 'RISK_LOW', 'RISK_MODERATE', 'RISK_HIGH'], {
        description: 'The score applied to the resource.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Score is a summary of all elements in the data profile. A higher number means more risk.',
  },
)

export const GooglePrivacyDlpV2OtherInfoTypeSummarySchema = t.Object(
  {
    estimatedPrevalence: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Approximate percentage of non-null rows that contained data detected by this infotype.',
      }),
    ),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  { description: 'Infotype details for other infoTypes found within a column.' },
)

export const GooglePrivacyDlpV2InfoTypeSummarySchema = t.Object(
  {
    estimatedPrevalence: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Not populated for predicted infotypes.',
      }),
    ),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  { description: 'The infoType details for this column.' },
)

export const GooglePrivacyDlpV2ProfileStatusSchema = t.Object({
  status: t.Optional(GoogleRpcStatusSchema),
  timestamp: t.Optional(
    t.String({ description: 'Time when the profile generation status was updated' }),
  ),
})

export const GooglePrivacyDlpV2SensitivityScoreSchema = t.Object(
  {
    score: t.Optional(
      t.UnionEnum(
        [
          'SENSITIVITY_SCORE_UNSPECIFIED',
          'SENSITIVITY_LOW',
          'SENSITIVITY_MODERATE',
          'SENSITIVITY_HIGH',
        ],
        { description: 'The score applied to the resource.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Score is a summary of all elements in the data profile. A higher number means more sensitive.',
  },
)

export const GooglePrivacyDlpV2TableDataProfileSchema = t.Object(
  {
    configSnapshot: t.Optional(GooglePrivacyDlpV2DataProfileConfigSnapshotSchema),
    createTime: t.Optional(t.String({ description: 'The time at which the table was created.' })),
    dataRiskLevel: t.Optional(GooglePrivacyDlpV2DataRiskLevelSchema),
    datasetId: t.Optional(t.String({ description: 'The BigQuery dataset ID.' })),
    datasetLocation: t.Optional(
      t.String({
        description:
          "The BigQuery location where the dataset's data is stored. See https://cloud.google.com/bigquery/docs/locations for supported locations.",
      }),
    ),
    datasetProjectId: t.Optional(
      t.String({ description: 'The GCP project ID that owns the BigQuery dataset.' }),
    ),
    encryptionStatus: t.Optional(
      t.UnionEnum(
        [
          'ENCRYPTION_STATUS_UNSPECIFIED',
          'ENCRYPTION_GOOGLE_MANAGED',
          'ENCRYPTION_CUSTOMER_MANAGED',
        ],
        { description: 'How the table is encrypted.', default: undefined },
      ),
    ),
    expirationTime: t.Optional(
      t.String({ description: 'Optional. The time when this table expires.' }),
    ),
    failedColumnCount: t.Optional(
      t.String({ description: 'The number of columns skipped in the table because of an error.' }),
    ),
    fullResource: t.Optional(
      t.String({
        description:
          'The resource name of the table. https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    lastModifiedTime: t.Optional(
      t.String({ description: 'The time when this table was last modified' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the profile.' })),
    otherInfoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2OtherInfoTypeSummarySchema, {
        description: "Other infoTypes found in this table's data.",
      }),
    ),
    predictedInfoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeSummarySchema, {
        description: "The infoTypes predicted from this table's data.",
      }),
    ),
    profileLastGenerated: t.Optional(
      t.String({ description: 'The last time the profile was generated.' }),
    ),
    profileStatus: t.Optional(GooglePrivacyDlpV2ProfileStatusSchema),
    projectDataProfile: t.Optional(
      t.String({ description: 'The resource name to the project data profile for this table.' }),
    ),
    resourceLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The labels applied to the resource at the time the profile was generated.',
      }),
    ),
    resourceVisibility: t.Optional(
      t.UnionEnum(
        [
          'RESOURCE_VISIBILITY_UNSPECIFIED',
          'RESOURCE_VISIBILITY_PUBLIC',
          'RESOURCE_VISIBILITY_RESTRICTED',
        ],
        { description: 'How broadly a resource has been shared.', default: undefined },
      ),
    ),
    rowCount: t.Optional(
      t.String({
        description:
          'Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.',
      }),
    ),
    scannedColumnCount: t.Optional(
      t.String({ description: 'The number of columns profiled in the table.' }),
    ),
    sensitivityScore: t.Optional(GooglePrivacyDlpV2SensitivityScoreSchema),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RUNNING', 'DONE'], {
        description: 'State of a profile.',
        default: undefined,
      }),
    ),
    tableId: t.Optional(t.String({ description: 'The BigQuery table ID.' })),
    tableSizeBytes: t.Optional(
      t.String({ description: 'The size of the table when the profile was generated.' }),
    ),
  },
  { description: 'The profile for a scanned table.' },
)

export const GooglePrivacyDlpV2DataProfilePubSubMessageSchema = t.Object(
  {
    event: t.Optional(
      t.UnionEnum(
        [
          'EVENT_TYPE_UNSPECIFIED',
          'NEW_PROFILE',
          'CHANGED_PROFILE',
          'SCORE_INCREASED',
          'ERROR_CHANGED',
        ],
        {
          description: 'The event that caused the Pub/Sub message to be sent.',
          default: undefined,
        },
      ),
    ),
    profile: t.Optional(GooglePrivacyDlpV2TableDataProfileSchema),
  },
  {
    description:
      'Pub/Sub topic message for a DataProfileAction.PubSubNotification event. To receive a message of protocol buffer schema type, convert the message data to an object of this proto class.',
  },
)

export const GooglePrivacyDlpV2TimeZoneSchema = t.Object(
  {
    offsetMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Set only if the offset can be determined. Positive for time ahead of UTC. E.g. For "UTC-9", this value is -540.',
      }),
    ),
  },
  { description: 'Time zone of the date time object.' },
)

export const GooglePrivacyDlpV2DateTimeSchema = t.Object(
  {
    date: t.Optional(GoogleTypeDateSchema),
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        { description: 'Day of week', default: undefined },
      ),
    ),
    time: t.Optional(GoogleTypeTimeOfDaySchema),
    timeZone: t.Optional(GooglePrivacyDlpV2TimeZoneSchema),
  },
  { description: 'Message for a date time object. e.g. 2018-01-01, 5th August.' },
)

export const GooglePrivacyDlpV2DeidentifyContentRequestSchema = t.Object(
  {
    deidentifyConfig: t.Optional(GooglePrivacyDlpV2DeidentifyConfigSchema),
    deidentifyTemplateName: t.Optional(
      t.String({
        description:
          'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    inspectConfig: t.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: t.Optional(
      t.String({
        description:
          'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    item: t.Optional(GooglePrivacyDlpV2ContentItemSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
  },
  { description: 'Request to de-identify a ContentItem.' },
)

export const GooglePrivacyDlpV2SummaryResultSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(['TRANSFORMATION_RESULT_CODE_UNSPECIFIED', 'SUCCESS', 'ERROR'], {
        description: 'Outcome of the transformation.',
        default: undefined,
      }),
    ),
    count: t.Optional(
      t.String({ description: 'Number of transformations counted by this result.' }),
    ),
    details: t.Optional(
      t.String({
        description:
          "A place for warnings or errors to show up if a transformation didn't work as expected.",
      }),
    ),
  },
  {
    description:
      'A collection that informs the user the number of times a particular `TransformationResultCode` and error details occurred.',
  },
)

export const GooglePrivacyDlpV2TransformationSummarySchema = t.Object(
  {
    field: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
    fieldTransformations: t.Optional(
      t.Array(GooglePrivacyDlpV2FieldTransformationSchema, {
        description:
          'The field transformation that was applied. If multiple field transformations are requested for a single field, this list will contain all of them; otherwise, only one is supplied.',
      }),
    ),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    recordSuppress: t.Optional(GooglePrivacyDlpV2RecordSuppressionSchema),
    results: t.Optional(
      t.Array(GooglePrivacyDlpV2SummaryResultSchema, {
        description: 'Collection of all transformations that took place or had an error.',
      }),
    ),
    transformation: t.Optional(GooglePrivacyDlpV2PrimitiveTransformationSchema),
    transformedBytes: t.Optional(
      t.String({ description: 'Total size in bytes that were transformed in some way.' }),
    ),
  },
  {
    description:
      "Summary of a single transformation. Only one of 'transformation', 'field_transformation', or 'record_suppress' will be set.",
  },
)

export const GooglePrivacyDlpV2TransformationOverviewSchema = t.Object(
  {
    transformationSummaries: t.Optional(
      t.Array(GooglePrivacyDlpV2TransformationSummarySchema, {
        description: 'Transformations applied to the dataset.',
      }),
    ),
    transformedBytes: t.Optional(
      t.String({ description: 'Total size in bytes that were transformed in some way.' }),
    ),
  },
  { description: 'Overview of the modifications that occurred.' },
)

export const GooglePrivacyDlpV2DeidentifyContentResponseSchema = t.Object(
  {
    item: t.Optional(GooglePrivacyDlpV2ContentItemSchema),
    overview: t.Optional(GooglePrivacyDlpV2TransformationOverviewSchema),
  },
  { description: 'Results of de-identifying a ContentItem.' },
)

export const GooglePrivacyDlpV2RequestedOptionsSchema = t.Object(
  {
    jobConfig: t.Optional(GooglePrivacyDlpV2InspectJobConfigSchema),
    snapshotInspectTemplate: t.Optional(GooglePrivacyDlpV2InspectTemplateSchema),
  },
  { description: 'Snapshot of the inspection configuration.' },
)

export const GooglePrivacyDlpV2HybridInspectStatisticsSchema = t.Object(
  {
    abortedCount: t.Optional(
      t.String({
        description:
          'The number of hybrid inspection requests aborted because the job ran out of quota or was ended before they could be processed.',
      }),
    ),
    pendingCount: t.Optional(
      t.String({
        description:
          'The number of hybrid requests currently being processed. Only populated when called via method `getDlpJob`. A burst of traffic may cause hybrid inspect requests to be enqueued. Processing will take place as quickly as possible, but resource limitations may impact how long a request is enqueued for.',
      }),
    ),
    processedCount: t.Optional(
      t.String({
        description: 'The number of hybrid inspection requests processed within this job.',
      }),
    ),
  },
  { description: 'Statistics related to processing hybrid inspect requests.' },
)

export const GooglePrivacyDlpV2InfoTypeStatsSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'Number of findings for this infoType.' })),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  { description: 'Statistics regarding a specific InfoType.' },
)

export const GooglePrivacyDlpV2ResultSchema = t.Object(
  {
    hybridStats: t.Optional(GooglePrivacyDlpV2HybridInspectStatisticsSchema),
    infoTypeStats: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeStatsSchema, {
        description:
          'Statistics of how many instances of each info type were found during inspect job.',
      }),
    ),
    processedBytes: t.Optional(
      t.String({ description: 'Total size in bytes that were processed.' }),
    ),
    totalEstimatedBytes: t.Optional(
      t.String({ description: 'Estimate of the number of bytes to process.' }),
    ),
  },
  { description: 'All result fields mentioned below are updated while the job is processing.' },
)

export const GooglePrivacyDlpV2InspectDataSourceDetailsSchema = t.Object(
  {
    requestedOptions: t.Optional(GooglePrivacyDlpV2RequestedOptionsSchema),
    result: t.Optional(GooglePrivacyDlpV2ResultSchema),
  },
  { description: 'The results of an inspect DataSource job.' },
)

export const GooglePrivacyDlpV2DlpJobSchema = t.Object(
  {
    actionDetails: t.Optional(
      t.Array(GooglePrivacyDlpV2ActionDetailsSchema, {
        description: 'Events that should occur after the job has completed.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Time when the job was created.' })),
    endTime: t.Optional(t.String({ description: 'Time when the job finished.' })),
    errors: t.Optional(
      t.Array(GooglePrivacyDlpV2ErrorSchema, {
        description: 'A stream of errors encountered running the job.',
      }),
    ),
    inspectDetails: t.Optional(GooglePrivacyDlpV2InspectDataSourceDetailsSchema),
    jobTriggerName: t.Optional(
      t.String({
        description:
          'If created by a job trigger, the resource name of the trigger that instantiated the job.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The server-assigned name.' })),
    riskDetails: t.Optional(GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema),
    startTime: t.Optional(t.String({ description: 'Time when the job started.' })),
    state: t.Optional(
      t.UnionEnum(
        ['JOB_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'CANCELED', 'FAILED', 'ACTIVE'],
        { description: 'State of a job.', default: undefined },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB'], {
        description: 'The type of job.',
        default: undefined,
      }),
    ),
  },
  { description: 'Combines all of the information about a DLP job.' },
)

export const GooglePrivacyDlpV2RangeSchema = t.Object(
  {
    end: t.Optional(
      t.String({ description: 'Index of the last character of the range (exclusive).' }),
    ),
    start: t.Optional(
      t.String({ description: 'Index of the first character of the range (inclusive).' }),
    ),
  },
  { description: 'Generic half-open interval [start, end)' },
)

export const GooglePrivacyDlpV2LocationSchema = t.Object(
  {
    byteRange: t.Optional(GooglePrivacyDlpV2RangeSchema),
    codepointRange: t.Optional(GooglePrivacyDlpV2RangeSchema),
    container: t.Optional(GooglePrivacyDlpV2ContainerSchema),
    contentLocations: t.Optional(
      t.Array(GooglePrivacyDlpV2ContentLocationSchema, {
        description:
          'List of nested objects pointing to the precise location of the finding within the file or record.',
      }),
    ),
  },
  { description: 'Specifies the location of the finding.' },
)

export const GooglePrivacyDlpV2QuoteInfoSchema = t.Object(
  { dateTime: t.Optional(GooglePrivacyDlpV2DateTimeSchema) },
  { description: 'Message for infoType-dependent details parsed from quote.' },
)

export const GooglePrivacyDlpV2FindingSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Timestamp when finding was detected.' })),
    findingId: t.Optional(t.String({ description: 'The unique finding id.' })),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    jobCreateTime: t.Optional(
      t.String({ description: 'Time the job started that produced this finding.' }),
    ),
    jobName: t.Optional(t.String({ description: 'The job that stored the finding.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The labels associated with this `Finding`. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      }),
    ),
    likelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        {
          description: 'Confidence of how likely it is that the `info_type` is correct.',
          default: undefined,
        },
      ),
    ),
    location: t.Optional(GooglePrivacyDlpV2LocationSchema),
    name: t.Optional(
      t.String({
        description:
          'Resource name in format projects/{project}/locations/{location}/findings/{finding} Populated only when viewing persisted findings.',
      }),
    ),
    quote: t.Optional(
      t.String({
        description:
          'The content that was found. Even if the content is not textual, it may be converted to a textual representation here. Provided if `include_quote` is true and the finding is less than or equal to 4096 bytes long. If the finding exceeds 4096 bytes in length, the quote may be omitted.',
      }),
    ),
    quoteInfo: t.Optional(GooglePrivacyDlpV2QuoteInfoSchema),
    resourceName: t.Optional(t.String({ description: 'The job that stored the finding.' })),
    triggerName: t.Optional(
      t.String({ description: 'Job trigger name, if applicable, for this finding.' }),
    ),
  },
  { description: 'Represents a piece of potentially sensitive content.' },
)

export const GooglePrivacyDlpV2FinishDlpJobRequestSchema = t.Object(
  {},
  { description: 'The request message for finishing a DLP hybrid job.' },
)

export const GooglePrivacyDlpV2HybridFindingDetailsSchema = t.Object(
  {
    containerDetails: t.Optional(GooglePrivacyDlpV2ContainerSchema),
    fileOffset: t.Optional(
      t.String({
        description:
          'Offset in bytes of the line, from the beginning of the file, where the finding is located. Populate if the item being scanned is only part of a bigger item, such as a shard of a file and you want to track the absolute position of the finding.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels to represent user provided metadata about the data being inspected. If configured by the job, some key values may be required. The labels associated with `Finding`\'s produced by hybrid inspection. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      }),
    ),
    rowOffset: t.Optional(
      t.String({
        description:
          'Offset of the row for tables. Populate if the row(s) being scanned are part of a bigger dataset and you want to keep track of their absolute position.',
      }),
    ),
    tableOptions: t.Optional(GooglePrivacyDlpV2TableOptionsSchema),
  },
  { description: 'Populate to associate additional data with each finding.' },
)

export const GooglePrivacyDlpV2HybridContentItemSchema = t.Object(
  {
    findingDetails: t.Optional(GooglePrivacyDlpV2HybridFindingDetailsSchema),
    item: t.Optional(GooglePrivacyDlpV2ContentItemSchema),
  },
  {
    description:
      'An individual hybrid item to inspect. Will be stored temporarily during processing.',
  },
)

export const GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema = t.Object(
  { hybridItem: t.Optional(GooglePrivacyDlpV2HybridContentItemSchema) },
  { description: 'Request to search for potentially sensitive info in a custom location.' },
)

export const GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema = t.Object(
  { hybridItem: t.Optional(GooglePrivacyDlpV2HybridContentItemSchema) },
  { description: 'Request to search for potentially sensitive info in a custom location.' },
)

export const GooglePrivacyDlpV2HybridInspectResponseSchema = t.Object(
  {},
  { description: 'Quota exceeded errors will be thrown once quota has been met.' },
)

export const GooglePrivacyDlpV2ImageRedactionConfigSchema = t.Object(
  {
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    redactAllText: t.Optional(
      t.Boolean({
        description:
          'If true, all text found in the image, regardless whether it matches an info_type, is redacted. Only one should be provided.',
      }),
    ),
    redactionColor: t.Optional(GooglePrivacyDlpV2ColorSchema),
  },
  { description: 'Configuration for determining how redaction of images should occur.' },
)

export const GooglePrivacyDlpV2InfoTypeCategorySchema = t.Object(
  {
    industryCategory: t.Optional(
      t.UnionEnum(['INDUSTRY_UNSPECIFIED', 'FINANCE', 'HEALTH', 'TELECOMMUNICATIONS'], {
        description: 'The group of relevant businesses where this infoType is commonly used',
        default: undefined,
      }),
    ),
    locationCategory: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The region or country that issued the ID or document represented by the infoType.',
          default: undefined,
        },
      ),
    ),
    typeCategory: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'PII',
          'SPII',
          'DEMOGRAPHIC',
          'CREDENTIAL',
          'GOVERNMENT_ID',
          'DOCUMENT',
          'CONTEXTUAL_INFORMATION',
        ],
        { description: 'The class of identifiers where this infoType belongs', default: undefined },
      ),
    ),
  },
  {
    description:
      'Classification of infoTypes to organize them according to geographic location, industry, and data type.',
  },
)

export const GooglePrivacyDlpV2VersionDescriptionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the version.' })),
    version: t.Optional(t.String({ description: 'Name of the version' })),
  },
  { description: 'Details about each available version for an infotype.' },
)

export const GooglePrivacyDlpV2InfoTypeDescriptionSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeCategorySchema, {
        description: 'The category of the infoType.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Description of the infotype. Translated when language is provided in the request.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Human readable form of the infoType name.' })),
    name: t.Optional(t.String({ description: 'Internal name of the infoType.' })),
    sensitivityScore: t.Optional(GooglePrivacyDlpV2SensitivityScoreSchema),
    supportedBy: t.Optional(
      t.Array(
        t.UnionEnum(['ENUM_TYPE_UNSPECIFIED', 'INSPECT', 'RISK_ANALYSIS'], { default: undefined }),
        { description: 'Which parts of the API supports this InfoType.' },
      ),
    ),
    versions: t.Optional(
      t.Array(GooglePrivacyDlpV2VersionDescriptionSchema, {
        description: 'A list of available versions for the infotype.',
      }),
    ),
  },
  { description: 'InfoType description.' },
)

export const GooglePrivacyDlpV2InspectContentRequestSchema = t.Object(
  {
    inspectConfig: t.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: t.Optional(
      t.String({
        description:
          'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    item: t.Optional(GooglePrivacyDlpV2ContentItemSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
  },
  { description: 'Request to search for potentially sensitive info in a ContentItem.' },
)

export const GooglePrivacyDlpV2InspectResultSchema = t.Object(
  {
    findings: t.Optional(
      t.Array(GooglePrivacyDlpV2FindingSchema, { description: 'List of findings for an item.' }),
    ),
    findingsTruncated: t.Optional(
      t.Boolean({
        description:
          'If true, then this item might have more findings than were returned, and the findings returned are an arbitrary subset of all findings. The findings list might be truncated because the input items were too large, or because the server reached the maximum amount of resources allowed for a single API call. For best results, divide the input into smaller batches.',
      }),
    ),
  },
  { description: 'All the findings for a single scanned item.' },
)

export const GooglePrivacyDlpV2InspectContentResponseSchema = t.Object(
  { result: t.Optional(GooglePrivacyDlpV2InspectResultSchema) },
  { description: 'Results of inspecting an item.' },
)

export const GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema = t.Object(
  {
    approxNumPhrases: t.Optional(
      t.String({ description: 'Approximate number of distinct phrases in the dictionary.' }),
    ),
  },
  { description: 'Summary statistics of a custom dictionary.' },
)

export const GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema = t.Object(
  {
    deidentifyTemplates: t.Optional(
      t.Array(GooglePrivacyDlpV2DeidentifyTemplateSchema, {
        description:
          'List of deidentify templates, up to page_size in ListDeidentifyTemplatesRequest.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the next page is available then the next page token to be used in following ListDeidentifyTemplates request.',
      }),
    ),
  },
  { description: 'Response message for ListDeidentifyTemplates.' },
)

export const GooglePrivacyDlpV2ListDlpJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(
      t.Array(GooglePrivacyDlpV2DlpJobSchema, {
        description: 'A list of DlpJobs that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for listing DLP jobs.' },
)

export const GooglePrivacyDlpV2ListInfoTypesResponseSchema = t.Object(
  {
    infoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2InfoTypeDescriptionSchema, {
        description: 'Set of sensitive infoTypes.',
      }),
    ),
  },
  { description: 'Response to the ListInfoTypes request.' },
)

export const GooglePrivacyDlpV2ListInspectTemplatesResponseSchema = t.Object(
  {
    inspectTemplates: t.Optional(
      t.Array(GooglePrivacyDlpV2InspectTemplateSchema, {
        description: 'List of inspectTemplates, up to page_size in ListInspectTemplatesRequest.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the next page is available then the next page token to be used in following ListInspectTemplates request.',
      }),
    ),
  },
  { description: 'Response message for ListInspectTemplates.' },
)

export const GooglePrivacyDlpV2ListJobTriggersResponseSchema = t.Object(
  {
    jobTriggers: t.Optional(
      t.Array(GooglePrivacyDlpV2JobTriggerSchema, {
        description: 'List of triggeredJobs, up to page_size in ListJobTriggersRequest.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the next page is available then the next page token to be used in following ListJobTriggers request.',
      }),
    ),
  },
  { description: 'Response message for ListJobTriggers.' },
)

export const GooglePrivacyDlpV2StoredInfoTypeStatsSchema = t.Object(
  { largeCustomDictionary: t.Optional(GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema) },
  { description: 'Statistics for a StoredInfoType.' },
)

export const GooglePrivacyDlpV2StoredInfoTypeVersionSchema = t.Object(
  {
    config: t.Optional(GooglePrivacyDlpV2StoredInfoTypeConfigSchema),
    createTime: t.Optional(
      t.String({
        description:
          'Create timestamp of the version. Read-only, determined by the system when the version is created.',
      }),
    ),
    errors: t.Optional(
      t.Array(GooglePrivacyDlpV2ErrorSchema, {
        description:
          "Errors that occurred when creating this storedInfoType version, or anomalies detected in the storedInfoType data that render it unusable. Only the five most recent errors will be displayed, with the most recent error appearing first. For example, some of the data for stored custom dictionaries is put in the user's Cloud Storage bucket, and if this data is modified or deleted by the user or another system, the dictionary becomes invalid. If any errors occur, fix the problem indicated by the error message and use the UpdateStoredInfoType API method to create another version of the storedInfoType to continue using it, reusing the same `config` if it was not the source of the error.",
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STORED_INFO_TYPE_STATE_UNSPECIFIED', 'PENDING', 'READY', 'FAILED', 'INVALID'], {
        description:
          'Stored info type version state. Read-only, updated by the system during dictionary creation.',
        default: undefined,
      }),
    ),
    stats: t.Optional(GooglePrivacyDlpV2StoredInfoTypeStatsSchema),
  },
  {
    description:
      'Version of a StoredInfoType, including the configuration used to build it, create timestamp, and current state.',
  },
)

export const GooglePrivacyDlpV2StoredInfoTypeSchema = t.Object(
  {
    currentVersion: t.Optional(GooglePrivacyDlpV2StoredInfoTypeVersionSchema),
    name: t.Optional(t.String({ description: 'Resource name.' })),
    pendingVersions: t.Optional(
      t.Array(GooglePrivacyDlpV2StoredInfoTypeVersionSchema, {
        description: 'Pending versions of the stored info type. Empty if no versions are pending.',
      }),
    ),
  },
  {
    description:
      'StoredInfoType resource message that contains information about the current version and any pending updates.',
  },
)

export const GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the next page is available then the next page token to be used in following ListStoredInfoTypes request.',
      }),
    ),
    storedInfoTypes: t.Optional(
      t.Array(GooglePrivacyDlpV2StoredInfoTypeSchema, {
        description: 'List of storedInfoTypes, up to page_size in ListStoredInfoTypesRequest.',
      }),
    ),
  },
  { description: 'Response message for ListStoredInfoTypes.' },
)

export const GooglePrivacyDlpV2RecordTransformationSchema = t.Object({
  containerTimestamp: t.Optional(
    t.String({ description: 'Findings container modification timestamp, if applicable.' }),
  ),
  containerVersion: t.Optional(
    t.String({ description: 'Container version, if available ("generation" for Cloud Storage).' }),
  ),
  fieldId: t.Optional(GooglePrivacyDlpV2FieldIdSchema),
})

export const GooglePrivacyDlpV2RedactImageRequestSchema = t.Object(
  {
    byteItem: t.Optional(GooglePrivacyDlpV2ByteContentItemSchema),
    imageRedactionConfigs: t.Optional(
      t.Array(GooglePrivacyDlpV2ImageRedactionConfigSchema, {
        description: 'The configuration for specifying what content to redact from images.',
      }),
    ),
    includeFindings: t.Optional(
      t.Boolean({
        description: 'Whether the response should include findings along with the redacted image.',
      }),
    ),
    inspectConfig: t.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
  },
  {
    description:
      'Request to search for potentially sensitive info in an image and redact it by covering it with a colored rectangle.',
  },
)

export const GooglePrivacyDlpV2RedactImageResponseSchema = t.Object(
  {
    extractedText: t.Optional(
      t.String({
        description:
          "If an image was being inspected and the InspectConfig's include_quote was set to true, then this field will include all text, if any, that was found in the image.",
      }),
    ),
    inspectResult: t.Optional(GooglePrivacyDlpV2InspectResultSchema),
    redactedImage: t.Optional(
      t.String({
        format: 'byte',
        description: 'The redacted image. The type will be the same as the original image.',
      }),
    ),
  },
  { description: 'Results of redacting an image.' },
)

export const GooglePrivacyDlpV2ReidentifyContentRequestSchema = t.Object(
  {
    inspectConfig: t.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: t.Optional(
      t.String({
        description:
          'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    item: t.Optional(GooglePrivacyDlpV2ContentItemSchema),
    locationId: t.Optional(t.String({ description: 'Deprecated. This field has no effect.' })),
    reidentifyConfig: t.Optional(GooglePrivacyDlpV2DeidentifyConfigSchema),
    reidentifyTemplateName: t.Optional(
      t.String({
        description:
          'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
  },
  { description: 'Request to re-identify an item.' },
)

export const GooglePrivacyDlpV2ReidentifyContentResponseSchema = t.Object(
  {
    item: t.Optional(GooglePrivacyDlpV2ContentItemSchema),
    overview: t.Optional(GooglePrivacyDlpV2TransformationOverviewSchema),
  },
  { description: 'Results of re-identifying an item.' },
)

export const GooglePrivacyDlpV2TransformationDescriptionSchema = t.Object(
  {
    condition: t.Optional(
      t.String({
        description:
          'A human-readable string representation of the `RecordCondition` corresponding to this transformation. Set if a `RecordCondition` was used to determine whether or not to apply this transformation. Examples: * (age_field > 85) * (age_field <= 18) * (zip_field exists) * (zip_field == 01234) && (city_field != "Springville") * (zip_field == 01234) && (age_field <= 18) && (city_field exists)',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of the transformation. This is empty for a RECORD_SUPPRESSION, or is the output of calling toString() on the `PrimitiveTransformation` protocol buffer message for any other type of transformation.',
      }),
    ),
    infoType: t.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'TRANSFORMATION_TYPE_UNSPECIFIED',
          'RECORD_SUPPRESSION',
          'REPLACE_VALUE',
          'REPLACE_DICTIONARY',
          'REDACT',
          'CHARACTER_MASK',
          'CRYPTO_REPLACE_FFX_FPE',
          'FIXED_SIZE_BUCKETING',
          'BUCKETING',
          'REPLACE_WITH_INFO_TYPE',
          'TIME_PART',
          'CRYPTO_HASH',
          'DATE_SHIFT',
          'CRYPTO_DETERMINISTIC_CONFIG',
          'REDACT_IMAGE',
        ],
        { description: 'The transformation type.', default: undefined },
      ),
    ),
  },
  { description: 'A flattened description of a `PrimitiveTransformation` or `RecordSuppression`.' },
)

export const GooglePrivacyDlpV2TransformationResultStatusSchema = t.Object({
  details: t.Optional(GoogleRpcStatusSchema),
  resultStatusType: t.Optional(
    t.UnionEnum(
      [
        'STATE_TYPE_UNSPECIFIED',
        'INVALID_TRANSFORM',
        'BIGQUERY_MAX_ROW_SIZE_EXCEEDED',
        'METADATA_UNRETRIEVABLE',
        'SUCCESS',
      ],
      {
        description:
          'Transformation result status type, this will be either SUCCESS, or it will be the reason for why the transformation was not completely successful.',
        default: undefined,
      },
    ),
  ),
})

export const GooglePrivacyDlpV2TransformationLocationSchema = t.Object(
  {
    containerType: t.Optional(
      t.UnionEnum(
        ['TRANSFORM_UNKNOWN_CONTAINER', 'TRANSFORM_BODY', 'TRANSFORM_METADATA', 'TRANSFORM_TABLE'],
        {
          description:
            'Information about the functionality of the container where this finding occurred, if available.',
          default: undefined,
        },
      ),
    ),
    findingId: t.Optional(
      t.String({
        description:
          'For infotype transformations, link to the corresponding findings ID so that location information does not need to be duplicated. Each findings ID correlates to an entry in the findings output table, this table only gets created when users specify to save findings (add the save findings action to the request).',
      }),
    ),
    recordTransformation: t.Optional(GooglePrivacyDlpV2RecordTransformationSchema),
  },
  { description: 'Specifies the location of a transformation.' },
)

export const GooglePrivacyDlpV2TransformationDetailsSchema = t.Object(
  {
    containerName: t.Optional(
      t.String({
        description:
          'The top level name of the container where the transformation is located (this will be the source file name or table name).',
      }),
    ),
    resourceName: t.Optional(
      t.String({ description: 'The name of the job that completed the transformation.' }),
    ),
    statusDetails: t.Optional(GooglePrivacyDlpV2TransformationResultStatusSchema),
    transformation: t.Optional(
      t.Array(GooglePrivacyDlpV2TransformationDescriptionSchema, {
        description:
          'Description of transformation. This would only contain more than one element if there were multiple matching transformations and which one to apply was ambiguous. Not set for states that contain no transformation, currently only state that contains no transformation is TransformationResultStateType.METADATA_UNRETRIEVABLE.',
      }),
    ),
    transformationLocation: t.Optional(GooglePrivacyDlpV2TransformationLocationSchema),
    transformedBytes: t.Optional(
      t.String({
        description:
          'The number of bytes that were transformed. If transformation was unsuccessful or did not take place because there was no content to transform, this will be zero.',
      }),
    ),
  },
  {
    description:
      'Details about a single transformation. This object contains a description of the transformation, information about whether the transformation was successfully applied, and the precise location where the transformation occurred. These details are stored in a user-specified BigQuery table.',
  },
)

export const GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema = t.Object(
  {
    deidentifyTemplate: t.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    updateMask: t.Optional(t.String({ description: 'Mask to control which fields get updated.' })),
  },
  { description: 'Request message for UpdateDeidentifyTemplate.' },
)

export const GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema = t.Object(
  {
    inspectTemplate: t.Optional(GooglePrivacyDlpV2InspectTemplateSchema),
    updateMask: t.Optional(t.String({ description: 'Mask to control which fields get updated.' })),
  },
  { description: 'Request message for UpdateInspectTemplate.' },
)

export const GooglePrivacyDlpV2UpdateJobTriggerRequestSchema = t.Object(
  {
    jobTrigger: t.Optional(GooglePrivacyDlpV2JobTriggerSchema),
    updateMask: t.Optional(t.String({ description: 'Mask to control which fields get updated.' })),
  },
  { description: 'Request message for UpdateJobTrigger.' },
)

export const GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema = t.Object(
  {
    config: t.Optional(GooglePrivacyDlpV2StoredInfoTypeConfigSchema),
    updateMask: t.Optional(t.String({ description: 'Mask to control which fields get updated.' })),
  },
  { description: 'Request message for UpdateStoredInfoType.' },
)
