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

export const GooglePrivacyDlpV2TransformationConfigSchema = Type.Object(
  {
    deidentifyTemplate: Type.Optional(
      Type.String({
        description:
          'De-identify template. If this template is specified, it will serve as the default de-identify template. This template cannot contain `record_transformations` since it can be used for unstructured content such as free-form text files. If this template is not set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify unstructured content.',
      }),
    ),
    imageRedactTemplate: Type.Optional(
      Type.String({
        description:
          'Image redact template. If this template is specified, it will serve as the de-identify template for images. If this template is not set, all findings in the image will be redacted with a black box.',
      }),
    ),
    structuredDeidentifyTemplate: Type.Optional(
      Type.String({
        description:
          'Structured de-identify template. If this template is specified, it will serve as the de-identify template for structured content such as delimited files and tables. If this template is not set but the `deidentify_template` is set, then `deidentify_template` will also apply to the structured content. If neither template is set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify structured content.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TransformationConfig',
    description:
      'User specified templates and configs for how to deidentify structured, unstructures, and image files. User must provide either a unstructured deidentify template or at least one redact image config.',
  },
)

export type GooglePrivacyDlpV2TransformationConfig = Static<
  typeof GooglePrivacyDlpV2TransformationConfigSchema
>

export const GooglePrivacyDlpV2BigQueryTableSchema = Type.Object(
  {
    datasetId: Type.Optional(Type.String({ description: 'Dataset ID of the table.' })),
    projectId: Type.Optional(
      Type.String({
        description:
          'The Google Cloud Platform project ID of the project containing the table. If omitted, project ID is inferred from the API call.',
      }),
    ),
    tableId: Type.Optional(Type.String({ description: 'Name of the table.' })),
  },
  {
    ref: 'GooglePrivacyDlpV2BigQueryTable',
    description:
      'Message defining the location of a BigQuery table. A table is uniquely identified by its project_id, dataset_id, and table_name. Within a query a table is often referenced with a string in the format of: `:.` or `..`.',
  },
)

export type GooglePrivacyDlpV2BigQueryTable = Static<typeof GooglePrivacyDlpV2BigQueryTableSchema>

export const GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema = Type.Object(
  { table: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema) },
  {
    ref: 'GooglePrivacyDlpV2TransformationDetailsStorageConfig',
    description: 'Config for storing transformation details.',
  },
)

export type GooglePrivacyDlpV2TransformationDetailsStorageConfig = Static<
  typeof GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema
>

export const GooglePrivacyDlpV2DeidentifySchema = Type.Object(
  {
    cloudStorageOutput: Type.Optional(
      Type.String({
        description:
          'Required. User settable Cloud Storage bucket and folders to store de-identified files. This field must be set for cloud storage deidentification. The output Cloud Storage bucket must be different from the input bucket. De-identified files will overwrite files in the output path. Form of: gs://bucket/folder/ or gs://bucket',
      }),
    ),
    fileTypesToTransform: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FILE_TYPE_UNSPECIFIED'),
          Type.Literal('BINARY_FILE'),
          Type.Literal('TEXT_FILE'),
          Type.Literal('IMAGE'),
          Type.Literal('WORD'),
          Type.Literal('PDF'),
          Type.Literal('AVRO'),
          Type.Literal('CSV'),
          Type.Literal('TSV'),
          Type.Literal('POWERPOINT'),
          Type.Literal('EXCEL'),
        ]),
        {
          description:
            "List of user-specified file type groups to transform. If specified, only the files with these filetypes will be transformed. If empty, all supported files will be transformed. Supported types may be automatically added over time. If a file type is set in this field that isn't supported by the Deidentify action then the job will fail and will not be successfully created/started. Currently the only filetypes supported are: IMAGES, TEXT_FILES, CSV, TSV.",
        },
      ),
    ),
    transformationConfig: Type.Optional(GooglePrivacyDlpV2TransformationConfigSchema),
    transformationDetailsStorageConfig: Type.Optional(
      GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema,
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Deidentify',
    description:
      'Create a de-identified copy of the requested table or files. A TransformationDetail will be created for each transformation. If any rows in BigQuery are skipped during de-identification (transformation errors or row size exceeds BigQuery insert API limits) they are placed in the failure output table. If the original row exceeds the BigQuery insert API limit it will be truncated when written to the failure output table. The failure output table can be set in the action.deidentify.output.big_query_output.deidentified_failure_output_table field, if no table is set, a table will be automatically created in the same project and dataset as the original table. Compatible with: Inspect',
  },
)

export type GooglePrivacyDlpV2Deidentify = Static<typeof GooglePrivacyDlpV2DeidentifySchema>

export const GooglePrivacyDlpV2JobNotificationEmailsSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2JobNotificationEmails',
    description:
      'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
  },
)

export type GooglePrivacyDlpV2JobNotificationEmails = Static<
  typeof GooglePrivacyDlpV2JobNotificationEmailsSchema
>

export const GooglePrivacyDlpV2PublishToPubSubSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.String({
        description:
          'Cloud Pub/Sub topic to send notifications to. The topic must have given publishing access rights to the DLP API service account executing the long running DlpJob sending the notifications. Format is projects/{project}/topics/{topic}.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2PublishToPubSub',
    description:
      "Publish a message into a given Pub/Sub topic when DlpJob has completed. The message contains a single field, `DlpJobName`, which is equal to the finished job's [`DlpJob.name`](https://cloud.google.com/dlp/docs/reference/rest/v2/projects.dlpJobs#DlpJob). Compatible with: Inspect, Risk",
  },
)

export type GooglePrivacyDlpV2PublishToPubSub = Static<
  typeof GooglePrivacyDlpV2PublishToPubSubSchema
>

export const GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2PublishFindingsToCloudDataCatalog',
    description:
      'Publish findings of a DlpJob to Data Catalog. In Data Catalog, tag templates are applied to the resource that Cloud DLP scanned. Data Catalog tag templates are stored in the same project and region where the BigQuery table exists. For Cloud DLP to create and apply the tag template, the Cloud DLP service agent must have the `roles/datacatalog.tagTemplateOwner` permission on the project. The tag template contains fields summarizing the results of the DlpJob. Any field values previously written by another DlpJob are deleted. InfoType naming patterns are strictly enforced when using this feature. Findings are persisted in Data Catalog storage and are governed by service-specific policies for Data Catalog. For more information, see [Service Specific Terms](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. This action is allowed only if all resources being scanned are BigQuery tables. Compatible with: Inspect',
  },
)

export type GooglePrivacyDlpV2PublishFindingsToCloudDataCatalog = Static<
  typeof GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema
>

export const GooglePrivacyDlpV2PublishSummaryToCsccSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2PublishSummaryToCscc',
    description:
      'Publish the result summary of a DlpJob to [Security Command Center](https://cloud.google.com/security-command-center). This action is available for only projects that belong to an organization. This action publishes the count of finding instances and their infoTypes. The summary of findings are persisted in Security Command Center and are governed by [service-specific policies for Security Command Center](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. Compatible with: Inspect',
  },
)

export type GooglePrivacyDlpV2PublishSummaryToCscc = Static<
  typeof GooglePrivacyDlpV2PublishSummaryToCsccSchema
>

export const GooglePrivacyDlpV2PublishToStackdriverSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2PublishToStackdriver',
    description:
      "Enable Stackdriver metric dlp.googleapis.com/finding_count. This will publish a metric to stack driver on each infotype requested and how many findings were found for it. CustomDetectors will be bucketed as 'Custom' under the Stackdriver label 'info_type'.",
  },
)

export type GooglePrivacyDlpV2PublishToStackdriver = Static<
  typeof GooglePrivacyDlpV2PublishToStackdriverSchema
>

export const GooglePrivacyDlpV2OutputStorageConfigSchema = Type.Object(
  {
    outputSchema: Type.Optional(
      Type.Union(
        [
          Type.Literal('OUTPUT_SCHEMA_UNSPECIFIED'),
          Type.Literal('BASIC_COLUMNS'),
          Type.Literal('GCS_COLUMNS'),
          Type.Literal('DATASTORE_COLUMNS'),
          Type.Literal('BIG_QUERY_COLUMNS'),
          Type.Literal('ALL_COLUMNS'),
        ],
        {
          description:
            'Schema used for writing the findings for Inspect jobs. This field is only used for Inspect and must be unspecified for Risk jobs. Columns are derived from the `Finding` object. If appending to an existing table, any columns from the predefined schema that are missing will be added. No columns in the existing table will be deleted. If unspecified, then all available columns will be used for a new table or an (existing) table with no schema, and no changes will be made to an existing table that has a schema. Only for use with external storage.',
        },
      ),
    ),
    table: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2OutputStorageConfig',
    description: 'Cloud repository for storing output.',
  },
)

export type GooglePrivacyDlpV2OutputStorageConfig = Static<
  typeof GooglePrivacyDlpV2OutputStorageConfigSchema
>

export const GooglePrivacyDlpV2SaveFindingsSchema = Type.Object(
  { outputConfig: Type.Optional(GooglePrivacyDlpV2OutputStorageConfigSchema) },
  {
    ref: 'GooglePrivacyDlpV2SaveFindings',
    description:
      'If set, the detailed findings will be persisted to the specified OutputStorageConfig. Only a single instance of this action can be specified. Compatible with: Inspect, Risk',
  },
)

export type GooglePrivacyDlpV2SaveFindings = Static<typeof GooglePrivacyDlpV2SaveFindingsSchema>

export const GooglePrivacyDlpV2ActionSchema = Type.Object(
  {
    deidentify: Type.Optional(GooglePrivacyDlpV2DeidentifySchema),
    jobNotificationEmails: Type.Optional(GooglePrivacyDlpV2JobNotificationEmailsSchema),
    pubSub: Type.Optional(GooglePrivacyDlpV2PublishToPubSubSchema),
    publishFindingsToCloudDataCatalog: Type.Optional(
      GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema,
    ),
    publishSummaryToCscc: Type.Optional(GooglePrivacyDlpV2PublishSummaryToCsccSchema),
    publishToStackdriver: Type.Optional(GooglePrivacyDlpV2PublishToStackdriverSchema),
    saveFindings: Type.Optional(GooglePrivacyDlpV2SaveFindingsSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2Action',
    description:
      'A task to execute on the completion of a job. See https://cloud.google.com/dlp/docs/concepts-actions to learn more.',
  },
)

export type GooglePrivacyDlpV2Action = Static<typeof GooglePrivacyDlpV2ActionSchema>

export const GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema = Type.Object(
  {
    transformationCount: Type.Optional(
      Type.String({ description: 'Number of successfully applied transformations.' }),
    ),
    transformationErrorCount: Type.Optional(
      Type.String({
        description: 'Number of errors encountered while trying to apply transformations.',
      }),
    ),
    transformedBytes: Type.Optional(
      Type.String({ description: 'Total size in bytes that were transformed in some way.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DeidentifyDataSourceStats',
    description: 'Summary of what was modified during a transformation.',
  },
)

export type GooglePrivacyDlpV2DeidentifyDataSourceStats = Static<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema
>

export const GooglePrivacyDlpV2AllInfoTypesSchema = Type.Object(
  {},
  { ref: 'GooglePrivacyDlpV2AllInfoTypes', description: 'Apply transformation to all findings.' },
)

export type GooglePrivacyDlpV2AllInfoTypes = Static<typeof GooglePrivacyDlpV2AllInfoTypesSchema>

export const GooglePrivacyDlpV2AllTextSchema = Type.Object(
  {},
  { ref: 'GooglePrivacyDlpV2AllText', description: 'Apply to all text.' },
)

export type GooglePrivacyDlpV2AllText = Static<typeof GooglePrivacyDlpV2AllTextSchema>

export const GooglePrivacyDlpV2ColorSchema = Type.Object(
  {
    blue: Type.Optional(
      Type.Number({
        description: 'The amount of blue in the color as a value in the interval [0, 1].',
      }),
    ),
    green: Type.Optional(
      Type.Number({
        description: 'The amount of green in the color as a value in the interval [0, 1].',
      }),
    ),
    red: Type.Optional(
      Type.Number({
        description: 'The amount of red in the color as a value in the interval [0, 1].',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2Color', description: 'Represents a color in the RGB color space.' },
)

export type GooglePrivacyDlpV2Color = Static<typeof GooglePrivacyDlpV2ColorSchema>

export const GooglePrivacyDlpV2InfoTypeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the information type. Either a name of your choosing when creating a CustomInfoType, or one of the names listed at https://cloud.google.com/dlp/docs/infotypes-reference when specifying a built-in type. When sending Cloud DLP results to Data Catalog, infoType names should conform to the pattern `[A-Za-z0-9$_-]{1,64}`.',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'Optional version name for this InfoType.' }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2InfoType', description: 'Type of information detected by the API.' },
)

export type GooglePrivacyDlpV2InfoType = Static<typeof GooglePrivacyDlpV2InfoTypeSchema>

export const GooglePrivacyDlpV2SelectedInfoTypesSchema = Type.Object(
  {
    infoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'Required. InfoTypes to apply the transformation to. Required. Provided InfoType must be unique within the ImageTransformations message.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2SelectedInfoTypes',
    description: 'Apply transformation to the selected info_types.',
  },
)

export type GooglePrivacyDlpV2SelectedInfoTypes = Static<
  typeof GooglePrivacyDlpV2SelectedInfoTypesSchema
>

export const GooglePrivacyDlpV2ImageTransformationSchema = Type.Object(
  {
    allInfoTypes: Type.Optional(GooglePrivacyDlpV2AllInfoTypesSchema),
    allText: Type.Optional(GooglePrivacyDlpV2AllTextSchema),
    redactionColor: Type.Optional(GooglePrivacyDlpV2ColorSchema),
    selectedInfoTypes: Type.Optional(GooglePrivacyDlpV2SelectedInfoTypesSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2ImageTransformation',
    description: 'Configuration for determining how redaction of images should occur.',
  },
)

export type GooglePrivacyDlpV2ImageTransformation = Static<
  typeof GooglePrivacyDlpV2ImageTransformationSchema
>

export const GooglePrivacyDlpV2ImageTransformationsSchema = Type.Object(
  { transforms: Type.Optional(Type.Array(GooglePrivacyDlpV2ImageTransformationSchema)) },
  {
    ref: 'GooglePrivacyDlpV2ImageTransformations',
    description: 'A type of transformation that is applied over images.',
  },
)

export type GooglePrivacyDlpV2ImageTransformations = Static<
  typeof GooglePrivacyDlpV2ImageTransformationsSchema
>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeTimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type GoogleTypeTimeOfDay = Static<typeof GoogleTypeTimeOfDaySchema>

export const GooglePrivacyDlpV2ValueSchema = Type.Object(
  {
    booleanValue: Type.Optional(Type.Boolean({ description: 'boolean' })),
    dateValue: Type.Optional(GoogleTypeDateSchema),
    dayOfWeekValue: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'day of week' },
      ),
    ),
    floatValue: Type.Optional(Type.Number({ description: 'float' })),
    integerValue: Type.Optional(Type.String({ description: 'integer' })),
    stringValue: Type.Optional(Type.String({ description: 'string' })),
    timeValue: Type.Optional(GoogleTypeTimeOfDaySchema),
    timestampValue: Type.Optional(Type.String({ description: 'timestamp' })),
  },
  {
    ref: 'GooglePrivacyDlpV2Value',
    description:
      "Set of primitive values supported by the system. Note that for the purposes of inspection or transformation, the number of bytes considered to comprise a 'Value' is based on its representation as a UTF-8 encoded string. For example, if 'integer_value' is set to 123456789, the number of bytes would be counted as 9, even though an int64 only holds up to 8 bytes of data.",
  },
)

export type GooglePrivacyDlpV2Value = Static<typeof GooglePrivacyDlpV2ValueSchema>

export const GooglePrivacyDlpV2BucketSchema = Type.Object(
  {
    max: Type.Optional(GooglePrivacyDlpV2ValueSchema),
    min: Type.Optional(GooglePrivacyDlpV2ValueSchema),
    replacementValue: Type.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2Bucket',
    description: 'Bucket is represented as a range, along with replacement values.',
  },
)

export type GooglePrivacyDlpV2Bucket = Static<typeof GooglePrivacyDlpV2BucketSchema>

export const GooglePrivacyDlpV2BucketingConfigSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Array(GooglePrivacyDlpV2BucketSchema, {
        description: 'Set of buckets. Ranges must be non-overlapping.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2BucketingConfig',
    description:
      'Generalization function that buckets values based on ranges. The ranges and replacement values are dynamically provided by the user for custom behavior, such as 1-30 -> LOW 31-65 -> MEDIUM 66-100 -> HIGH This can be used on data of type: number, long, string, timestamp. If the bound `Value` type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
  },
)

export type GooglePrivacyDlpV2BucketingConfig = Static<
  typeof GooglePrivacyDlpV2BucketingConfigSchema
>

export const GooglePrivacyDlpV2CharsToIgnoreSchema = Type.Object(
  {
    charactersToSkip: Type.Optional(
      Type.String({ description: 'Characters to not transform when masking.' }),
    ),
    commonCharactersToIgnore: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMON_CHARS_TO_IGNORE_UNSPECIFIED'),
          Type.Literal('NUMERIC'),
          Type.Literal('ALPHA_UPPER_CASE'),
          Type.Literal('ALPHA_LOWER_CASE'),
          Type.Literal('PUNCTUATION'),
          Type.Literal('WHITESPACE'),
        ],
        {
          description:
            'Common characters to not transform when masking. Useful to avoid removing punctuation.',
        },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CharsToIgnore',
    description:
      'Characters to skip when doing deidentification of a value. These will be left alone and skipped.',
  },
)

export type GooglePrivacyDlpV2CharsToIgnore = Static<typeof GooglePrivacyDlpV2CharsToIgnoreSchema>

export const GooglePrivacyDlpV2CharacterMaskConfigSchema = Type.Object(
  {
    charactersToIgnore: Type.Optional(
      Type.Array(GooglePrivacyDlpV2CharsToIgnoreSchema, {
        description:
          'When masking a string, items in this list will be skipped when replacing characters. For example, if the input string is `555-555-5555` and you instruct Cloud DLP to skip `-` and mask 5 characters with `*`, Cloud DLP returns `***-**5-5555`.',
      }),
    ),
    maskingCharacter: Type.Optional(
      Type.String({
        description:
          'Character to use to mask the sensitive values—for example, `*` for an alphabetic string such as a name, or `0` for a numeric string such as ZIP code or credit card number. This string must have a length of 1. If not supplied, this value defaults to `*` for strings, and `0` for digits.',
      }),
    ),
    numberToMask: Type.Optional(
      Type.Integer({
        description:
          'Number of characters to mask. If not set, all matching chars will be masked. Skipped characters do not count towards this tally. If `number_to_mask` is negative, this denotes inverse masking. Cloud DLP masks all but a number of characters. For example, suppose you have the following values: - `masking_character` is `*` - `number_to_mask` is `-4` - `reverse_order` is `false` - `CharsToIgnore` includes `-` - Input string is `1234-5678-9012-3456` The resulting de-identified string is `****-****-****-3456`. Cloud DLP masks all but the last four characters. If `reverse_order` is `true`, all but the first four characters are masked as `1234-****-****-****`.',
      }),
    ),
    reverseOrder: Type.Optional(
      Type.Boolean({
        description:
          'Mask characters in reverse order. For example, if `masking_character` is `0`, `number_to_mask` is `14`, and `reverse_order` is `false`, then the input string `1234-5678-9012-3456` is masked as `00000000000000-3456`. If `masking_character` is `*`, `number_to_mask` is `3`, and `reverse_order` is `true`, then the string `12345` is masked as `12***`.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CharacterMaskConfig',
    description:
      "Partially mask a string by replacing a given number of characters with a fixed character. Masking can start from the beginning or end of the string. This can be used on data of any type (numbers, longs, and so on) and when de-identifying structured data we'll attempt to preserve the original data's type. (This allows you to take a long like 123 and modify it to a string like **3.",
  },
)

export type GooglePrivacyDlpV2CharacterMaskConfig = Static<
  typeof GooglePrivacyDlpV2CharacterMaskConfigSchema
>

export const GooglePrivacyDlpV2FieldIdSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'Name describing the field.' })) },
  {
    ref: 'GooglePrivacyDlpV2FieldId',
    description: 'General identifier of a data field in a storage service.',
  },
)

export type GooglePrivacyDlpV2FieldId = Static<typeof GooglePrivacyDlpV2FieldIdSchema>

export const GooglePrivacyDlpV2KmsWrappedCryptoKeySchema = Type.Object(
  {
    cryptoKeyName: Type.Optional(
      Type.String({
        description: 'Required. The resource name of the KMS CryptoKey to use for unwrapping.',
      }),
    ),
    wrappedKey: Type.Optional(
      Type.String({ description: 'Required. The wrapped data crypto key.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KmsWrappedCryptoKey',
    description:
      'Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. Authorization requires the following IAM permissions when sending a request to perform a crypto transformation using a KMS-wrapped crypto key: dlp.kms.encrypt For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key). Note: When you use Cloud KMS for cryptographic operations, [charges apply](https://cloud.google.com/kms/pricing).',
  },
)

export type GooglePrivacyDlpV2KmsWrappedCryptoKey = Static<
  typeof GooglePrivacyDlpV2KmsWrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2TransientCryptoKeySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. Name of the key. This is an arbitrary string used to differentiate different keys. A unique key is generated per name: two separate `TransientCryptoKey` protos share the same generated key if their names are the same. When the data crypto key is generated, this name is not used in any way (repeating the api call will result in a different key being generated).',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TransientCryptoKey',
    description:
      'Use this to have a random data crypto key generated. It will be discarded after the request finishes.',
  },
)

export type GooglePrivacyDlpV2TransientCryptoKey = Static<
  typeof GooglePrivacyDlpV2TransientCryptoKeySchema
>

export const GooglePrivacyDlpV2UnwrappedCryptoKeySchema = Type.Object(
  { key: Type.Optional(Type.String({ description: 'Required. A 128/192/256 bit key.' })) },
  {
    ref: 'GooglePrivacyDlpV2UnwrappedCryptoKey',
    description:
      'Using raw keys is prone to security risks due to accidentally leaking the key. Choose another type of key if possible.',
  },
)

export type GooglePrivacyDlpV2UnwrappedCryptoKey = Static<
  typeof GooglePrivacyDlpV2UnwrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2CryptoKeySchema = Type.Object(
  {
    kmsWrapped: Type.Optional(GooglePrivacyDlpV2KmsWrappedCryptoKeySchema),
    transient: Type.Optional(GooglePrivacyDlpV2TransientCryptoKeySchema),
    unwrapped: Type.Optional(GooglePrivacyDlpV2UnwrappedCryptoKeySchema),
  },
  {
    ref: 'GooglePrivacyDlpV2CryptoKey',
    description:
      'This is a data encryption key (DEK) (as opposed to a key encryption key (KEK) stored by Cloud Key Management Service (Cloud KMS). When using Cloud KMS to wrap or unwrap a DEK, be sure to set an appropriate IAM policy on the KEK to ensure an attacker cannot unwrap the DEK.',
  },
)

export type GooglePrivacyDlpV2CryptoKey = Static<typeof GooglePrivacyDlpV2CryptoKeySchema>

export const GooglePrivacyDlpV2CryptoDeterministicConfigSchema = Type.Object(
  {
    context: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    cryptoKey: Type.Optional(GooglePrivacyDlpV2CryptoKeySchema),
    surrogateInfoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2CryptoDeterministicConfig',
    description:
      'Pseudonymization method that generates deterministic encryption for the given input. Outputs a base64 encoded representation of the encrypted output. Uses AES-SIV based on the RFC https://tools.ietf.org/html/rfc5297.',
  },
)

export type GooglePrivacyDlpV2CryptoDeterministicConfig = Static<
  typeof GooglePrivacyDlpV2CryptoDeterministicConfigSchema
>

export const GooglePrivacyDlpV2CryptoHashConfigSchema = Type.Object(
  { cryptoKey: Type.Optional(GooglePrivacyDlpV2CryptoKeySchema) },
  {
    ref: 'GooglePrivacyDlpV2CryptoHashConfig',
    description:
      'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. The key size must be either 32 or 64 bytes. Outputs a base64 encoded representation of the hashed output (for example, L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=). Currently, only string and integer values can be hashed. See https://cloud.google.com/dlp/docs/pseudonymization to learn more.',
  },
)

export type GooglePrivacyDlpV2CryptoHashConfig = Static<
  typeof GooglePrivacyDlpV2CryptoHashConfigSchema
>

export const GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema = Type.Object(
  {
    commonAlphabet: Type.Optional(
      Type.Union(
        [
          Type.Literal('FFX_COMMON_NATIVE_ALPHABET_UNSPECIFIED'),
          Type.Literal('NUMERIC'),
          Type.Literal('HEXADECIMAL'),
          Type.Literal('UPPER_CASE_ALPHA_NUMERIC'),
          Type.Literal('ALPHA_NUMERIC'),
        ],
        { description: 'Common alphabets.' },
      ),
    ),
    context: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    cryptoKey: Type.Optional(GooglePrivacyDlpV2CryptoKeySchema),
    customAlphabet: Type.Optional(
      Type.String({
        description:
          'This is supported by mapping these to the alphanumeric characters that the FFX mode natively supports. This happens before/after encryption/decryption. Each character listed must appear only once. Number of characters must be in the range [2, 95]. This must be encoded as ASCII. The order of characters does not matter. The full list of allowed characters is: 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ~`!@#$%^&*()_-+={[}]|\\:;"\'<,>.?/',
      }),
    ),
    radix: Type.Optional(
      Type.Integer({
        description: 'The native way to select the alphabet. Must be in the range [2, 95].',
      }),
    ),
    surrogateInfoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2CryptoReplaceFfxFpeConfig',
    description:
      'Replaces an identifier with a surrogate using Format Preserving Encryption (FPE) with the FFX mode of operation; however when used in the `ReidentifyContent` API method, it serves the opposite function by reversing the surrogate back into the original identifier. The identifier must be encoded as ASCII. For a given crypto key and context, the same identifier will be replaced with the same surrogate. Identifiers must be at least two characters long. In the case that the identifier is the empty string, it will be skipped. See https://cloud.google.com/dlp/docs/pseudonymization to learn more. Note: We recommend using CryptoDeterministicConfig for all use cases which do not require preserving the input alphabet space and size, plus warrant referential integrity.',
  },
)

export type GooglePrivacyDlpV2CryptoReplaceFfxFpeConfig = Static<
  typeof GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema
>

export const GooglePrivacyDlpV2DateShiftConfigSchema = Type.Object(
  {
    context: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    cryptoKey: Type.Optional(GooglePrivacyDlpV2CryptoKeySchema),
    lowerBoundDays: Type.Optional(
      Type.Integer({
        description:
          'Required. For example, -5 means shift date to at most 5 days back in the past.',
      }),
    ),
    upperBoundDays: Type.Optional(
      Type.Integer({
        description:
          'Required. Range of shift in days. Actual shift will be selected at random within this range (inclusive ends). Negative means shift to earlier in time. Must not be more than 365250 days (1000 years) each direction. For example, 3 means shift date to at most 3 days into the future.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DateShiftConfig',
    description:
      'Shifts dates by random number of days, with option to be consistent for the same context. See https://cloud.google.com/dlp/docs/concepts-date-shifting to learn more.',
  },
)

export type GooglePrivacyDlpV2DateShiftConfig = Static<
  typeof GooglePrivacyDlpV2DateShiftConfigSchema
>

export const GooglePrivacyDlpV2FixedSizeBucketingConfigSchema = Type.Object(
  {
    bucketSize: Type.Optional(
      Type.Number({
        description:
          'Required. Size of each bucket (except for minimum and maximum buckets). So if `lower_bound` = 10, `upper_bound` = 89, and `bucket_size` = 10, then the following buckets would be used: -10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-89, 89+. Precision up to 2 decimals works.',
      }),
    ),
    lowerBound: Type.Optional(GooglePrivacyDlpV2ValueSchema),
    upperBound: Type.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2FixedSizeBucketingConfig',
    description:
      'Buckets values based on fixed size ranges. The Bucketing transformation can provide all of this functionality, but requires more configuration. This message is provided as a convenience to the user for simple bucketing strategies. The transformed value will be a hyphenated string of {lower_bound}-{upper_bound}. For example, if lower_bound = 10 and upper_bound = 20, all values that are within this bucket will be replaced with "10-20". This can be used on data of type: double, long. If the bound Value type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
  },
)

export type GooglePrivacyDlpV2FixedSizeBucketingConfig = Static<
  typeof GooglePrivacyDlpV2FixedSizeBucketingConfigSchema
>

export const GooglePrivacyDlpV2RedactConfigSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2RedactConfig',
    description:
      "Redact a given value. For example, if used with an `InfoTypeTransformation` transforming PHONE_NUMBER, and input 'My phone number is 206-555-0123', the output would be 'My phone number is '.",
  },
)

export type GooglePrivacyDlpV2RedactConfig = Static<typeof GooglePrivacyDlpV2RedactConfigSchema>

export const GooglePrivacyDlpV2ReplaceValueConfigSchema = Type.Object(
  { newValue: Type.Optional(GooglePrivacyDlpV2ValueSchema) },
  {
    ref: 'GooglePrivacyDlpV2ReplaceValueConfig',
    description: 'Replace each input value with a given `Value`.',
  },
)

export type GooglePrivacyDlpV2ReplaceValueConfig = Static<
  typeof GooglePrivacyDlpV2ReplaceValueConfigSchema
>

export const GooglePrivacyDlpV2WordListSchema = Type.Object(
  {
    words: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Words or phrases defining the dictionary. The dictionary must contain at least one phrase and every phrase must contain at least 2 characters that are letters or digits. [required]',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2WordList',
    description: 'Message defining a list of words or phrases to search for in the data.',
  },
)

export type GooglePrivacyDlpV2WordList = Static<typeof GooglePrivacyDlpV2WordListSchema>

export const GooglePrivacyDlpV2ReplaceDictionaryConfigSchema = Type.Object(
  { wordList: Type.Optional(GooglePrivacyDlpV2WordListSchema) },
  {
    ref: 'GooglePrivacyDlpV2ReplaceDictionaryConfig',
    description: 'Replace each input value with a value randomly selected from the dictionary.',
  },
)

export type GooglePrivacyDlpV2ReplaceDictionaryConfig = Static<
  typeof GooglePrivacyDlpV2ReplaceDictionaryConfigSchema
>

export const GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2ReplaceWithInfoTypeConfig',
    description: 'Replace each matching finding with the name of the info_type.',
  },
)

export type GooglePrivacyDlpV2ReplaceWithInfoTypeConfig = Static<
  typeof GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2TimePartConfigSchema = Type.Object(
  {
    partToExtract: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_PART_UNSPECIFIED'),
          Type.Literal('YEAR'),
          Type.Literal('MONTH'),
          Type.Literal('DAY_OF_MONTH'),
          Type.Literal('DAY_OF_WEEK'),
          Type.Literal('WEEK_OF_YEAR'),
          Type.Literal('HOUR_OF_DAY'),
        ],
        { description: 'The part of the time to keep.' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TimePartConfig',
    description:
      'For use with `Date`, `Timestamp`, and `TimeOfDay`, extract or preserve a portion of the value.',
  },
)

export type GooglePrivacyDlpV2TimePartConfig = Static<typeof GooglePrivacyDlpV2TimePartConfigSchema>

export const GooglePrivacyDlpV2PrimitiveTransformationSchema = Type.Object(
  {
    bucketingConfig: Type.Optional(GooglePrivacyDlpV2BucketingConfigSchema),
    characterMaskConfig: Type.Optional(GooglePrivacyDlpV2CharacterMaskConfigSchema),
    cryptoDeterministicConfig: Type.Optional(GooglePrivacyDlpV2CryptoDeterministicConfigSchema),
    cryptoHashConfig: Type.Optional(GooglePrivacyDlpV2CryptoHashConfigSchema),
    cryptoReplaceFfxFpeConfig: Type.Optional(GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema),
    dateShiftConfig: Type.Optional(GooglePrivacyDlpV2DateShiftConfigSchema),
    fixedSizeBucketingConfig: Type.Optional(GooglePrivacyDlpV2FixedSizeBucketingConfigSchema),
    redactConfig: Type.Optional(GooglePrivacyDlpV2RedactConfigSchema),
    replaceConfig: Type.Optional(GooglePrivacyDlpV2ReplaceValueConfigSchema),
    replaceDictionaryConfig: Type.Optional(GooglePrivacyDlpV2ReplaceDictionaryConfigSchema),
    replaceWithInfoTypeConfig: Type.Optional(GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema),
    timePartConfig: Type.Optional(GooglePrivacyDlpV2TimePartConfigSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2PrimitiveTransformation',
    description: 'A rule for transforming a value.',
  },
)

export type GooglePrivacyDlpV2PrimitiveTransformation = Static<
  typeof GooglePrivacyDlpV2PrimitiveTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationSchema = Type.Object(
  {
    infoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'InfoTypes to apply the transformation to. An empty list will cause this transformation to apply to all findings that correspond to infoTypes that were requested in `InspectConfig`.',
      }),
    ),
    primitiveTransformation: Type.Optional(GooglePrivacyDlpV2PrimitiveTransformationSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2InfoTypeTransformation',
    description: 'A transformation to apply to text that is identified as a specific info_type.',
  },
)

export type GooglePrivacyDlpV2InfoTypeTransformation = Static<
  typeof GooglePrivacyDlpV2InfoTypeTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationsSchema = Type.Object(
  {
    transformations: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeTransformationSchema, {
        description:
          'Required. Transformation for each infoType. Cannot specify more than one for a given infoType.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InfoTypeTransformations',
    description:
      'A type of transformation that will scan unstructured text and apply various `PrimitiveTransformation`s to each finding, where the transformation is applied to only values that were identified as a specific info_type.',
  },
)

export type GooglePrivacyDlpV2InfoTypeTransformations = Static<
  typeof GooglePrivacyDlpV2InfoTypeTransformationsSchema
>

export const GooglePrivacyDlpV2ConditionSchema = Type.Object(
  {
    field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    operator: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIONAL_OPERATOR_UNSPECIFIED'),
          Type.Literal('EQUAL_TO'),
          Type.Literal('NOT_EQUAL_TO'),
          Type.Literal('GREATER_THAN'),
          Type.Literal('LESS_THAN'),
          Type.Literal('GREATER_THAN_OR_EQUALS'),
          Type.Literal('LESS_THAN_OR_EQUALS'),
          Type.Literal('EXISTS'),
        ],
        { description: 'Required. Operator used to compare the field or infoType to the value.' },
      ),
    ),
    value: Type.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2Condition',
    description:
      "The field type of `value` and `field` do not need to match to be considered equal, but not all comparisons are possible. EQUAL_TO and NOT_EQUAL_TO attempt to compare even with incompatible types, but all other comparisons are invalid with incompatible types. A `value` of type: - `string` can be compared against all other types - `boolean` can only be compared against other booleans - `integer` can be compared against doubles or a string if the string value can be parsed as an integer. - `double` can be compared against integers or a string if the string can be parsed as a double. - `Timestamp` can be compared against strings in RFC 3339 date string format. - `TimeOfDay` can be compared against timestamps and strings in the format of 'HH:mm:ss'. If we fail to compare do to type mismatch, a warning will be given and the condition will evaluate to false.",
  },
)

export type GooglePrivacyDlpV2Condition = Static<typeof GooglePrivacyDlpV2ConditionSchema>

export const GooglePrivacyDlpV2ConditionsSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ConditionSchema, { description: 'A collection of conditions.' }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2Conditions', description: 'A collection of conditions.' },
)

export type GooglePrivacyDlpV2Conditions = Static<typeof GooglePrivacyDlpV2ConditionsSchema>

export const GooglePrivacyDlpV2ExpressionsSchema = Type.Object(
  {
    conditions: Type.Optional(GooglePrivacyDlpV2ConditionsSchema),
    logicalOperator: Type.Optional(
      Type.Union([Type.Literal('LOGICAL_OPERATOR_UNSPECIFIED'), Type.Literal('AND')], {
        description:
          'The operator to apply to the result of conditions. Default and currently only supported value is `AND`.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Expressions',
    description: 'An expression, consisting of an operator and conditions.',
  },
)

export type GooglePrivacyDlpV2Expressions = Static<typeof GooglePrivacyDlpV2ExpressionsSchema>

export const GooglePrivacyDlpV2RecordConditionSchema = Type.Object(
  { expressions: Type.Optional(GooglePrivacyDlpV2ExpressionsSchema) },
  {
    ref: 'GooglePrivacyDlpV2RecordCondition',
    description:
      'A condition for determining whether a transformation should be applied to a field.',
  },
)

export type GooglePrivacyDlpV2RecordCondition = Static<
  typeof GooglePrivacyDlpV2RecordConditionSchema
>

export const GooglePrivacyDlpV2FieldTransformationSchema = Type.Object(
  {
    condition: Type.Optional(GooglePrivacyDlpV2RecordConditionSchema),
    fields: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Required. Input field(s) to apply the transformation to. When you have columns that reference their position within a list, omit the index from the FieldId. FieldId name matching ignores the index. For example, instead of "contact.nums[0].type", use "contact.nums.type".',
      }),
    ),
    infoTypeTransformations: Type.Optional(GooglePrivacyDlpV2InfoTypeTransformationsSchema),
    primitiveTransformation: Type.Optional(GooglePrivacyDlpV2PrimitiveTransformationSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2FieldTransformation',
    description: 'The transformation to apply to the field.',
  },
)

export type GooglePrivacyDlpV2FieldTransformation = Static<
  typeof GooglePrivacyDlpV2FieldTransformationSchema
>

export const GooglePrivacyDlpV2RecordSuppressionSchema = Type.Object(
  { condition: Type.Optional(GooglePrivacyDlpV2RecordConditionSchema) },
  {
    ref: 'GooglePrivacyDlpV2RecordSuppression',
    description: 'Configuration to suppress records whose suppression conditions evaluate to true.',
  },
)

export type GooglePrivacyDlpV2RecordSuppression = Static<
  typeof GooglePrivacyDlpV2RecordSuppressionSchema
>

export const GooglePrivacyDlpV2RecordTransformationsSchema = Type.Object(
  {
    fieldTransformations: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldTransformationSchema, {
        description: 'Transform the record by applying various field transformations.',
      }),
    ),
    recordSuppressions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2RecordSuppressionSchema, {
        description:
          'Configuration defining which records get suppressed entirely. Records that match any suppression rule are omitted from the output.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2RecordTransformations',
    description: 'A type of transformation that is applied over structured data such as a table.',
  },
)

export type GooglePrivacyDlpV2RecordTransformations = Static<
  typeof GooglePrivacyDlpV2RecordTransformationsSchema
>

export const GooglePrivacyDlpV2LeaveUntransformedSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2LeaveUntransformed',
    description:
      'Skips the data without modifying it if the requested transformation would cause an error. For example, if a `DateShift` transformation were applied an an IP address, this mode would leave the IP address unchanged in the response.',
  },
)

export type GooglePrivacyDlpV2LeaveUntransformed = Static<
  typeof GooglePrivacyDlpV2LeaveUntransformedSchema
>

export const GooglePrivacyDlpV2ThrowErrorSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2ThrowError',
    description: 'Throw an error and fail the request when a transformation error occurs.',
  },
)

export type GooglePrivacyDlpV2ThrowError = Static<typeof GooglePrivacyDlpV2ThrowErrorSchema>

export const GooglePrivacyDlpV2TransformationErrorHandlingSchema = Type.Object(
  {
    leaveUntransformed: Type.Optional(GooglePrivacyDlpV2LeaveUntransformedSchema),
    throwError: Type.Optional(GooglePrivacyDlpV2ThrowErrorSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2TransformationErrorHandling',
    description:
      'How to handle transformation errors during de-identification. A transformation error occurs when the requested transformation is incompatible with the data. For example, trying to de-identify an IP address using a `DateShift` transformation would result in a transformation error, since date info cannot be extracted from an IP address. Information about any incompatible transformations, and how they were handled, is returned in the response as part of the `TransformationOverviews`.',
  },
)

export type GooglePrivacyDlpV2TransformationErrorHandling = Static<
  typeof GooglePrivacyDlpV2TransformationErrorHandlingSchema
>

export const GooglePrivacyDlpV2DeidentifyConfigSchema = Type.Object(
  {
    imageTransformations: Type.Optional(GooglePrivacyDlpV2ImageTransformationsSchema),
    infoTypeTransformations: Type.Optional(GooglePrivacyDlpV2InfoTypeTransformationsSchema),
    recordTransformations: Type.Optional(GooglePrivacyDlpV2RecordTransformationsSchema),
    transformationErrorHandling: Type.Optional(GooglePrivacyDlpV2TransformationErrorHandlingSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DeidentifyConfig',
    description: 'The configuration that controls how the data will change.',
  },
)

export type GooglePrivacyDlpV2DeidentifyConfig = Static<
  typeof GooglePrivacyDlpV2DeidentifyConfigSchema
>

export const GooglePrivacyDlpV2DeidentifyTemplateSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
    deidentifyConfig: Type.Optional(GooglePrivacyDlpV2DeidentifyConfigSchema),
    description: Type.Optional(Type.String({ description: 'Short description (max 256 chars).' })),
    displayName: Type.Optional(Type.String({ description: 'Display name (max 256 chars).' })),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DeidentifyTemplate',
    description:
      'DeidentifyTemplates contains instructions on how to de-identify content. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
  },
)

export type GooglePrivacyDlpV2DeidentifyTemplate = Static<
  typeof GooglePrivacyDlpV2DeidentifyTemplateSchema
>

export const GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema = Type.Object(
  {
    snapshotDeidentifyTemplate: Type.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    snapshotImageRedactTemplate: Type.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    snapshotStructuredDeidentifyTemplate: Type.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
  },
  { ref: 'GooglePrivacyDlpV2RequestedDeidentifyOptions', description: 'De-id options.' },
)

export type GooglePrivacyDlpV2RequestedDeidentifyOptions = Static<
  typeof GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema
>

export const GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema = Type.Object(
  {
    deidentifyStats: Type.Optional(GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema),
    requestedOptions: Type.Optional(GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DeidentifyDataSourceDetails',
    description: 'The results of a Deidentify action from an Inspect job.',
  },
)

export type GooglePrivacyDlpV2DeidentifyDataSourceDetails = Static<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2ActionDetailsSchema = Type.Object(
  { deidentifyDetails: Type.Optional(GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema) },
  { ref: 'GooglePrivacyDlpV2ActionDetails', description: 'The results of an Action.' },
)

export type GooglePrivacyDlpV2ActionDetails = Static<typeof GooglePrivacyDlpV2ActionDetailsSchema>

export const GooglePrivacyDlpV2ActivateJobTriggerRequestSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2ActivateJobTriggerRequest',
    description: 'Request message for ActivateJobTrigger.',
  },
)

export type GooglePrivacyDlpV2ActivateJobTriggerRequest = Static<
  typeof GooglePrivacyDlpV2ActivateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2ValueFrequencySchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({ description: 'How many times the value is contained in the field.' }),
    ),
    value: Type.Optional(GooglePrivacyDlpV2ValueSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2ValueFrequency',
    description: 'A value of a field, including its frequency.',
  },
)

export type GooglePrivacyDlpV2ValueFrequency = Static<typeof GooglePrivacyDlpV2ValueFrequencySchema>

export const GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema = Type.Object(
  {
    bucketSize: Type.Optional(
      Type.String({ description: 'Total number of values in this bucket.' }),
    ),
    bucketValueCount: Type.Optional(
      Type.String({ description: 'Total number of distinct values in this bucket.' }),
    ),
    bucketValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueFrequencySchema, {
        description:
          'Sample of value frequencies in this bucket. The total number of values returned per bucket is capped at 20.',
      }),
    ),
    valueFrequencyLowerBound: Type.Optional(
      Type.String({
        description: 'Lower bound on the value frequency of the values in this bucket.',
      }),
    ),
    valueFrequencyUpperBound: Type.Optional(
      Type.String({
        description: 'Upper bound on the value frequency of the values in this bucket.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CategoricalStatsHistogramBucket',
    description: 'Histogram of value frequencies in the column.',
  },
)

export type GooglePrivacyDlpV2CategoricalStatsHistogramBucket = Static<
  typeof GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema
>

export const GooglePrivacyDlpV2CategoricalStatsResultSchema = Type.Object(
  {
    valueFrequencyHistogramBuckets: Type.Optional(
      Type.Array(GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema, {
        description: 'Histogram of value frequencies in the column.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CategoricalStatsResult',
    description: 'Result of the categorical stats computation.',
  },
)

export type GooglePrivacyDlpV2CategoricalStatsResult = Static<
  typeof GooglePrivacyDlpV2CategoricalStatsResultSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema = Type.Object(
  {
    estimatedProbability: Type.Optional(
      Type.Number({
        description:
          'The estimated probability that a given individual sharing these quasi-identifier values is in the dataset. This value, typically called δ, is the ratio between the number of records in the dataset with these quasi-identifier values, and the total number of individuals (inside *and* outside the dataset) with these quasi-identifier values. For example, if there are 15 individuals in the dataset who share the same quasi-identifier values, and an estimated 100 people in the entire population with these values, then δ is 0.15.',
      }),
    ),
    quasiIdsValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueSchema, { description: 'The quasi-identifier values.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValues',
    description: 'A tuple of values for the quasi-identifier columns.',
  },
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValues = Static<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema = Type.Object(
  {
    bucketSize: Type.Optional(
      Type.String({ description: 'Number of records within these probability bounds.' }),
    ),
    bucketValueCount: Type.Optional(
      Type.String({
        description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
      }),
    ),
    bucketValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema, {
        description:
          'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    maxProbability: Type.Optional(
      Type.Number({ description: 'Always greater than or equal to min_probability.' }),
    ),
    minProbability: Type.Optional(Type.Number({ description: 'Between 0 and 1.' })),
  },
  {
    ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucket',
    description:
      'A DeltaPresenceEstimationHistogramBucket message with the following values: min_probability: 0.1 max_probability: 0.2 frequency: 42 means that there are 42 records for which δ is in [0.1, 0.2). An important particular case is when min_probability = max_probability = 1: then, every individual who shares this quasi-identifier combination is in the dataset.',
  },
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucket = Static<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema = Type.Object(
  {
    deltaPresenceEstimationHistogram: Type.Optional(
      Type.Array(GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema, {
        description:
          "The intervals [min_probability, max_probability) do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_probability: 0, max_probability: 0.1, frequency: 17} {min_probability: 0.2, max_probability: 0.3, frequency: 42} {min_probability: 0.3, max_probability: 0.4, frequency: 99} mean that there are no record with an estimated probability in [0.1, 0.2) nor larger or equal to 0.4.",
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationResult',
    description:
      'Result of the δ-presence computation. Note that these results are an estimation, not exact values.',
  },
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationResult = Static<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema
>

export const GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema = Type.Object(
  {
    equivalenceClassSize: Type.Optional(
      Type.String({
        description:
          'Size of the equivalence class, for example number of rows with the above set of values.',
      }),
    ),
    quasiIdsValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueSchema, {
        description:
          'Set of values defining the equivalence class. One value per quasi-identifier column in the original KAnonymity metric message. The order is always the same as the original request.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KAnonymityEquivalenceClass',
    description: "The set of columns' values that share the same ldiversity value",
  },
)

export type GooglePrivacyDlpV2KAnonymityEquivalenceClass = Static<
  typeof GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2KAnonymityHistogramBucketSchema = Type.Object(
  {
    bucketSize: Type.Optional(
      Type.String({ description: 'Total number of equivalence classes in this bucket.' }),
    ),
    bucketValueCount: Type.Optional(
      Type.String({ description: 'Total number of distinct equivalence classes in this bucket.' }),
    ),
    bucketValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema, {
        description:
          'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    equivalenceClassSizeLowerBound: Type.Optional(
      Type.String({
        description: 'Lower bound on the size of the equivalence classes in this bucket.',
      }),
    ),
    equivalenceClassSizeUpperBound: Type.Optional(
      Type.String({
        description: 'Upper bound on the size of the equivalence classes in this bucket.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KAnonymityHistogramBucket',
    description: 'Histogram of k-anonymity equivalence classes.',
  },
)

export type GooglePrivacyDlpV2KAnonymityHistogramBucket = Static<
  typeof GooglePrivacyDlpV2KAnonymityHistogramBucketSchema
>

export const GooglePrivacyDlpV2KAnonymityResultSchema = Type.Object(
  {
    equivalenceClassHistogramBuckets: Type.Optional(
      Type.Array(GooglePrivacyDlpV2KAnonymityHistogramBucketSchema, {
        description: 'Histogram of k-anonymity equivalence classes.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KAnonymityResult',
    description: 'Result of the k-anonymity computation.',
  },
)

export type GooglePrivacyDlpV2KAnonymityResult = Static<
  typeof GooglePrivacyDlpV2KAnonymityResultSchema
>

export const GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema = Type.Object(
  {
    estimatedAnonymity: Type.Optional(
      Type.String({ description: 'The estimated anonymity for these quasi-identifier values.' }),
    ),
    quasiIdsValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueSchema, { description: 'The quasi-identifier values.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KMapEstimationQuasiIdValues',
    description: 'A tuple of values for the quasi-identifier columns.',
  },
)

export type GooglePrivacyDlpV2KMapEstimationQuasiIdValues = Static<
  typeof GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema = Type.Object(
  {
    bucketSize: Type.Optional(
      Type.String({ description: 'Number of records within these anonymity bounds.' }),
    ),
    bucketValueCount: Type.Optional(
      Type.String({
        description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
      }),
    ),
    bucketValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema, {
        description:
          'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    maxAnonymity: Type.Optional(
      Type.String({ description: 'Always greater than or equal to min_anonymity.' }),
    ),
    minAnonymity: Type.Optional(Type.String({ description: 'Always positive.' })),
  },
  {
    ref: 'GooglePrivacyDlpV2KMapEstimationHistogramBucket',
    description:
      'A KMapEstimationHistogramBucket message with the following values: min_anonymity: 3 max_anonymity: 5 frequency: 42 means that there are 42 records whose quasi-identifier values correspond to 3, 4 or 5 people in the overlying population. An important particular case is when min_anonymity = max_anonymity = 1: the frequency field then corresponds to the number of uniquely identifiable records.',
  },
)

export type GooglePrivacyDlpV2KMapEstimationHistogramBucket = Static<
  typeof GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2KMapEstimationResultSchema = Type.Object(
  {
    kMapEstimationHistogram: Type.Optional(
      Type.Array(GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema, {
        description:
          "The intervals [min_anonymity, max_anonymity] do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_anonymity: 1, max_anonymity: 1, frequency: 17} {min_anonymity: 2, max_anonymity: 3, frequency: 42} {min_anonymity: 5, max_anonymity: 10, frequency: 99} mean that there are no record with an estimated anonymity of 4, 5, or larger than 10.",
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KMapEstimationResult',
    description:
      'Result of the reidentifiability analysis. Note that these results are an estimation, not exact values.',
  },
)

export type GooglePrivacyDlpV2KMapEstimationResult = Static<
  typeof GooglePrivacyDlpV2KMapEstimationResultSchema
>

export const GooglePrivacyDlpV2LDiversityEquivalenceClassSchema = Type.Object(
  {
    equivalenceClassSize: Type.Optional(
      Type.String({ description: 'Size of the k-anonymity equivalence class.' }),
    ),
    numDistinctSensitiveValues: Type.Optional(
      Type.String({
        description: 'Number of distinct sensitive values in this equivalence class.',
      }),
    ),
    quasiIdsValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueSchema, {
        description:
          'Quasi-identifier values defining the k-anonymity equivalence class. The order is always the same as the original request.',
      }),
    ),
    topSensitiveValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueFrequencySchema, {
        description: 'Estimated frequencies of top sensitive values.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2LDiversityEquivalenceClass',
    description: "The set of columns' values that share the same ldiversity value.",
  },
)

export type GooglePrivacyDlpV2LDiversityEquivalenceClass = Static<
  typeof GooglePrivacyDlpV2LDiversityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2LDiversityHistogramBucketSchema = Type.Object(
  {
    bucketSize: Type.Optional(
      Type.String({ description: 'Total number of equivalence classes in this bucket.' }),
    ),
    bucketValueCount: Type.Optional(
      Type.String({ description: 'Total number of distinct equivalence classes in this bucket.' }),
    ),
    bucketValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2LDiversityEquivalenceClassSchema, {
        description:
          'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
      }),
    ),
    sensitiveValueFrequencyLowerBound: Type.Optional(
      Type.String({
        description:
          'Lower bound on the sensitive value frequencies of the equivalence classes in this bucket.',
      }),
    ),
    sensitiveValueFrequencyUpperBound: Type.Optional(
      Type.String({
        description:
          'Upper bound on the sensitive value frequencies of the equivalence classes in this bucket.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2LDiversityHistogramBucket',
    description: 'Histogram of l-diversity equivalence class sensitive value frequencies.',
  },
)

export type GooglePrivacyDlpV2LDiversityHistogramBucket = Static<
  typeof GooglePrivacyDlpV2LDiversityHistogramBucketSchema
>

export const GooglePrivacyDlpV2LDiversityResultSchema = Type.Object(
  {
    sensitiveValueFrequencyHistogramBuckets: Type.Optional(
      Type.Array(GooglePrivacyDlpV2LDiversityHistogramBucketSchema, {
        description: 'Histogram of l-diversity equivalence class sensitive value frequencies.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2LDiversityResult',
    description: 'Result of the l-diversity computation.',
  },
)

export type GooglePrivacyDlpV2LDiversityResult = Static<
  typeof GooglePrivacyDlpV2LDiversityResultSchema
>

export const GooglePrivacyDlpV2NumericalStatsResultSchema = Type.Object(
  {
    maxValue: Type.Optional(GooglePrivacyDlpV2ValueSchema),
    minValue: Type.Optional(GooglePrivacyDlpV2ValueSchema),
    quantileValues: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueSchema, {
        description:
          'List of 99 values that partition the set of field values into 100 equal sized buckets.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2NumericalStatsResult',
    description: 'Result of the numerical stats computation.',
  },
)

export type GooglePrivacyDlpV2NumericalStatsResult = Static<
  typeof GooglePrivacyDlpV2NumericalStatsResultSchema
>

export const GooglePrivacyDlpV2CategoricalStatsConfigSchema = Type.Object(
  { field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema) },
  {
    ref: 'GooglePrivacyDlpV2CategoricalStatsConfig',
    description:
      'Compute numerical stats over an individual column, including number of distinct values and value count distribution.',
  },
)

export type GooglePrivacyDlpV2CategoricalStatsConfig = Static<
  typeof GooglePrivacyDlpV2CategoricalStatsConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdentifierFieldSchema = Type.Object(
  {
    customTag: Type.Optional(
      Type.String({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      }),
    ),
    field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2QuasiIdentifierField',
    description:
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
  },
)

export type GooglePrivacyDlpV2QuasiIdentifierField = Static<
  typeof GooglePrivacyDlpV2QuasiIdentifierFieldSchema
>

export const GooglePrivacyDlpV2StatisticalTableSchema = Type.Object(
  {
    quasiIds: Type.Optional(
      Type.Array(GooglePrivacyDlpV2QuasiIdentifierFieldSchema, {
        description: 'Required. Quasi-identifier columns.',
      }),
    ),
    relativeFrequency: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    table: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2StatisticalTable',
    description:
      'An auxiliary table containing statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
  },
)

export type GooglePrivacyDlpV2StatisticalTable = Static<
  typeof GooglePrivacyDlpV2StatisticalTableSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const GooglePrivacyDlpV2QuasiIdSchema = Type.Object(
  {
    customTag: Type.Optional(
      Type.String({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      }),
    ),
    field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    inferred: Type.Optional(GoogleProtobufEmptySchema),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  { ref: 'GooglePrivacyDlpV2QuasiId', description: 'A column with a semantic tag attached.' },
)

export type GooglePrivacyDlpV2QuasiId = Static<typeof GooglePrivacyDlpV2QuasiIdSchema>

export const GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema = Type.Object(
  {
    auxiliaryTables: Type.Optional(
      Type.Array(GooglePrivacyDlpV2StatisticalTableSchema, {
        description:
          'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers field must appear in exactly one field of one auxiliary table.',
      }),
    ),
    quasiIds: Type.Optional(
      Type.Array(GooglePrivacyDlpV2QuasiIdSchema, {
        description:
          'Required. Fields considered to be quasi-identifiers. No two fields can have the same tag.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationConfig',
    description:
      'δ-presence metric, used to estimate how likely it is for an attacker to figure out that one given individual appears in a de-identified dataset. Similarly to the k-map metric, we cannot compute δ-presence exactly without knowing the attack dataset, so we use a statistical model instead.',
  },
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationConfig = Static<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema
>

export const GooglePrivacyDlpV2EntityIdSchema = Type.Object(
  { field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema) },
  {
    ref: 'GooglePrivacyDlpV2EntityId',
    description:
      'An entity in a dataset is a field or set of fields that correspond to a single person. For example, in medical records the `EntityId` might be a patient identifier, or for financial records it might be an account identifier. This message is used when generalizations or analysis must take into account that multiple rows correspond to the same entity.',
  },
)

export type GooglePrivacyDlpV2EntityId = Static<typeof GooglePrivacyDlpV2EntityIdSchema>

export const GooglePrivacyDlpV2KAnonymityConfigSchema = Type.Object(
  {
    entityId: Type.Optional(GooglePrivacyDlpV2EntityIdSchema),
    quasiIds: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Set of fields to compute k-anonymity over. When multiple fields are specified, they are considered a single composite key. Structs and repeated data types are not supported; however, nested fields are supported so long as they are not structs themselves or nested within a repeated field.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KAnonymityConfig',
    description: 'k-anonymity metric, used for analysis of reidentification risk.',
  },
)

export type GooglePrivacyDlpV2KAnonymityConfig = Static<
  typeof GooglePrivacyDlpV2KAnonymityConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdFieldSchema = Type.Object(
  {
    customTag: Type.Optional(Type.String({ description: 'A auxiliary field.' })),
    field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2QuasiIdField',
    description:
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
  },
)

export type GooglePrivacyDlpV2QuasiIdField = Static<typeof GooglePrivacyDlpV2QuasiIdFieldSchema>

export const GooglePrivacyDlpV2AuxiliaryTableSchema = Type.Object(
  {
    quasiIds: Type.Optional(
      Type.Array(GooglePrivacyDlpV2QuasiIdFieldSchema, {
        description: 'Required. Quasi-identifier columns.',
      }),
    ),
    relativeFrequency: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    table: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2AuxiliaryTable',
    description:
      'An auxiliary table contains statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
  },
)

export type GooglePrivacyDlpV2AuxiliaryTable = Static<typeof GooglePrivacyDlpV2AuxiliaryTableSchema>

export const GooglePrivacyDlpV2TaggedFieldSchema = Type.Object(
  {
    customTag: Type.Optional(
      Type.String({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      }),
    ),
    field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    inferred: Type.Optional(GoogleProtobufEmptySchema),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  { ref: 'GooglePrivacyDlpV2TaggedField', description: 'A column with a semantic tag attached.' },
)

export type GooglePrivacyDlpV2TaggedField = Static<typeof GooglePrivacyDlpV2TaggedFieldSchema>

export const GooglePrivacyDlpV2KMapEstimationConfigSchema = Type.Object(
  {
    auxiliaryTables: Type.Optional(
      Type.Array(GooglePrivacyDlpV2AuxiliaryTableSchema, {
        description:
          'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers column must appear in exactly one column of one auxiliary table.',
      }),
    ),
    quasiIds: Type.Optional(
      Type.Array(GooglePrivacyDlpV2TaggedFieldSchema, {
        description:
          'Required. Fields considered to be quasi-identifiers. No two columns can have the same tag.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2KMapEstimationConfig',
    description:
      'Reidentifiability metric. This corresponds to a risk model similar to what is called "journalist risk" in the literature, except the attack dataset is statistically modeled instead of being perfectly known. This can be done using publicly available data (like the US Census), or using a custom statistical model (indicated as one or several BigQuery tables), or by extrapolating from the distribution of values in the input dataset.',
  },
)

export type GooglePrivacyDlpV2KMapEstimationConfig = Static<
  typeof GooglePrivacyDlpV2KMapEstimationConfigSchema
>

export const GooglePrivacyDlpV2LDiversityConfigSchema = Type.Object(
  {
    quasiIds: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Set of quasi-identifiers indicating how equivalence classes are defined for the l-diversity computation. When multiple fields are specified, they are considered a single composite key.',
      }),
    ),
    sensitiveAttribute: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2LDiversityConfig',
    description: 'l-diversity metric, used for analysis of reidentification risk.',
  },
)

export type GooglePrivacyDlpV2LDiversityConfig = Static<
  typeof GooglePrivacyDlpV2LDiversityConfigSchema
>

export const GooglePrivacyDlpV2NumericalStatsConfigSchema = Type.Object(
  { field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema) },
  {
    ref: 'GooglePrivacyDlpV2NumericalStatsConfig',
    description:
      'Compute numerical stats over an individual column, including min, max, and quantiles.',
  },
)

export type GooglePrivacyDlpV2NumericalStatsConfig = Static<
  typeof GooglePrivacyDlpV2NumericalStatsConfigSchema
>

export const GooglePrivacyDlpV2PrivacyMetricSchema = Type.Object(
  {
    categoricalStatsConfig: Type.Optional(GooglePrivacyDlpV2CategoricalStatsConfigSchema),
    deltaPresenceEstimationConfig: Type.Optional(
      GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema,
    ),
    kAnonymityConfig: Type.Optional(GooglePrivacyDlpV2KAnonymityConfigSchema),
    kMapEstimationConfig: Type.Optional(GooglePrivacyDlpV2KMapEstimationConfigSchema),
    lDiversityConfig: Type.Optional(GooglePrivacyDlpV2LDiversityConfigSchema),
    numericalStatsConfig: Type.Optional(GooglePrivacyDlpV2NumericalStatsConfigSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2PrivacyMetric',
    description: 'Privacy metric to compute for reidentification risk analysis.',
  },
)

export type GooglePrivacyDlpV2PrivacyMetric = Static<typeof GooglePrivacyDlpV2PrivacyMetricSchema>

export const GooglePrivacyDlpV2RiskAnalysisJobConfigSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ActionSchema, {
        description:
          'Actions to execute at the completion of the job. Are executed in the order provided.',
      }),
    ),
    privacyMetric: Type.Optional(GooglePrivacyDlpV2PrivacyMetricSchema),
    sourceTable: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2RiskAnalysisJobConfig',
    description:
      'Configuration for a risk analysis job. See https://cloud.google.com/dlp/docs/concepts-risk-analysis to learn more.',
  },
)

export type GooglePrivacyDlpV2RiskAnalysisJobConfig = Static<
  typeof GooglePrivacyDlpV2RiskAnalysisJobConfigSchema
>

export const GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema = Type.Object(
  { jobConfig: Type.Optional(GooglePrivacyDlpV2RiskAnalysisJobConfigSchema) },
  { ref: 'GooglePrivacyDlpV2RequestedRiskAnalysisOptions', description: 'Risk analysis options.' },
)

export type GooglePrivacyDlpV2RequestedRiskAnalysisOptions = Static<
  typeof GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema
>

export const GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema = Type.Object(
  {
    categoricalStatsResult: Type.Optional(GooglePrivacyDlpV2CategoricalStatsResultSchema),
    deltaPresenceEstimationResult: Type.Optional(
      GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema,
    ),
    kAnonymityResult: Type.Optional(GooglePrivacyDlpV2KAnonymityResultSchema),
    kMapEstimationResult: Type.Optional(GooglePrivacyDlpV2KMapEstimationResultSchema),
    lDiversityResult: Type.Optional(GooglePrivacyDlpV2LDiversityResultSchema),
    numericalStatsResult: Type.Optional(GooglePrivacyDlpV2NumericalStatsResultSchema),
    requestedOptions: Type.Optional(GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema),
    requestedPrivacyMetric: Type.Optional(GooglePrivacyDlpV2PrivacyMetricSchema),
    requestedSourceTable: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails',
    description: 'Result of a risk analysis operation request.',
  },
)

export type GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails = Static<
  typeof GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema
>

export const GooglePrivacyDlpV2BigQueryFieldSchema = Type.Object(
  {
    field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    table: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2BigQueryField',
    description: 'Message defining a field of a BigQuery table.',
  },
)

export type GooglePrivacyDlpV2BigQueryField = Static<typeof GooglePrivacyDlpV2BigQueryFieldSchema>

export const GooglePrivacyDlpV2BigQueryKeySchema = Type.Object(
  {
    rowNumber: Type.Optional(
      Type.String({
        description:
          'Row number inferred at the time the table was scanned. This value is nondeterministic, cannot be queried, and may be null for inspection jobs. To locate findings within a table, specify `inspect_job.storage_config.big_query_options.identifying_fields` in `CreateDlpJobRequest`.',
      }),
    ),
    tableReference: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2BigQueryKey',
    description: 'Row key for identifying a record in BigQuery table.',
  },
)

export type GooglePrivacyDlpV2BigQueryKey = Static<typeof GooglePrivacyDlpV2BigQueryKeySchema>

export const GooglePrivacyDlpV2BigQueryOptionsSchema = Type.Object(
  {
    excludedFields: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'References to fields excluded from scanning. This allows you to skip inspection of entire columns which you know have no findings.',
      }),
    ),
    identifyingFields: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          'Table fields that may uniquely identify a row within the table. When `actions.saveFindings.outputConfig.table` is specified, the values of columns specified here are available in the output table under `location.content_locations.record_location.record_key.id_values`. Nested fields such as `person.birthdate.year` are allowed.',
      }),
    ),
    includedFields: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description: 'Limit scanning only to these fields.',
      }),
    ),
    rowsLimit: Type.Optional(
      Type.String({
        description:
          'Max number of rows to scan. If the table has more rows than this value, the rest of the rows are omitted. If not set, or if set to 0, all rows will be scanned. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
      }),
    ),
    rowsLimitPercent: Type.Optional(
      Type.Integer({
        description:
          'Max percentage of rows to scan. The rest are omitted. The number of rows scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
      }),
    ),
    sampleMethod: Type.Optional(
      Type.Union([
        Type.Literal('SAMPLE_METHOD_UNSPECIFIED'),
        Type.Literal('TOP'),
        Type.Literal('RANDOM_START'),
      ]),
    ),
    tableReference: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2BigQueryOptions',
    description: 'Options defining BigQuery table and row identifiers.',
  },
)

export type GooglePrivacyDlpV2BigQueryOptions = Static<
  typeof GooglePrivacyDlpV2BigQueryOptionsSchema
>

export const GooglePrivacyDlpV2BoundingBoxSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer({ description: 'Height of the bounding box in pixels.' })),
    left: Type.Optional(
      Type.Integer({ description: 'Left coordinate of the bounding box. (0,0) is upper left.' }),
    ),
    top: Type.Optional(
      Type.Integer({ description: 'Top coordinate of the bounding box. (0,0) is upper left.' }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Width of the bounding box in pixels.' })),
  },
  {
    ref: 'GooglePrivacyDlpV2BoundingBox',
    description: 'Bounding box encompassing detected text within an image.',
  },
)

export type GooglePrivacyDlpV2BoundingBox = Static<typeof GooglePrivacyDlpV2BoundingBoxSchema>

export const GooglePrivacyDlpV2ByteContentItemSchema = Type.Object(
  {
    data: Type.Optional(Type.String({ description: 'Content data to inspect or redact.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BYTES_TYPE_UNSPECIFIED'),
          Type.Literal('IMAGE'),
          Type.Literal('IMAGE_JPEG'),
          Type.Literal('IMAGE_BMP'),
          Type.Literal('IMAGE_PNG'),
          Type.Literal('IMAGE_SVG'),
          Type.Literal('TEXT_UTF8'),
          Type.Literal('WORD_DOCUMENT'),
          Type.Literal('PDF'),
          Type.Literal('POWERPOINT_DOCUMENT'),
          Type.Literal('EXCEL_DOCUMENT'),
          Type.Literal('AVRO'),
          Type.Literal('CSV'),
          Type.Literal('TSV'),
        ],
        { description: 'The type of data stored in the bytes string. Default will be TEXT_UTF8.' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ByteContentItem',
    description: 'Container for bytes to inspect or redact.',
  },
)

export type GooglePrivacyDlpV2ByteContentItem = Static<
  typeof GooglePrivacyDlpV2ByteContentItemSchema
>

export const GooglePrivacyDlpV2CancelDlpJobRequestSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2CancelDlpJobRequest',
    description: 'The request message for canceling a DLP job.',
  },
)

export type GooglePrivacyDlpV2CancelDlpJobRequest = Static<
  typeof GooglePrivacyDlpV2CancelDlpJobRequestSchema
>

export const GooglePrivacyDlpV2CloudStorageFileSetSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description: 'The url, in the format `gs:///`. Trailing wildcard in the path is allowed.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CloudStorageFileSet',
    description: 'Message representing a set of files in Cloud Storage.',
  },
)

export type GooglePrivacyDlpV2CloudStorageFileSet = Static<
  typeof GooglePrivacyDlpV2CloudStorageFileSetSchema
>

export const GooglePrivacyDlpV2CloudStorageRegexFileSetSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({ description: 'The name of a Cloud Storage bucket. Required.' }),
    ),
    excludeRegex: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of regular expressions matching file paths to exclude. All files in the bucket that match at least one of these regular expressions will be excluded from the scan. Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
      }),
    ),
    includeRegex: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of regular expressions matching file paths to include. All files in the bucket that match at least one of these regular expressions will be included in the set of files, except for those that also match an item in `exclude_regex`. Leaving this field empty will match all files by default (this is equivalent to including `.*` in the list). Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CloudStorageRegexFileSet',
    description:
      'Message representing a set of files in a Cloud Storage bucket. Regular expressions are used to allow fine-grained control over which files in the bucket to include. Included files are those that match at least one item in `include_regex` and do not match any items in `exclude_regex`. Note that a file that matches items from both lists will _not_ be included. For a match to occur, the entire file path (i.e., everything in the url after the bucket name) must match the regular expression. For example, given the input `{bucket_name: "mybucket", include_regex: ["directory1/.*"], exclude_regex: ["directory1/excluded.*"]}`: * `gs://mybucket/directory1/myfile` will be included * `gs://mybucket/directory1/directory2/myfile` will be included (`.*` matches across `/`) * `gs://mybucket/directory0/directory1/myfile` will _not_ be included (the full path doesn\'t match any items in `include_regex`) * `gs://mybucket/directory1/excludedfile` will _not_ be included (the path matches an item in `exclude_regex`) If `include_regex` is left empty, it will match all files by default (this is equivalent to setting `include_regex: [".*"]`). Some other common use cases: * `{bucket_name: "mybucket", exclude_regex: [".*\\.pdf"]}` will include all files in `mybucket` except for .pdf files * `{bucket_name: "mybucket", include_regex: ["directory/[^/]+"]}` will include all files directly under `gs://mybucket/directory/`, without matching across `/`',
  },
)

export type GooglePrivacyDlpV2CloudStorageRegexFileSet = Static<
  typeof GooglePrivacyDlpV2CloudStorageRegexFileSetSchema
>

export const GooglePrivacyDlpV2FileSetSchema = Type.Object(
  {
    regexFileSet: Type.Optional(GooglePrivacyDlpV2CloudStorageRegexFileSetSchema),
    url: Type.Optional(
      Type.String({
        description:
          'The Cloud Storage url of the file(s) to scan, in the format `gs:///`. Trailing wildcard in the path is allowed. If the url ends in a trailing slash, the bucket or directory represented by the url will be scanned non-recursively (content in sub-directories will not be scanned). This means that `gs://mybucket/` is equivalent to `gs://mybucket/*`, and `gs://mybucket/directory/` is equivalent to `gs://mybucket/directory/*`. Exactly one of `url` or `regex_file_set` must be set.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2FileSet', description: 'Set of files to scan.' },
)

export type GooglePrivacyDlpV2FileSet = Static<typeof GooglePrivacyDlpV2FileSetSchema>

export const GooglePrivacyDlpV2CloudStorageOptionsSchema = Type.Object(
  {
    bytesLimitPerFile: Type.Optional(
      Type.String({
        description:
          "Max number of bytes to scan from a file. If a scanned file's size is bigger than this value then the rest of the bytes are omitted. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.",
      }),
    ),
    bytesLimitPerFilePercent: Type.Optional(
      Type.Integer({
        description:
          'Max percentage of bytes to scan from a file. The rest are omitted. The number of bytes scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.',
      }),
    ),
    fileSet: Type.Optional(GooglePrivacyDlpV2FileSetSchema),
    fileTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FILE_TYPE_UNSPECIFIED'),
          Type.Literal('BINARY_FILE'),
          Type.Literal('TEXT_FILE'),
          Type.Literal('IMAGE'),
          Type.Literal('WORD'),
          Type.Literal('PDF'),
          Type.Literal('AVRO'),
          Type.Literal('CSV'),
          Type.Literal('TSV'),
          Type.Literal('POWERPOINT'),
          Type.Literal('EXCEL'),
        ]),
        {
          description:
            "List of file type groups to include in the scan. If empty, all files are scanned and available data format processors are applied. In addition, the binary content of the selected files is always scanned as well. Images are scanned only as binary if the specified region does not support image inspection and no file_types were specified. Image inspection is restricted to 'global', 'us', 'asia', and 'europe'.",
        },
      ),
    ),
    filesLimitPercent: Type.Optional(
      Type.Integer({
        description:
          'Limits the number of files to scan to this percentage of the input FileSet. Number of files scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0.',
      }),
    ),
    sampleMethod: Type.Optional(
      Type.Union([
        Type.Literal('SAMPLE_METHOD_UNSPECIFIED'),
        Type.Literal('TOP'),
        Type.Literal('RANDOM_START'),
      ]),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CloudStorageOptions',
    description: 'Options defining a file or a set of files within a Cloud Storage bucket.',
  },
)

export type GooglePrivacyDlpV2CloudStorageOptions = Static<
  typeof GooglePrivacyDlpV2CloudStorageOptionsSchema
>

export const GooglePrivacyDlpV2CloudStoragePathSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'A url representing a file or path (no wildcards) in Cloud Storage. Example: gs://[BUCKET_NAME]/dictionary.txt',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CloudStoragePath',
    description: 'Message representing a single file or path in Cloud Storage.',
  },
)

export type GooglePrivacyDlpV2CloudStoragePath = Static<
  typeof GooglePrivacyDlpV2CloudStoragePathSchema
>

export const GooglePrivacyDlpV2ContainerSchema = Type.Object(
  {
    fullPath: Type.Optional(
      Type.String({
        description:
          "A string representation of the full container name. Examples: - BigQuery: 'Project:DataSetId.TableId' - Cloud Storage: 'gs://Bucket/folders/filename.txt'",
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Project where the finding was found. Can be different from the project that owns the finding.',
      }),
    ),
    relativePath: Type.Optional(
      Type.String({
        description:
          'The rest of the path after the root. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the relative path is `table_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the relative path is `folder/filename.txt`',
      }),
    ),
    rootPath: Type.Optional(
      Type.String({
        description:
          'The root of the container. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the root is `dataset_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the root is `gs://bucket`',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Container type, for example BigQuery or Cloud Storage.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          "Findings container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Findings container version, if available ("generation" for Cloud Storage).',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Container',
    description:
      'Represents a container that may contain DLP findings. Examples of a container include a file, table, or database record.',
  },
)

export type GooglePrivacyDlpV2Container = Static<typeof GooglePrivacyDlpV2ContainerSchema>

export const GooglePrivacyDlpV2RowSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ValueSchema, { description: 'Individual cells.' }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2Row', description: 'Values of the row.' },
)

export type GooglePrivacyDlpV2Row = Static<typeof GooglePrivacyDlpV2RowSchema>

export const GooglePrivacyDlpV2TableSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, { description: 'Headers of the table.' }),
    ),
    rows: Type.Optional(
      Type.Array(GooglePrivacyDlpV2RowSchema, { description: 'Rows of the table.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Table',
    description:
      'Structured content to inspect. Up to 50,000 `Value`s per request allowed. See https://cloud.google.com/dlp/docs/inspecting-structured-text#inspecting_a_table to learn more.',
  },
)

export type GooglePrivacyDlpV2Table = Static<typeof GooglePrivacyDlpV2TableSchema>

export const GooglePrivacyDlpV2ContentItemSchema = Type.Object(
  {
    byteItem: Type.Optional(GooglePrivacyDlpV2ByteContentItemSchema),
    table: Type.Optional(GooglePrivacyDlpV2TableSchema),
    value: Type.Optional(Type.String({ description: 'String data to inspect or redact.' })),
  },
  { ref: 'GooglePrivacyDlpV2ContentItem' },
)

export type GooglePrivacyDlpV2ContentItem = Static<typeof GooglePrivacyDlpV2ContentItemSchema>

export const GooglePrivacyDlpV2DocumentLocationSchema = Type.Object(
  {
    fileOffset: Type.Optional(
      Type.String({
        description:
          'Offset of the line, from the beginning of the file, where the finding is located.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DocumentLocation',
    description: 'Location of a finding within a document.',
  },
)

export type GooglePrivacyDlpV2DocumentLocation = Static<
  typeof GooglePrivacyDlpV2DocumentLocationSchema
>

export const GooglePrivacyDlpV2ImageLocationSchema = Type.Object(
  {
    boundingBoxes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2BoundingBoxSchema, {
        description: 'Bounding boxes locating the pixels within the image containing the finding.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ImageLocation',
    description: 'Location of the finding within an image.',
  },
)

export type GooglePrivacyDlpV2ImageLocation = Static<typeof GooglePrivacyDlpV2ImageLocationSchema>

export const GooglePrivacyDlpV2StorageMetadataLabelSchema = Type.Object(
  { key: Type.Optional(Type.String()) },
  {
    ref: 'GooglePrivacyDlpV2StorageMetadataLabel',
    description: 'Storage metadata label to indicate which metadata entry contains findings.',
  },
)

export type GooglePrivacyDlpV2StorageMetadataLabel = Static<
  typeof GooglePrivacyDlpV2StorageMetadataLabelSchema
>

export const GooglePrivacyDlpV2MetadataLocationSchema = Type.Object(
  {
    storageLabel: Type.Optional(GooglePrivacyDlpV2StorageMetadataLabelSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('METADATATYPE_UNSPECIFIED'), Type.Literal('STORAGE_METADATA')], {
        description: 'Type of metadata containing the finding.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2MetadataLocation', description: 'Metadata Location' },
)

export type GooglePrivacyDlpV2MetadataLocation = Static<
  typeof GooglePrivacyDlpV2MetadataLocationSchema
>

export const GooglePrivacyDlpV2PartitionIdSchema = Type.Object(
  {
    namespaceId: Type.Optional(
      Type.String({
        description: 'If not empty, the ID of the namespace to which the entities belong.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({ description: 'The ID of the project to which the entities belong.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2PartitionId',
    description:
      'Datastore partition ID. A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty. A partition ID contains several dimensions: project ID and namespace ID.',
  },
)

export type GooglePrivacyDlpV2PartitionId = Static<typeof GooglePrivacyDlpV2PartitionIdSchema>

export const GooglePrivacyDlpV2PathElementSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The auto-allocated ID of the entity. Never equal to zero. Values less than zero are discouraged and may not be supported in the future.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of the entity. A kind matching regex `__.*__` is reserved/read-only. A kind must not contain more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the entity. A name matching regex `__.*__` is reserved/read-only. A name must not be more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2PathElement',
    description:
      'A (kind, ID/name) pair used to construct a key path. If either name or ID is set, the element is complete. If neither is set, the element is incomplete.',
  },
)

export type GooglePrivacyDlpV2PathElement = Static<typeof GooglePrivacyDlpV2PathElementSchema>

export const GooglePrivacyDlpV2KeySchema = Type.Object(
  {
    partitionId: Type.Optional(GooglePrivacyDlpV2PartitionIdSchema),
    path: Type.Optional(
      Type.Array(GooglePrivacyDlpV2PathElementSchema, {
        description:
          "The entity path. An entity path consists of one or more elements composed of a kind and a string or numerical identifier, which identify entities. The first element identifies a _root entity_, the second element identifies a _child_ of the root entity, the third element identifies a child of the second entity, and so forth. The entities identified by all prefixes of the path are called the element's _ancestors_. A path can never be empty, and a path can have at most 100 elements.",
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Key',
    description:
      "A unique identifier for a Datastore entity. If a key's partition ID or any of its path kinds or names are reserved/read-only, the key is reserved/read-only. A reserved/read-only key is forbidden in certain documented contexts.",
  },
)

export type GooglePrivacyDlpV2Key = Static<typeof GooglePrivacyDlpV2KeySchema>

export const GooglePrivacyDlpV2DatastoreKeySchema = Type.Object(
  { entityKey: Type.Optional(GooglePrivacyDlpV2KeySchema) },
  {
    ref: 'GooglePrivacyDlpV2DatastoreKey',
    description: 'Record key for a finding in Cloud Datastore.',
  },
)

export type GooglePrivacyDlpV2DatastoreKey = Static<typeof GooglePrivacyDlpV2DatastoreKeySchema>

export const GooglePrivacyDlpV2RecordKeySchema = Type.Object(
  {
    bigQueryKey: Type.Optional(GooglePrivacyDlpV2BigQueryKeySchema),
    datastoreKey: Type.Optional(GooglePrivacyDlpV2DatastoreKeySchema),
    idValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Values of identifying columns in the given row. Order of values matches the order of `identifying_fields` specified in the scanning request.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2RecordKey',
    description: 'Message for a unique key indicating a record that contains a finding.',
  },
)

export type GooglePrivacyDlpV2RecordKey = Static<typeof GooglePrivacyDlpV2RecordKeySchema>

export const GooglePrivacyDlpV2TableLocationSchema = Type.Object(
  {
    rowIndex: Type.Optional(
      Type.String({
        description:
          'The zero-based index of the row where the finding is located. Only populated for resources that have a natural ordering, not BigQuery. In BigQuery, to identify the row a finding came from, populate BigQueryOptions.identifying_fields with your primary key column names and when you store the findings the value of those columns will be stored inside of Finding.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2TableLocation', description: 'Location of a finding within a table.' },
)

export type GooglePrivacyDlpV2TableLocation = Static<typeof GooglePrivacyDlpV2TableLocationSchema>

export const GooglePrivacyDlpV2RecordLocationSchema = Type.Object(
  {
    fieldId: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    recordKey: Type.Optional(GooglePrivacyDlpV2RecordKeySchema),
    tableLocation: Type.Optional(GooglePrivacyDlpV2TableLocationSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2RecordLocation',
    description: 'Location of a finding within a row or record.',
  },
)

export type GooglePrivacyDlpV2RecordLocation = Static<typeof GooglePrivacyDlpV2RecordLocationSchema>

export const GooglePrivacyDlpV2ContentLocationSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.String({
        description:
          'Name of the container where the finding is located. The top level name is the source file name or table name. Names of some common storage containers are formatted as follows: * BigQuery tables: `{project_id}:{dataset_id}.{table_id}` * Cloud Storage files: `gs://{bucket}/{path}` * Datastore namespace: {namespace} Nested names could be absent if the embedded object has no string identifier (for example, an image contained within a document).',
      }),
    ),
    containerTimestamp: Type.Optional(
      Type.String({
        description:
          "Finding container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
      }),
    ),
    containerVersion: Type.Optional(
      Type.String({
        description: 'Finding container version, if available ("generation" for Cloud Storage).',
      }),
    ),
    documentLocation: Type.Optional(GooglePrivacyDlpV2DocumentLocationSchema),
    imageLocation: Type.Optional(GooglePrivacyDlpV2ImageLocationSchema),
    metadataLocation: Type.Optional(GooglePrivacyDlpV2MetadataLocationSchema),
    recordLocation: Type.Optional(GooglePrivacyDlpV2RecordLocationSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2ContentLocation',
    description:
      'Precise location of the finding within a document, record, image, or metadata container.',
  },
)

export type GooglePrivacyDlpV2ContentLocation = Static<
  typeof GooglePrivacyDlpV2ContentLocationSchema
>

export const GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema = Type.Object(
  {
    deidentifyTemplate: Type.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
    templateId: Type.Optional(
      Type.String({
        description:
          'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CreateDeidentifyTemplateRequest',
    description: 'Request message for CreateDeidentifyTemplate.',
  },
)

export type GooglePrivacyDlpV2CreateDeidentifyTemplateRequest = Static<
  typeof GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2RegexSchema = Type.Object(
  {
    groupIndexes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The index of the submatch to extract as findings. When not specified, the entire match is returned. No more than 3 may be included.',
      }),
    ),
    pattern: Type.Optional(
      Type.String({
        description:
          'Pattern defining the regular expression. Its syntax (https://github.com/google/re2/wiki/Syntax) can be found under the google/re2 repository on GitHub.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2Regex', description: 'Message defining a custom regular expression.' },
)

export type GooglePrivacyDlpV2Regex = Static<typeof GooglePrivacyDlpV2RegexSchema>

export const GooglePrivacyDlpV2LikelihoodAdjustmentSchema = Type.Object(
  {
    fixedLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Set the likelihood of a finding to a fixed value.' },
      ),
    ),
    relativeLikelihood: Type.Optional(
      Type.Integer({
        description:
          'Increase or decrease the likelihood by the specified number of levels. For example, if a finding would be `POSSIBLE` without the detection rule and `relative_likelihood` is 1, then it is upgraded to `LIKELY`, while a value of -1 would downgrade it to `UNLIKELY`. Likelihood may never drop below `VERY_UNLIKELY` or exceed `VERY_LIKELY`, so applying an adjustment of 1 followed by an adjustment of -1 when base likelihood is `VERY_LIKELY` will result in a final likelihood of `LIKELY`.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2LikelihoodAdjustment',
    description:
      'Message for specifying an adjustment to the likelihood of a finding as part of a detection rule.',
  },
)

export type GooglePrivacyDlpV2LikelihoodAdjustment = Static<
  typeof GooglePrivacyDlpV2LikelihoodAdjustmentSchema
>

export const GooglePrivacyDlpV2ProximitySchema = Type.Object(
  {
    windowAfter: Type.Optional(
      Type.Integer({ description: 'Number of characters after the finding to consider.' }),
    ),
    windowBefore: Type.Optional(
      Type.Integer({
        description:
          'Number of characters before the finding to consider. For tabular data, if you want to modify the likelihood of an entire column of findngs, set this to 1. For more information, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Proximity',
    description: 'Message for specifying a window around a finding to apply a detection rule.',
  },
)

export type GooglePrivacyDlpV2Proximity = Static<typeof GooglePrivacyDlpV2ProximitySchema>

export const GooglePrivacyDlpV2HotwordRuleSchema = Type.Object(
  {
    hotwordRegex: Type.Optional(GooglePrivacyDlpV2RegexSchema),
    likelihoodAdjustment: Type.Optional(GooglePrivacyDlpV2LikelihoodAdjustmentSchema),
    proximity: Type.Optional(GooglePrivacyDlpV2ProximitySchema),
  },
  {
    ref: 'GooglePrivacyDlpV2HotwordRule',
    description:
      'The rule that adjusts the likelihood of findings within a certain proximity of hotwords.',
  },
)

export type GooglePrivacyDlpV2HotwordRule = Static<typeof GooglePrivacyDlpV2HotwordRuleSchema>

export const GooglePrivacyDlpV2DetectionRuleSchema = Type.Object(
  { hotwordRule: Type.Optional(GooglePrivacyDlpV2HotwordRuleSchema) },
  {
    ref: 'GooglePrivacyDlpV2DetectionRule',
    description:
      'Deprecated; use `InspectionRuleSet` instead. Rule for modifying a `CustomInfoType` to alter behavior under certain circumstances, depending on the specific details of the rule. Not supported for the `surrogate_type` custom infoType.',
  },
)

export type GooglePrivacyDlpV2DetectionRule = Static<typeof GooglePrivacyDlpV2DetectionRuleSchema>

export const GooglePrivacyDlpV2DictionarySchema = Type.Object(
  {
    cloudStoragePath: Type.Optional(GooglePrivacyDlpV2CloudStoragePathSchema),
    wordList: Type.Optional(GooglePrivacyDlpV2WordListSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2Dictionary',
    description:
      'Custom information type based on a dictionary of words or phrases. This can be used to match sensitive information specific to the data, such as a list of employee IDs or job titles. Dictionary words are case-insensitive and all characters other than letters and digits in the unicode [Basic Multilingual Plane](https://en.wikipedia.org/wiki/Plane_%28Unicode%29#Basic_Multilingual_Plane) will be replaced with whitespace when scanning for matches, so the dictionary phrase "Sam Johnson" will match all three phrases "sam johnson", "Sam, Johnson", and "Sam (Johnson)". Additionally, the characters surrounding any match must be of a different type than the adjacent characters within the word, so letters must be next to non-letters and digits next to non-digits. For example, the dictionary word "jen" will match the first three letters of the text "jen123" but will return no matches for "jennifer". Dictionary words containing a large number of characters that are not letters or digits may result in unexpected findings because such characters are treated as whitespace. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries. For dictionaries that do not fit within these constraints, consider using `LargeCustomDictionaryConfig` in the `StoredInfoType` API.',
  },
)

export type GooglePrivacyDlpV2Dictionary = Static<typeof GooglePrivacyDlpV2DictionarySchema>

export const GooglePrivacyDlpV2StoredTypeSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Timestamp indicating when the version of the `StoredInfoType` used for inspection was created. Output-only field, populated by the system.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name of the requested `StoredInfoType`, for example `organizations/433245324/storedInfoTypes/432452342` or `projects/project-id/storedInfoTypes/432452342`.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2StoredType',
    description: 'A reference to a StoredInfoType to use with scanning.',
  },
)

export type GooglePrivacyDlpV2StoredType = Static<typeof GooglePrivacyDlpV2StoredTypeSchema>

export const GooglePrivacyDlpV2SurrogateTypeSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2SurrogateType',
    description:
      'Message for detecting output from deidentification transformations such as [`CryptoReplaceFfxFpeConfig`](https://cloud.google.com/dlp/docs/reference/rest/v2/organizations.deidentifyTemplates#cryptoreplaceffxfpeconfig). These types of transformations are those that perform pseudonymization, thereby producing a "surrogate" as output. This should be used in conjunction with a field on the transformation such as `surrogate_info_type`. This CustomInfoType does not support the use of `detection_rules`.',
  },
)

export type GooglePrivacyDlpV2SurrogateType = Static<typeof GooglePrivacyDlpV2SurrogateTypeSchema>

export const GooglePrivacyDlpV2CustomInfoTypeSchema = Type.Object(
  {
    detectionRules: Type.Optional(
      Type.Array(GooglePrivacyDlpV2DetectionRuleSchema, {
        description:
          'Set of detection rules to apply to all findings of this CustomInfoType. Rules are applied in order that they are specified. Not supported for the `surrogate_type` CustomInfoType.',
      }),
    ),
    dictionary: Type.Optional(GooglePrivacyDlpV2DictionarySchema),
    exclusionType: Type.Optional(
      Type.Union(
        [Type.Literal('EXCLUSION_TYPE_UNSPECIFIED'), Type.Literal('EXCLUSION_TYPE_EXCLUDE')],
        {
          description:
            'If set to EXCLUSION_TYPE_EXCLUDE this infoType will not cause a finding to be returned. It still can be used for rules matching.',
        },
      ),
    ),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    likelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Likelihood to return for this CustomInfoType. This base value can be altered by a detection rule if the finding meets the criteria specified by the rule. Defaults to `VERY_LIKELY` if not specified.',
        },
      ),
    ),
    regex: Type.Optional(GooglePrivacyDlpV2RegexSchema),
    storedType: Type.Optional(GooglePrivacyDlpV2StoredTypeSchema),
    surrogateType: Type.Optional(GooglePrivacyDlpV2SurrogateTypeSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2CustomInfoType',
    description:
      'Custom information type provided by the user. Used to find domain-specific sensitive information configurable to the data in question.',
  },
)

export type GooglePrivacyDlpV2CustomInfoType = Static<typeof GooglePrivacyDlpV2CustomInfoTypeSchema>

export const GooglePrivacyDlpV2InfoTypeLimitSchema = Type.Object(
  {
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    maxFindings: Type.Optional(
      Type.Integer({ description: 'Max findings limit for the given infoType.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InfoTypeLimit',
    description:
      'Max findings configuration per infoType, per content item or long running DlpJob.',
  },
)

export type GooglePrivacyDlpV2InfoTypeLimit = Static<typeof GooglePrivacyDlpV2InfoTypeLimitSchema>

export const GooglePrivacyDlpV2FindingLimitsSchema = Type.Object(
  {
    maxFindingsPerInfoType: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeLimitSchema, {
        description: 'Configuration of findings limit given for specified infoTypes.',
      }),
    ),
    maxFindingsPerItem: Type.Optional(
      Type.Integer({
        description:
          "Max number of findings that are returned for each item scanned. When set within an InspectContentRequest, this field is ignored. This value isn't a hard limit. If the number of findings for an item reaches this limit, the inspection of that item ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns for the item can be multiple times higher than this value.",
      }),
    ),
    maxFindingsPerRequest: Type.Optional(
      Type.Integer({
        description:
          "Max number of findings that are returned per request or job. If you set this field in an InspectContentRequest, the resulting maximum value is the value that you set or 3,000, whichever is lower. This value isn't a hard limit. If an inspection reaches this limit, the inspection ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than this value.",
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2FindingLimits',
    description:
      "Configuration to control the number of findings returned for inspection. This is not used for de-identification or data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error.",
  },
)

export type GooglePrivacyDlpV2FindingLimits = Static<typeof GooglePrivacyDlpV2FindingLimitsSchema>

export const GooglePrivacyDlpV2ExcludeByHotwordSchema = Type.Object(
  {
    hotwordRegex: Type.Optional(GooglePrivacyDlpV2RegexSchema),
    proximity: Type.Optional(GooglePrivacyDlpV2ProximitySchema),
  },
  {
    ref: 'GooglePrivacyDlpV2ExcludeByHotword',
    description:
      'The rule to exclude findings based on a hotword. For record inspection of tables, column names are considered hotwords. An example of this is to exclude a finding if it belongs to a BigQuery column that matches a specific pattern.',
  },
)

export type GooglePrivacyDlpV2ExcludeByHotword = Static<
  typeof GooglePrivacyDlpV2ExcludeByHotwordSchema
>

export const GooglePrivacyDlpV2ExcludeInfoTypesSchema = Type.Object(
  {
    infoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'InfoType list in ExclusionRule rule drops a finding when it overlaps or contained within with a finding of an infoType from this list. For example, for `InspectionRuleSet.info_types` containing "PHONE_NUMBER"` and `exclusion_rule` containing `exclude_info_types.info_types` with "EMAIL_ADDRESS" the phone number findings are dropped if they overlap with EMAIL_ADDRESS finding. That leads to "555-222-2222@example.org" to generate only a single finding, namely email address.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2ExcludeInfoTypes', description: 'List of excluded infoTypes.' },
)

export type GooglePrivacyDlpV2ExcludeInfoTypes = Static<
  typeof GooglePrivacyDlpV2ExcludeInfoTypesSchema
>

export const GooglePrivacyDlpV2ExclusionRuleSchema = Type.Object(
  {
    dictionary: Type.Optional(GooglePrivacyDlpV2DictionarySchema),
    excludeByHotword: Type.Optional(GooglePrivacyDlpV2ExcludeByHotwordSchema),
    excludeInfoTypes: Type.Optional(GooglePrivacyDlpV2ExcludeInfoTypesSchema),
    matchingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MATCHING_TYPE_UNSPECIFIED'),
          Type.Literal('MATCHING_TYPE_FULL_MATCH'),
          Type.Literal('MATCHING_TYPE_PARTIAL_MATCH'),
          Type.Literal('MATCHING_TYPE_INVERSE_MATCH'),
        ],
        { description: 'How the rule is applied, see MatchingType documentation for details.' },
      ),
    ),
    regex: Type.Optional(GooglePrivacyDlpV2RegexSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2ExclusionRule',
    description:
      'The rule that specifies conditions when findings of infoTypes specified in `InspectionRuleSet` are removed from results.',
  },
)

export type GooglePrivacyDlpV2ExclusionRule = Static<typeof GooglePrivacyDlpV2ExclusionRuleSchema>

export const GooglePrivacyDlpV2InspectionRuleSchema = Type.Object(
  {
    exclusionRule: Type.Optional(GooglePrivacyDlpV2ExclusionRuleSchema),
    hotwordRule: Type.Optional(GooglePrivacyDlpV2HotwordRuleSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectionRule',
    description:
      'A single inspection rule to be applied to infoTypes, specified in `InspectionRuleSet`.',
  },
)

export type GooglePrivacyDlpV2InspectionRule = Static<typeof GooglePrivacyDlpV2InspectionRuleSchema>

export const GooglePrivacyDlpV2InspectionRuleSetSchema = Type.Object(
  {
    infoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description: 'List of infoTypes this rule set is applied to.',
      }),
    ),
    rules: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InspectionRuleSchema, {
        description: 'Set of rules to be applied to infoTypes. The rules are applied in order.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectionRuleSet',
    description:
      'Rule set for modifying a set of infoTypes to alter behavior under certain circumstances, depending on the specific details of the rules within the set.',
  },
)

export type GooglePrivacyDlpV2InspectionRuleSet = Static<
  typeof GooglePrivacyDlpV2InspectionRuleSetSchema
>

export const GooglePrivacyDlpV2InspectConfigSchema = Type.Object(
  {
    contentOptions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CONTENT_UNSPECIFIED'),
          Type.Literal('CONTENT_TEXT'),
          Type.Literal('CONTENT_IMAGE'),
        ]),
        { description: 'Deprecated and unused.' },
      ),
    ),
    customInfoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2CustomInfoTypeSchema, {
        description:
          'CustomInfoTypes provided by the user. See https://cloud.google.com/dlp/docs/creating-custom-infotypes to learn more.',
      }),
    ),
    excludeInfoTypes: Type.Optional(
      Type.Boolean({
        description:
          'When true, excludes type information of the findings. This is not used for data profiling.',
      }),
    ),
    includeQuote: Type.Optional(
      Type.Boolean({
        description:
          'When true, a contextual quote from the data that triggered a finding is included in the response; see Finding.quote. This is not used for data profiling.',
      }),
    ),
    infoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeSchema, {
        description:
          'Restricts what info_types to look for. The values must correspond to InfoType values returned by ListInfoTypes or listed at https://cloud.google.com/dlp/docs/infotypes-reference. When no InfoTypes or CustomInfoTypes are specified in a request, the system may automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated. If you need precise control and predictability as to what detectors are run you should specify specific InfoTypes listed in the reference, otherwise a default list will be used, which may change over time.',
      }),
    ),
    limits: Type.Optional(GooglePrivacyDlpV2FindingLimitsSchema),
    minLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        {
          description:
            'Only returns findings equal or above this threshold. The default is POSSIBLE. See https://cloud.google.com/dlp/docs/likelihood to learn more.',
        },
      ),
    ),
    ruleSet: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InspectionRuleSetSchema, {
        description:
          'Set of rules to apply to the findings for this InspectConfig. Exclusion rules, contained in the set are executed in the end, other rules are executed in the order they are specified for each info type.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectConfig',
    description:
      'Configuration description of the scanning process. When used with redactContent only info_types and min_likelihood are currently used.',
  },
)

export type GooglePrivacyDlpV2InspectConfig = Static<typeof GooglePrivacyDlpV2InspectConfigSchema>

export const GooglePrivacyDlpV2KindExpressionSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the kind.' })) },
  { ref: 'GooglePrivacyDlpV2KindExpression', description: 'A representation of a Datastore kind.' },
)

export type GooglePrivacyDlpV2KindExpression = Static<typeof GooglePrivacyDlpV2KindExpressionSchema>

export const GooglePrivacyDlpV2DatastoreOptionsSchema = Type.Object(
  {
    kind: Type.Optional(GooglePrivacyDlpV2KindExpressionSchema),
    partitionId: Type.Optional(GooglePrivacyDlpV2PartitionIdSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DatastoreOptions',
    description: 'Options defining a data set within Google Cloud Datastore.',
  },
)

export type GooglePrivacyDlpV2DatastoreOptions = Static<
  typeof GooglePrivacyDlpV2DatastoreOptionsSchema
>

export const GooglePrivacyDlpV2TableOptionsSchema = Type.Object(
  {
    identifyingFields: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldIdSchema, {
        description:
          "The columns that are the primary keys for table objects included in ContentItem. A copy of this cell's value will stored alongside alongside each finding so that the finding can be traced to the specific row it came from. No more than 3 may be provided.",
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TableOptions',
    description: 'Instructions regarding the table content being inspected.',
  },
)

export type GooglePrivacyDlpV2TableOptions = Static<typeof GooglePrivacyDlpV2TableOptionsSchema>

export const GooglePrivacyDlpV2HybridOptionsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A short description of where the data is coming from. Will be stored once in the job. 256 max length.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'To organize findings, these labels will be added to each finding. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      }),
    ),
    requiredFindingLabelKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "These are labels that each inspection request must include within their 'finding_labels' map. Request may contain others, but any missing one of these will be rejected. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. No more than 10 keys can be required.",
      }),
    ),
    tableOptions: Type.Optional(GooglePrivacyDlpV2TableOptionsSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2HybridOptions',
    description:
      'Configuration to control jobs where the content being inspected is outside of Google Cloud Platform.',
  },
)

export type GooglePrivacyDlpV2HybridOptions = Static<typeof GooglePrivacyDlpV2HybridOptionsSchema>

export const GooglePrivacyDlpV2TimespanConfigSchema = Type.Object(
  {
    enableAutoPopulationOfTimespanConfig: Type.Optional(
      Type.Boolean({
        description:
          'When the job is started by a JobTrigger we will automatically figure out a valid start_time to avoid scanning files that have not been modified since the last time the JobTrigger executed. This will be based on the time of the execution of the last run of the JobTrigger or the timespan end_time used in the last run of the JobTrigger.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Exclude files, tables, or rows newer than this value. If not set, no upper time limit is applied.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Exclude files, tables, or rows older than this value. If not set, no lower time limit is applied.',
      }),
    ),
    timestampField: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2TimespanConfig',
    description:
      'Configuration of the timespan of the items to include in scanning. Currently only supported when inspecting Cloud Storage and BigQuery.',
  },
)

export type GooglePrivacyDlpV2TimespanConfig = Static<typeof GooglePrivacyDlpV2TimespanConfigSchema>

export const GooglePrivacyDlpV2StorageConfigSchema = Type.Object(
  {
    bigQueryOptions: Type.Optional(GooglePrivacyDlpV2BigQueryOptionsSchema),
    cloudStorageOptions: Type.Optional(GooglePrivacyDlpV2CloudStorageOptionsSchema),
    datastoreOptions: Type.Optional(GooglePrivacyDlpV2DatastoreOptionsSchema),
    hybridOptions: Type.Optional(GooglePrivacyDlpV2HybridOptionsSchema),
    timespanConfig: Type.Optional(GooglePrivacyDlpV2TimespanConfigSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2StorageConfig',
    description: 'Shared message indicating Cloud storage type.',
  },
)

export type GooglePrivacyDlpV2StorageConfig = Static<typeof GooglePrivacyDlpV2StorageConfigSchema>

export const GooglePrivacyDlpV2InspectJobConfigSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ActionSchema, {
        description: 'Actions to execute at the completion of the job.',
      }),
    ),
    inspectConfig: Type.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: Type.Optional(
      Type.String({
        description:
          'If provided, will be used as the default for all values in InspectConfig. `inspect_config` will be merged into the values persisted as part of the template.',
      }),
    ),
    storageConfig: Type.Optional(GooglePrivacyDlpV2StorageConfigSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectJobConfig',
    description: 'Controls what and how to inspect for findings.',
  },
)

export type GooglePrivacyDlpV2InspectJobConfig = Static<
  typeof GooglePrivacyDlpV2InspectJobConfigSchema
>

export const GooglePrivacyDlpV2CreateDlpJobRequestSchema = Type.Object(
  {
    inspectJob: Type.Optional(GooglePrivacyDlpV2InspectJobConfigSchema),
    jobId: Type.Optional(
      Type.String({
        description:
          'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
    riskJob: Type.Optional(GooglePrivacyDlpV2RiskAnalysisJobConfigSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2CreateDlpJobRequest',
    description:
      'Request message for CreateDlpJobRequest. Used to initiate long running jobs such as calculating risk metrics or inspecting Google Cloud Storage.',
  },
)

export type GooglePrivacyDlpV2CreateDlpJobRequest = Static<
  typeof GooglePrivacyDlpV2CreateDlpJobRequestSchema
>

export const GooglePrivacyDlpV2InspectTemplateSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Short description (max 256 chars).' })),
    displayName: Type.Optional(Type.String({ description: 'Display name (max 256 chars).' })),
    inspectConfig: Type.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of an inspectTemplate.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectTemplate',
    description:
      'The inspectTemplate contains a configuration (set of types of sensitive data to be detected) to be used anywhere you otherwise would normally specify InspectConfig. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
  },
)

export type GooglePrivacyDlpV2InspectTemplate = Static<
  typeof GooglePrivacyDlpV2InspectTemplateSchema
>

export const GooglePrivacyDlpV2CreateInspectTemplateRequestSchema = Type.Object(
  {
    inspectTemplate: Type.Optional(GooglePrivacyDlpV2InspectTemplateSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
    templateId: Type.Optional(
      Type.String({
        description:
          'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CreateInspectTemplateRequest',
    description: 'Request message for CreateInspectTemplate.',
  },
)

export type GooglePrivacyDlpV2CreateInspectTemplateRequest = Static<
  typeof GooglePrivacyDlpV2CreateInspectTemplateRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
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
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GooglePrivacyDlpV2ErrorSchema = Type.Object(
  {
    details: Type.Optional(GoogleRpcStatusSchema),
    timestamps: Type.Optional(
      Type.Array(Type.String(), { description: 'The times the error occurred.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Error',
    description:
      'Details information about an error encountered during job execution or the results of an unsuccessful activation of the JobTrigger.',
  },
)

export type GooglePrivacyDlpV2Error = Static<typeof GooglePrivacyDlpV2ErrorSchema>

export const GooglePrivacyDlpV2ManualSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2Manual',
    description: 'Job trigger option for hybrid jobs. Jobs must be manually created and finished.',
  },
)

export type GooglePrivacyDlpV2Manual = Static<typeof GooglePrivacyDlpV2ManualSchema>

export const GooglePrivacyDlpV2ScheduleSchema = Type.Object(
  {
    recurrencePeriodDuration: Type.Optional(
      Type.String({
        description:
          'With this option a job is started on a regular periodic basis. For example: every day (86400 seconds). A scheduled start time will be skipped if the previous execution has not ended when its scheduled time occurs. This value must be set to a time duration greater than or equal to 1 day and can be no longer than 60 days.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2Schedule', description: 'Schedule for inspect job triggers.' },
)

export type GooglePrivacyDlpV2Schedule = Static<typeof GooglePrivacyDlpV2ScheduleSchema>

export const GooglePrivacyDlpV2TriggerSchema = Type.Object(
  {
    manual: Type.Optional(GooglePrivacyDlpV2ManualSchema),
    schedule: Type.Optional(GooglePrivacyDlpV2ScheduleSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2Trigger',
    description: 'What event needs to occur for a new job to be started.',
  },
)

export type GooglePrivacyDlpV2Trigger = Static<typeof GooglePrivacyDlpV2TriggerSchema>

export const GooglePrivacyDlpV2JobTriggerSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The creation timestamp of a triggeredJob.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User provided description (max 256 chars)' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Display name (max 100 chars)' })),
    errors: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ErrorSchema, {
        description:
          'Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.',
        readOnly: true,
      }),
    ),
    inspectJob: Type.Optional(GooglePrivacyDlpV2InspectJobConfigSchema),
    lastRunTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp of the last time this trigger executed.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('HEALTHY'),
          Type.Literal('PAUSED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'Required. A status for this trigger.' },
      ),
    ),
    triggers: Type.Optional(
      Type.Array(GooglePrivacyDlpV2TriggerSchema, {
        description:
          "A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.",
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last update timestamp of a triggeredJob.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2JobTrigger',
    description:
      'Contains a configuration to make dlp api calls on a repeating basis. See https://cloud.google.com/dlp/docs/concepts-job-triggers to learn more.',
  },
)

export type GooglePrivacyDlpV2JobTrigger = Static<typeof GooglePrivacyDlpV2JobTriggerSchema>

export const GooglePrivacyDlpV2CreateJobTriggerRequestSchema = Type.Object(
  {
    jobTrigger: Type.Optional(GooglePrivacyDlpV2JobTriggerSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
    triggerId: Type.Optional(
      Type.String({
        description:
          'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CreateJobTriggerRequest',
    description: 'Request message for CreateJobTrigger.',
  },
)

export type GooglePrivacyDlpV2CreateJobTriggerRequest = Static<
  typeof GooglePrivacyDlpV2CreateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema = Type.Object(
  {
    bigQueryField: Type.Optional(GooglePrivacyDlpV2BigQueryFieldSchema),
    cloudStorageFileSet: Type.Optional(GooglePrivacyDlpV2CloudStorageFileSetSchema),
    outputPath: Type.Optional(GooglePrivacyDlpV2CloudStoragePathSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2LargeCustomDictionaryConfig',
    description:
      'Configuration for a custom dictionary created from a data source of any size up to the maximum size defined in the [limits](https://cloud.google.com/dlp/limits) page. The artifacts of dictionary creation are stored in the specified Cloud Storage location. Consider using `CustomInfoType.Dictionary` for smaller dictionaries that satisfy the size requirements.',
  },
)

export type GooglePrivacyDlpV2LargeCustomDictionaryConfig = Static<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeConfigSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the StoredInfoType (max 256 characters).' }),
    ),
    dictionary: Type.Optional(GooglePrivacyDlpV2DictionarySchema),
    displayName: Type.Optional(
      Type.String({ description: 'Display name of the StoredInfoType (max 256 characters).' }),
    ),
    largeCustomDictionary: Type.Optional(GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema),
    regex: Type.Optional(GooglePrivacyDlpV2RegexSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2StoredInfoTypeConfig',
    description:
      'Configuration for stored infoTypes. All fields and subfield are provided by the user. For more information, see https://cloud.google.com/dlp/docs/creating-custom-infotypes.',
  },
)

export type GooglePrivacyDlpV2StoredInfoTypeConfig = Static<
  typeof GooglePrivacyDlpV2StoredInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema = Type.Object(
  {
    config: Type.Optional(GooglePrivacyDlpV2StoredInfoTypeConfigSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
    storedInfoTypeId: Type.Optional(
      Type.String({
        description:
          'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2CreateStoredInfoTypeRequest',
    description: 'Request message for CreateStoredInfoType.',
  },
)

export type GooglePrivacyDlpV2CreateStoredInfoTypeRequest = Static<
  typeof GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema
>

export const GooglePrivacyDlpV2ExportSchema = Type.Object(
  { profileTable: Type.Optional(GooglePrivacyDlpV2BigQueryTableSchema) },
  {
    ref: 'GooglePrivacyDlpV2Export',
    description:
      'If set, the detailed data profiles will be persisted to the location of your choice whenever updated.',
  },
)

export type GooglePrivacyDlpV2Export = Static<typeof GooglePrivacyDlpV2ExportSchema>

export const GooglePrivacyDlpV2PubSubConditionSchema = Type.Object(
  {
    minimumRiskScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROFILE_SCORE_BUCKET_UNSPECIFIED'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM_OR_HIGH'),
        ],
        { description: 'The minimum data risk score that triggers the condition.' },
      ),
    ),
    minimumSensitivityScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROFILE_SCORE_BUCKET_UNSPECIFIED'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM_OR_HIGH'),
        ],
        { description: 'The minimum sensitivity level that triggers the condition.' },
      ),
    ),
  },
  { ref: 'GooglePrivacyDlpV2PubSubCondition', description: 'A condition consisting of a value.' },
)

export type GooglePrivacyDlpV2PubSubCondition = Static<
  typeof GooglePrivacyDlpV2PubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubExpressionsSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2PubSubConditionSchema, {
        description: 'Conditions to apply to the expression.',
      }),
    ),
    logicalOperator: Type.Optional(
      Type.Union(
        [Type.Literal('LOGICAL_OPERATOR_UNSPECIFIED'), Type.Literal('OR'), Type.Literal('AND')],
        { description: 'The operator to apply to the collection of conditions.' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2PubSubExpressions',
    description: 'An expression, consisting of an operator and conditions.',
  },
)

export type GooglePrivacyDlpV2PubSubExpressions = Static<
  typeof GooglePrivacyDlpV2PubSubExpressionsSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubConditionSchema = Type.Object(
  { expressions: Type.Optional(GooglePrivacyDlpV2PubSubExpressionsSchema) },
  {
    ref: 'GooglePrivacyDlpV2DataProfilePubSubCondition',
    description: 'A condition for determining whether a Pub/Sub should be triggered.',
  },
)

export type GooglePrivacyDlpV2DataProfilePubSubCondition = Static<
  typeof GooglePrivacyDlpV2DataProfilePubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubNotificationSchema = Type.Object(
  {
    detailOfMessage: Type.Optional(
      Type.Union(
        [
          Type.Literal('DETAIL_LEVEL_UNSPECIFIED'),
          Type.Literal('TABLE_PROFILE'),
          Type.Literal('RESOURCE_NAME'),
        ],
        {
          description:
            'How much data to include in the Pub/Sub message. If the user wishes to limit the size of the message, they can use resource_name and fetch the profile fields they wish to. Per table profile (not per column).',
        },
      ),
    ),
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('NEW_PROFILE'),
          Type.Literal('CHANGED_PROFILE'),
          Type.Literal('SCORE_INCREASED'),
          Type.Literal('ERROR_CHANGED'),
        ],
        {
          description:
            'The type of event that triggers a Pub/Sub. At most one `PubSubNotification` per EventType is permitted.',
        },
      ),
    ),
    pubsubCondition: Type.Optional(GooglePrivacyDlpV2DataProfilePubSubConditionSchema),
    topic: Type.Optional(
      Type.String({
        description:
          'Cloud Pub/Sub topic to send notifications to. Format is projects/{project}/topics/{topic}.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2PubSubNotification',
    description:
      'Send a Pub/Sub message into the given Pub/Sub topic to connect other systems to data profile generation. The message payload data will be the byte serialization of `DataProfilePubSubMessage`.',
  },
)

export type GooglePrivacyDlpV2PubSubNotification = Static<
  typeof GooglePrivacyDlpV2PubSubNotificationSchema
>

export const GooglePrivacyDlpV2DataProfileActionSchema = Type.Object(
  {
    exportData: Type.Optional(GooglePrivacyDlpV2ExportSchema),
    pubSubNotification: Type.Optional(GooglePrivacyDlpV2PubSubNotificationSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DataProfileAction',
    description: 'A task to execute when a data profile has been generated.',
  },
)

export type GooglePrivacyDlpV2DataProfileAction = Static<
  typeof GooglePrivacyDlpV2DataProfileActionSchema
>

export const GooglePrivacyDlpV2DataProfileLocationSchema = Type.Object(
  {
    folderId: Type.Optional(
      Type.String({ description: 'The ID of the Folder within an organization to scan.' }),
    ),
    organizationId: Type.Optional(
      Type.String({ description: 'The ID of an organization to scan.' }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2DataProfileLocation', description: 'The data that will be profiled.' },
)

export type GooglePrivacyDlpV2DataProfileLocation = Static<
  typeof GooglePrivacyDlpV2DataProfileLocationSchema
>

export const GooglePrivacyDlpV2DataProfileJobConfigSchema = Type.Object(
  {
    dataProfileActions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2DataProfileActionSchema, {
        description: 'Actions to execute at the completion of the job.',
      }),
    ),
    inspectTemplates: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Detection logic for profile generation. Not all template features are used by profiles. FindingLimits, include_quote and exclude_info_types have no impact on data profiling. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region\'s data will not be scanned. For more information, see https://cloud.google.com/dlp/docs/data-profiles#data_residency.',
      }),
    ),
    location: Type.Optional(GooglePrivacyDlpV2DataProfileLocationSchema),
    projectId: Type.Optional(
      Type.String({
        description:
          'The project that will run the scan. The DLP service account that exists within this project must have access to all resources that are profiled, and the Cloud DLP API must be enabled.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DataProfileJobConfig',
    description:
      'Configuration for setting up a job to scan resources for profile generation. Only one data profile configuration may exist per organization, folder, or project. The generated data profiles are retained according to the [data retention policy] (https://cloud.google.com/dlp/docs/data-profiles#retention).',
  },
)

export type GooglePrivacyDlpV2DataProfileJobConfig = Static<
  typeof GooglePrivacyDlpV2DataProfileJobConfigSchema
>

export const GooglePrivacyDlpV2DataProfileConfigSnapshotSchema = Type.Object(
  {
    dataProfileJob: Type.Optional(GooglePrivacyDlpV2DataProfileJobConfigSchema),
    inspectConfig: Type.Optional(GooglePrivacyDlpV2InspectConfigSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DataProfileConfigSnapshot',
    description: 'Snapshot of the configurations used to generate the profile.',
  },
)

export type GooglePrivacyDlpV2DataProfileConfigSnapshot = Static<
  typeof GooglePrivacyDlpV2DataProfileConfigSnapshotSchema
>

export const GooglePrivacyDlpV2DataRiskLevelSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Union(
        [
          Type.Literal('RISK_SCORE_UNSPECIFIED'),
          Type.Literal('RISK_LOW'),
          Type.Literal('RISK_MODERATE'),
          Type.Literal('RISK_HIGH'),
        ],
        { description: 'The score applied to the resource.' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DataRiskLevel',
    description:
      'Score is a summary of all elements in the data profile. A higher number means more risk.',
  },
)

export type GooglePrivacyDlpV2DataRiskLevel = Static<typeof GooglePrivacyDlpV2DataRiskLevelSchema>

export const GooglePrivacyDlpV2OtherInfoTypeSummarySchema = Type.Object(
  {
    estimatedPrevalence: Type.Optional(
      Type.Integer({
        description:
          'Approximate percentage of non-null rows that contained data detected by this infotype.',
      }),
    ),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2OtherInfoTypeSummary',
    description: 'Infotype details for other infoTypes found within a column.',
  },
)

export type GooglePrivacyDlpV2OtherInfoTypeSummary = Static<
  typeof GooglePrivacyDlpV2OtherInfoTypeSummarySchema
>

export const GooglePrivacyDlpV2InfoTypeSummarySchema = Type.Object(
  {
    estimatedPrevalence: Type.Optional(
      Type.Integer({ description: 'Not populated for predicted infotypes.' }),
    ),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2InfoTypeSummary',
    description: 'The infoType details for this column.',
  },
)

export type GooglePrivacyDlpV2InfoTypeSummary = Static<
  typeof GooglePrivacyDlpV2InfoTypeSummarySchema
>

export const GooglePrivacyDlpV2ProfileStatusSchema = Type.Object(
  {
    status: Type.Optional(GoogleRpcStatusSchema),
    timestamp: Type.Optional(
      Type.String({ description: 'Time when the profile generation status was updated' }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2ProfileStatus' },
)

export type GooglePrivacyDlpV2ProfileStatus = Static<typeof GooglePrivacyDlpV2ProfileStatusSchema>

export const GooglePrivacyDlpV2SensitivityScoreSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Union(
        [
          Type.Literal('SENSITIVITY_SCORE_UNSPECIFIED'),
          Type.Literal('SENSITIVITY_LOW'),
          Type.Literal('SENSITIVITY_MODERATE'),
          Type.Literal('SENSITIVITY_HIGH'),
        ],
        { description: 'The score applied to the resource.' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2SensitivityScore',
    description:
      'Score is a summary of all elements in the data profile. A higher number means more sensitive.',
  },
)

export type GooglePrivacyDlpV2SensitivityScore = Static<
  typeof GooglePrivacyDlpV2SensitivityScoreSchema
>

export const GooglePrivacyDlpV2TableDataProfileSchema = Type.Object(
  {
    configSnapshot: Type.Optional(GooglePrivacyDlpV2DataProfileConfigSnapshotSchema),
    createTime: Type.Optional(
      Type.String({ description: 'The time at which the table was created.' }),
    ),
    dataRiskLevel: Type.Optional(GooglePrivacyDlpV2DataRiskLevelSchema),
    datasetId: Type.Optional(Type.String({ description: 'The BigQuery dataset ID.' })),
    datasetLocation: Type.Optional(
      Type.String({
        description:
          "The BigQuery location where the dataset's data is stored. See https://cloud.google.com/bigquery/docs/locations for supported locations.",
      }),
    ),
    datasetProjectId: Type.Optional(
      Type.String({ description: 'The GCP project ID that owns the BigQuery dataset.' }),
    ),
    encryptionStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_STATUS_UNSPECIFIED'),
          Type.Literal('ENCRYPTION_GOOGLE_MANAGED'),
          Type.Literal('ENCRYPTION_CUSTOMER_MANAGED'),
        ],
        { description: 'How the table is encrypted.' },
      ),
    ),
    expirationTime: Type.Optional(
      Type.String({ description: 'Optional. The time when this table expires.' }),
    ),
    failedColumnCount: Type.Optional(
      Type.String({
        description: 'The number of columns skipped in the table because of an error.',
      }),
    ),
    fullResource: Type.Optional(
      Type.String({
        description:
          'The resource name of the table. https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    lastModifiedTime: Type.Optional(
      Type.String({ description: 'The time when this table was last modified' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the profile.' })),
    otherInfoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2OtherInfoTypeSummarySchema, {
        description: "Other infoTypes found in this table's data.",
      }),
    ),
    predictedInfoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeSummarySchema, {
        description: "The infoTypes predicted from this table's data.",
      }),
    ),
    profileLastGenerated: Type.Optional(
      Type.String({ description: 'The last time the profile was generated.' }),
    ),
    profileStatus: Type.Optional(GooglePrivacyDlpV2ProfileStatusSchema),
    projectDataProfile: Type.Optional(
      Type.String({ description: 'The resource name to the project data profile for this table.' }),
    ),
    resourceLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The labels applied to the resource at the time the profile was generated.',
      }),
    ),
    resourceVisibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_VISIBILITY_UNSPECIFIED'),
          Type.Literal('RESOURCE_VISIBILITY_PUBLIC'),
          Type.Literal('RESOURCE_VISIBILITY_RESTRICTED'),
        ],
        { description: 'How broadly a resource has been shared.' },
      ),
    ),
    rowCount: Type.Optional(
      Type.String({
        description:
          'Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.',
      }),
    ),
    scannedColumnCount: Type.Optional(
      Type.String({ description: 'The number of columns profiled in the table.' }),
    ),
    sensitivityScore: Type.Optional(GooglePrivacyDlpV2SensitivityScoreSchema),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('RUNNING'), Type.Literal('DONE')],
        { description: 'State of a profile.' },
      ),
    ),
    tableId: Type.Optional(Type.String({ description: 'The BigQuery table ID.' })),
    tableSizeBytes: Type.Optional(
      Type.String({ description: 'The size of the table when the profile was generated.' }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2TableDataProfile', description: 'The profile for a scanned table.' },
)

export type GooglePrivacyDlpV2TableDataProfile = Static<
  typeof GooglePrivacyDlpV2TableDataProfileSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubMessageSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('NEW_PROFILE'),
          Type.Literal('CHANGED_PROFILE'),
          Type.Literal('SCORE_INCREASED'),
          Type.Literal('ERROR_CHANGED'),
        ],
        { description: 'The event that caused the Pub/Sub message to be sent.' },
      ),
    ),
    profile: Type.Optional(GooglePrivacyDlpV2TableDataProfileSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DataProfilePubSubMessage',
    description:
      'Pub/Sub topic message for a DataProfileAction.PubSubNotification event. To receive a message of protocol buffer schema type, convert the message data to an object of this proto class.',
  },
)

export type GooglePrivacyDlpV2DataProfilePubSubMessage = Static<
  typeof GooglePrivacyDlpV2DataProfilePubSubMessageSchema
>

export const GooglePrivacyDlpV2TimeZoneSchema = Type.Object(
  {
    offsetMinutes: Type.Optional(
      Type.Integer({
        description:
          'Set only if the offset can be determined. Positive for time ahead of UTC. E.g. For "UTC-9", this value is -540.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2TimeZone', description: 'Time zone of the date time object.' },
)

export type GooglePrivacyDlpV2TimeZone = Static<typeof GooglePrivacyDlpV2TimeZoneSchema>

export const GooglePrivacyDlpV2DateTimeSchema = Type.Object(
  {
    date: Type.Optional(GoogleTypeDateSchema),
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Day of week' },
      ),
    ),
    time: Type.Optional(GoogleTypeTimeOfDaySchema),
    timeZone: Type.Optional(GooglePrivacyDlpV2TimeZoneSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DateTime',
    description: 'Message for a date time object. e.g. 2018-01-01, 5th August.',
  },
)

export type GooglePrivacyDlpV2DateTime = Static<typeof GooglePrivacyDlpV2DateTimeSchema>

export const GooglePrivacyDlpV2DeidentifyContentRequestSchema = Type.Object(
  {
    deidentifyConfig: Type.Optional(GooglePrivacyDlpV2DeidentifyConfigSchema),
    deidentifyTemplateName: Type.Optional(
      Type.String({
        description:
          'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    inspectConfig: Type.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: Type.Optional(
      Type.String({
        description:
          'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    item: Type.Optional(GooglePrivacyDlpV2ContentItemSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DeidentifyContentRequest',
    description: 'Request to de-identify a ContentItem.',
  },
)

export type GooglePrivacyDlpV2DeidentifyContentRequest = Static<
  typeof GooglePrivacyDlpV2DeidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2SummaryResultSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFORMATION_RESULT_CODE_UNSPECIFIED'),
          Type.Literal('SUCCESS'),
          Type.Literal('ERROR'),
        ],
        { description: 'Outcome of the transformation.' },
      ),
    ),
    count: Type.Optional(
      Type.String({ description: 'Number of transformations counted by this result.' }),
    ),
    details: Type.Optional(
      Type.String({
        description:
          "A place for warnings or errors to show up if a transformation didn't work as expected.",
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2SummaryResult',
    description:
      'A collection that informs the user the number of times a particular `TransformationResultCode` and error details occurred.',
  },
)

export type GooglePrivacyDlpV2SummaryResult = Static<typeof GooglePrivacyDlpV2SummaryResultSchema>

export const GooglePrivacyDlpV2TransformationSummarySchema = Type.Object(
  {
    field: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
    fieldTransformations: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FieldTransformationSchema, {
        description:
          'The field transformation that was applied. If multiple field transformations are requested for a single field, this list will contain all of them; otherwise, only one is supplied.',
      }),
    ),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    recordSuppress: Type.Optional(GooglePrivacyDlpV2RecordSuppressionSchema),
    results: Type.Optional(
      Type.Array(GooglePrivacyDlpV2SummaryResultSchema, {
        description: 'Collection of all transformations that took place or had an error.',
      }),
    ),
    transformation: Type.Optional(GooglePrivacyDlpV2PrimitiveTransformationSchema),
    transformedBytes: Type.Optional(
      Type.String({ description: 'Total size in bytes that were transformed in some way.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TransformationSummary',
    description:
      "Summary of a single transformation. Only one of 'transformation', 'field_transformation', or 'record_suppress' will be set.",
  },
)

export type GooglePrivacyDlpV2TransformationSummary = Static<
  typeof GooglePrivacyDlpV2TransformationSummarySchema
>

export const GooglePrivacyDlpV2TransformationOverviewSchema = Type.Object(
  {
    transformationSummaries: Type.Optional(
      Type.Array(GooglePrivacyDlpV2TransformationSummarySchema, {
        description: 'Transformations applied to the dataset.',
      }),
    ),
    transformedBytes: Type.Optional(
      Type.String({ description: 'Total size in bytes that were transformed in some way.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TransformationOverview',
    description: 'Overview of the modifications that occurred.',
  },
)

export type GooglePrivacyDlpV2TransformationOverview = Static<
  typeof GooglePrivacyDlpV2TransformationOverviewSchema
>

export const GooglePrivacyDlpV2DeidentifyContentResponseSchema = Type.Object(
  {
    item: Type.Optional(GooglePrivacyDlpV2ContentItemSchema),
    overview: Type.Optional(GooglePrivacyDlpV2TransformationOverviewSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2DeidentifyContentResponse',
    description: 'Results of de-identifying a ContentItem.',
  },
)

export type GooglePrivacyDlpV2DeidentifyContentResponse = Static<
  typeof GooglePrivacyDlpV2DeidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2RequestedOptionsSchema = Type.Object(
  {
    jobConfig: Type.Optional(GooglePrivacyDlpV2InspectJobConfigSchema),
    snapshotInspectTemplate: Type.Optional(GooglePrivacyDlpV2InspectTemplateSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2RequestedOptions',
    description: 'Snapshot of the inspection configuration.',
  },
)

export type GooglePrivacyDlpV2RequestedOptions = Static<
  typeof GooglePrivacyDlpV2RequestedOptionsSchema
>

export const GooglePrivacyDlpV2HybridInspectStatisticsSchema = Type.Object(
  {
    abortedCount: Type.Optional(
      Type.String({
        description:
          'The number of hybrid inspection requests aborted because the job ran out of quota or was ended before they could be processed.',
      }),
    ),
    pendingCount: Type.Optional(
      Type.String({
        description:
          'The number of hybrid requests currently being processed. Only populated when called via method `getDlpJob`. A burst of traffic may cause hybrid inspect requests to be enqueued. Processing will take place as quickly as possible, but resource limitations may impact how long a request is enqueued for.',
      }),
    ),
    processedCount: Type.Optional(
      Type.String({
        description: 'The number of hybrid inspection requests processed within this job.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2HybridInspectStatistics',
    description: 'Statistics related to processing hybrid inspect requests.',
  },
)

export type GooglePrivacyDlpV2HybridInspectStatistics = Static<
  typeof GooglePrivacyDlpV2HybridInspectStatisticsSchema
>

export const GooglePrivacyDlpV2InfoTypeStatsSchema = Type.Object(
  {
    count: Type.Optional(Type.String({ description: 'Number of findings for this infoType.' })),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2InfoTypeStats',
    description: 'Statistics regarding a specific InfoType.',
  },
)

export type GooglePrivacyDlpV2InfoTypeStats = Static<typeof GooglePrivacyDlpV2InfoTypeStatsSchema>

export const GooglePrivacyDlpV2ResultSchema = Type.Object(
  {
    hybridStats: Type.Optional(GooglePrivacyDlpV2HybridInspectStatisticsSchema),
    infoTypeStats: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeStatsSchema, {
        description:
          'Statistics of how many instances of each info type were found during inspect job.',
      }),
    ),
    processedBytes: Type.Optional(
      Type.String({ description: 'Total size in bytes that were processed.' }),
    ),
    totalEstimatedBytes: Type.Optional(
      Type.String({ description: 'Estimate of the number of bytes to process.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Result',
    description: 'All result fields mentioned below are updated while the job is processing.',
  },
)

export type GooglePrivacyDlpV2Result = Static<typeof GooglePrivacyDlpV2ResultSchema>

export const GooglePrivacyDlpV2InspectDataSourceDetailsSchema = Type.Object(
  {
    requestedOptions: Type.Optional(GooglePrivacyDlpV2RequestedOptionsSchema),
    result: Type.Optional(GooglePrivacyDlpV2ResultSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectDataSourceDetails',
    description: 'The results of an inspect DataSource job.',
  },
)

export type GooglePrivacyDlpV2InspectDataSourceDetails = Static<
  typeof GooglePrivacyDlpV2InspectDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2DlpJobSchema = Type.Object(
  {
    actionDetails: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ActionDetailsSchema, {
        description: 'Events that should occur after the job has completed.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Time when the job was created.' })),
    endTime: Type.Optional(Type.String({ description: 'Time when the job finished.' })),
    errors: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ErrorSchema, {
        description: 'A stream of errors encountered running the job.',
      }),
    ),
    inspectDetails: Type.Optional(GooglePrivacyDlpV2InspectDataSourceDetailsSchema),
    jobTriggerName: Type.Optional(
      Type.String({
        description:
          'If created by a job trigger, the resource name of the trigger that instantiated the job.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The server-assigned name.' })),
    riskDetails: Type.Optional(GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema),
    startTime: Type.Optional(Type.String({ description: 'Time when the job started.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('JOB_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
          Type.Literal('CANCELED'),
          Type.Literal('FAILED'),
          Type.Literal('ACTIVE'),
        ],
        { description: 'State of a job.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DLP_JOB_TYPE_UNSPECIFIED'),
          Type.Literal('INSPECT_JOB'),
          Type.Literal('RISK_ANALYSIS_JOB'),
        ],
        { description: 'The type of job.' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2DlpJob',
    description: 'Combines all of the information about a DLP job.',
  },
)

export type GooglePrivacyDlpV2DlpJob = Static<typeof GooglePrivacyDlpV2DlpJobSchema>

export const GooglePrivacyDlpV2RangeSchema = Type.Object(
  {
    end: Type.Optional(
      Type.String({ description: 'Index of the last character of the range (exclusive).' }),
    ),
    start: Type.Optional(
      Type.String({ description: 'Index of the first character of the range (inclusive).' }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2Range', description: 'Generic half-open interval [start, end)' },
)

export type GooglePrivacyDlpV2Range = Static<typeof GooglePrivacyDlpV2RangeSchema>

export const GooglePrivacyDlpV2LocationSchema = Type.Object(
  {
    byteRange: Type.Optional(GooglePrivacyDlpV2RangeSchema),
    codepointRange: Type.Optional(GooglePrivacyDlpV2RangeSchema),
    container: Type.Optional(GooglePrivacyDlpV2ContainerSchema),
    contentLocations: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ContentLocationSchema, {
        description:
          'List of nested objects pointing to the precise location of the finding within the file or record.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2Location', description: 'Specifies the location of the finding.' },
)

export type GooglePrivacyDlpV2Location = Static<typeof GooglePrivacyDlpV2LocationSchema>

export const GooglePrivacyDlpV2QuoteInfoSchema = Type.Object(
  { dateTime: Type.Optional(GooglePrivacyDlpV2DateTimeSchema) },
  {
    ref: 'GooglePrivacyDlpV2QuoteInfo',
    description: 'Message for infoType-dependent details parsed from quote.',
  },
)

export type GooglePrivacyDlpV2QuoteInfo = Static<typeof GooglePrivacyDlpV2QuoteInfoSchema>

export const GooglePrivacyDlpV2FindingSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Timestamp when finding was detected.' })),
    findingId: Type.Optional(Type.String({ description: 'The unique finding id.' })),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    jobCreateTime: Type.Optional(
      Type.String({ description: 'Time the job started that produced this finding.' }),
    ),
    jobName: Type.Optional(Type.String({ description: 'The job that stored the finding.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels associated with this `Finding`. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      }),
    ),
    likelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Confidence of how likely it is that the `info_type` is correct.' },
      ),
    ),
    location: Type.Optional(GooglePrivacyDlpV2LocationSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name in format projects/{project}/locations/{location}/findings/{finding} Populated only when viewing persisted findings.',
      }),
    ),
    quote: Type.Optional(
      Type.String({
        description:
          'The content that was found. Even if the content is not textual, it may be converted to a textual representation here. Provided if `include_quote` is true and the finding is less than or equal to 4096 bytes long. If the finding exceeds 4096 bytes in length, the quote may be omitted.',
      }),
    ),
    quoteInfo: Type.Optional(GooglePrivacyDlpV2QuoteInfoSchema),
    resourceName: Type.Optional(Type.String({ description: 'The job that stored the finding.' })),
    triggerName: Type.Optional(
      Type.String({ description: 'Job trigger name, if applicable, for this finding.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2Finding',
    description: 'Represents a piece of potentially sensitive content.',
  },
)

export type GooglePrivacyDlpV2Finding = Static<typeof GooglePrivacyDlpV2FindingSchema>

export const GooglePrivacyDlpV2FinishDlpJobRequestSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2FinishDlpJobRequest',
    description: 'The request message for finishing a DLP hybrid job.',
  },
)

export type GooglePrivacyDlpV2FinishDlpJobRequest = Static<
  typeof GooglePrivacyDlpV2FinishDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridFindingDetailsSchema = Type.Object(
  {
    containerDetails: Type.Optional(GooglePrivacyDlpV2ContainerSchema),
    fileOffset: Type.Optional(
      Type.String({
        description:
          'Offset in bytes of the line, from the beginning of the file, where the finding is located. Populate if the item being scanned is only part of a bigger item, such as a shard of a file and you want to track the absolute position of the finding.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels to represent user provided metadata about the data being inspected. If configured by the job, some key values may be required. The labels associated with `Finding`\'s produced by hybrid inspection. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      }),
    ),
    rowOffset: Type.Optional(
      Type.String({
        description:
          'Offset of the row for tables. Populate if the row(s) being scanned are part of a bigger dataset and you want to keep track of their absolute position.',
      }),
    ),
    tableOptions: Type.Optional(GooglePrivacyDlpV2TableOptionsSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2HybridFindingDetails',
    description: 'Populate to associate additional data with each finding.',
  },
)

export type GooglePrivacyDlpV2HybridFindingDetails = Static<
  typeof GooglePrivacyDlpV2HybridFindingDetailsSchema
>

export const GooglePrivacyDlpV2HybridContentItemSchema = Type.Object(
  {
    findingDetails: Type.Optional(GooglePrivacyDlpV2HybridFindingDetailsSchema),
    item: Type.Optional(GooglePrivacyDlpV2ContentItemSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2HybridContentItem',
    description:
      'An individual hybrid item to inspect. Will be stored temporarily during processing.',
  },
)

export type GooglePrivacyDlpV2HybridContentItem = Static<
  typeof GooglePrivacyDlpV2HybridContentItemSchema
>

export const GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema = Type.Object(
  { hybridItem: Type.Optional(GooglePrivacyDlpV2HybridContentItemSchema) },
  {
    ref: 'GooglePrivacyDlpV2HybridInspectDlpJobRequest',
    description: 'Request to search for potentially sensitive info in a custom location.',
  },
)

export type GooglePrivacyDlpV2HybridInspectDlpJobRequest = Static<
  typeof GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema = Type.Object(
  { hybridItem: Type.Optional(GooglePrivacyDlpV2HybridContentItemSchema) },
  {
    ref: 'GooglePrivacyDlpV2HybridInspectJobTriggerRequest',
    description: 'Request to search for potentially sensitive info in a custom location.',
  },
)

export type GooglePrivacyDlpV2HybridInspectJobTriggerRequest = Static<
  typeof GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectResponseSchema = Type.Object(
  {},
  {
    ref: 'GooglePrivacyDlpV2HybridInspectResponse',
    description: 'Quota exceeded errors will be thrown once quota has been met.',
  },
)

export type GooglePrivacyDlpV2HybridInspectResponse = Static<
  typeof GooglePrivacyDlpV2HybridInspectResponseSchema
>

export const GooglePrivacyDlpV2ImageRedactionConfigSchema = Type.Object(
  {
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    redactAllText: Type.Optional(
      Type.Boolean({
        description:
          'If true, all text found in the image, regardless whether it matches an info_type, is redacted. Only one should be provided.',
      }),
    ),
    redactionColor: Type.Optional(GooglePrivacyDlpV2ColorSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2ImageRedactionConfig',
    description: 'Configuration for determining how redaction of images should occur.',
  },
)

export type GooglePrivacyDlpV2ImageRedactionConfig = Static<
  typeof GooglePrivacyDlpV2ImageRedactionConfigSchema
>

export const GooglePrivacyDlpV2InfoTypeCategorySchema = Type.Object(
  {
    industryCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('INDUSTRY_UNSPECIFIED'),
          Type.Literal('FINANCE'),
          Type.Literal('HEALTH'),
          Type.Literal('TELECOMMUNICATIONS'),
        ],
        { description: 'The group of relevant businesses where this infoType is commonly used' },
      ),
    ),
    locationCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCATION_UNSPECIFIED'),
          Type.Literal('GLOBAL'),
          Type.Literal('ARGENTINA'),
          Type.Literal('AUSTRALIA'),
          Type.Literal('BELGIUM'),
          Type.Literal('BRAZIL'),
          Type.Literal('CANADA'),
          Type.Literal('CHILE'),
          Type.Literal('CHINA'),
          Type.Literal('COLOMBIA'),
          Type.Literal('CROATIA'),
          Type.Literal('DENMARK'),
          Type.Literal('FRANCE'),
          Type.Literal('FINLAND'),
          Type.Literal('GERMANY'),
          Type.Literal('HONG_KONG'),
          Type.Literal('INDIA'),
          Type.Literal('INDONESIA'),
          Type.Literal('IRELAND'),
          Type.Literal('ISRAEL'),
          Type.Literal('ITALY'),
          Type.Literal('JAPAN'),
          Type.Literal('KOREA'),
          Type.Literal('MEXICO'),
          Type.Literal('NEW_ZEALAND'),
          Type.Literal('THE_NETHERLANDS'),
          Type.Literal('NORWAY'),
          Type.Literal('PARAGUAY'),
          Type.Literal('PERU'),
          Type.Literal('POLAND'),
          Type.Literal('PORTUGAL'),
          Type.Literal('SINGAPORE'),
          Type.Literal('SOUTH_AFRICA'),
          Type.Literal('SPAIN'),
          Type.Literal('SWEDEN'),
          Type.Literal('TAIWAN'),
          Type.Literal('THAILAND'),
          Type.Literal('TURKEY'),
          Type.Literal('UNITED_KINGDOM'),
          Type.Literal('UNITED_STATES'),
          Type.Literal('URUGUAY'),
          Type.Literal('VENEZUELA'),
          Type.Literal('INTERNAL'),
        ],
        {
          description:
            'The region or country that issued the ID or document represented by the infoType.',
        },
      ),
    ),
    typeCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('PII'),
          Type.Literal('SPII'),
          Type.Literal('DEMOGRAPHIC'),
          Type.Literal('CREDENTIAL'),
          Type.Literal('GOVERNMENT_ID'),
          Type.Literal('DOCUMENT'),
          Type.Literal('CONTEXTUAL_INFORMATION'),
        ],
        { description: 'The class of identifiers where this infoType belongs' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InfoTypeCategory',
    description:
      'Classification of infoTypes to organize them according to geographic location, industry, and data type.',
  },
)

export type GooglePrivacyDlpV2InfoTypeCategory = Static<
  typeof GooglePrivacyDlpV2InfoTypeCategorySchema
>

export const GooglePrivacyDlpV2VersionDescriptionSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the version.' })),
    version: Type.Optional(Type.String({ description: 'Name of the version' })),
  },
  {
    ref: 'GooglePrivacyDlpV2VersionDescription',
    description: 'Details about each available version for an infotype.',
  },
)

export type GooglePrivacyDlpV2VersionDescription = Static<
  typeof GooglePrivacyDlpV2VersionDescriptionSchema
>

export const GooglePrivacyDlpV2InfoTypeDescriptionSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeCategorySchema, {
        description: 'The category of the infoType.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Description of the infotype. Translated when language is provided in the request.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Human readable form of the infoType name.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Internal name of the infoType.' })),
    sensitivityScore: Type.Optional(GooglePrivacyDlpV2SensitivityScoreSchema),
    supportedBy: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ENUM_TYPE_UNSPECIFIED'),
          Type.Literal('INSPECT'),
          Type.Literal('RISK_ANALYSIS'),
        ]),
        { description: 'Which parts of the API supports this InfoType.' },
      ),
    ),
    versions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2VersionDescriptionSchema, {
        description: 'A list of available versions for the infotype.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2InfoTypeDescription', description: 'InfoType description.' },
)

export type GooglePrivacyDlpV2InfoTypeDescription = Static<
  typeof GooglePrivacyDlpV2InfoTypeDescriptionSchema
>

export const GooglePrivacyDlpV2InspectContentRequestSchema = Type.Object(
  {
    inspectConfig: Type.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: Type.Optional(
      Type.String({
        description:
          'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    item: Type.Optional(GooglePrivacyDlpV2ContentItemSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectContentRequest',
    description: 'Request to search for potentially sensitive info in a ContentItem.',
  },
)

export type GooglePrivacyDlpV2InspectContentRequest = Static<
  typeof GooglePrivacyDlpV2InspectContentRequestSchema
>

export const GooglePrivacyDlpV2InspectResultSchema = Type.Object(
  {
    findings: Type.Optional(
      Type.Array(GooglePrivacyDlpV2FindingSchema, { description: 'List of findings for an item.' }),
    ),
    findingsTruncated: Type.Optional(
      Type.Boolean({
        description:
          'If true, then this item might have more findings than were returned, and the findings returned are an arbitrary subset of all findings. The findings list might be truncated because the input items were too large, or because the server reached the maximum amount of resources allowed for a single API call. For best results, divide the input into smaller batches.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2InspectResult',
    description: 'All the findings for a single scanned item.',
  },
)

export type GooglePrivacyDlpV2InspectResult = Static<typeof GooglePrivacyDlpV2InspectResultSchema>

export const GooglePrivacyDlpV2InspectContentResponseSchema = Type.Object(
  { result: Type.Optional(GooglePrivacyDlpV2InspectResultSchema) },
  {
    ref: 'GooglePrivacyDlpV2InspectContentResponse',
    description: 'Results of inspecting an item.',
  },
)

export type GooglePrivacyDlpV2InspectContentResponse = Static<
  typeof GooglePrivacyDlpV2InspectContentResponseSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema = Type.Object(
  {
    approxNumPhrases: Type.Optional(
      Type.String({ description: 'Approximate number of distinct phrases in the dictionary.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2LargeCustomDictionaryStats',
    description: 'Summary statistics of a custom dictionary.',
  },
)

export type GooglePrivacyDlpV2LargeCustomDictionaryStats = Static<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema
>

export const GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema = Type.Object(
  {
    deidentifyTemplates: Type.Optional(
      Type.Array(GooglePrivacyDlpV2DeidentifyTemplateSchema, {
        description:
          'List of deidentify templates, up to page_size in ListDeidentifyTemplatesRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the next page is available then the next page token to be used in following ListDeidentifyTemplates request.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ListDeidentifyTemplatesResponse',
    description: 'Response message for ListDeidentifyTemplates.',
  },
)

export type GooglePrivacyDlpV2ListDeidentifyTemplatesResponse = Static<
  typeof GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListDlpJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(GooglePrivacyDlpV2DlpJobSchema, {
        description: 'A list of DlpJobs that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ListDlpJobsResponse',
    description: 'The response message for listing DLP jobs.',
  },
)

export type GooglePrivacyDlpV2ListDlpJobsResponse = Static<
  typeof GooglePrivacyDlpV2ListDlpJobsResponseSchema
>

export const GooglePrivacyDlpV2ListInfoTypesResponseSchema = Type.Object(
  {
    infoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InfoTypeDescriptionSchema, {
        description: 'Set of sensitive infoTypes.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ListInfoTypesResponse',
    description: 'Response to the ListInfoTypes request.',
  },
)

export type GooglePrivacyDlpV2ListInfoTypesResponse = Static<
  typeof GooglePrivacyDlpV2ListInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2ListInspectTemplatesResponseSchema = Type.Object(
  {
    inspectTemplates: Type.Optional(
      Type.Array(GooglePrivacyDlpV2InspectTemplateSchema, {
        description: 'List of inspectTemplates, up to page_size in ListInspectTemplatesRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the next page is available then the next page token to be used in following ListInspectTemplates request.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ListInspectTemplatesResponse',
    description: 'Response message for ListInspectTemplates.',
  },
)

export type GooglePrivacyDlpV2ListInspectTemplatesResponse = Static<
  typeof GooglePrivacyDlpV2ListInspectTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListJobTriggersResponseSchema = Type.Object(
  {
    jobTriggers: Type.Optional(
      Type.Array(GooglePrivacyDlpV2JobTriggerSchema, {
        description: 'List of triggeredJobs, up to page_size in ListJobTriggersRequest.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the next page is available then the next page token to be used in following ListJobTriggers request.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ListJobTriggersResponse',
    description: 'Response message for ListJobTriggers.',
  },
)

export type GooglePrivacyDlpV2ListJobTriggersResponse = Static<
  typeof GooglePrivacyDlpV2ListJobTriggersResponseSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeStatsSchema = Type.Object(
  { largeCustomDictionary: Type.Optional(GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema) },
  { ref: 'GooglePrivacyDlpV2StoredInfoTypeStats', description: 'Statistics for a StoredInfoType.' },
)

export type GooglePrivacyDlpV2StoredInfoTypeStats = Static<
  typeof GooglePrivacyDlpV2StoredInfoTypeStatsSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeVersionSchema = Type.Object(
  {
    config: Type.Optional(GooglePrivacyDlpV2StoredInfoTypeConfigSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Create timestamp of the version. Read-only, determined by the system when the version is created.',
      }),
    ),
    errors: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ErrorSchema, {
        description:
          "Errors that occurred when creating this storedInfoType version, or anomalies detected in the storedInfoType data that render it unusable. Only the five most recent errors will be displayed, with the most recent error appearing first. For example, some of the data for stored custom dictionaries is put in the user's Cloud Storage bucket, and if this data is modified or deleted by the user or another system, the dictionary becomes invalid. If any errors occur, fix the problem indicated by the error message and use the UpdateStoredInfoType API method to create another version of the storedInfoType to continue using it, reusing the same `config` if it was not the source of the error.",
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STORED_INFO_TYPE_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('READY'),
          Type.Literal('FAILED'),
          Type.Literal('INVALID'),
        ],
        {
          description:
            'Stored info type version state. Read-only, updated by the system during dictionary creation.',
        },
      ),
    ),
    stats: Type.Optional(GooglePrivacyDlpV2StoredInfoTypeStatsSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2StoredInfoTypeVersion',
    description:
      'Version of a StoredInfoType, including the configuration used to build it, create timestamp, and current state.',
  },
)

export type GooglePrivacyDlpV2StoredInfoTypeVersion = Static<
  typeof GooglePrivacyDlpV2StoredInfoTypeVersionSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeSchema = Type.Object(
  {
    currentVersion: Type.Optional(GooglePrivacyDlpV2StoredInfoTypeVersionSchema),
    name: Type.Optional(Type.String({ description: 'Resource name.' })),
    pendingVersions: Type.Optional(
      Type.Array(GooglePrivacyDlpV2StoredInfoTypeVersionSchema, {
        description: 'Pending versions of the stored info type. Empty if no versions are pending.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2StoredInfoType',
    description:
      'StoredInfoType resource message that contains information about the current version and any pending updates.',
  },
)

export type GooglePrivacyDlpV2StoredInfoType = Static<typeof GooglePrivacyDlpV2StoredInfoTypeSchema>

export const GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the next page is available then the next page token to be used in following ListStoredInfoTypes request.',
      }),
    ),
    storedInfoTypes: Type.Optional(
      Type.Array(GooglePrivacyDlpV2StoredInfoTypeSchema, {
        description: 'List of storedInfoTypes, up to page_size in ListStoredInfoTypesRequest.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ListStoredInfoTypesResponse',
    description: 'Response message for ListStoredInfoTypes.',
  },
)

export type GooglePrivacyDlpV2ListStoredInfoTypesResponse = Static<
  typeof GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2RecordTransformationSchema = Type.Object(
  {
    containerTimestamp: Type.Optional(
      Type.String({ description: 'Findings container modification timestamp, if applicable.' }),
    ),
    containerVersion: Type.Optional(
      Type.String({
        description: 'Container version, if available ("generation" for Cloud Storage).',
      }),
    ),
    fieldId: Type.Optional(GooglePrivacyDlpV2FieldIdSchema),
  },
  { ref: 'GooglePrivacyDlpV2RecordTransformation' },
)

export type GooglePrivacyDlpV2RecordTransformation = Static<
  typeof GooglePrivacyDlpV2RecordTransformationSchema
>

export const GooglePrivacyDlpV2RedactImageRequestSchema = Type.Object(
  {
    byteItem: Type.Optional(GooglePrivacyDlpV2ByteContentItemSchema),
    imageRedactionConfigs: Type.Optional(
      Type.Array(GooglePrivacyDlpV2ImageRedactionConfigSchema, {
        description: 'The configuration for specifying what content to redact from images.',
      }),
    ),
    includeFindings: Type.Optional(
      Type.Boolean({
        description: 'Whether the response should include findings along with the redacted image.',
      }),
    ),
    inspectConfig: Type.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2RedactImageRequest',
    description:
      'Request to search for potentially sensitive info in an image and redact it by covering it with a colored rectangle.',
  },
)

export type GooglePrivacyDlpV2RedactImageRequest = Static<
  typeof GooglePrivacyDlpV2RedactImageRequestSchema
>

export const GooglePrivacyDlpV2RedactImageResponseSchema = Type.Object(
  {
    extractedText: Type.Optional(
      Type.String({
        description:
          "If an image was being inspected and the InspectConfig's include_quote was set to true, then this field will include all text, if any, that was found in the image.",
      }),
    ),
    inspectResult: Type.Optional(GooglePrivacyDlpV2InspectResultSchema),
    redactedImage: Type.Optional(
      Type.String({
        description: 'The redacted image. The type will be the same as the original image.',
      }),
    ),
  },
  { ref: 'GooglePrivacyDlpV2RedactImageResponse', description: 'Results of redacting an image.' },
)

export type GooglePrivacyDlpV2RedactImageResponse = Static<
  typeof GooglePrivacyDlpV2RedactImageResponseSchema
>

export const GooglePrivacyDlpV2ReidentifyContentRequestSchema = Type.Object(
  {
    inspectConfig: Type.Optional(GooglePrivacyDlpV2InspectConfigSchema),
    inspectTemplateName: Type.Optional(
      Type.String({
        description:
          'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
    item: Type.Optional(GooglePrivacyDlpV2ContentItemSchema),
    locationId: Type.Optional(
      Type.String({ description: 'Deprecated. This field has no effect.' }),
    ),
    reidentifyConfig: Type.Optional(GooglePrivacyDlpV2DeidentifyConfigSchema),
    reidentifyTemplateName: Type.Optional(
      Type.String({
        description:
          'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2ReidentifyContentRequest',
    description: 'Request to re-identify an item.',
  },
)

export type GooglePrivacyDlpV2ReidentifyContentRequest = Static<
  typeof GooglePrivacyDlpV2ReidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2ReidentifyContentResponseSchema = Type.Object(
  {
    item: Type.Optional(GooglePrivacyDlpV2ContentItemSchema),
    overview: Type.Optional(GooglePrivacyDlpV2TransformationOverviewSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2ReidentifyContentResponse',
    description: 'Results of re-identifying an item.',
  },
)

export type GooglePrivacyDlpV2ReidentifyContentResponse = Static<
  typeof GooglePrivacyDlpV2ReidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2TransformationDescriptionSchema = Type.Object(
  {
    condition: Type.Optional(
      Type.String({
        description:
          'A human-readable string representation of the `RecordCondition` corresponding to this transformation. Set if a `RecordCondition` was used to determine whether or not to apply this transformation. Examples: * (age_field > 85) * (age_field <= 18) * (zip_field exists) * (zip_field == 01234) && (city_field != "Springville") * (zip_field == 01234) && (age_field <= 18) && (city_field exists)',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the transformation. This is empty for a RECORD_SUPPRESSION, or is the output of calling toString() on the `PrimitiveTransformation` protocol buffer message for any other type of transformation.',
      }),
    ),
    infoType: Type.Optional(GooglePrivacyDlpV2InfoTypeSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFORMATION_TYPE_UNSPECIFIED'),
          Type.Literal('RECORD_SUPPRESSION'),
          Type.Literal('REPLACE_VALUE'),
          Type.Literal('REPLACE_DICTIONARY'),
          Type.Literal('REDACT'),
          Type.Literal('CHARACTER_MASK'),
          Type.Literal('CRYPTO_REPLACE_FFX_FPE'),
          Type.Literal('FIXED_SIZE_BUCKETING'),
          Type.Literal('BUCKETING'),
          Type.Literal('REPLACE_WITH_INFO_TYPE'),
          Type.Literal('TIME_PART'),
          Type.Literal('CRYPTO_HASH'),
          Type.Literal('DATE_SHIFT'),
          Type.Literal('CRYPTO_DETERMINISTIC_CONFIG'),
          Type.Literal('REDACT_IMAGE'),
        ],
        { description: 'The transformation type.' },
      ),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TransformationDescription',
    description: 'A flattened description of a `PrimitiveTransformation` or `RecordSuppression`.',
  },
)

export type GooglePrivacyDlpV2TransformationDescription = Static<
  typeof GooglePrivacyDlpV2TransformationDescriptionSchema
>

export const GooglePrivacyDlpV2TransformationResultStatusSchema = Type.Object(
  {
    details: Type.Optional(GoogleRpcStatusSchema),
    resultStatusType: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_TYPE_UNSPECIFIED'),
          Type.Literal('INVALID_TRANSFORM'),
          Type.Literal('BIGQUERY_MAX_ROW_SIZE_EXCEEDED'),
          Type.Literal('METADATA_UNRETRIEVABLE'),
          Type.Literal('SUCCESS'),
        ],
        {
          description:
            'Transformation result status type, this will be either SUCCESS, or it will be the reason for why the transformation was not completely successful.',
        },
      ),
    ),
  },
  { ref: 'GooglePrivacyDlpV2TransformationResultStatus' },
)

export type GooglePrivacyDlpV2TransformationResultStatus = Static<
  typeof GooglePrivacyDlpV2TransformationResultStatusSchema
>

export const GooglePrivacyDlpV2TransformationLocationSchema = Type.Object(
  {
    containerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFORM_UNKNOWN_CONTAINER'),
          Type.Literal('TRANSFORM_BODY'),
          Type.Literal('TRANSFORM_METADATA'),
          Type.Literal('TRANSFORM_TABLE'),
        ],
        {
          description:
            'Information about the functionality of the container where this finding occurred, if available.',
        },
      ),
    ),
    findingId: Type.Optional(
      Type.String({
        description:
          'For infotype transformations, link to the corresponding findings ID so that location information does not need to be duplicated. Each findings ID correlates to an entry in the findings output table, this table only gets created when users specify to save findings (add the save findings action to the request).',
      }),
    ),
    recordTransformation: Type.Optional(GooglePrivacyDlpV2RecordTransformationSchema),
  },
  {
    ref: 'GooglePrivacyDlpV2TransformationLocation',
    description: 'Specifies the location of a transformation.',
  },
)

export type GooglePrivacyDlpV2TransformationLocation = Static<
  typeof GooglePrivacyDlpV2TransformationLocationSchema
>

export const GooglePrivacyDlpV2TransformationDetailsSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.String({
        description:
          'The top level name of the container where the transformation is located (this will be the source file name or table name).',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({ description: 'The name of the job that completed the transformation.' }),
    ),
    statusDetails: Type.Optional(GooglePrivacyDlpV2TransformationResultStatusSchema),
    transformation: Type.Optional(
      Type.Array(GooglePrivacyDlpV2TransformationDescriptionSchema, {
        description:
          'Description of transformation. This would only contain more than one element if there were multiple matching transformations and which one to apply was ambiguous. Not set for states that contain no transformation, currently only state that contains no transformation is TransformationResultStateType.METADATA_UNRETRIEVABLE.',
      }),
    ),
    transformationLocation: Type.Optional(GooglePrivacyDlpV2TransformationLocationSchema),
    transformedBytes: Type.Optional(
      Type.String({
        description:
          'The number of bytes that were transformed. If transformation was unsuccessful or did not take place because there was no content to transform, this will be zero.',
      }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2TransformationDetails',
    description:
      'Details about a single transformation. This object contains a description of the transformation, information about whether the transformation was successfully applied, and the precise location where the transformation occurred. These details are stored in a user-specified BigQuery table.',
  },
)

export type GooglePrivacyDlpV2TransformationDetails = Static<
  typeof GooglePrivacyDlpV2TransformationDetailsSchema
>

export const GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema = Type.Object(
  {
    deidentifyTemplate: Type.Optional(GooglePrivacyDlpV2DeidentifyTemplateSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Mask to control which fields get updated.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2UpdateDeidentifyTemplateRequest',
    description: 'Request message for UpdateDeidentifyTemplate.',
  },
)

export type GooglePrivacyDlpV2UpdateDeidentifyTemplateRequest = Static<
  typeof GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema = Type.Object(
  {
    inspectTemplate: Type.Optional(GooglePrivacyDlpV2InspectTemplateSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Mask to control which fields get updated.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2UpdateInspectTemplateRequest',
    description: 'Request message for UpdateInspectTemplate.',
  },
)

export type GooglePrivacyDlpV2UpdateInspectTemplateRequest = Static<
  typeof GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateJobTriggerRequestSchema = Type.Object(
  {
    jobTrigger: Type.Optional(GooglePrivacyDlpV2JobTriggerSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Mask to control which fields get updated.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2UpdateJobTriggerRequest',
    description: 'Request message for UpdateJobTrigger.',
  },
)

export type GooglePrivacyDlpV2UpdateJobTriggerRequest = Static<
  typeof GooglePrivacyDlpV2UpdateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema = Type.Object(
  {
    config: Type.Optional(GooglePrivacyDlpV2StoredInfoTypeConfigSchema),
    updateMask: Type.Optional(
      Type.String({ description: 'Mask to control which fields get updated.' }),
    ),
  },
  {
    ref: 'GooglePrivacyDlpV2UpdateStoredInfoTypeRequest',
    description: 'Request message for UpdateStoredInfoType.',
  },
)

export type GooglePrivacyDlpV2UpdateStoredInfoTypeRequest = Static<
  typeof GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema
>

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
