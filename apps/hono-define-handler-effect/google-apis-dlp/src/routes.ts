import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GooglePrivacyDlpV2TransformationConfigSchema = Schema.Struct({
  deidentifyTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'De-identify template. If this template is specified, it will serve as the default de-identify template. This template cannot contain `record_transformations` since it can be used for unstructured content such as free-form text files. If this template is not set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify unstructured content.',
    }),
  ),
  imageRedactTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Image redact template. If this template is specified, it will serve as the de-identify template for images. If this template is not set, all findings in the image will be redacted with a black box.',
    }),
  ),
  structuredDeidentifyTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Structured de-identify template. If this template is specified, it will serve as the de-identify template for structured content such as delimited files and tables. If this template is not set but the `deidentify_template` is set, then `deidentify_template` will also apply to the structured content. If neither template is set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify structured content.',
    }),
  ),
}).annotate({
  description:
    'User specified templates and configs for how to deidentify structured, unstructures, and image files. User must provide either a unstructured deidentify template or at least one redact image config.',
})

export type GooglePrivacyDlpV2TransformationConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationConfigSchema
>

export const GooglePrivacyDlpV2BigQueryTableSchema = Schema.Struct({
  datasetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dataset ID of the table.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Cloud Platform project ID of the project containing the table. If omitted, project ID is inferred from the API call.',
    }),
  ),
  tableId: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the table.' })),
}).annotate({
  description:
    'Message defining the location of a BigQuery table. A table is uniquely identified by its project_id, dataset_id, and table_name. Within a query a table is often referenced with a string in the format of: `:.` or `..`.',
})

export type GooglePrivacyDlpV2BigQueryTable = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2BigQueryTableSchema
>

export const GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema = Schema.Struct({
  table: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description:
        'The BigQuery table in which to store the output. This may be an existing table or in a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_transformation_details_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details.',
    }),
  ),
}).annotate({ description: 'Config for storing transformation details.' })

export type GooglePrivacyDlpV2TransformationDetailsStorageConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema
>

export const GooglePrivacyDlpV2DeidentifySchema = Schema.Struct({
  cloudStorageOutput: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. User settable Cloud Storage bucket and folders to store de-identified files. This field must be set for cloud storage deidentification. The output Cloud Storage bucket must be different from the input bucket. De-identified files will overwrite files in the output path. Form of: gs://bucket/folder/ or gs://bucket',
    }),
  ),
  fileTypesToTransform: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        "List of user-specified file type groups to transform. If specified, only the files with these filetypes will be transformed. If empty, all supported files will be transformed. Supported types may be automatically added over time. If a file type is set in this field that isn't supported by the Deidentify action then the job will fail and will not be successfully created/started. Currently the only filetypes supported are: IMAGES, TEXT_FILES, CSV, TSV.",
    }),
  ),
  transformationConfig: Schema.optionalKey(
    GooglePrivacyDlpV2TransformationConfigSchema.annotate({
      description:
        'User specified deidentify templates and configs for structured, unstructured, and image files.',
    }),
  ),
  transformationDetailsStorageConfig: Schema.optionalKey(
    GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema.annotate({
      description:
        'Config for storing transformation details. This is separate from the de-identified content, and contains metadata about the successful transformations and/or failures that occurred while de-identifying. This needs to be set in order for users to access information about the status of each transformation (see TransformationDetails message for more information about what is noted).',
    }),
  ),
}).annotate({
  description:
    'Create a de-identified copy of the requested table or files. A TransformationDetail will be created for each transformation. If any rows in BigQuery are skipped during de-identification (transformation errors or row size exceeds BigQuery insert API limits) they are placed in the failure output table. If the original row exceeds the BigQuery insert API limit it will be truncated when written to the failure output table. The failure output table can be set in the action.deidentify.output.big_query_output.deidentified_failure_output_table field, if no table is set, a table will be automatically created in the same project and dataset as the original table. Compatible with: Inspect',
})

export type GooglePrivacyDlpV2Deidentify = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeidentifySchema
>

export const GooglePrivacyDlpV2JobNotificationEmailsSchema = Schema.Struct({}).annotate({
  description:
    'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
})

export type GooglePrivacyDlpV2JobNotificationEmails = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2JobNotificationEmailsSchema
>

export const GooglePrivacyDlpV2PublishToPubSubSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud Pub/Sub topic to send notifications to. The topic must have given publishing access rights to the DLP API service account executing the long running DlpJob sending the notifications. Format is projects/{project}/topics/{topic}.',
    }),
  ),
}).annotate({
  description:
    "Publish a message into a given Pub/Sub topic when DlpJob has completed. The message contains a single field, `DlpJobName`, which is equal to the finished job's [`DlpJob.name`](https://cloud.google.com/dlp/docs/reference/rest/v2/projects.dlpJobs#DlpJob). Compatible with: Inspect, Risk",
})

export type GooglePrivacyDlpV2PublishToPubSub = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PublishToPubSubSchema
>

export const GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema = Schema.Struct({}).annotate(
  {
    description:
      'Publish findings of a DlpJob to Data Catalog. In Data Catalog, tag templates are applied to the resource that Cloud DLP scanned. Data Catalog tag templates are stored in the same project and region where the BigQuery table exists. For Cloud DLP to create and apply the tag template, the Cloud DLP service agent must have the `roles/datacatalog.tagTemplateOwner` permission on the project. The tag template contains fields summarizing the results of the DlpJob. Any field values previously written by another DlpJob are deleted. InfoType naming patterns are strictly enforced when using this feature. Findings are persisted in Data Catalog storage and are governed by service-specific policies for Data Catalog. For more information, see [Service Specific Terms](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. This action is allowed only if all resources being scanned are BigQuery tables. Compatible with: Inspect',
  },
)

export type GooglePrivacyDlpV2PublishFindingsToCloudDataCatalog = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema
>

export const GooglePrivacyDlpV2PublishSummaryToCsccSchema = Schema.Struct({}).annotate({
  description:
    'Publish the result summary of a DlpJob to [Security Command Center](https://cloud.google.com/security-command-center). This action is available for only projects that belong to an organization. This action publishes the count of finding instances and their infoTypes. The summary of findings are persisted in Security Command Center and are governed by [service-specific policies for Security Command Center](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. Compatible with: Inspect',
})

export type GooglePrivacyDlpV2PublishSummaryToCscc = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PublishSummaryToCsccSchema
>

export const GooglePrivacyDlpV2PublishToStackdriverSchema = Schema.Struct({}).annotate({
  description:
    "Enable Stackdriver metric dlp.googleapis.com/finding_count. This will publish a metric to stack driver on each infotype requested and how many findings were found for it. CustomDetectors will be bucketed as 'Custom' under the Stackdriver label 'info_type'.",
})

export type GooglePrivacyDlpV2PublishToStackdriver = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PublishToStackdriverSchema
>

export const GooglePrivacyDlpV2OutputStorageConfigSchema = Schema.Struct({
  outputSchema: Schema.optionalKey(
    Schema.Literals([
      'OUTPUT_SCHEMA_UNSPECIFIED',
      'BASIC_COLUMNS',
      'GCS_COLUMNS',
      'DATASTORE_COLUMNS',
      'BIG_QUERY_COLUMNS',
      'ALL_COLUMNS',
    ]).annotate({
      description:
        'Schema used for writing the findings for Inspect jobs. This field is only used for Inspect and must be unspecified for Risk jobs. Columns are derived from the `Finding` object. If appending to an existing table, any columns from the predefined schema that are missing will be added. No columns in the existing table will be deleted. If unspecified, then all available columns will be used for a new table or an (existing) table with no schema, and no changes will be made to an existing table that has a schema. Only for use with external storage.',
    }),
  ),
  table: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description:
        'Store findings in an existing table or a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details. For Inspect, each column in an existing output table must have the same name, type, and mode of a field in the `Finding` object. For Risk, an existing output table should be the output of a previous Risk analysis job run on the same source table, with the same privacy metric and quasi-identifiers. Risk jobs that analyze the same table but compute a different privacy metric, or use different sets of quasi-identifiers, cannot store their results in the same table.',
    }),
  ),
}).annotate({ description: 'Cloud repository for storing output.' })

export type GooglePrivacyDlpV2OutputStorageConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2OutputStorageConfigSchema
>

export const GooglePrivacyDlpV2SaveFindingsSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    GooglePrivacyDlpV2OutputStorageConfigSchema.annotate({
      description: 'Location to store findings outside of DLP.',
    }),
  ),
}).annotate({
  description:
    'If set, the detailed findings will be persisted to the specified OutputStorageConfig. Only a single instance of this action can be specified. Compatible with: Inspect, Risk',
})

export type GooglePrivacyDlpV2SaveFindings = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2SaveFindingsSchema
>

export const GooglePrivacyDlpV2ActionSchema = Schema.Struct({
  deidentify: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifySchema.annotate({
      description: 'Create a de-identified copy of the input data.',
    }),
  ),
  jobNotificationEmails: Schema.optionalKey(
    GooglePrivacyDlpV2JobNotificationEmailsSchema.annotate({
      description:
        'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
    }),
  ),
  pubSub: Schema.optionalKey(
    GooglePrivacyDlpV2PublishToPubSubSchema.annotate({
      description: 'Publish a notification to a Pub/Sub topic.',
    }),
  ),
  publishFindingsToCloudDataCatalog: Schema.optionalKey(
    GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema.annotate({
      description: 'Publish findings to Cloud Datahub.',
    }),
  ),
  publishSummaryToCscc: Schema.optionalKey(
    GooglePrivacyDlpV2PublishSummaryToCsccSchema.annotate({
      description: 'Publish summary to Cloud Security Command Center (Alpha).',
    }),
  ),
  publishToStackdriver: Schema.optionalKey(
    GooglePrivacyDlpV2PublishToStackdriverSchema.annotate({
      description: 'Enable Stackdriver metric dlp.googleapis.com/finding_count.',
    }),
  ),
  saveFindings: Schema.optionalKey(
    GooglePrivacyDlpV2SaveFindingsSchema.annotate({
      description: 'Save resulting findings in a provided location.',
    }),
  ),
}).annotate({
  description:
    'A task to execute on the completion of a job. See https://cloud.google.com/dlp/docs/concepts-actions to learn more.',
})

export type GooglePrivacyDlpV2Action = Schema.Schema.Type<typeof GooglePrivacyDlpV2ActionSchema>

export const GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema = Schema.Struct({
  transformationCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of successfully applied transformations.' }),
  ),
  transformationErrorCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of errors encountered while trying to apply transformations.',
    }),
  ),
  transformedBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total size in bytes that were transformed in some way.',
    }),
  ),
}).annotate({ description: 'Summary of what was modified during a transformation.' })

export type GooglePrivacyDlpV2DeidentifyDataSourceStats = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema
>

export const GooglePrivacyDlpV2AllInfoTypesSchema = Schema.Struct({}).annotate({
  description: 'Apply transformation to all findings.',
})

export type GooglePrivacyDlpV2AllInfoTypes = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2AllInfoTypesSchema
>

export const GooglePrivacyDlpV2AllTextSchema = Schema.Struct({}).annotate({
  description: 'Apply to all text.',
})

export type GooglePrivacyDlpV2AllText = Schema.Schema.Type<typeof GooglePrivacyDlpV2AllTextSchema>

export const GooglePrivacyDlpV2ColorSchema = Schema.Struct({
  blue: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of blue in the color as a value in the interval [0, 1].',
    }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of green in the color as a value in the interval [0, 1].',
    }),
  ),
  red: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'The amount of red in the color as a value in the interval [0, 1].',
    }),
  ),
}).annotate({ description: 'Represents a color in the RGB color space.' })

export type GooglePrivacyDlpV2Color = Schema.Schema.Type<typeof GooglePrivacyDlpV2ColorSchema>

export const GooglePrivacyDlpV2InfoTypeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the information type. Either a name of your choosing when creating a CustomInfoType, or one of the names listed at https://cloud.google.com/dlp/docs/infotypes-reference when specifying a built-in type. When sending Cloud DLP results to Data Catalog, infoType names should conform to the pattern `[A-Za-z0-9$_-]{1,64}`.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional version name for this InfoType.' }),
  ),
}).annotate({ description: 'Type of information detected by the API.' })

export type GooglePrivacyDlpV2InfoType = Schema.Schema.Type<typeof GooglePrivacyDlpV2InfoTypeSchema>

export const GooglePrivacyDlpV2SelectedInfoTypesSchema = Schema.Struct({
  infoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeSchema).annotate({
      description:
        'Required. InfoTypes to apply the transformation to. Required. Provided InfoType must be unique within the ImageTransformations message.',
    }),
  ),
}).annotate({ description: 'Apply transformation to the selected info_types.' })

export type GooglePrivacyDlpV2SelectedInfoTypes = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2SelectedInfoTypesSchema
>

export const GooglePrivacyDlpV2ImageTransformationSchema = Schema.Struct({
  allInfoTypes: Schema.optionalKey(
    GooglePrivacyDlpV2AllInfoTypesSchema.annotate({
      description:
        "Apply transformation to all findings not specified in other ImageTransformation's selected_info_types. Only one instance is allowed within the ImageTransformations message.",
    }),
  ),
  allText: Schema.optionalKey(
    GooglePrivacyDlpV2AllTextSchema.annotate({
      description:
        "Apply transformation to all text that doesn't match an infoType. Only one instance is allowed within the ImageTransformations message.",
    }),
  ),
  redactionColor: Schema.optionalKey(
    GooglePrivacyDlpV2ColorSchema.annotate({
      description:
        'The color to use when redacting content from an image. If not specified, the default is black.',
    }),
  ),
  selectedInfoTypes: Schema.optionalKey(
    GooglePrivacyDlpV2SelectedInfoTypesSchema.annotate({
      description: 'Apply transformation to the selected info_types.',
    }),
  ),
}).annotate({ description: 'Configuration for determining how redaction of images should occur.' })

export type GooglePrivacyDlpV2ImageTransformation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ImageTransformationSchema
>

export const GooglePrivacyDlpV2ImageTransformationsSchema = Schema.Struct({
  transforms: Schema.optionalKey(Schema.Array(GooglePrivacyDlpV2ImageTransformationSchema)),
}).annotate({ description: 'A type of transformation that is applied over images.' })

export type GooglePrivacyDlpV2ImageTransformations = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ImageTransformationsSchema
>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type GoogleTypeTimeOfDay = Schema.Schema.Type<typeof GoogleTypeTimeOfDaySchema>

export const GooglePrivacyDlpV2ValueSchema = Schema.Struct({
  booleanValue: Schema.optionalKey(Schema.Boolean.annotate({ description: 'boolean' })),
  dateValue: Schema.optionalKey(GoogleTypeDateSchema.annotate({ description: 'date' })),
  dayOfWeekValue: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'day of week' }),
  ),
  floatValue: Schema.optionalKey(Schema.Number.annotate({ description: 'float' })),
  integerValue: Schema.optionalKey(Schema.String.annotate({ description: 'integer' })),
  stringValue: Schema.optionalKey(Schema.String.annotate({ description: 'string' })),
  timeValue: Schema.optionalKey(GoogleTypeTimeOfDaySchema.annotate({ description: 'time of day' })),
  timestampValue: Schema.optionalKey(Schema.String.annotate({ description: 'timestamp' })),
}).annotate({
  description:
    "Set of primitive values supported by the system. Note that for the purposes of inspection or transformation, the number of bytes considered to comprise a 'Value' is based on its representation as a UTF-8 encoded string. For example, if 'integer_value' is set to 123456789, the number of bytes would be counted as 9, even though an int64 only holds up to 8 bytes of data.",
})

export type GooglePrivacyDlpV2Value = Schema.Schema.Type<typeof GooglePrivacyDlpV2ValueSchema>

export const GooglePrivacyDlpV2BucketSchema = Schema.Struct({
  max: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description: 'Upper bound of the range, exclusive; type must match min.',
    }),
  ),
  min: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description: 'Lower bound of the range, inclusive. Type should be the same as max if used.',
    }),
  ),
  replacementValue: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description: 'Required. Replacement value for this bucket.',
    }),
  ),
}).annotate({ description: 'Bucket is represented as a range, along with replacement values.' })

export type GooglePrivacyDlpV2Bucket = Schema.Schema.Type<typeof GooglePrivacyDlpV2BucketSchema>

export const GooglePrivacyDlpV2BucketingConfigSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2BucketSchema).annotate({
      description: 'Set of buckets. Ranges must be non-overlapping.',
    }),
  ),
}).annotate({
  description:
    'Generalization function that buckets values based on ranges. The ranges and replacement values are dynamically provided by the user for custom behavior, such as 1-30 -> LOW 31-65 -> MEDIUM 66-100 -> HIGH This can be used on data of type: number, long, string, timestamp. If the bound `Value` type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
})

export type GooglePrivacyDlpV2BucketingConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2BucketingConfigSchema
>

export const GooglePrivacyDlpV2CharsToIgnoreSchema = Schema.Struct({
  charactersToSkip: Schema.optionalKey(
    Schema.String.annotate({ description: 'Characters to not transform when masking.' }),
  ),
  commonCharactersToIgnore: Schema.optionalKey(
    Schema.Literals([
      'COMMON_CHARS_TO_IGNORE_UNSPECIFIED',
      'NUMERIC',
      'ALPHA_UPPER_CASE',
      'ALPHA_LOWER_CASE',
      'PUNCTUATION',
      'WHITESPACE',
    ]).annotate({
      description:
        'Common characters to not transform when masking. Useful to avoid removing punctuation.',
    }),
  ),
}).annotate({
  description:
    'Characters to skip when doing deidentification of a value. These will be left alone and skipped.',
})

export type GooglePrivacyDlpV2CharsToIgnore = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CharsToIgnoreSchema
>

export const GooglePrivacyDlpV2CharacterMaskConfigSchema = Schema.Struct({
  charactersToIgnore: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2CharsToIgnoreSchema).annotate({
      description:
        'When masking a string, items in this list will be skipped when replacing characters. For example, if the input string is `555-555-5555` and you instruct Cloud DLP to skip `-` and mask 5 characters with `*`, Cloud DLP returns `***-**5-5555`.',
    }),
  ),
  maskingCharacter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Character to use to mask the sensitive values—for example, `*` for an alphabetic string such as a name, or `0` for a numeric string such as ZIP code or credit card number. This string must have a length of 1. If not supplied, this value defaults to `*` for strings, and `0` for digits.',
    }),
  ),
  numberToMask: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of characters to mask. If not set, all matching chars will be masked. Skipped characters do not count towards this tally. If `number_to_mask` is negative, this denotes inverse masking. Cloud DLP masks all but a number of characters. For example, suppose you have the following values: - `masking_character` is `*` - `number_to_mask` is `-4` - `reverse_order` is `false` - `CharsToIgnore` includes `-` - Input string is `1234-5678-9012-3456` The resulting de-identified string is `****-****-****-3456`. Cloud DLP masks all but the last four characters. If `reverse_order` is `true`, all but the first four characters are masked as `1234-****-****-****`.',
    }),
  ),
  reverseOrder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mask characters in reverse order. For example, if `masking_character` is `0`, `number_to_mask` is `14`, and `reverse_order` is `false`, then the input string `1234-5678-9012-3456` is masked as `00000000000000-3456`. If `masking_character` is `*`, `number_to_mask` is `3`, and `reverse_order` is `true`, then the string `12345` is masked as `12***`.',
    }),
  ),
}).annotate({
  description:
    "Partially mask a string by replacing a given number of characters with a fixed character. Masking can start from the beginning or end of the string. This can be used on data of any type (numbers, longs, and so on) and when de-identifying structured data we'll attempt to preserve the original data's type. (This allows you to take a long like 123 and modify it to a string like **3.",
})

export type GooglePrivacyDlpV2CharacterMaskConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CharacterMaskConfigSchema
>

export const GooglePrivacyDlpV2FieldIdSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name describing the field.' })),
}).annotate({ description: 'General identifier of a data field in a storage service.' })

export type GooglePrivacyDlpV2FieldId = Schema.Schema.Type<typeof GooglePrivacyDlpV2FieldIdSchema>

export const GooglePrivacyDlpV2KmsWrappedCryptoKeySchema = Schema.Struct({
  cryptoKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The resource name of the KMS CryptoKey to use for unwrapping.',
    }),
  ),
  wrappedKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The wrapped data crypto key.' }),
  ),
}).annotate({
  description:
    'Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. Authorization requires the following IAM permissions when sending a request to perform a crypto transformation using a KMS-wrapped crypto key: dlp.kms.encrypt For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key). Note: When you use Cloud KMS for cryptographic operations, [charges apply](https://cloud.google.com/kms/pricing).',
})

export type GooglePrivacyDlpV2KmsWrappedCryptoKey = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KmsWrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2TransientCryptoKeySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the key. This is an arbitrary string used to differentiate different keys. A unique key is generated per name: two separate `TransientCryptoKey` protos share the same generated key if their names are the same. When the data crypto key is generated, this name is not used in any way (repeating the api call will result in a different key being generated).',
    }),
  ),
}).annotate({
  description:
    'Use this to have a random data crypto key generated. It will be discarded after the request finishes.',
})

export type GooglePrivacyDlpV2TransientCryptoKey = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransientCryptoKeySchema
>

export const GooglePrivacyDlpV2UnwrappedCryptoKeySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. A 128/192/256 bit key.' }),
  ),
}).annotate({
  description:
    'Using raw keys is prone to security risks due to accidentally leaking the key. Choose another type of key if possible.',
})

export type GooglePrivacyDlpV2UnwrappedCryptoKey = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2UnwrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2CryptoKeySchema = Schema.Struct({
  kmsWrapped: Schema.optionalKey(
    GooglePrivacyDlpV2KmsWrappedCryptoKeySchema.annotate({
      description: 'Key wrapped using Cloud KMS',
    }),
  ),
  transient: Schema.optionalKey(
    GooglePrivacyDlpV2TransientCryptoKeySchema.annotate({ description: 'Transient crypto key' }),
  ),
  unwrapped: Schema.optionalKey(
    GooglePrivacyDlpV2UnwrappedCryptoKeySchema.annotate({ description: 'Unwrapped crypto key' }),
  ),
}).annotate({
  description:
    'This is a data encryption key (DEK) (as opposed to a key encryption key (KEK) stored by Cloud Key Management Service (Cloud KMS). When using Cloud KMS to wrap or unwrap a DEK, be sure to set an appropriate IAM policy on the KEK to ensure an attacker cannot unwrap the DEK.',
})

export type GooglePrivacyDlpV2CryptoKey = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CryptoKeySchema
>

export const GooglePrivacyDlpV2CryptoDeterministicConfigSchema = Schema.Struct({
  context: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        'A context may be used for higher security and maintaining referential integrity such that the same identifier in two different contexts will be given a distinct surrogate. The context is appended to plaintext value being encrypted. On decryption the provided context is validated against the value used during encryption. If a context was provided during encryption, same context must be provided during decryption as well. If the context is not set, plaintext would be used as is for encryption. If the context is set but: 1. there is no record present when transforming a given value or 2. the field is not present when transforming a given value, plaintext would be used as is for encryption. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s.',
    }),
  ),
  cryptoKey: Schema.optionalKey(
    GooglePrivacyDlpV2CryptoKeySchema.annotate({
      description:
        'The key used by the encryption function. For deterministic encryption using AES-SIV, the provided key is internally expanded to 64 bytes prior to use.',
    }),
  ),
  surrogateInfoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        "The custom info type to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom info type followed by the number of characters comprising the surrogate. The following scheme defines the format: {info type name}({surrogate character count}):{surrogate} For example, if the name of custom info type is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom info type 'Surrogate'. This facilitates reversal of the surrogate when it occurs in free text. Note: For record transformations where the entire cell in a table is being transformed, surrogates are not mandatory. Surrogates are used to denote the location of the token and are necessary for re-identification in free form text. In order for inspection to work properly, the name of this info type must not occur naturally anywhere in your data; otherwise, inspection may either - reverse a surrogate that does not correspond to an actual identifier - be unable to parse the surrogate and result in an error Therefore, choose your custom info type name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE.",
    }),
  ),
}).annotate({
  description:
    'Pseudonymization method that generates deterministic encryption for the given input. Outputs a base64 encoded representation of the encrypted output. Uses AES-SIV based on the RFC https://tools.ietf.org/html/rfc5297.',
})

export type GooglePrivacyDlpV2CryptoDeterministicConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CryptoDeterministicConfigSchema
>

export const GooglePrivacyDlpV2CryptoHashConfigSchema = Schema.Struct({
  cryptoKey: Schema.optionalKey(
    GooglePrivacyDlpV2CryptoKeySchema.annotate({
      description: 'The key used by the hash function.',
    }),
  ),
}).annotate({
  description:
    'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. The key size must be either 32 or 64 bytes. Outputs a base64 encoded representation of the hashed output (for example, L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=). Currently, only string and integer values can be hashed. See https://cloud.google.com/dlp/docs/pseudonymization to learn more.',
})

export type GooglePrivacyDlpV2CryptoHashConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CryptoHashConfigSchema
>

export const GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema = Schema.Struct({
  commonAlphabet: Schema.optionalKey(
    Schema.Literals([
      'FFX_COMMON_NATIVE_ALPHABET_UNSPECIFIED',
      'NUMERIC',
      'HEXADECIMAL',
      'UPPER_CASE_ALPHA_NUMERIC',
      'ALPHA_NUMERIC',
    ]).annotate({ description: 'Common alphabets.' }),
  ),
  context: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        "The 'tweak', a context may be used for higher security since the same identifier in two different contexts won't be given the same surrogate. If the context is not set, a default tweak will be used. If the context is set but: 1. there is no record present when transforming a given value or 1. the field is not present when transforming a given value, a default tweak will be used. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s. Currently, the referenced field may be of value type integer or string. The tweak is constructed as a sequence of bytes in big endian byte order such that: - a 64 bit integer is encoded followed by a single byte of value 1 - a string is encoded in UTF-8 format followed by a single byte of value 2",
    }),
  ),
  cryptoKey: Schema.optionalKey(
    GooglePrivacyDlpV2CryptoKeySchema.annotate({
      description: 'Required. The key used by the encryption algorithm.',
    }),
  ),
  customAlphabet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is supported by mapping these to the alphanumeric characters that the FFX mode natively supports. This happens before/after encryption/decryption. Each character listed must appear only once. Number of characters must be in the range [2, 95]. This must be encoded as ASCII. The order of characters does not matter. The full list of allowed characters is: 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ~`!@#$%^&*()_-+={[}]|\\:;"\'<,>.?/',
    }),
  ),
  radix: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The native way to select the alphabet. Must be in the range [2, 95].',
    }),
  ),
  surrogateInfoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        "The custom infoType to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom infoType followed by the number of characters comprising the surrogate. The following scheme defines the format: info_type_name(surrogate_character_count):surrogate For example, if the name of custom infoType is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom infoType [`SurrogateType`](https://cloud.google.com/dlp/docs/reference/rest/v2/InspectConfig#surrogatetype). This facilitates reversal of the surrogate when it occurs in free text. In order for inspection to work properly, the name of this infoType must not occur naturally anywhere in your data; otherwise, inspection may find a surrogate that does not correspond to an actual identifier. Therefore, choose your custom infoType name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE",
    }),
  ),
}).annotate({
  description:
    'Replaces an identifier with a surrogate using Format Preserving Encryption (FPE) with the FFX mode of operation; however when used in the `ReidentifyContent` API method, it serves the opposite function by reversing the surrogate back into the original identifier. The identifier must be encoded as ASCII. For a given crypto key and context, the same identifier will be replaced with the same surrogate. Identifiers must be at least two characters long. In the case that the identifier is the empty string, it will be skipped. See https://cloud.google.com/dlp/docs/pseudonymization to learn more. Note: We recommend using CryptoDeterministicConfig for all use cases which do not require preserving the input alphabet space and size, plus warrant referential integrity.',
})

export type GooglePrivacyDlpV2CryptoReplaceFfxFpeConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema
>

export const GooglePrivacyDlpV2DateShiftConfigSchema = Schema.Struct({
  context: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        'Points to the field that contains the context, for example, an entity id. If set, must also set cryptoKey. If set, shift will be consistent for the given context.',
    }),
  ),
  cryptoKey: Schema.optionalKey(
    GooglePrivacyDlpV2CryptoKeySchema.annotate({
      description:
        'Causes the shift to be computed based on this key and the context. This results in the same shift for the same context and crypto_key. If set, must also set context. Can only be applied to table items.',
    }),
  ),
  lowerBoundDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. For example, -5 means shift date to at most 5 days back in the past.',
    }),
  ),
  upperBoundDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. Range of shift in days. Actual shift will be selected at random within this range (inclusive ends). Negative means shift to earlier in time. Must not be more than 365250 days (1000 years) each direction. For example, 3 means shift date to at most 3 days into the future.',
    }),
  ),
}).annotate({
  description:
    'Shifts dates by random number of days, with option to be consistent for the same context. See https://cloud.google.com/dlp/docs/concepts-date-shifting to learn more.',
})

export type GooglePrivacyDlpV2DateShiftConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DateShiftConfigSchema
>

export const GooglePrivacyDlpV2FixedSizeBucketingConfigSchema = Schema.Struct({
  bucketSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Size of each bucket (except for minimum and maximum buckets). So if `lower_bound` = 10, `upper_bound` = 89, and `bucket_size` = 10, then the following buckets would be used: -10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-89, 89+. Precision up to 2 decimals works.',
    }),
  ),
  lowerBound: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description:
        'Required. Lower bound value of buckets. All values less than `lower_bound` are grouped together into a single bucket; for example if `lower_bound` = 10, then all values less than 10 are replaced with the value "-10".',
    }),
  ),
  upperBound: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description:
        'Required. Upper bound value of buckets. All values greater than upper_bound are grouped together into a single bucket; for example if `upper_bound` = 89, then all values greater than 89 are replaced with the value "89+".',
    }),
  ),
}).annotate({
  description:
    'Buckets values based on fixed size ranges. The Bucketing transformation can provide all of this functionality, but requires more configuration. This message is provided as a convenience to the user for simple bucketing strategies. The transformed value will be a hyphenated string of {lower_bound}-{upper_bound}. For example, if lower_bound = 10 and upper_bound = 20, all values that are within this bucket will be replaced with "10-20". This can be used on data of type: double, long. If the bound Value type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
})

export type GooglePrivacyDlpV2FixedSizeBucketingConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2FixedSizeBucketingConfigSchema
>

export const GooglePrivacyDlpV2RedactConfigSchema = Schema.Struct({}).annotate({
  description:
    "Redact a given value. For example, if used with an `InfoTypeTransformation` transforming PHONE_NUMBER, and input 'My phone number is 206-555-0123', the output would be 'My phone number is '.",
})

export type GooglePrivacyDlpV2RedactConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RedactConfigSchema
>

export const GooglePrivacyDlpV2ReplaceValueConfigSchema = Schema.Struct({
  newValue: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({ description: 'Value to replace it with.' }),
  ),
}).annotate({ description: 'Replace each input value with a given `Value`.' })

export type GooglePrivacyDlpV2ReplaceValueConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ReplaceValueConfigSchema
>

export const GooglePrivacyDlpV2WordListSchema = Schema.Struct({
  words: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Words or phrases defining the dictionary. The dictionary must contain at least one phrase and every phrase must contain at least 2 characters that are letters or digits. [required]',
    }),
  ),
}).annotate({
  description: 'Message defining a list of words or phrases to search for in the data.',
})

export type GooglePrivacyDlpV2WordList = Schema.Schema.Type<typeof GooglePrivacyDlpV2WordListSchema>

export const GooglePrivacyDlpV2ReplaceDictionaryConfigSchema = Schema.Struct({
  wordList: Schema.optionalKey(
    GooglePrivacyDlpV2WordListSchema.annotate({
      description:
        'A list of words to select from for random replacement. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries.',
    }),
  ),
}).annotate({
  description: 'Replace each input value with a value randomly selected from the dictionary.',
})

export type GooglePrivacyDlpV2ReplaceDictionaryConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ReplaceDictionaryConfigSchema
>

export const GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema = Schema.Struct({}).annotate({
  description: 'Replace each matching finding with the name of the info_type.',
})

export type GooglePrivacyDlpV2ReplaceWithInfoTypeConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2TimePartConfigSchema = Schema.Struct({
  partToExtract: Schema.optionalKey(
    Schema.Literals([
      'TIME_PART_UNSPECIFIED',
      'YEAR',
      'MONTH',
      'DAY_OF_MONTH',
      'DAY_OF_WEEK',
      'WEEK_OF_YEAR',
      'HOUR_OF_DAY',
    ]).annotate({ description: 'The part of the time to keep.' }),
  ),
}).annotate({
  description:
    'For use with `Date`, `Timestamp`, and `TimeOfDay`, extract or preserve a portion of the value.',
})

export type GooglePrivacyDlpV2TimePartConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TimePartConfigSchema
>

export const GooglePrivacyDlpV2PrimitiveTransformationSchema = Schema.Struct({
  bucketingConfig: Schema.optionalKey(
    GooglePrivacyDlpV2BucketingConfigSchema.annotate({ description: 'Bucketing' }),
  ),
  characterMaskConfig: Schema.optionalKey(
    GooglePrivacyDlpV2CharacterMaskConfigSchema.annotate({ description: 'Mask' }),
  ),
  cryptoDeterministicConfig: Schema.optionalKey(
    GooglePrivacyDlpV2CryptoDeterministicConfigSchema.annotate({
      description: 'Deterministic Crypto',
    }),
  ),
  cryptoHashConfig: Schema.optionalKey(
    GooglePrivacyDlpV2CryptoHashConfigSchema.annotate({ description: 'Crypto' }),
  ),
  cryptoReplaceFfxFpeConfig: Schema.optionalKey(
    GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema.annotate({ description: 'Ffx-Fpe' }),
  ),
  dateShiftConfig: Schema.optionalKey(
    GooglePrivacyDlpV2DateShiftConfigSchema.annotate({ description: 'Date Shift' }),
  ),
  fixedSizeBucketingConfig: Schema.optionalKey(
    GooglePrivacyDlpV2FixedSizeBucketingConfigSchema.annotate({
      description: 'Fixed size bucketing',
    }),
  ),
  redactConfig: Schema.optionalKey(
    GooglePrivacyDlpV2RedactConfigSchema.annotate({ description: 'Redact' }),
  ),
  replaceConfig: Schema.optionalKey(
    GooglePrivacyDlpV2ReplaceValueConfigSchema.annotate({
      description: 'Replace with a specified value.',
    }),
  ),
  replaceDictionaryConfig: Schema.optionalKey(
    GooglePrivacyDlpV2ReplaceDictionaryConfigSchema.annotate({
      description: 'Replace with a value randomly drawn (with replacement) from a dictionary.',
    }),
  ),
  replaceWithInfoTypeConfig: Schema.optionalKey(
    GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema.annotate({
      description: 'Replace with infotype',
    }),
  ),
  timePartConfig: Schema.optionalKey(
    GooglePrivacyDlpV2TimePartConfigSchema.annotate({ description: 'Time extraction' }),
  ),
}).annotate({ description: 'A rule for transforming a value.' })

export type GooglePrivacyDlpV2PrimitiveTransformation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PrimitiveTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationSchema = Schema.Struct({
  infoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeSchema).annotate({
      description:
        'InfoTypes to apply the transformation to. An empty list will cause this transformation to apply to all findings that correspond to infoTypes that were requested in `InspectConfig`.',
    }),
  ),
  primitiveTransformation: Schema.optionalKey(
    GooglePrivacyDlpV2PrimitiveTransformationSchema.annotate({
      description: 'Required. Primitive transformation to apply to the infoType.',
    }),
  ),
}).annotate({
  description: 'A transformation to apply to text that is identified as a specific info_type.',
})

export type GooglePrivacyDlpV2InfoTypeTransformation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InfoTypeTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationsSchema = Schema.Struct({
  transformations: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeTransformationSchema).annotate({
      description:
        'Required. Transformation for each infoType. Cannot specify more than one for a given infoType.',
    }),
  ),
}).annotate({
  description:
    'A type of transformation that will scan unstructured text and apply various `PrimitiveTransformation`s to each finding, where the transformation is applied to only values that were identified as a specific info_type.',
})

export type GooglePrivacyDlpV2InfoTypeTransformations = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InfoTypeTransformationsSchema
>

export const GooglePrivacyDlpV2ConditionSchema = Schema.Struct({
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description: 'Required. Field within the record this condition is evaluated against.',
    }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals([
      'RELATIONAL_OPERATOR_UNSPECIFIED',
      'EQUAL_TO',
      'NOT_EQUAL_TO',
      'GREATER_THAN',
      'LESS_THAN',
      'GREATER_THAN_OR_EQUALS',
      'LESS_THAN_OR_EQUALS',
      'EXISTS',
    ]).annotate({
      description: 'Required. Operator used to compare the field or infoType to the value.',
    }),
  ),
  value: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description: 'Value to compare against. [Mandatory, except for `EXISTS` tests.]',
    }),
  ),
}).annotate({
  description:
    "The field type of `value` and `field` do not need to match to be considered equal, but not all comparisons are possible. EQUAL_TO and NOT_EQUAL_TO attempt to compare even with incompatible types, but all other comparisons are invalid with incompatible types. A `value` of type: - `string` can be compared against all other types - `boolean` can only be compared against other booleans - `integer` can be compared against doubles or a string if the string value can be parsed as an integer. - `double` can be compared against integers or a string if the string can be parsed as a double. - `Timestamp` can be compared against strings in RFC 3339 date string format. - `TimeOfDay` can be compared against timestamps and strings in the format of 'HH:mm:ss'. If we fail to compare do to type mismatch, a warning will be given and the condition will evaluate to false.",
})

export type GooglePrivacyDlpV2Condition = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ConditionSchema
>

export const GooglePrivacyDlpV2ConditionsSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ConditionSchema).annotate({
      description: 'A collection of conditions.',
    }),
  ),
}).annotate({ description: 'A collection of conditions.' })

export type GooglePrivacyDlpV2Conditions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ConditionsSchema
>

export const GooglePrivacyDlpV2ExpressionsSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    GooglePrivacyDlpV2ConditionsSchema.annotate({
      description: 'Conditions to apply to the expression.',
    }),
  ),
  logicalOperator: Schema.optionalKey(
    Schema.Literals(['LOGICAL_OPERATOR_UNSPECIFIED', 'AND']).annotate({
      description:
        'The operator to apply to the result of conditions. Default and currently only supported value is `AND`.',
    }),
  ),
}).annotate({ description: 'An expression, consisting of an operator and conditions.' })

export type GooglePrivacyDlpV2Expressions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ExpressionsSchema
>

export const GooglePrivacyDlpV2RecordConditionSchema = Schema.Struct({
  expressions: Schema.optionalKey(
    GooglePrivacyDlpV2ExpressionsSchema.annotate({ description: 'An expression.' }),
  ),
}).annotate({
  description: 'A condition for determining whether a transformation should be applied to a field.',
})

export type GooglePrivacyDlpV2RecordCondition = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RecordConditionSchema
>

export const GooglePrivacyDlpV2FieldTransformationSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GooglePrivacyDlpV2RecordConditionSchema.annotate({
      description:
        'Only apply the transformation if the condition evaluates to true for the given `RecordCondition`. The conditions are allowed to reference fields that are not used in the actual transformation. Example Use Cases: - Apply a different bucket transformation to an age column if the zip code column for the same record is within a specific range. - Redact a field if the date of birth field is greater than 85.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description:
        'Required. Input field(s) to apply the transformation to. When you have columns that reference their position within a list, omit the index from the FieldId. FieldId name matching ignores the index. For example, instead of "contact.nums[0].type", use "contact.nums.type".',
    }),
  ),
  infoTypeTransformations: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeTransformationsSchema.annotate({
      description:
        'Treat the contents of the field as free text, and selectively transform content that matches an `InfoType`.',
    }),
  ),
  primitiveTransformation: Schema.optionalKey(
    GooglePrivacyDlpV2PrimitiveTransformationSchema.annotate({
      description: 'Apply the transformation to the entire field.',
    }),
  ),
}).annotate({ description: 'The transformation to apply to the field.' })

export type GooglePrivacyDlpV2FieldTransformation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2FieldTransformationSchema
>

export const GooglePrivacyDlpV2RecordSuppressionSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GooglePrivacyDlpV2RecordConditionSchema.annotate({
      description:
        'A condition that when it evaluates to true will result in the record being evaluated to be suppressed from the transformed content.',
    }),
  ),
}).annotate({
  description: 'Configuration to suppress records whose suppression conditions evaluate to true.',
})

export type GooglePrivacyDlpV2RecordSuppression = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RecordSuppressionSchema
>

export const GooglePrivacyDlpV2RecordTransformationsSchema = Schema.Struct({
  fieldTransformations: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldTransformationSchema).annotate({
      description: 'Transform the record by applying various field transformations.',
    }),
  ),
  recordSuppressions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2RecordSuppressionSchema).annotate({
      description:
        'Configuration defining which records get suppressed entirely. Records that match any suppression rule are omitted from the output.',
    }),
  ),
}).annotate({
  description: 'A type of transformation that is applied over structured data such as a table.',
})

export type GooglePrivacyDlpV2RecordTransformations = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RecordTransformationsSchema
>

export const GooglePrivacyDlpV2LeaveUntransformedSchema = Schema.Struct({}).annotate({
  description:
    'Skips the data without modifying it if the requested transformation would cause an error. For example, if a `DateShift` transformation were applied an an IP address, this mode would leave the IP address unchanged in the response.',
})

export type GooglePrivacyDlpV2LeaveUntransformed = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LeaveUntransformedSchema
>

export const GooglePrivacyDlpV2ThrowErrorSchema = Schema.Struct({}).annotate({
  description: 'Throw an error and fail the request when a transformation error occurs.',
})

export type GooglePrivacyDlpV2ThrowError = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ThrowErrorSchema
>

export const GooglePrivacyDlpV2TransformationErrorHandlingSchema = Schema.Struct({
  leaveUntransformed: Schema.optionalKey(
    GooglePrivacyDlpV2LeaveUntransformedSchema.annotate({ description: 'Ignore errors' }),
  ),
  throwError: Schema.optionalKey(
    GooglePrivacyDlpV2ThrowErrorSchema.annotate({ description: 'Throw an error' }),
  ),
}).annotate({
  description:
    'How to handle transformation errors during de-identification. A transformation error occurs when the requested transformation is incompatible with the data. For example, trying to de-identify an IP address using a `DateShift` transformation would result in a transformation error, since date info cannot be extracted from an IP address. Information about any incompatible transformations, and how they were handled, is returned in the response as part of the `TransformationOverviews`.',
})

export type GooglePrivacyDlpV2TransformationErrorHandling = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationErrorHandlingSchema
>

export const GooglePrivacyDlpV2DeidentifyConfigSchema = Schema.Struct({
  imageTransformations: Schema.optionalKey(
    GooglePrivacyDlpV2ImageTransformationsSchema.annotate({
      description: 'Treat the dataset as an image and redact.',
    }),
  ),
  infoTypeTransformations: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeTransformationsSchema.annotate({
      description:
        'Treat the dataset as free-form text and apply the same free text transformation everywhere.',
    }),
  ),
  recordTransformations: Schema.optionalKey(
    GooglePrivacyDlpV2RecordTransformationsSchema.annotate({
      description:
        'Treat the dataset as structured. Transformations can be applied to specific locations within structured datasets, such as transforming a column within a table.',
    }),
  ),
  transformationErrorHandling: Schema.optionalKey(
    GooglePrivacyDlpV2TransformationErrorHandlingSchema.annotate({
      description:
        'Mode for handling transformation errors. If left unspecified, the default mode is `TransformationErrorHandling.ThrowError`.',
    }),
  ),
}).annotate({ description: 'The configuration that controls how the data will change.' })

export type GooglePrivacyDlpV2DeidentifyConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeidentifyConfigSchema
>

export const GooglePrivacyDlpV2DeidentifyTemplateSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of an inspectTemplate.',
      readOnly: true,
    }),
  ),
  deidentifyConfig: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyConfigSchema.annotate({
      description: 'The core content of the template.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description (max 256 chars).' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name (max 256 chars).' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of an inspectTemplate.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'DeidentifyTemplates contains instructions on how to de-identify content. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
})

export type GooglePrivacyDlpV2DeidentifyTemplate = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeidentifyTemplateSchema
>

export const GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema = Schema.Struct({
  snapshotDeidentifyTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyTemplateSchema.annotate({
      description:
        'Snapshot of the state of the DeidentifyTemplate from the Deidentify action at the time this job was run.',
    }),
  ),
  snapshotImageRedactTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyTemplateSchema.annotate({
      description:
        'Snapshot of the state of the image redact DeidentifyTemplate from the Deidentify action at the time this job was run.',
    }),
  ),
  snapshotStructuredDeidentifyTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyTemplateSchema.annotate({
      description:
        'Snapshot of the state of the structured DeidentifyTemplate from the Deidentify action at the time this job was run.',
    }),
  ),
}).annotate({ description: 'De-id options.' })

export type GooglePrivacyDlpV2RequestedDeidentifyOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema
>

export const GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema = Schema.Struct({
  deidentifyStats: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema.annotate({
      description: 'Stats about de-identification.',
    }),
  ),
  requestedOptions: Schema.optionalKey(
    GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema.annotate({
      description: 'De-identification config used for the request.',
    }),
  ),
}).annotate({ description: 'The results of a Deidentify action from an Inspect job.' })

export type GooglePrivacyDlpV2DeidentifyDataSourceDetails = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2ActionDetailsSchema = Schema.Struct({
  deidentifyDetails: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema.annotate({
      description: 'Outcome of a de-identification action.',
    }),
  ),
}).annotate({ description: 'The results of an Action.' })

export type GooglePrivacyDlpV2ActionDetails = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ActionDetailsSchema
>

export const GooglePrivacyDlpV2ActivateJobTriggerRequestSchema = Schema.Struct({}).annotate({
  description: 'Request message for ActivateJobTrigger.',
})

export type GooglePrivacyDlpV2ActivateJobTriggerRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ActivateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2ValueFrequencySchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'How many times the value is contained in the field.' }),
  ),
  value: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description: 'A value contained in the field in question.',
    }),
  ),
}).annotate({ description: 'A value of a field, including its frequency.' })

export type GooglePrivacyDlpV2ValueFrequency = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ValueFrequencySchema
>

export const GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema = Schema.Struct({
  bucketSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of values in this bucket.' }),
  ),
  bucketValueCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of distinct values in this bucket.' }),
  ),
  bucketValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueFrequencySchema).annotate({
      description:
        'Sample of value frequencies in this bucket. The total number of values returned per bucket is capped at 20.',
    }),
  ),
  valueFrequencyLowerBound: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Lower bound on the value frequency of the values in this bucket.',
    }),
  ),
  valueFrequencyUpperBound: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Upper bound on the value frequency of the values in this bucket.',
    }),
  ),
}).annotate({ description: 'Histogram of value frequencies in the column.' })

export type GooglePrivacyDlpV2CategoricalStatsHistogramBucket = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema
>

export const GooglePrivacyDlpV2CategoricalStatsResultSchema = Schema.Struct({
  valueFrequencyHistogramBuckets: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema).annotate({
      description: 'Histogram of value frequencies in the column.',
    }),
  ),
}).annotate({ description: 'Result of the categorical stats computation.' })

export type GooglePrivacyDlpV2CategoricalStatsResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CategoricalStatsResultSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema = Schema.Struct({
  estimatedProbability: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated probability that a given individual sharing these quasi-identifier values is in the dataset. This value, typically called δ, is the ratio between the number of records in the dataset with these quasi-identifier values, and the total number of individuals (inside *and* outside the dataset) with these quasi-identifier values. For example, if there are 15 individuals in the dataset who share the same quasi-identifier values, and an estimated 100 people in the entire population with these values, then δ is 0.15.',
    }),
  ),
  quasiIdsValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueSchema).annotate({
      description: 'The quasi-identifier values.',
    }),
  ),
}).annotate({ description: 'A tuple of values for the quasi-identifier columns.' })

export type GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValues = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema = Schema.Struct({
  bucketSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of records within these probability bounds.' }),
  ),
  bucketValueCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
    }),
  ),
  bucketValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema).annotate({
      description:
        'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
    }),
  ),
  maxProbability: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Always greater than or equal to min_probability.' }),
  ),
  minProbability: Schema.optionalKey(Schema.Number.annotate({ description: 'Between 0 and 1.' })),
}).annotate({
  description:
    'A DeltaPresenceEstimationHistogramBucket message with the following values: min_probability: 0.1 max_probability: 0.2 frequency: 42 means that there are 42 records for which δ is in [0.1, 0.2). An important particular case is when min_probability = max_probability = 1: then, every individual who shares this quasi-identifier combination is in the dataset.',
})

export type GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucket = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema = Schema.Struct({
  deltaPresenceEstimationHistogram: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema).annotate({
      description:
        "The intervals [min_probability, max_probability) do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_probability: 0, max_probability: 0.1, frequency: 17} {min_probability: 0.2, max_probability: 0.3, frequency: 42} {min_probability: 0.3, max_probability: 0.4, frequency: 99} mean that there are no record with an estimated probability in [0.1, 0.2) nor larger or equal to 0.4.",
    }),
  ),
}).annotate({
  description:
    'Result of the δ-presence computation. Note that these results are an estimation, not exact values.',
})

export type GooglePrivacyDlpV2DeltaPresenceEstimationResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema
>

export const GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema = Schema.Struct({
  equivalenceClassSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Size of the equivalence class, for example number of rows with the above set of values.',
    }),
  ),
  quasiIdsValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueSchema).annotate({
      description:
        'Set of values defining the equivalence class. One value per quasi-identifier column in the original KAnonymity metric message. The order is always the same as the original request.',
    }),
  ),
}).annotate({ description: "The set of columns' values that share the same ldiversity value" })

export type GooglePrivacyDlpV2KAnonymityEquivalenceClass = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2KAnonymityHistogramBucketSchema = Schema.Struct({
  bucketSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of equivalence classes in this bucket.' }),
  ),
  bucketValueCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of distinct equivalence classes in this bucket.',
    }),
  ),
  bucketValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema).annotate({
      description:
        'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
    }),
  ),
  equivalenceClassSizeLowerBound: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Lower bound on the size of the equivalence classes in this bucket.',
    }),
  ),
  equivalenceClassSizeUpperBound: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Upper bound on the size of the equivalence classes in this bucket.',
    }),
  ),
}).annotate({ description: 'Histogram of k-anonymity equivalence classes.' })

export type GooglePrivacyDlpV2KAnonymityHistogramBucket = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KAnonymityHistogramBucketSchema
>

export const GooglePrivacyDlpV2KAnonymityResultSchema = Schema.Struct({
  equivalenceClassHistogramBuckets: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2KAnonymityHistogramBucketSchema).annotate({
      description: 'Histogram of k-anonymity equivalence classes.',
    }),
  ),
}).annotate({ description: 'Result of the k-anonymity computation.' })

export type GooglePrivacyDlpV2KAnonymityResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KAnonymityResultSchema
>

export const GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema = Schema.Struct({
  estimatedAnonymity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated anonymity for these quasi-identifier values.',
    }),
  ),
  quasiIdsValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueSchema).annotate({
      description: 'The quasi-identifier values.',
    }),
  ),
}).annotate({ description: 'A tuple of values for the quasi-identifier columns.' })

export type GooglePrivacyDlpV2KMapEstimationQuasiIdValues = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema = Schema.Struct({
  bucketSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of records within these anonymity bounds.' }),
  ),
  bucketValueCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
    }),
  ),
  bucketValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema).annotate({
      description:
        'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
    }),
  ),
  maxAnonymity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Always greater than or equal to min_anonymity.' }),
  ),
  minAnonymity: Schema.optionalKey(Schema.String.annotate({ description: 'Always positive.' })),
}).annotate({
  description:
    'A KMapEstimationHistogramBucket message with the following values: min_anonymity: 3 max_anonymity: 5 frequency: 42 means that there are 42 records whose quasi-identifier values correspond to 3, 4 or 5 people in the overlying population. An important particular case is when min_anonymity = max_anonymity = 1: the frequency field then corresponds to the number of uniquely identifiable records.',
})

export type GooglePrivacyDlpV2KMapEstimationHistogramBucket = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2KMapEstimationResultSchema = Schema.Struct({
  kMapEstimationHistogram: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema).annotate({
      description:
        "The intervals [min_anonymity, max_anonymity] do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_anonymity: 1, max_anonymity: 1, frequency: 17} {min_anonymity: 2, max_anonymity: 3, frequency: 42} {min_anonymity: 5, max_anonymity: 10, frequency: 99} mean that there are no record with an estimated anonymity of 4, 5, or larger than 10.",
    }),
  ),
}).annotate({
  description:
    'Result of the reidentifiability analysis. Note that these results are an estimation, not exact values.',
})

export type GooglePrivacyDlpV2KMapEstimationResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KMapEstimationResultSchema
>

export const GooglePrivacyDlpV2LDiversityEquivalenceClassSchema = Schema.Struct({
  equivalenceClassSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Size of the k-anonymity equivalence class.' }),
  ),
  numDistinctSensitiveValues: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of distinct sensitive values in this equivalence class.',
    }),
  ),
  quasiIdsValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueSchema).annotate({
      description:
        'Quasi-identifier values defining the k-anonymity equivalence class. The order is always the same as the original request.',
    }),
  ),
  topSensitiveValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueFrequencySchema).annotate({
      description: 'Estimated frequencies of top sensitive values.',
    }),
  ),
}).annotate({ description: "The set of columns' values that share the same ldiversity value." })

export type GooglePrivacyDlpV2LDiversityEquivalenceClass = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LDiversityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2LDiversityHistogramBucketSchema = Schema.Struct({
  bucketSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total number of equivalence classes in this bucket.' }),
  ),
  bucketValueCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total number of distinct equivalence classes in this bucket.',
    }),
  ),
  bucketValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2LDiversityEquivalenceClassSchema).annotate({
      description:
        'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
    }),
  ),
  sensitiveValueFrequencyLowerBound: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lower bound on the sensitive value frequencies of the equivalence classes in this bucket.',
    }),
  ),
  sensitiveValueFrequencyUpperBound: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Upper bound on the sensitive value frequencies of the equivalence classes in this bucket.',
    }),
  ),
}).annotate({
  description: 'Histogram of l-diversity equivalence class sensitive value frequencies.',
})

export type GooglePrivacyDlpV2LDiversityHistogramBucket = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LDiversityHistogramBucketSchema
>

export const GooglePrivacyDlpV2LDiversityResultSchema = Schema.Struct({
  sensitiveValueFrequencyHistogramBuckets: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2LDiversityHistogramBucketSchema).annotate({
      description: 'Histogram of l-diversity equivalence class sensitive value frequencies.',
    }),
  ),
}).annotate({ description: 'Result of the l-diversity computation.' })

export type GooglePrivacyDlpV2LDiversityResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LDiversityResultSchema
>

export const GooglePrivacyDlpV2NumericalStatsResultSchema = Schema.Struct({
  maxValue: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description: 'Maximum value appearing in the column.',
    }),
  ),
  minValue: Schema.optionalKey(
    GooglePrivacyDlpV2ValueSchema.annotate({
      description: 'Minimum value appearing in the column.',
    }),
  ),
  quantileValues: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueSchema).annotate({
      description:
        'List of 99 values that partition the set of field values into 100 equal sized buckets.',
    }),
  ),
}).annotate({ description: 'Result of the numerical stats computation.' })

export type GooglePrivacyDlpV2NumericalStatsResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2NumericalStatsResultSchema
>

export const GooglePrivacyDlpV2CategoricalStatsConfigSchema = Schema.Struct({
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        'Field to compute categorical stats on. All column types are supported except for arrays and structs. However, it may be more informative to use NumericalStats when the field type is supported, depending on the data.',
    }),
  ),
}).annotate({
  description:
    'Compute numerical stats over an individual column, including number of distinct values and value count distribution.',
})

export type GooglePrivacyDlpV2CategoricalStatsConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CategoricalStatsConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdentifierFieldSchema = Schema.Struct({
  customTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
    }),
  ),
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({ description: 'Identifies the column.' }),
  ),
}).annotate({
  description:
    'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
})

export type GooglePrivacyDlpV2QuasiIdentifierField = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2QuasiIdentifierFieldSchema
>

export const GooglePrivacyDlpV2StatisticalTableSchema = Schema.Struct({
  quasiIds: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2QuasiIdentifierFieldSchema).annotate({
      description: 'Required. Quasi-identifier columns.',
    }),
  ),
  relativeFrequency: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
    }),
  ),
  table: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description: 'Required. Auxiliary table location.',
    }),
  ),
}).annotate({
  description:
    'An auxiliary table containing statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
})

export type GooglePrivacyDlpV2StatisticalTable = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StatisticalTableSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const GooglePrivacyDlpV2QuasiIdSchema = Schema.Struct({
  customTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
    }),
  ),
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({ description: 'Required. Identifies the column.' }),
  ),
  inferred: Schema.optionalKey(
    GoogleProtobufEmptySchema.annotate({
      description:
        'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
    }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
    }),
  ),
}).annotate({ description: 'A column with a semantic tag attached.' })

export type GooglePrivacyDlpV2QuasiId = Schema.Schema.Type<typeof GooglePrivacyDlpV2QuasiIdSchema>

export const GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema = Schema.Struct({
  auxiliaryTables: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2StatisticalTableSchema).annotate({
      description:
        'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers field must appear in exactly one field of one auxiliary table.',
    }),
  ),
  quasiIds: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2QuasiIdSchema).annotate({
      description:
        'Required. Fields considered to be quasi-identifiers. No two fields can have the same tag.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
    }),
  ),
}).annotate({
  description:
    'δ-presence metric, used to estimate how likely it is for an attacker to figure out that one given individual appears in a de-identified dataset. Similarly to the k-map metric, we cannot compute δ-presence exactly without knowing the attack dataset, so we use a statistical model instead.',
})

export type GooglePrivacyDlpV2DeltaPresenceEstimationConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema
>

export const GooglePrivacyDlpV2EntityIdSchema = Schema.Struct({
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description: 'Composite key indicating which field contains the entity identifier.',
    }),
  ),
}).annotate({
  description:
    'An entity in a dataset is a field or set of fields that correspond to a single person. For example, in medical records the `EntityId` might be a patient identifier, or for financial records it might be an account identifier. This message is used when generalizations or analysis must take into account that multiple rows correspond to the same entity.',
})

export type GooglePrivacyDlpV2EntityId = Schema.Schema.Type<typeof GooglePrivacyDlpV2EntityIdSchema>

export const GooglePrivacyDlpV2KAnonymityConfigSchema = Schema.Struct({
  entityId: Schema.optionalKey(
    GooglePrivacyDlpV2EntityIdSchema.annotate({
      description:
        'Message indicating that multiple rows might be associated to a single individual. If the same entity_id is associated to multiple quasi-identifier tuples over distinct rows, we consider the entire collection of tuples as the composite quasi-identifier. This collection is a multiset: the order in which the different tuples appear in the dataset is ignored, but their frequency is taken into account. Important note: a maximum of 1000 rows can be associated to a single entity ID. If more rows are associated with the same entity ID, some might be ignored.',
    }),
  ),
  quasiIds: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description:
        'Set of fields to compute k-anonymity over. When multiple fields are specified, they are considered a single composite key. Structs and repeated data types are not supported; however, nested fields are supported so long as they are not structs themselves or nested within a repeated field.',
    }),
  ),
}).annotate({ description: 'k-anonymity metric, used for analysis of reidentification risk.' })

export type GooglePrivacyDlpV2KAnonymityConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KAnonymityConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdFieldSchema = Schema.Struct({
  customTag: Schema.optionalKey(Schema.String.annotate({ description: 'A auxiliary field.' })),
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({ description: 'Identifies the column.' }),
  ),
}).annotate({
  description:
    'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
})

export type GooglePrivacyDlpV2QuasiIdField = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2QuasiIdFieldSchema
>

export const GooglePrivacyDlpV2AuxiliaryTableSchema = Schema.Struct({
  quasiIds: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2QuasiIdFieldSchema).annotate({
      description: 'Required. Quasi-identifier columns.',
    }),
  ),
  relativeFrequency: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
    }),
  ),
  table: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description: 'Required. Auxiliary table location.',
    }),
  ),
}).annotate({
  description:
    'An auxiliary table contains statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
})

export type GooglePrivacyDlpV2AuxiliaryTable = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2AuxiliaryTableSchema
>

export const GooglePrivacyDlpV2TaggedFieldSchema = Schema.Struct({
  customTag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
    }),
  ),
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({ description: 'Required. Identifies the column.' }),
  ),
  inferred: Schema.optionalKey(
    GoogleProtobufEmptySchema.annotate({
      description:
        'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
    }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
    }),
  ),
}).annotate({ description: 'A column with a semantic tag attached.' })

export type GooglePrivacyDlpV2TaggedField = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TaggedFieldSchema
>

export const GooglePrivacyDlpV2KMapEstimationConfigSchema = Schema.Struct({
  auxiliaryTables: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2AuxiliaryTableSchema).annotate({
      description:
        'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers column must appear in exactly one column of one auxiliary table.',
    }),
  ),
  quasiIds: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2TaggedFieldSchema).annotate({
      description:
        'Required. Fields considered to be quasi-identifiers. No two columns can have the same tag.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
    }),
  ),
}).annotate({
  description:
    'Reidentifiability metric. This corresponds to a risk model similar to what is called "journalist risk" in the literature, except the attack dataset is statistically modeled instead of being perfectly known. This can be done using publicly available data (like the US Census), or using a custom statistical model (indicated as one or several BigQuery tables), or by extrapolating from the distribution of values in the input dataset.',
})

export type GooglePrivacyDlpV2KMapEstimationConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KMapEstimationConfigSchema
>

export const GooglePrivacyDlpV2LDiversityConfigSchema = Schema.Struct({
  quasiIds: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description:
        'Set of quasi-identifiers indicating how equivalence classes are defined for the l-diversity computation. When multiple fields are specified, they are considered a single composite key.',
    }),
  ),
  sensitiveAttribute: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description: 'Sensitive field for computing the l-value.',
    }),
  ),
}).annotate({ description: 'l-diversity metric, used for analysis of reidentification risk.' })

export type GooglePrivacyDlpV2LDiversityConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LDiversityConfigSchema
>

export const GooglePrivacyDlpV2NumericalStatsConfigSchema = Schema.Struct({
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        'Field to compute numerical stats on. Supported types are integer, float, date, datetime, timestamp, time.',
    }),
  ),
}).annotate({
  description:
    'Compute numerical stats over an individual column, including min, max, and quantiles.',
})

export type GooglePrivacyDlpV2NumericalStatsConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2NumericalStatsConfigSchema
>

export const GooglePrivacyDlpV2PrivacyMetricSchema = Schema.Struct({
  categoricalStatsConfig: Schema.optionalKey(
    GooglePrivacyDlpV2CategoricalStatsConfigSchema.annotate({ description: 'Categorical stats' }),
  ),
  deltaPresenceEstimationConfig: Schema.optionalKey(
    GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema.annotate({
      description: 'delta-presence',
    }),
  ),
  kAnonymityConfig: Schema.optionalKey(
    GooglePrivacyDlpV2KAnonymityConfigSchema.annotate({ description: 'K-anonymity' }),
  ),
  kMapEstimationConfig: Schema.optionalKey(
    GooglePrivacyDlpV2KMapEstimationConfigSchema.annotate({ description: 'k-map' }),
  ),
  lDiversityConfig: Schema.optionalKey(
    GooglePrivacyDlpV2LDiversityConfigSchema.annotate({ description: 'l-diversity' }),
  ),
  numericalStatsConfig: Schema.optionalKey(
    GooglePrivacyDlpV2NumericalStatsConfigSchema.annotate({ description: 'Numerical stats' }),
  ),
}).annotate({ description: 'Privacy metric to compute for reidentification risk analysis.' })

export type GooglePrivacyDlpV2PrivacyMetric = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PrivacyMetricSchema
>

export const GooglePrivacyDlpV2RiskAnalysisJobConfigSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ActionSchema).annotate({
      description:
        'Actions to execute at the completion of the job. Are executed in the order provided.',
    }),
  ),
  privacyMetric: Schema.optionalKey(
    GooglePrivacyDlpV2PrivacyMetricSchema.annotate({ description: 'Privacy metric to compute.' }),
  ),
  sourceTable: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description: 'Input dataset to compute metrics over.',
    }),
  ),
}).annotate({
  description:
    'Configuration for a risk analysis job. See https://cloud.google.com/dlp/docs/concepts-risk-analysis to learn more.',
})

export type GooglePrivacyDlpV2RiskAnalysisJobConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RiskAnalysisJobConfigSchema
>

export const GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema = Schema.Struct({
  jobConfig: Schema.optionalKey(
    GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.annotate({
      description: 'The job config for the risk job.',
    }),
  ),
}).annotate({ description: 'Risk analysis options.' })

export type GooglePrivacyDlpV2RequestedRiskAnalysisOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema
>

export const GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema = Schema.Struct({
  categoricalStatsResult: Schema.optionalKey(
    GooglePrivacyDlpV2CategoricalStatsResultSchema.annotate({
      description: 'Categorical stats result',
    }),
  ),
  deltaPresenceEstimationResult: Schema.optionalKey(
    GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema.annotate({
      description: 'Delta-presence result',
    }),
  ),
  kAnonymityResult: Schema.optionalKey(
    GooglePrivacyDlpV2KAnonymityResultSchema.annotate({ description: 'K-anonymity result' }),
  ),
  kMapEstimationResult: Schema.optionalKey(
    GooglePrivacyDlpV2KMapEstimationResultSchema.annotate({ description: 'K-map result' }),
  ),
  lDiversityResult: Schema.optionalKey(
    GooglePrivacyDlpV2LDiversityResultSchema.annotate({ description: 'L-divesity result' }),
  ),
  numericalStatsResult: Schema.optionalKey(
    GooglePrivacyDlpV2NumericalStatsResultSchema.annotate({
      description: 'Numerical stats result',
    }),
  ),
  requestedOptions: Schema.optionalKey(
    GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema.annotate({
      description: 'The configuration used for this job.',
    }),
  ),
  requestedPrivacyMetric: Schema.optionalKey(
    GooglePrivacyDlpV2PrivacyMetricSchema.annotate({ description: 'Privacy metric to compute.' }),
  ),
  requestedSourceTable: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description: 'Input dataset to compute metrics over.',
    }),
  ),
}).annotate({ description: 'Result of a risk analysis operation request.' })

export type GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema
>

export const GooglePrivacyDlpV2BigQueryFieldSchema = Schema.Struct({
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description: 'Designated field in the BigQuery table.',
    }),
  ),
  table: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({ description: 'Source table of the field.' }),
  ),
}).annotate({ description: 'Message defining a field of a BigQuery table.' })

export type GooglePrivacyDlpV2BigQueryField = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2BigQueryFieldSchema
>

export const GooglePrivacyDlpV2BigQueryKeySchema = Schema.Struct({
  rowNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Row number inferred at the time the table was scanned. This value is nondeterministic, cannot be queried, and may be null for inspection jobs. To locate findings within a table, specify `inspect_job.storage_config.big_query_options.identifying_fields` in `CreateDlpJobRequest`.',
    }),
  ),
  tableReference: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description: 'Complete BigQuery table reference.',
    }),
  ),
}).annotate({ description: 'Row key for identifying a record in BigQuery table.' })

export type GooglePrivacyDlpV2BigQueryKey = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2BigQueryKeySchema
>

export const GooglePrivacyDlpV2BigQueryOptionsSchema = Schema.Struct({
  excludedFields: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description:
        'References to fields excluded from scanning. This allows you to skip inspection of entire columns which you know have no findings.',
    }),
  ),
  identifyingFields: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description:
        'Table fields that may uniquely identify a row within the table. When `actions.saveFindings.outputConfig.table` is specified, the values of columns specified here are available in the output table under `location.content_locations.record_location.record_key.id_values`. Nested fields such as `person.birthdate.year` are allowed.',
    }),
  ),
  includedFields: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description: 'Limit scanning only to these fields.',
    }),
  ),
  rowsLimit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max number of rows to scan. If the table has more rows than this value, the rest of the rows are omitted. If not set, or if set to 0, all rows will be scanned. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
    }),
  ),
  rowsLimitPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max percentage of rows to scan. The rest are omitted. The number of rows scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
    }),
  ),
  sampleMethod: Schema.optionalKey(
    Schema.Literals(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START']),
  ),
  tableReference: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description: 'Complete BigQuery table reference.',
    }),
  ),
}).annotate({ description: 'Options defining BigQuery table and row identifiers.' })

export type GooglePrivacyDlpV2BigQueryOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2BigQueryOptionsSchema
>

export const GooglePrivacyDlpV2BoundingBoxSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Height of the bounding box in pixels.',
    }),
  ),
  left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Left coordinate of the bounding box. (0,0) is upper left.',
    }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Top coordinate of the bounding box. (0,0) is upper left.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Width of the bounding box in pixels.',
    }),
  ),
}).annotate({ description: 'Bounding box encompassing detected text within an image.' })

export type GooglePrivacyDlpV2BoundingBox = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2BoundingBoxSchema
>

export const GooglePrivacyDlpV2ByteContentItemSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content data to inspect or redact.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'The type of data stored in the bytes string. Default will be TEXT_UTF8.',
    }),
  ),
}).annotate({ description: 'Container for bytes to inspect or redact.' })

export type GooglePrivacyDlpV2ByteContentItem = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ByteContentItemSchema
>

export const GooglePrivacyDlpV2CancelDlpJobRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for canceling a DLP job.',
})

export type GooglePrivacyDlpV2CancelDlpJobRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CancelDlpJobRequestSchema
>

export const GooglePrivacyDlpV2CloudStorageFileSetSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url, in the format `gs:///`. Trailing wildcard in the path is allowed.',
    }),
  ),
}).annotate({ description: 'Message representing a set of files in Cloud Storage.' })

export type GooglePrivacyDlpV2CloudStorageFileSet = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CloudStorageFileSetSchema
>

export const GooglePrivacyDlpV2CloudStorageRegexFileSetSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of a Cloud Storage bucket. Required.' }),
  ),
  excludeRegex: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of regular expressions matching file paths to exclude. All files in the bucket that match at least one of these regular expressions will be excluded from the scan. Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
    }),
  ),
  includeRegex: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of regular expressions matching file paths to include. All files in the bucket that match at least one of these regular expressions will be included in the set of files, except for those that also match an item in `exclude_regex`. Leaving this field empty will match all files by default (this is equivalent to including `.*` in the list). Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
    }),
  ),
}).annotate({
  description:
    'Message representing a set of files in a Cloud Storage bucket. Regular expressions are used to allow fine-grained control over which files in the bucket to include. Included files are those that match at least one item in `include_regex` and do not match any items in `exclude_regex`. Note that a file that matches items from both lists will _not_ be included. For a match to occur, the entire file path (i.e., everything in the url after the bucket name) must match the regular expression. For example, given the input `{bucket_name: "mybucket", include_regex: ["directory1/.*"], exclude_regex: ["directory1/excluded.*"]}`: * `gs://mybucket/directory1/myfile` will be included * `gs://mybucket/directory1/directory2/myfile` will be included (`.*` matches across `/`) * `gs://mybucket/directory0/directory1/myfile` will _not_ be included (the full path doesn\'t match any items in `include_regex`) * `gs://mybucket/directory1/excludedfile` will _not_ be included (the path matches an item in `exclude_regex`) If `include_regex` is left empty, it will match all files by default (this is equivalent to setting `include_regex: [".*"]`). Some other common use cases: * `{bucket_name: "mybucket", exclude_regex: [".*\\.pdf"]}` will include all files in `mybucket` except for .pdf files * `{bucket_name: "mybucket", include_regex: ["directory/[^/]+"]}` will include all files directly under `gs://mybucket/directory/`, without matching across `/`',
})

export type GooglePrivacyDlpV2CloudStorageRegexFileSet = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CloudStorageRegexFileSetSchema
>

export const GooglePrivacyDlpV2FileSetSchema = Schema.Struct({
  regexFileSet: Schema.optionalKey(
    GooglePrivacyDlpV2CloudStorageRegexFileSetSchema.annotate({
      description:
        'The regex-filtered set of files to scan. Exactly one of `url` or `regex_file_set` must be set.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Cloud Storage url of the file(s) to scan, in the format `gs:///`. Trailing wildcard in the path is allowed. If the url ends in a trailing slash, the bucket or directory represented by the url will be scanned non-recursively (content in sub-directories will not be scanned). This means that `gs://mybucket/` is equivalent to `gs://mybucket/*`, and `gs://mybucket/directory/` is equivalent to `gs://mybucket/directory/*`. Exactly one of `url` or `regex_file_set` must be set.',
    }),
  ),
}).annotate({ description: 'Set of files to scan.' })

export type GooglePrivacyDlpV2FileSet = Schema.Schema.Type<typeof GooglePrivacyDlpV2FileSetSchema>

export const GooglePrivacyDlpV2CloudStorageOptionsSchema = Schema.Struct({
  bytesLimitPerFile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Max number of bytes to scan from a file. If a scanned file's size is bigger than this value then the rest of the bytes are omitted. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.",
    }),
  ),
  bytesLimitPerFilePercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max percentage of bytes to scan from a file. The rest are omitted. The number of bytes scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.',
    }),
  ),
  fileSet: Schema.optionalKey(
    GooglePrivacyDlpV2FileSetSchema.annotate({
      description: 'The set of one or more files to scan.',
    }),
  ),
  fileTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        "List of file type groups to include in the scan. If empty, all files are scanned and available data format processors are applied. In addition, the binary content of the selected files is always scanned as well. Images are scanned only as binary if the specified region does not support image inspection and no file_types were specified. Image inspection is restricted to 'global', 'us', 'asia', and 'europe'.",
    }),
  ),
  filesLimitPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Limits the number of files to scan to this percentage of the input FileSet. Number of files scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0.',
    }),
  ),
  sampleMethod: Schema.optionalKey(
    Schema.Literals(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START']),
  ),
}).annotate({
  description: 'Options defining a file or a set of files within a Cloud Storage bucket.',
})

export type GooglePrivacyDlpV2CloudStorageOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CloudStorageOptionsSchema
>

export const GooglePrivacyDlpV2CloudStoragePathSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A url representing a file or path (no wildcards) in Cloud Storage. Example: gs://[BUCKET_NAME]/dictionary.txt',
    }),
  ),
}).annotate({ description: 'Message representing a single file or path in Cloud Storage.' })

export type GooglePrivacyDlpV2CloudStoragePath = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CloudStoragePathSchema
>

export const GooglePrivacyDlpV2ContainerSchema = Schema.Struct({
  fullPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string representation of the full container name. Examples: - BigQuery: 'Project:DataSetId.TableId' - Cloud Storage: 'gs://Bucket/folders/filename.txt'",
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Project where the finding was found. Can be different from the project that owns the finding.',
    }),
  ),
  relativePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The rest of the path after the root. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the relative path is `table_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the relative path is `folder/filename.txt`',
    }),
  ),
  rootPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The root of the container. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the root is `dataset_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the root is `gs://bucket`',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Container type, for example BigQuery or Cloud Storage.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Findings container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Findings container version, if available ("generation" for Cloud Storage).',
    }),
  ),
}).annotate({
  description:
    'Represents a container that may contain DLP findings. Examples of a container include a file, table, or database record.',
})

export type GooglePrivacyDlpV2Container = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ContainerSchema
>

export const GooglePrivacyDlpV2RowSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ValueSchema).annotate({ description: 'Individual cells.' }),
  ),
}).annotate({ description: 'Values of the row.' })

export type GooglePrivacyDlpV2Row = Schema.Schema.Type<typeof GooglePrivacyDlpV2RowSchema>

export const GooglePrivacyDlpV2TableSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description: 'Headers of the table.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2RowSchema).annotate({ description: 'Rows of the table.' }),
  ),
}).annotate({
  description:
    'Structured content to inspect. Up to 50,000 `Value`s per request allowed. See https://cloud.google.com/dlp/docs/inspecting-structured-text#inspecting_a_table to learn more.',
})

export type GooglePrivacyDlpV2Table = Schema.Schema.Type<typeof GooglePrivacyDlpV2TableSchema>

export const GooglePrivacyDlpV2ContentItemSchema = Schema.Struct({
  byteItem: Schema.optionalKey(
    GooglePrivacyDlpV2ByteContentItemSchema.annotate({
      description: 'Content data to inspect or redact. Replaces `type` and `data`.',
    }),
  ),
  table: Schema.optionalKey(
    GooglePrivacyDlpV2TableSchema.annotate({
      description:
        'Structured content for inspection. See https://cloud.google.com/dlp/docs/inspecting-text#inspecting_a_table to learn more.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'String data to inspect or redact.' }),
  ),
})

export type GooglePrivacyDlpV2ContentItem = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ContentItemSchema
>

export const GooglePrivacyDlpV2DocumentLocationSchema = Schema.Struct({
  fileOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Offset of the line, from the beginning of the file, where the finding is located.',
    }),
  ),
}).annotate({ description: 'Location of a finding within a document.' })

export type GooglePrivacyDlpV2DocumentLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DocumentLocationSchema
>

export const GooglePrivacyDlpV2ImageLocationSchema = Schema.Struct({
  boundingBoxes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2BoundingBoxSchema).annotate({
      description: 'Bounding boxes locating the pixels within the image containing the finding.',
    }),
  ),
}).annotate({ description: 'Location of the finding within an image.' })

export type GooglePrivacyDlpV2ImageLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ImageLocationSchema
>

export const GooglePrivacyDlpV2StorageMetadataLabelSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Storage metadata label to indicate which metadata entry contains findings.',
})

export type GooglePrivacyDlpV2StorageMetadataLabel = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StorageMetadataLabelSchema
>

export const GooglePrivacyDlpV2MetadataLocationSchema = Schema.Struct({
  storageLabel: Schema.optionalKey(
    GooglePrivacyDlpV2StorageMetadataLabelSchema.annotate({ description: 'Storage metadata.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['METADATATYPE_UNSPECIFIED', 'STORAGE_METADATA']).annotate({
      description: 'Type of metadata containing the finding.',
    }),
  ),
}).annotate({ description: 'Metadata Location' })

export type GooglePrivacyDlpV2MetadataLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2MetadataLocationSchema
>

export const GooglePrivacyDlpV2PartitionIdSchema = Schema.Struct({
  namespaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If not empty, the ID of the namespace to which the entities belong.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the project to which the entities belong.' }),
  ),
}).annotate({
  description:
    'Datastore partition ID. A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty. A partition ID contains several dimensions: project ID and namespace ID.',
})

export type GooglePrivacyDlpV2PartitionId = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PartitionIdSchema
>

export const GooglePrivacyDlpV2PathElementSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The auto-allocated ID of the entity. Never equal to zero. Values less than zero are discouraged and may not be supported in the future.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind of the entity. A kind matching regex `__.*__` is reserved/read-only. A kind must not contain more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the entity. A name matching regex `__.*__` is reserved/read-only. A name must not be more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
    }),
  ),
}).annotate({
  description:
    'A (kind, ID/name) pair used to construct a key path. If either name or ID is set, the element is complete. If neither is set, the element is incomplete.',
})

export type GooglePrivacyDlpV2PathElement = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PathElementSchema
>

export const GooglePrivacyDlpV2KeySchema = Schema.Struct({
  partitionId: Schema.optionalKey(
    GooglePrivacyDlpV2PartitionIdSchema.annotate({
      description:
        'Entities are partitioned into subsets, currently identified by a project ID and namespace ID. Queries are scoped to a single partition.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2PathElementSchema).annotate({
      description:
        "The entity path. An entity path consists of one or more elements composed of a kind and a string or numerical identifier, which identify entities. The first element identifies a _root entity_, the second element identifies a _child_ of the root entity, the third element identifies a child of the second entity, and so forth. The entities identified by all prefixes of the path are called the element's _ancestors_. A path can never be empty, and a path can have at most 100 elements.",
    }),
  ),
}).annotate({
  description:
    "A unique identifier for a Datastore entity. If a key's partition ID or any of its path kinds or names are reserved/read-only, the key is reserved/read-only. A reserved/read-only key is forbidden in certain documented contexts.",
})

export type GooglePrivacyDlpV2Key = Schema.Schema.Type<typeof GooglePrivacyDlpV2KeySchema>

export const GooglePrivacyDlpV2DatastoreKeySchema = Schema.Struct({
  entityKey: Schema.optionalKey(
    GooglePrivacyDlpV2KeySchema.annotate({ description: 'Datastore entity key.' }),
  ),
}).annotate({ description: 'Record key for a finding in Cloud Datastore.' })

export type GooglePrivacyDlpV2DatastoreKey = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DatastoreKeySchema
>

export const GooglePrivacyDlpV2RecordKeySchema = Schema.Struct({
  bigQueryKey: Schema.optionalKey(GooglePrivacyDlpV2BigQueryKeySchema),
  datastoreKey: Schema.optionalKey(GooglePrivacyDlpV2DatastoreKeySchema),
  idValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Values of identifying columns in the given row. Order of values matches the order of `identifying_fields` specified in the scanning request.',
    }),
  ),
}).annotate({
  description: 'Message for a unique key indicating a record that contains a finding.',
})

export type GooglePrivacyDlpV2RecordKey = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RecordKeySchema
>

export const GooglePrivacyDlpV2TableLocationSchema = Schema.Struct({
  rowIndex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The zero-based index of the row where the finding is located. Only populated for resources that have a natural ordering, not BigQuery. In BigQuery, to identify the row a finding came from, populate BigQueryOptions.identifying_fields with your primary key column names and when you store the findings the value of those columns will be stored inside of Finding.',
    }),
  ),
}).annotate({ description: 'Location of a finding within a table.' })

export type GooglePrivacyDlpV2TableLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TableLocationSchema
>

export const GooglePrivacyDlpV2RecordLocationSchema = Schema.Struct({
  fieldId: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description: 'Field id of the field containing the finding.',
    }),
  ),
  recordKey: Schema.optionalKey(
    GooglePrivacyDlpV2RecordKeySchema.annotate({ description: 'Key of the finding.' }),
  ),
  tableLocation: Schema.optionalKey(
    GooglePrivacyDlpV2TableLocationSchema.annotate({
      description: 'Location within a `ContentItem.Table`.',
    }),
  ),
}).annotate({ description: 'Location of a finding within a row or record.' })

export type GooglePrivacyDlpV2RecordLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RecordLocationSchema
>

export const GooglePrivacyDlpV2ContentLocationSchema = Schema.Struct({
  containerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the container where the finding is located. The top level name is the source file name or table name. Names of some common storage containers are formatted as follows: * BigQuery tables: `{project_id}:{dataset_id}.{table_id}` * Cloud Storage files: `gs://{bucket}/{path}` * Datastore namespace: {namespace} Nested names could be absent if the embedded object has no string identifier (for example, an image contained within a document).',
    }),
  ),
  containerTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Finding container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
    }),
  ),
  containerVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Finding container version, if available ("generation" for Cloud Storage).',
    }),
  ),
  documentLocation: Schema.optionalKey(
    GooglePrivacyDlpV2DocumentLocationSchema.annotate({
      description: 'Location data for document files.',
    }),
  ),
  imageLocation: Schema.optionalKey(
    GooglePrivacyDlpV2ImageLocationSchema.annotate({
      description: "Location within an image's pixels.",
    }),
  ),
  metadataLocation: Schema.optionalKey(
    GooglePrivacyDlpV2MetadataLocationSchema.annotate({
      description: 'Location within the metadata for inspected content.',
    }),
  ),
  recordLocation: Schema.optionalKey(
    GooglePrivacyDlpV2RecordLocationSchema.annotate({
      description: 'Location within a row or record of a database table.',
    }),
  ),
}).annotate({
  description:
    'Precise location of the finding within a document, record, image, or metadata container.',
})

export type GooglePrivacyDlpV2ContentLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ContentLocationSchema
>

export const GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema = Schema.Struct({
  deidentifyTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyTemplateSchema.annotate({
      description: 'Required. The DeidentifyTemplate to create.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
  templateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
    }),
  ),
}).annotate({ description: 'Request message for CreateDeidentifyTemplate.' })

export type GooglePrivacyDlpV2CreateDeidentifyTemplateRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2RegexSchema = Schema.Struct({
  groupIndexes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The index of the submatch to extract as findings. When not specified, the entire match is returned. No more than 3 may be included.',
    }),
  ),
  pattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pattern defining the regular expression. Its syntax (https://github.com/google/re2/wiki/Syntax) can be found under the google/re2 repository on GitHub.',
    }),
  ),
}).annotate({ description: 'Message defining a custom regular expression.' })

export type GooglePrivacyDlpV2Regex = Schema.Schema.Type<typeof GooglePrivacyDlpV2RegexSchema>

export const GooglePrivacyDlpV2LikelihoodAdjustmentSchema = Schema.Struct({
  fixedLikelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Set the likelihood of a finding to a fixed value.' }),
  ),
  relativeLikelihood: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Increase or decrease the likelihood by the specified number of levels. For example, if a finding would be `POSSIBLE` without the detection rule and `relative_likelihood` is 1, then it is upgraded to `LIKELY`, while a value of -1 would downgrade it to `UNLIKELY`. Likelihood may never drop below `VERY_UNLIKELY` or exceed `VERY_LIKELY`, so applying an adjustment of 1 followed by an adjustment of -1 when base likelihood is `VERY_LIKELY` will result in a final likelihood of `LIKELY`.',
    }),
  ),
}).annotate({
  description:
    'Message for specifying an adjustment to the likelihood of a finding as part of a detection rule.',
})

export type GooglePrivacyDlpV2LikelihoodAdjustment = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LikelihoodAdjustmentSchema
>

export const GooglePrivacyDlpV2ProximitySchema = Schema.Struct({
  windowAfter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of characters after the finding to consider.',
    }),
  ),
  windowBefore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of characters before the finding to consider. For tabular data, if you want to modify the likelihood of an entire column of findngs, set this to 1. For more information, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
    }),
  ),
}).annotate({
  description: 'Message for specifying a window around a finding to apply a detection rule.',
})

export type GooglePrivacyDlpV2Proximity = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ProximitySchema
>

export const GooglePrivacyDlpV2HotwordRuleSchema = Schema.Struct({
  hotwordRegex: Schema.optionalKey(
    GooglePrivacyDlpV2RegexSchema.annotate({
      description: 'Regular expression pattern defining what qualifies as a hotword.',
    }),
  ),
  likelihoodAdjustment: Schema.optionalKey(
    GooglePrivacyDlpV2LikelihoodAdjustmentSchema.annotate({
      description: 'Likelihood adjustment to apply to all matching findings.',
    }),
  ),
  proximity: Schema.optionalKey(
    GooglePrivacyDlpV2ProximitySchema.annotate({
      description:
        'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The finding itself will be included in the window, so that hotwords can be used to match substrings of the finding itself. Suppose you want Cloud DLP to promote the likelihood of the phone number regex "\\(\\d{3}\\) \\d{3}-\\d{4}" if the area code is known to be the area code of a company\'s office. In this case, use the hotword regex "\\(xxx\\)", where "xxx" is the area code in question. For tabular data, if you want to modify the likelihood of an entire column of findngs, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
    }),
  ),
}).annotate({
  description:
    'The rule that adjusts the likelihood of findings within a certain proximity of hotwords.',
})

export type GooglePrivacyDlpV2HotwordRule = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HotwordRuleSchema
>

export const GooglePrivacyDlpV2DetectionRuleSchema = Schema.Struct({
  hotwordRule: Schema.optionalKey(
    GooglePrivacyDlpV2HotwordRuleSchema.annotate({ description: 'Hotword-based detection rule.' }),
  ),
}).annotate({
  description:
    'Deprecated; use `InspectionRuleSet` instead. Rule for modifying a `CustomInfoType` to alter behavior under certain circumstances, depending on the specific details of the rule. Not supported for the `surrogate_type` custom infoType.',
})

export type GooglePrivacyDlpV2DetectionRule = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DetectionRuleSchema
>

export const GooglePrivacyDlpV2DictionarySchema = Schema.Struct({
  cloudStoragePath: Schema.optionalKey(
    GooglePrivacyDlpV2CloudStoragePathSchema.annotate({
      description:
        'Newline-delimited file of words in Cloud Storage. Only a single file is accepted.',
    }),
  ),
  wordList: Schema.optionalKey(
    GooglePrivacyDlpV2WordListSchema.annotate({
      description: 'List of words or phrases to search for.',
    }),
  ),
}).annotate({
  description:
    'Custom information type based on a dictionary of words or phrases. This can be used to match sensitive information specific to the data, such as a list of employee IDs or job titles. Dictionary words are case-insensitive and all characters other than letters and digits in the unicode [Basic Multilingual Plane](https://en.wikipedia.org/wiki/Plane_%28Unicode%29#Basic_Multilingual_Plane) will be replaced with whitespace when scanning for matches, so the dictionary phrase "Sam Johnson" will match all three phrases "sam johnson", "Sam, Johnson", and "Sam (Johnson)". Additionally, the characters surrounding any match must be of a different type than the adjacent characters within the word, so letters must be next to non-letters and digits next to non-digits. For example, the dictionary word "jen" will match the first three letters of the text "jen123" but will return no matches for "jennifer". Dictionary words containing a large number of characters that are not letters or digits may result in unexpected findings because such characters are treated as whitespace. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries. For dictionaries that do not fit within these constraints, consider using `LargeCustomDictionaryConfig` in the `StoredInfoType` API.',
})

export type GooglePrivacyDlpV2Dictionary = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DictionarySchema
>

export const GooglePrivacyDlpV2StoredTypeSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp indicating when the version of the `StoredInfoType` used for inspection was created. Output-only field, populated by the system.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the requested `StoredInfoType`, for example `organizations/433245324/storedInfoTypes/432452342` or `projects/project-id/storedInfoTypes/432452342`.',
    }),
  ),
}).annotate({ description: 'A reference to a StoredInfoType to use with scanning.' })

export type GooglePrivacyDlpV2StoredType = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StoredTypeSchema
>

export const GooglePrivacyDlpV2SurrogateTypeSchema = Schema.Struct({}).annotate({
  description:
    'Message for detecting output from deidentification transformations such as [`CryptoReplaceFfxFpeConfig`](https://cloud.google.com/dlp/docs/reference/rest/v2/organizations.deidentifyTemplates#cryptoreplaceffxfpeconfig). These types of transformations are those that perform pseudonymization, thereby producing a "surrogate" as output. This should be used in conjunction with a field on the transformation such as `surrogate_info_type`. This CustomInfoType does not support the use of `detection_rules`.',
})

export type GooglePrivacyDlpV2SurrogateType = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2SurrogateTypeSchema
>

export const GooglePrivacyDlpV2CustomInfoTypeSchema = Schema.Struct({
  detectionRules: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2DetectionRuleSchema).annotate({
      description:
        'Set of detection rules to apply to all findings of this CustomInfoType. Rules are applied in order that they are specified. Not supported for the `surrogate_type` CustomInfoType.',
    }),
  ),
  dictionary: Schema.optionalKey(
    GooglePrivacyDlpV2DictionarySchema.annotate({
      description: 'A list of phrases to detect as a CustomInfoType.',
    }),
  ),
  exclusionType: Schema.optionalKey(
    Schema.Literals(['EXCLUSION_TYPE_UNSPECIFIED', 'EXCLUSION_TYPE_EXCLUDE']).annotate({
      description:
        'If set to EXCLUSION_TYPE_EXCLUDE this infoType will not cause a finding to be returned. It still can be used for rules matching.',
    }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        'CustomInfoType can either be a new infoType, or an extension of built-in infoType, when the name matches one of existing infoTypes and that infoType is specified in `InspectContent.info_types` field. Specifying the latter adds findings to the one detected by the system. If built-in info type is not specified in `InspectContent.info_types` list then the name is treated as a custom info type.',
    }),
  ),
  likelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Likelihood to return for this CustomInfoType. This base value can be altered by a detection rule if the finding meets the criteria specified by the rule. Defaults to `VERY_LIKELY` if not specified.',
    }),
  ),
  regex: Schema.optionalKey(
    GooglePrivacyDlpV2RegexSchema.annotate({
      description: 'Regular expression based CustomInfoType.',
    }),
  ),
  storedType: Schema.optionalKey(
    GooglePrivacyDlpV2StoredTypeSchema.annotate({
      description:
        'Load an existing `StoredInfoType` resource for use in `InspectDataSource`. Not currently supported in `InspectContent`.',
    }),
  ),
  surrogateType: Schema.optionalKey(
    GooglePrivacyDlpV2SurrogateTypeSchema.annotate({
      description:
        'Message for detecting output from deidentification transformations that support reversing.',
    }),
  ),
}).annotate({
  description:
    'Custom information type provided by the user. Used to find domain-specific sensitive information configurable to the data in question.',
})

export type GooglePrivacyDlpV2CustomInfoType = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CustomInfoTypeSchema
>

export const GooglePrivacyDlpV2InfoTypeLimitSchema = Schema.Struct({
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        'Type of information the findings limit applies to. Only one limit per info_type should be provided. If InfoTypeLimit does not have an info_type, the DLP API applies the limit against all info_types that are found but not specified in another InfoTypeLimit.',
    }),
  ),
  maxFindings: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Max findings limit for the given infoType.',
    }),
  ),
}).annotate({
  description: 'Max findings configuration per infoType, per content item or long running DlpJob.',
})

export type GooglePrivacyDlpV2InfoTypeLimit = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InfoTypeLimitSchema
>

export const GooglePrivacyDlpV2FindingLimitsSchema = Schema.Struct({
  maxFindingsPerInfoType: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeLimitSchema).annotate({
      description: 'Configuration of findings limit given for specified infoTypes.',
    }),
  ),
  maxFindingsPerItem: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Max number of findings that are returned for each item scanned. When set within an InspectContentRequest, this field is ignored. This value isn't a hard limit. If the number of findings for an item reaches this limit, the inspection of that item ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns for the item can be multiple times higher than this value.",
    }),
  ),
  maxFindingsPerRequest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Max number of findings that are returned per request or job. If you set this field in an InspectContentRequest, the resulting maximum value is the value that you set or 3,000, whichever is lower. This value isn't a hard limit. If an inspection reaches this limit, the inspection ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than this value.",
    }),
  ),
}).annotate({
  description:
    "Configuration to control the number of findings returned for inspection. This is not used for de-identification or data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error.",
})

export type GooglePrivacyDlpV2FindingLimits = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2FindingLimitsSchema
>

export const GooglePrivacyDlpV2ExcludeByHotwordSchema = Schema.Struct({
  hotwordRegex: Schema.optionalKey(
    GooglePrivacyDlpV2RegexSchema.annotate({
      description: 'Regular expression pattern defining what qualifies as a hotword.',
    }),
  ),
  proximity: Schema.optionalKey(
    GooglePrivacyDlpV2ProximitySchema.annotate({
      description:
        'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The windowBefore property in proximity should be set to 1 if the hotword needs to be included in a column header.',
    }),
  ),
}).annotate({
  description:
    'The rule to exclude findings based on a hotword. For record inspection of tables, column names are considered hotwords. An example of this is to exclude a finding if it belongs to a BigQuery column that matches a specific pattern.',
})

export type GooglePrivacyDlpV2ExcludeByHotword = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ExcludeByHotwordSchema
>

export const GooglePrivacyDlpV2ExcludeInfoTypesSchema = Schema.Struct({
  infoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeSchema).annotate({
      description:
        'InfoType list in ExclusionRule rule drops a finding when it overlaps or contained within with a finding of an infoType from this list. For example, for `InspectionRuleSet.info_types` containing "PHONE_NUMBER"` and `exclusion_rule` containing `exclude_info_types.info_types` with "EMAIL_ADDRESS" the phone number findings are dropped if they overlap with EMAIL_ADDRESS finding. That leads to "555-222-2222@example.org" to generate only a single finding, namely email address.',
    }),
  ),
}).annotate({ description: 'List of excluded infoTypes.' })

export type GooglePrivacyDlpV2ExcludeInfoTypes = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ExcludeInfoTypesSchema
>

export const GooglePrivacyDlpV2ExclusionRuleSchema = Schema.Struct({
  dictionary: Schema.optionalKey(
    GooglePrivacyDlpV2DictionarySchema.annotate({
      description: 'Dictionary which defines the rule.',
    }),
  ),
  excludeByHotword: Schema.optionalKey(
    GooglePrivacyDlpV2ExcludeByHotwordSchema.annotate({
      description:
        'Drop if the hotword rule is contained in the proximate context. For tabular data, the context includes the column name.',
    }),
  ),
  excludeInfoTypes: Schema.optionalKey(
    GooglePrivacyDlpV2ExcludeInfoTypesSchema.annotate({
      description: 'Set of infoTypes for which findings would affect this rule.',
    }),
  ),
  matchingType: Schema.optionalKey(
    Schema.Literals([
      'MATCHING_TYPE_UNSPECIFIED',
      'MATCHING_TYPE_FULL_MATCH',
      'MATCHING_TYPE_PARTIAL_MATCH',
      'MATCHING_TYPE_INVERSE_MATCH',
    ]).annotate({
      description: 'How the rule is applied, see MatchingType documentation for details.',
    }),
  ),
  regex: Schema.optionalKey(
    GooglePrivacyDlpV2RegexSchema.annotate({
      description: 'Regular expression which defines the rule.',
    }),
  ),
}).annotate({
  description:
    'The rule that specifies conditions when findings of infoTypes specified in `InspectionRuleSet` are removed from results.',
})

export type GooglePrivacyDlpV2ExclusionRule = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ExclusionRuleSchema
>

export const GooglePrivacyDlpV2InspectionRuleSchema = Schema.Struct({
  exclusionRule: Schema.optionalKey(
    GooglePrivacyDlpV2ExclusionRuleSchema.annotate({ description: 'Exclusion rule.' }),
  ),
  hotwordRule: Schema.optionalKey(
    GooglePrivacyDlpV2HotwordRuleSchema.annotate({ description: 'Hotword-based detection rule.' }),
  ),
}).annotate({
  description:
    'A single inspection rule to be applied to infoTypes, specified in `InspectionRuleSet`.',
})

export type GooglePrivacyDlpV2InspectionRule = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectionRuleSchema
>

export const GooglePrivacyDlpV2InspectionRuleSetSchema = Schema.Struct({
  infoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeSchema).annotate({
      description: 'List of infoTypes this rule set is applied to.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InspectionRuleSchema).annotate({
      description: 'Set of rules to be applied to infoTypes. The rules are applied in order.',
    }),
  ),
}).annotate({
  description:
    'Rule set for modifying a set of infoTypes to alter behavior under certain circumstances, depending on the specific details of the rules within the set.',
})

export type GooglePrivacyDlpV2InspectionRuleSet = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectionRuleSetSchema
>

export const GooglePrivacyDlpV2InspectConfigSchema = Schema.Struct({
  contentOptions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['CONTENT_UNSPECIFIED', 'CONTENT_TEXT', 'CONTENT_IMAGE']),
    ).annotate({ description: 'Deprecated and unused.' }),
  ),
  customInfoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2CustomInfoTypeSchema).annotate({
      description:
        'CustomInfoTypes provided by the user. See https://cloud.google.com/dlp/docs/creating-custom-infotypes to learn more.',
    }),
  ),
  excludeInfoTypes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, excludes type information of the findings. This is not used for data profiling.',
    }),
  ),
  includeQuote: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, a contextual quote from the data that triggered a finding is included in the response; see Finding.quote. This is not used for data profiling.',
    }),
  ),
  infoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeSchema).annotate({
      description:
        'Restricts what info_types to look for. The values must correspond to InfoType values returned by ListInfoTypes or listed at https://cloud.google.com/dlp/docs/infotypes-reference. When no InfoTypes or CustomInfoTypes are specified in a request, the system may automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated. If you need precise control and predictability as to what detectors are run you should specify specific InfoTypes listed in the reference, otherwise a default list will be used, which may change over time.',
    }),
  ),
  limits: Schema.optionalKey(
    GooglePrivacyDlpV2FindingLimitsSchema.annotate({
      description:
        "Configuration to control the number of findings returned. This is not used for data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error. When set within an InspectJobConfig, the specified maximum values aren't hard limits. If an inspection job reaches these limits, the job ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than these maximum values.",
    }),
  ),
  minLikelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({
      description:
        'Only returns findings equal or above this threshold. The default is POSSIBLE. See https://cloud.google.com/dlp/docs/likelihood to learn more.',
    }),
  ),
  ruleSet: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InspectionRuleSetSchema).annotate({
      description:
        'Set of rules to apply to the findings for this InspectConfig. Exclusion rules, contained in the set are executed in the end, other rules are executed in the order they are specified for each info type.',
    }),
  ),
}).annotate({
  description:
    'Configuration description of the scanning process. When used with redactContent only info_types and min_likelihood are currently used.',
})

export type GooglePrivacyDlpV2InspectConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectConfigSchema
>

export const GooglePrivacyDlpV2KindExpressionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the kind.' })),
}).annotate({ description: 'A representation of a Datastore kind.' })

export type GooglePrivacyDlpV2KindExpression = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2KindExpressionSchema
>

export const GooglePrivacyDlpV2DatastoreOptionsSchema = Schema.Struct({
  kind: Schema.optionalKey(
    GooglePrivacyDlpV2KindExpressionSchema.annotate({ description: 'The kind to process.' }),
  ),
  partitionId: Schema.optionalKey(
    GooglePrivacyDlpV2PartitionIdSchema.annotate({
      description:
        'A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty.',
    }),
  ),
}).annotate({ description: 'Options defining a data set within Google Cloud Datastore.' })

export type GooglePrivacyDlpV2DatastoreOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DatastoreOptionsSchema
>

export const GooglePrivacyDlpV2TableOptionsSchema = Schema.Struct({
  identifyingFields: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldIdSchema).annotate({
      description:
        "The columns that are the primary keys for table objects included in ContentItem. A copy of this cell's value will stored alongside alongside each finding so that the finding can be traced to the specific row it came from. No more than 3 may be provided.",
    }),
  ),
}).annotate({ description: 'Instructions regarding the table content being inspected.' })

export type GooglePrivacyDlpV2TableOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TableOptionsSchema
>

export const GooglePrivacyDlpV2HybridOptionsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short description of where the data is coming from. Will be stored once in the job. 256 max length.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'To organize findings, these labels will be added to each finding. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
    }),
  ),
  requiredFindingLabelKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "These are labels that each inspection request must include within their 'finding_labels' map. Request may contain others, but any missing one of these will be rejected. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. No more than 10 keys can be required.",
    }),
  ),
  tableOptions: Schema.optionalKey(
    GooglePrivacyDlpV2TableOptionsSchema.annotate({
      description:
        'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys.',
    }),
  ),
}).annotate({
  description:
    'Configuration to control jobs where the content being inspected is outside of Google Cloud Platform.',
})

export type GooglePrivacyDlpV2HybridOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HybridOptionsSchema
>

export const GooglePrivacyDlpV2TimespanConfigSchema = Schema.Struct({
  enableAutoPopulationOfTimespanConfig: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When the job is started by a JobTrigger we will automatically figure out a valid start_time to avoid scanning files that have not been modified since the last time the JobTrigger executed. This will be based on the time of the execution of the last run of the JobTrigger or the timespan end_time used in the last run of the JobTrigger.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Exclude files, tables, or rows newer than this value. If not set, no upper time limit is applied.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Exclude files, tables, or rows older than this value. If not set, no lower time limit is applied.',
    }),
  ),
  timestampField: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description:
        'Specification of the field containing the timestamp of scanned items. Used for data sources like Datastore and BigQuery. *For BigQuery* If this value is not specified and the table was modified between the given start and end times, the entire table will be scanned. If this value is specified, then rows are filtered based on the given start and end times. Rows with a `NULL` value in the provided BigQuery column are skipped. Valid data types of the provided BigQuery column are: `INTEGER`, `DATE`, `TIMESTAMP`, and `DATETIME`. If your BigQuery table is [partitioned at ingestion time](https://cloud.google.com/bigquery/docs/partitioned-tables#ingestion_time), you can use any of the following pseudo-columns as your timestamp field. When used with Cloud DLP, these pseudo-column names are case sensitive. - _PARTITIONTIME - _PARTITIONDATE - _PARTITION_LOAD_TIME *For Datastore* If this value is specified, then entities are filtered based on the given start and end times. If an entity does not contain the provided timestamp property or contains empty or invalid values, then it is included. Valid data types of the provided timestamp property are: `TIMESTAMP`. See the [known issue](https://cloud.google.com/dlp/docs/known-issues#bq-timespan) related to this operation.',
    }),
  ),
}).annotate({
  description:
    'Configuration of the timespan of the items to include in scanning. Currently only supported when inspecting Cloud Storage and BigQuery.',
})

export type GooglePrivacyDlpV2TimespanConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TimespanConfigSchema
>

export const GooglePrivacyDlpV2StorageConfigSchema = Schema.Struct({
  bigQueryOptions: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryOptionsSchema.annotate({ description: 'BigQuery options.' }),
  ),
  cloudStorageOptions: Schema.optionalKey(
    GooglePrivacyDlpV2CloudStorageOptionsSchema.annotate({ description: 'Cloud Storage options.' }),
  ),
  datastoreOptions: Schema.optionalKey(
    GooglePrivacyDlpV2DatastoreOptionsSchema.annotate({
      description: 'Google Cloud Datastore options.',
    }),
  ),
  hybridOptions: Schema.optionalKey(
    GooglePrivacyDlpV2HybridOptionsSchema.annotate({ description: 'Hybrid inspection options.' }),
  ),
  timespanConfig: Schema.optionalKey(GooglePrivacyDlpV2TimespanConfigSchema),
}).annotate({ description: 'Shared message indicating Cloud storage type.' })

export type GooglePrivacyDlpV2StorageConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StorageConfigSchema
>

export const GooglePrivacyDlpV2InspectJobConfigSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ActionSchema).annotate({
      description: 'Actions to execute at the completion of the job.',
    }),
  ),
  inspectConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectConfigSchema.annotate({ description: 'How and what to scan for.' }),
  ),
  inspectTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If provided, will be used as the default for all values in InspectConfig. `inspect_config` will be merged into the values persisted as part of the template.',
    }),
  ),
  storageConfig: Schema.optionalKey(
    GooglePrivacyDlpV2StorageConfigSchema.annotate({ description: 'The data to scan.' }),
  ),
}).annotate({ description: 'Controls what and how to inspect for findings.' })

export type GooglePrivacyDlpV2InspectJobConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectJobConfigSchema
>

export const GooglePrivacyDlpV2CreateDlpJobRequestSchema = Schema.Struct({
  inspectJob: Schema.optionalKey(
    GooglePrivacyDlpV2InspectJobConfigSchema.annotate({
      description: 'An inspection job scans a storage repository for InfoTypes.',
    }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
  riskJob: Schema.optionalKey(
    GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.annotate({
      description:
        'A risk analysis job calculates re-identification risk metrics for a BigQuery table.',
    }),
  ),
}).annotate({
  description:
    'Request message for CreateDlpJobRequest. Used to initiate long running jobs such as calculating risk metrics or inspecting Google Cloud Storage.',
})

export type GooglePrivacyDlpV2CreateDlpJobRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CreateDlpJobRequestSchema
>

export const GooglePrivacyDlpV2InspectTemplateSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of an inspectTemplate.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short description (max 256 chars).' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name (max 256 chars).' }),
  ),
  inspectConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectConfigSchema.annotate({
      description: 'The core content of the template. Configuration of the scanning process.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of an inspectTemplate.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The inspectTemplate contains a configuration (set of types of sensitive data to be detected) to be used anywhere you otherwise would normally specify InspectConfig. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
})

export type GooglePrivacyDlpV2InspectTemplate = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectTemplateSchema
>

export const GooglePrivacyDlpV2CreateInspectTemplateRequestSchema = Schema.Struct({
  inspectTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2InspectTemplateSchema.annotate({
      description: 'Required. The InspectTemplate to create.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
  templateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
    }),
  ),
}).annotate({ description: 'Request message for CreateInspectTemplate.' })

export type GooglePrivacyDlpV2CreateInspectTemplateRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CreateInspectTemplateRequestSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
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

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GooglePrivacyDlpV2ErrorSchema = Schema.Struct({
  details: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'Detailed error codes and messages.' }),
  ),
  timestamps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The times the error occurred.' }),
  ),
}).annotate({
  description:
    'Details information about an error encountered during job execution or the results of an unsuccessful activation of the JobTrigger.',
})

export type GooglePrivacyDlpV2Error = Schema.Schema.Type<typeof GooglePrivacyDlpV2ErrorSchema>

export const GooglePrivacyDlpV2ManualSchema = Schema.Struct({}).annotate({
  description: 'Job trigger option for hybrid jobs. Jobs must be manually created and finished.',
})

export type GooglePrivacyDlpV2Manual = Schema.Schema.Type<typeof GooglePrivacyDlpV2ManualSchema>

export const GooglePrivacyDlpV2ScheduleSchema = Schema.Struct({
  recurrencePeriodDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'With this option a job is started on a regular periodic basis. For example: every day (86400 seconds). A scheduled start time will be skipped if the previous execution has not ended when its scheduled time occurs. This value must be set to a time duration greater than or equal to 1 day and can be no longer than 60 days.',
    }),
  ),
}).annotate({ description: 'Schedule for inspect job triggers.' })

export type GooglePrivacyDlpV2Schedule = Schema.Schema.Type<typeof GooglePrivacyDlpV2ScheduleSchema>

export const GooglePrivacyDlpV2TriggerSchema = Schema.Struct({
  manual: Schema.optionalKey(
    GooglePrivacyDlpV2ManualSchema.annotate({
      description: 'For use with hybrid jobs. Jobs must be manually created and finished.',
    }),
  ),
  schedule: Schema.optionalKey(
    GooglePrivacyDlpV2ScheduleSchema.annotate({
      description: 'Create a job on a repeating basis based on the elapse of time.',
    }),
  ),
}).annotate({ description: 'What event needs to occur for a new job to be started.' })

export type GooglePrivacyDlpV2Trigger = Schema.Schema.Type<typeof GooglePrivacyDlpV2TriggerSchema>

export const GooglePrivacyDlpV2JobTriggerSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The creation timestamp of a triggeredJob.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'User provided description (max 256 chars)' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name (max 100 chars)' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ErrorSchema).annotate({
      description:
        'Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.',
      readOnly: true,
    }),
  ),
  inspectJob: Schema.optionalKey(
    GooglePrivacyDlpV2InspectJobConfigSchema.annotate({
      description: 'For inspect jobs, a snapshot of the configuration.',
    }),
  ),
  lastRunTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp of the last time this trigger executed.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['STATUS_UNSPECIFIED', 'HEALTHY', 'PAUSED', 'CANCELLED']).annotate({
      description: 'Required. A status for this trigger.',
    }),
  ),
  triggers: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2TriggerSchema).annotate({
      description:
        "A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.",
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last update timestamp of a triggeredJob.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Contains a configuration to make dlp api calls on a repeating basis. See https://cloud.google.com/dlp/docs/concepts-job-triggers to learn more.',
})

export type GooglePrivacyDlpV2JobTrigger = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2JobTriggerSchema
>

export const GooglePrivacyDlpV2CreateJobTriggerRequestSchema = Schema.Struct({
  jobTrigger: Schema.optionalKey(
    GooglePrivacyDlpV2JobTriggerSchema.annotate({
      description: 'Required. The JobTrigger to create.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
    }),
  ),
}).annotate({ description: 'Request message for CreateJobTrigger.' })

export type GooglePrivacyDlpV2CreateJobTriggerRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CreateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema = Schema.Struct({
  bigQueryField: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryFieldSchema.annotate({
      description: 'Field in a BigQuery table where each cell represents a dictionary phrase.',
    }),
  ),
  cloudStorageFileSet: Schema.optionalKey(
    GooglePrivacyDlpV2CloudStorageFileSetSchema.annotate({
      description: 'Set of files containing newline-delimited lists of dictionary phrases.',
    }),
  ),
  outputPath: Schema.optionalKey(
    GooglePrivacyDlpV2CloudStoragePathSchema.annotate({
      description:
        'Location to store dictionary artifacts in Cloud Storage. These files will only be accessible by project owners and the DLP API. If any of these artifacts are modified, the dictionary is considered invalid and can no longer be used.',
    }),
  ),
}).annotate({
  description:
    'Configuration for a custom dictionary created from a data source of any size up to the maximum size defined in the [limits](https://cloud.google.com/dlp/limits) page. The artifacts of dictionary creation are stored in the specified Cloud Storage location. Consider using `CustomInfoType.Dictionary` for smaller dictionaries that satisfy the size requirements.',
})

export type GooglePrivacyDlpV2LargeCustomDictionaryConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeConfigSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the StoredInfoType (max 256 characters).',
    }),
  ),
  dictionary: Schema.optionalKey(
    GooglePrivacyDlpV2DictionarySchema.annotate({
      description: 'Store dictionary-based CustomInfoType.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name of the StoredInfoType (max 256 characters).',
    }),
  ),
  largeCustomDictionary: Schema.optionalKey(
    GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema.annotate({
      description: 'StoredInfoType where findings are defined by a dictionary of phrases.',
    }),
  ),
  regex: Schema.optionalKey(
    GooglePrivacyDlpV2RegexSchema.annotate({
      description: 'Store regular expression-based StoredInfoType.',
    }),
  ),
}).annotate({
  description:
    'Configuration for stored infoTypes. All fields and subfield are provided by the user. For more information, see https://cloud.google.com/dlp/docs/creating-custom-infotypes.',
})

export type GooglePrivacyDlpV2StoredInfoTypeConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StoredInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema = Schema.Struct({
  config: Schema.optionalKey(
    GooglePrivacyDlpV2StoredInfoTypeConfigSchema.annotate({
      description: 'Required. Configuration of the storedInfoType to create.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
  storedInfoTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
    }),
  ),
}).annotate({ description: 'Request message for CreateStoredInfoType.' })

export type GooglePrivacyDlpV2CreateStoredInfoTypeRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema
>

export const GooglePrivacyDlpV2ExportSchema = Schema.Struct({
  profileTable: Schema.optionalKey(
    GooglePrivacyDlpV2BigQueryTableSchema.annotate({
      description:
        'Store all table and column profiles in an existing table or a new table in an existing dataset. Each re-generation will result in a new row in BigQuery.',
    }),
  ),
}).annotate({
  description:
    'If set, the detailed data profiles will be persisted to the location of your choice whenever updated.',
})

export type GooglePrivacyDlpV2Export = Schema.Schema.Type<typeof GooglePrivacyDlpV2ExportSchema>

export const GooglePrivacyDlpV2PubSubConditionSchema = Schema.Struct({
  minimumRiskScore: Schema.optionalKey(
    Schema.Literals(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH']).annotate({
      description: 'The minimum data risk score that triggers the condition.',
    }),
  ),
  minimumSensitivityScore: Schema.optionalKey(
    Schema.Literals(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH']).annotate({
      description: 'The minimum sensitivity level that triggers the condition.',
    }),
  ),
}).annotate({ description: 'A condition consisting of a value.' })

export type GooglePrivacyDlpV2PubSubCondition = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubExpressionsSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2PubSubConditionSchema).annotate({
      description: 'Conditions to apply to the expression.',
    }),
  ),
  logicalOperator: Schema.optionalKey(
    Schema.Literals(['LOGICAL_OPERATOR_UNSPECIFIED', 'OR', 'AND']).annotate({
      description: 'The operator to apply to the collection of conditions.',
    }),
  ),
}).annotate({ description: 'An expression, consisting of an operator and conditions.' })

export type GooglePrivacyDlpV2PubSubExpressions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PubSubExpressionsSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubConditionSchema = Schema.Struct({
  expressions: Schema.optionalKey(
    GooglePrivacyDlpV2PubSubExpressionsSchema.annotate({ description: 'An expression.' }),
  ),
}).annotate({ description: 'A condition for determining whether a Pub/Sub should be triggered.' })

export type GooglePrivacyDlpV2DataProfilePubSubCondition = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DataProfilePubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubNotificationSchema = Schema.Struct({
  detailOfMessage: Schema.optionalKey(
    Schema.Literals(['DETAIL_LEVEL_UNSPECIFIED', 'TABLE_PROFILE', 'RESOURCE_NAME']).annotate({
      description:
        'How much data to include in the Pub/Sub message. If the user wishes to limit the size of the message, they can use resource_name and fetch the profile fields they wish to. Per table profile (not per column).',
    }),
  ),
  event: Schema.optionalKey(
    Schema.Literals([
      'EVENT_TYPE_UNSPECIFIED',
      'NEW_PROFILE',
      'CHANGED_PROFILE',
      'SCORE_INCREASED',
      'ERROR_CHANGED',
    ]).annotate({
      description:
        'The type of event that triggers a Pub/Sub. At most one `PubSubNotification` per EventType is permitted.',
    }),
  ),
  pubsubCondition: Schema.optionalKey(
    GooglePrivacyDlpV2DataProfilePubSubConditionSchema.annotate({
      description: 'Conditions (e.g., data risk or sensitivity level) for triggering a Pub/Sub.',
    }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cloud Pub/Sub topic to send notifications to. Format is projects/{project}/topics/{topic}.',
    }),
  ),
}).annotate({
  description:
    'Send a Pub/Sub message into the given Pub/Sub topic to connect other systems to data profile generation. The message payload data will be the byte serialization of `DataProfilePubSubMessage`.',
})

export type GooglePrivacyDlpV2PubSubNotification = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2PubSubNotificationSchema
>

export const GooglePrivacyDlpV2DataProfileActionSchema = Schema.Struct({
  exportData: Schema.optionalKey(
    GooglePrivacyDlpV2ExportSchema.annotate({
      description: 'Export data profiles into a provided location.',
    }),
  ),
  pubSubNotification: Schema.optionalKey(
    GooglePrivacyDlpV2PubSubNotificationSchema.annotate({
      description: 'Publish a message into the Pub/Sub topic.',
    }),
  ),
}).annotate({ description: 'A task to execute when a data profile has been generated.' })

export type GooglePrivacyDlpV2DataProfileAction = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DataProfileActionSchema
>

export const GooglePrivacyDlpV2DataProfileLocationSchema = Schema.Struct({
  folderId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Folder within an organization to scan.' }),
  ),
  organizationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of an organization to scan.' }),
  ),
}).annotate({ description: 'The data that will be profiled.' })

export type GooglePrivacyDlpV2DataProfileLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DataProfileLocationSchema
>

export const GooglePrivacyDlpV2DataProfileJobConfigSchema = Schema.Struct({
  dataProfileActions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2DataProfileActionSchema).annotate({
      description: 'Actions to execute at the completion of the job.',
    }),
  ),
  inspectTemplates: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Detection logic for profile generation. Not all template features are used by profiles. FindingLimits, include_quote and exclude_info_types have no impact on data profiling. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region\'s data will not be scanned. For more information, see https://cloud.google.com/dlp/docs/data-profiles#data_residency.',
    }),
  ),
  location: Schema.optionalKey(
    GooglePrivacyDlpV2DataProfileLocationSchema.annotate({ description: 'The data to scan.' }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project that will run the scan. The DLP service account that exists within this project must have access to all resources that are profiled, and the Cloud DLP API must be enabled.',
    }),
  ),
}).annotate({
  description:
    'Configuration for setting up a job to scan resources for profile generation. Only one data profile configuration may exist per organization, folder, or project. The generated data profiles are retained according to the [data retention policy] (https://cloud.google.com/dlp/docs/data-profiles#retention).',
})

export type GooglePrivacyDlpV2DataProfileJobConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DataProfileJobConfigSchema
>

export const GooglePrivacyDlpV2DataProfileConfigSnapshotSchema = Schema.Struct({
  dataProfileJob: Schema.optionalKey(
    GooglePrivacyDlpV2DataProfileJobConfigSchema.annotate({
      description: 'A copy of the configuration used to generate this profile.',
    }),
  ),
  inspectConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectConfigSchema.annotate({
      description:
        'A copy of the inspection config used to generate this profile. This is a copy of the inspect_template specified in `DataProfileJobConfig`.',
    }),
  ),
}).annotate({ description: 'Snapshot of the configurations used to generate the profile.' })

export type GooglePrivacyDlpV2DataProfileConfigSnapshot = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DataProfileConfigSnapshotSchema
>

export const GooglePrivacyDlpV2DataRiskLevelSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Literals(['RISK_SCORE_UNSPECIFIED', 'RISK_LOW', 'RISK_MODERATE', 'RISK_HIGH']).annotate({
      description: 'The score applied to the resource.',
    }),
  ),
}).annotate({
  description:
    'Score is a summary of all elements in the data profile. A higher number means more risk.',
})

export type GooglePrivacyDlpV2DataRiskLevel = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DataRiskLevelSchema
>

export const GooglePrivacyDlpV2OtherInfoTypeSummarySchema = Schema.Struct({
  estimatedPrevalence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Approximate percentage of non-null rows that contained data detected by this infotype.',
    }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({ description: 'The other infoType.' }),
  ),
}).annotate({ description: 'Infotype details for other infoTypes found within a column.' })

export type GooglePrivacyDlpV2OtherInfoTypeSummary = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2OtherInfoTypeSummarySchema
>

export const GooglePrivacyDlpV2InfoTypeSummarySchema = Schema.Struct({
  estimatedPrevalence: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Not populated for predicted infotypes.',
    }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({ description: 'The infoType.' }),
  ),
}).annotate({ description: 'The infoType details for this column.' })

export type GooglePrivacyDlpV2InfoTypeSummary = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InfoTypeSummarySchema
>

export const GooglePrivacyDlpV2ProfileStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'Profiling status code and optional message' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the profile generation status was updated' }),
  ),
})

export type GooglePrivacyDlpV2ProfileStatus = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ProfileStatusSchema
>

export const GooglePrivacyDlpV2SensitivityScoreSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Literals([
      'SENSITIVITY_SCORE_UNSPECIFIED',
      'SENSITIVITY_LOW',
      'SENSITIVITY_MODERATE',
      'SENSITIVITY_HIGH',
    ]).annotate({ description: 'The score applied to the resource.' }),
  ),
}).annotate({
  description:
    'Score is a summary of all elements in the data profile. A higher number means more sensitive.',
})

export type GooglePrivacyDlpV2SensitivityScore = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2SensitivityScoreSchema
>

export const GooglePrivacyDlpV2TableDataProfileSchema = Schema.Struct({
  configSnapshot: Schema.optionalKey(
    GooglePrivacyDlpV2DataProfileConfigSnapshotSchema.annotate({
      description: 'The snapshot of the configurations used to generate the profile.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the table was created.' }),
  ),
  dataRiskLevel: Schema.optionalKey(
    GooglePrivacyDlpV2DataRiskLevelSchema.annotate({
      description: 'The data risk level of this table.',
    }),
  ),
  datasetId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BigQuery dataset ID.' }),
  ),
  datasetLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The BigQuery location where the dataset's data is stored. See https://cloud.google.com/bigquery/docs/locations for supported locations.",
    }),
  ),
  datasetProjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GCP project ID that owns the BigQuery dataset.' }),
  ),
  encryptionStatus: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_STATUS_UNSPECIFIED',
      'ENCRYPTION_GOOGLE_MANAGED',
      'ENCRYPTION_CUSTOMER_MANAGED',
    ]).annotate({ description: 'How the table is encrypted.' }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. The time when this table expires.' }),
  ),
  failedColumnCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of columns skipped in the table because of an error.',
    }),
  ),
  fullResource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the table. https://cloud.google.com/apis/design/resource_names#full_resource_name',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time when this table was last modified' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the profile.' })),
  otherInfoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2OtherInfoTypeSummarySchema).annotate({
      description: "Other infoTypes found in this table's data.",
    }),
  ),
  predictedInfoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeSummarySchema).annotate({
      description: "The infoTypes predicted from this table's data.",
    }),
  ),
  profileLastGenerated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time the profile was generated.' }),
  ),
  profileStatus: Schema.optionalKey(
    GooglePrivacyDlpV2ProfileStatusSchema.annotate({
      description:
        'Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated.',
    }),
  ),
  projectDataProfile: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name to the project data profile for this table.',
    }),
  ),
  resourceLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The labels applied to the resource at the time the profile was generated.',
    }),
  ),
  resourceVisibility: Schema.optionalKey(
    Schema.Literals([
      'RESOURCE_VISIBILITY_UNSPECIFIED',
      'RESOURCE_VISIBILITY_PUBLIC',
      'RESOURCE_VISIBILITY_RESTRICTED',
    ]).annotate({ description: 'How broadly a resource has been shared.' }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.',
    }),
  ),
  scannedColumnCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of columns profiled in the table.' }),
  ),
  sensitivityScore: Schema.optionalKey(
    GooglePrivacyDlpV2SensitivityScoreSchema.annotate({
      description: 'The sensitivity score of this table.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RUNNING', 'DONE']).annotate({
      description: 'State of a profile.',
    }),
  ),
  tableId: Schema.optionalKey(Schema.String.annotate({ description: 'The BigQuery table ID.' })),
  tableSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The size of the table when the profile was generated.',
    }),
  ),
}).annotate({ description: 'The profile for a scanned table.' })

export type GooglePrivacyDlpV2TableDataProfile = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TableDataProfileSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubMessageSchema = Schema.Struct({
  event: Schema.optionalKey(
    Schema.Literals([
      'EVENT_TYPE_UNSPECIFIED',
      'NEW_PROFILE',
      'CHANGED_PROFILE',
      'SCORE_INCREASED',
      'ERROR_CHANGED',
    ]).annotate({ description: 'The event that caused the Pub/Sub message to be sent.' }),
  ),
  profile: Schema.optionalKey(
    GooglePrivacyDlpV2TableDataProfileSchema.annotate({
      description:
        'If `DetailLevel` is `TABLE_PROFILE` this will be fully populated. Otherwise, if `DetailLevel` is `RESOURCE_NAME`, then only `name` and `full_resource` will be populated.',
    }),
  ),
}).annotate({
  description:
    'Pub/Sub topic message for a DataProfileAction.PubSubNotification event. To receive a message of protocol buffer schema type, convert the message data to an object of this proto class.',
})

export type GooglePrivacyDlpV2DataProfilePubSubMessage = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DataProfilePubSubMessageSchema
>

export const GooglePrivacyDlpV2TimeZoneSchema = Schema.Struct({
  offsetMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Set only if the offset can be determined. Positive for time ahead of UTC. E.g. For "UTC-9", this value is -540.',
    }),
  ),
}).annotate({ description: 'Time zone of the date time object.' })

export type GooglePrivacyDlpV2TimeZone = Schema.Schema.Type<typeof GooglePrivacyDlpV2TimeZoneSchema>

export const GooglePrivacyDlpV2DateTimeSchema = Schema.Struct({
  date: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description: 'One or more of the following must be set. Must be a valid date or time value.',
    }),
  ),
  dayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Day of week' }),
  ),
  time: Schema.optionalKey(GoogleTypeTimeOfDaySchema.annotate({ description: 'Time of day' })),
  timeZone: Schema.optionalKey(
    GooglePrivacyDlpV2TimeZoneSchema.annotate({ description: 'Time zone' }),
  ),
}).annotate({ description: 'Message for a date time object. e.g. 2018-01-01, 5th August.' })

export type GooglePrivacyDlpV2DateTime = Schema.Schema.Type<typeof GooglePrivacyDlpV2DateTimeSchema>

export const GooglePrivacyDlpV2DeidentifyContentRequestSchema = Schema.Struct({
  deidentifyConfig: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyConfigSchema.annotate({
      description:
        'Configuration for the de-identification of the content item. Items specified here will override the template referenced by the deidentify_template_name argument.',
    }),
  ),
  deidentifyTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
    }),
  ),
  inspectConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectConfigSchema.annotate({
      description:
        'Configuration for the inspector. Items specified here will override the template referenced by the inspect_template_name argument.',
    }),
  ),
  inspectTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
    }),
  ),
  item: Schema.optionalKey(
    GooglePrivacyDlpV2ContentItemSchema.annotate({
      description:
        'The item to de-identify. Will be treated as text. This value must be of type Table if your deidentify_config is a RecordTransformations object.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
}).annotate({ description: 'Request to de-identify a ContentItem.' })

export type GooglePrivacyDlpV2DeidentifyContentRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2SummaryResultSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals(['TRANSFORMATION_RESULT_CODE_UNSPECIFIED', 'SUCCESS', 'ERROR']).annotate({
      description: 'Outcome of the transformation.',
    }),
  ),
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of transformations counted by this result.' }),
  ),
  details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A place for warnings or errors to show up if a transformation didn't work as expected.",
    }),
  ),
}).annotate({
  description:
    'A collection that informs the user the number of times a particular `TransformationResultCode` and error details occurred.',
})

export type GooglePrivacyDlpV2SummaryResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2SummaryResultSchema
>

export const GooglePrivacyDlpV2TransformationSummarySchema = Schema.Struct({
  field: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description: 'Set if the transformation was limited to a specific FieldId.',
    }),
  ),
  fieldTransformations: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FieldTransformationSchema).annotate({
      description:
        'The field transformation that was applied. If multiple field transformations are requested for a single field, this list will contain all of them; otherwise, only one is supplied.',
    }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description: 'Set if the transformation was limited to a specific InfoType.',
    }),
  ),
  recordSuppress: Schema.optionalKey(
    GooglePrivacyDlpV2RecordSuppressionSchema.annotate({
      description: 'The specific suppression option these stats apply to.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2SummaryResultSchema).annotate({
      description: 'Collection of all transformations that took place or had an error.',
    }),
  ),
  transformation: Schema.optionalKey(
    GooglePrivacyDlpV2PrimitiveTransformationSchema.annotate({
      description: 'The specific transformation these stats apply to.',
    }),
  ),
  transformedBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total size in bytes that were transformed in some way.',
    }),
  ),
}).annotate({
  description:
    "Summary of a single transformation. Only one of 'transformation', 'field_transformation', or 'record_suppress' will be set.",
})

export type GooglePrivacyDlpV2TransformationSummary = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationSummarySchema
>

export const GooglePrivacyDlpV2TransformationOverviewSchema = Schema.Struct({
  transformationSummaries: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2TransformationSummarySchema).annotate({
      description: 'Transformations applied to the dataset.',
    }),
  ),
  transformedBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total size in bytes that were transformed in some way.',
    }),
  ),
}).annotate({ description: 'Overview of the modifications that occurred.' })

export type GooglePrivacyDlpV2TransformationOverview = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationOverviewSchema
>

export const GooglePrivacyDlpV2DeidentifyContentResponseSchema = Schema.Struct({
  item: Schema.optionalKey(
    GooglePrivacyDlpV2ContentItemSchema.annotate({ description: 'The de-identified item.' }),
  ),
  overview: Schema.optionalKey(
    GooglePrivacyDlpV2TransformationOverviewSchema.annotate({
      description: 'An overview of the changes that were made on the `item`.',
    }),
  ),
}).annotate({ description: 'Results of de-identifying a ContentItem.' })

export type GooglePrivacyDlpV2DeidentifyContentResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2DeidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2RequestedOptionsSchema = Schema.Struct({
  jobConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectJobConfigSchema.annotate({ description: 'Inspect config.' }),
  ),
  snapshotInspectTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2InspectTemplateSchema.annotate({
      description:
        'If run with an InspectTemplate, a snapshot of its state at the time of this run.',
    }),
  ),
}).annotate({ description: 'Snapshot of the inspection configuration.' })

export type GooglePrivacyDlpV2RequestedOptions = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RequestedOptionsSchema
>

export const GooglePrivacyDlpV2HybridInspectStatisticsSchema = Schema.Struct({
  abortedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of hybrid inspection requests aborted because the job ran out of quota or was ended before they could be processed.',
    }),
  ),
  pendingCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of hybrid requests currently being processed. Only populated when called via method `getDlpJob`. A burst of traffic may cause hybrid inspect requests to be enqueued. Processing will take place as quickly as possible, but resource limitations may impact how long a request is enqueued for.',
    }),
  ),
  processedCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of hybrid inspection requests processed within this job.',
    }),
  ),
}).annotate({ description: 'Statistics related to processing hybrid inspect requests.' })

export type GooglePrivacyDlpV2HybridInspectStatistics = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HybridInspectStatisticsSchema
>

export const GooglePrivacyDlpV2InfoTypeStatsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of findings for this infoType.' }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description: 'The type of finding this stat is for.',
    }),
  ),
}).annotate({ description: 'Statistics regarding a specific InfoType.' })

export type GooglePrivacyDlpV2InfoTypeStats = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InfoTypeStatsSchema
>

export const GooglePrivacyDlpV2ResultSchema = Schema.Struct({
  hybridStats: Schema.optionalKey(
    GooglePrivacyDlpV2HybridInspectStatisticsSchema.annotate({
      description: 'Statistics related to the processing of hybrid inspect.',
    }),
  ),
  infoTypeStats: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeStatsSchema).annotate({
      description:
        'Statistics of how many instances of each info type were found during inspect job.',
    }),
  ),
  processedBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total size in bytes that were processed.' }),
  ),
  totalEstimatedBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Estimate of the number of bytes to process.' }),
  ),
}).annotate({
  description: 'All result fields mentioned below are updated while the job is processing.',
})

export type GooglePrivacyDlpV2Result = Schema.Schema.Type<typeof GooglePrivacyDlpV2ResultSchema>

export const GooglePrivacyDlpV2InspectDataSourceDetailsSchema = Schema.Struct({
  requestedOptions: Schema.optionalKey(
    GooglePrivacyDlpV2RequestedOptionsSchema.annotate({
      description: 'The configuration used for this job.',
    }),
  ),
  result: Schema.optionalKey(
    GooglePrivacyDlpV2ResultSchema.annotate({
      description: 'A summary of the outcome of this inspection job.',
    }),
  ),
}).annotate({ description: 'The results of an inspect DataSource job.' })

export type GooglePrivacyDlpV2InspectDataSourceDetails = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2DlpJobSchema = Schema.Struct({
  actionDetails: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ActionDetailsSchema).annotate({
      description: 'Events that should occur after the job has completed.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the job was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the job finished.' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ErrorSchema).annotate({
      description: 'A stream of errors encountered running the job.',
    }),
  ),
  inspectDetails: Schema.optionalKey(
    GooglePrivacyDlpV2InspectDataSourceDetailsSchema.annotate({
      description: 'Results from inspecting a data source.',
    }),
  ),
  jobTriggerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If created by a job trigger, the resource name of the trigger that instantiated the job.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The server-assigned name.' })),
  riskDetails: Schema.optionalKey(
    GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema.annotate({
      description: 'Results from analyzing risk of a data source.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the job started.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'JOB_STATE_UNSPECIFIED',
      'PENDING',
      'RUNNING',
      'DONE',
      'CANCELED',
      'FAILED',
      'ACTIVE',
    ]).annotate({ description: 'State of a job.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']).annotate({
      description: 'The type of job.',
    }),
  ),
}).annotate({ description: 'Combines all of the information about a DLP job.' })

export type GooglePrivacyDlpV2DlpJob = Schema.Schema.Type<typeof GooglePrivacyDlpV2DlpJobSchema>

export const GooglePrivacyDlpV2RangeSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Index of the last character of the range (exclusive).',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Index of the first character of the range (inclusive).',
    }),
  ),
}).annotate({ description: 'Generic half-open interval [start, end)' })

export type GooglePrivacyDlpV2Range = Schema.Schema.Type<typeof GooglePrivacyDlpV2RangeSchema>

export const GooglePrivacyDlpV2LocationSchema = Schema.Struct({
  byteRange: Schema.optionalKey(
    GooglePrivacyDlpV2RangeSchema.annotate({
      description:
        "Zero-based byte offsets delimiting the finding. These are relative to the finding's containing element. Note that when the content is not textual, this references the UTF-8 encoded textual representation of the content. Omitted if content is an image.",
    }),
  ),
  codepointRange: Schema.optionalKey(
    GooglePrivacyDlpV2RangeSchema.annotate({
      description:
        "Unicode character offsets delimiting the finding. These are relative to the finding's containing element. Provided when the content is text.",
    }),
  ),
  container: Schema.optionalKey(
    GooglePrivacyDlpV2ContainerSchema.annotate({
      description: 'Information about the container where this finding occurred, if available.',
    }),
  ),
  contentLocations: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ContentLocationSchema).annotate({
      description:
        'List of nested objects pointing to the precise location of the finding within the file or record.',
    }),
  ),
}).annotate({ description: 'Specifies the location of the finding.' })

export type GooglePrivacyDlpV2Location = Schema.Schema.Type<typeof GooglePrivacyDlpV2LocationSchema>

export const GooglePrivacyDlpV2QuoteInfoSchema = Schema.Struct({
  dateTime: Schema.optionalKey(
    GooglePrivacyDlpV2DateTimeSchema.annotate({
      description: 'The date time indicated by the quote.',
    }),
  ),
}).annotate({ description: 'Message for infoType-dependent details parsed from quote.' })

export type GooglePrivacyDlpV2QuoteInfo = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2QuoteInfoSchema
>

export const GooglePrivacyDlpV2FindingSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp when finding was detected.' }),
  ),
  findingId: Schema.optionalKey(Schema.String.annotate({ description: 'The unique finding id.' })),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        'The type of content that might have been found. Provided if `excluded_types` is false.',
    }),
  ),
  jobCreateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time the job started that produced this finding.' }),
  ),
  jobName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job that stored the finding.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The labels associated with this `Finding`. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
    }),
  ),
  likelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Confidence of how likely it is that the `info_type` is correct.' }),
  ),
  location: Schema.optionalKey(
    GooglePrivacyDlpV2LocationSchema.annotate({ description: 'Where the content was found.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name in format projects/{project}/locations/{location}/findings/{finding} Populated only when viewing persisted findings.',
    }),
  ),
  quote: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content that was found. Even if the content is not textual, it may be converted to a textual representation here. Provided if `include_quote` is true and the finding is less than or equal to 4096 bytes long. If the finding exceeds 4096 bytes in length, the quote may be omitted.',
    }),
  ),
  quoteInfo: Schema.optionalKey(
    GooglePrivacyDlpV2QuoteInfoSchema.annotate({
      description:
        'Contains data parsed from quotes. Only populated if include_quote was set to true and a supported infoType was requested. Currently supported infoTypes: DATE, DATE_OF_BIRTH and TIME.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job that stored the finding.' }),
  ),
  triggerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Job trigger name, if applicable, for this finding.' }),
  ),
}).annotate({ description: 'Represents a piece of potentially sensitive content.' })

export type GooglePrivacyDlpV2Finding = Schema.Schema.Type<typeof GooglePrivacyDlpV2FindingSchema>

export const GooglePrivacyDlpV2FinishDlpJobRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for finishing a DLP hybrid job.',
})

export type GooglePrivacyDlpV2FinishDlpJobRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2FinishDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridFindingDetailsSchema = Schema.Struct({
  containerDetails: Schema.optionalKey(
    GooglePrivacyDlpV2ContainerSchema.annotate({
      description: 'Details about the container where the content being inspected is from.',
    }),
  ),
  fileOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Offset in bytes of the line, from the beginning of the file, where the finding is located. Populate if the item being scanned is only part of a bigger item, such as a shard of a file and you want to track the absolute position of the finding.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels to represent user provided metadata about the data being inspected. If configured by the job, some key values may be required. The labels associated with `Finding`\'s produced by hybrid inspection. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
    }),
  ),
  rowOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Offset of the row for tables. Populate if the row(s) being scanned are part of a bigger dataset and you want to keep track of their absolute position.',
    }),
  ),
  tableOptions: Schema.optionalKey(
    GooglePrivacyDlpV2TableOptionsSchema.annotate({
      description:
        'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys. If not known ahead of time, can also be set within each inspect hybrid call and the two will be merged. Note that identifying_fields will only be stored to BigQuery, and only if the BigQuery action has been included.',
    }),
  ),
}).annotate({ description: 'Populate to associate additional data with each finding.' })

export type GooglePrivacyDlpV2HybridFindingDetails = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HybridFindingDetailsSchema
>

export const GooglePrivacyDlpV2HybridContentItemSchema = Schema.Struct({
  findingDetails: Schema.optionalKey(
    GooglePrivacyDlpV2HybridFindingDetailsSchema.annotate({
      description: 'Supplementary information that will be added to each finding.',
    }),
  ),
  item: Schema.optionalKey(
    GooglePrivacyDlpV2ContentItemSchema.annotate({ description: 'The item to inspect.' }),
  ),
}).annotate({
  description:
    'An individual hybrid item to inspect. Will be stored temporarily during processing.',
})

export type GooglePrivacyDlpV2HybridContentItem = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HybridContentItemSchema
>

export const GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema = Schema.Struct({
  hybridItem: Schema.optionalKey(
    GooglePrivacyDlpV2HybridContentItemSchema.annotate({ description: 'The item to inspect.' }),
  ),
}).annotate({
  description: 'Request to search for potentially sensitive info in a custom location.',
})

export type GooglePrivacyDlpV2HybridInspectDlpJobRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema = Schema.Struct({
  hybridItem: Schema.optionalKey(
    GooglePrivacyDlpV2HybridContentItemSchema.annotate({ description: 'The item to inspect.' }),
  ),
}).annotate({
  description: 'Request to search for potentially sensitive info in a custom location.',
})

export type GooglePrivacyDlpV2HybridInspectJobTriggerRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectResponseSchema = Schema.Struct({}).annotate({
  description: 'Quota exceeded errors will be thrown once quota has been met.',
})

export type GooglePrivacyDlpV2HybridInspectResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2HybridInspectResponseSchema
>

export const GooglePrivacyDlpV2ImageRedactionConfigSchema = Schema.Struct({
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description:
        'Only one per info_type should be provided per request. If not specified, and redact_all_text is false, the DLP API will redact all text that it matches against all info_types that are found, but not specified in another ImageRedactionConfig.',
    }),
  ),
  redactAllText: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, all text found in the image, regardless whether it matches an info_type, is redacted. Only one should be provided.',
    }),
  ),
  redactionColor: Schema.optionalKey(
    GooglePrivacyDlpV2ColorSchema.annotate({
      description:
        'The color to use when redacting content from an image. If not specified, the default is black.',
    }),
  ),
}).annotate({ description: 'Configuration for determining how redaction of images should occur.' })

export type GooglePrivacyDlpV2ImageRedactionConfig = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ImageRedactionConfigSchema
>

export const GooglePrivacyDlpV2InfoTypeCategorySchema = Schema.Struct({
  industryCategory: Schema.optionalKey(
    Schema.Literals(['INDUSTRY_UNSPECIFIED', 'FINANCE', 'HEALTH', 'TELECOMMUNICATIONS']).annotate({
      description: 'The group of relevant businesses where this infoType is commonly used',
    }),
  ),
  locationCategory: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The region or country that issued the ID or document represented by the infoType.',
    }),
  ),
  typeCategory: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'PII',
      'SPII',
      'DEMOGRAPHIC',
      'CREDENTIAL',
      'GOVERNMENT_ID',
      'DOCUMENT',
      'CONTEXTUAL_INFORMATION',
    ]).annotate({ description: 'The class of identifiers where this infoType belongs' }),
  ),
}).annotate({
  description:
    'Classification of infoTypes to organize them according to geographic location, industry, and data type.',
})

export type GooglePrivacyDlpV2InfoTypeCategory = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InfoTypeCategorySchema
>

export const GooglePrivacyDlpV2VersionDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the version.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the version' })),
}).annotate({ description: 'Details about each available version for an infotype.' })

export type GooglePrivacyDlpV2VersionDescription = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2VersionDescriptionSchema
>

export const GooglePrivacyDlpV2InfoTypeDescriptionSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeCategorySchema).annotate({
      description: 'The category of the infoType.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the infotype. Translated when language is provided in the request.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable form of the infoType name.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal name of the infoType.' }),
  ),
  sensitivityScore: Schema.optionalKey(
    GooglePrivacyDlpV2SensitivityScoreSchema.annotate({
      description: 'The default sensitivity of the infoType.',
    }),
  ),
  supportedBy: Schema.optionalKey(
    Schema.Array(Schema.Literals(['ENUM_TYPE_UNSPECIFIED', 'INSPECT', 'RISK_ANALYSIS'])).annotate({
      description: 'Which parts of the API supports this InfoType.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2VersionDescriptionSchema).annotate({
      description: 'A list of available versions for the infotype.',
    }),
  ),
}).annotate({ description: 'InfoType description.' })

export type GooglePrivacyDlpV2InfoTypeDescription = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InfoTypeDescriptionSchema
>

export const GooglePrivacyDlpV2InspectContentRequestSchema = Schema.Struct({
  inspectConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectConfigSchema.annotate({
      description:
        'Configuration for the inspector. What specified here will override the template referenced by the inspect_template_name argument.',
    }),
  ),
  inspectTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
    }),
  ),
  item: Schema.optionalKey(
    GooglePrivacyDlpV2ContentItemSchema.annotate({ description: 'The item to inspect.' }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
}).annotate({ description: 'Request to search for potentially sensitive info in a ContentItem.' })

export type GooglePrivacyDlpV2InspectContentRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectContentRequestSchema
>

export const GooglePrivacyDlpV2InspectResultSchema = Schema.Struct({
  findings: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2FindingSchema).annotate({
      description: 'List of findings for an item.',
    }),
  ),
  findingsTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, then this item might have more findings than were returned, and the findings returned are an arbitrary subset of all findings. The findings list might be truncated because the input items were too large, or because the server reached the maximum amount of resources allowed for a single API call. For best results, divide the input into smaller batches.',
    }),
  ),
}).annotate({ description: 'All the findings for a single scanned item.' })

export type GooglePrivacyDlpV2InspectResult = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectResultSchema
>

export const GooglePrivacyDlpV2InspectContentResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    GooglePrivacyDlpV2InspectResultSchema.annotate({ description: 'The findings.' }),
  ),
}).annotate({ description: 'Results of inspecting an item.' })

export type GooglePrivacyDlpV2InspectContentResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2InspectContentResponseSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema = Schema.Struct({
  approxNumPhrases: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Approximate number of distinct phrases in the dictionary.',
    }),
  ),
}).annotate({ description: 'Summary statistics of a custom dictionary.' })

export type GooglePrivacyDlpV2LargeCustomDictionaryStats = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema
>

export const GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema = Schema.Struct({
  deidentifyTemplates: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2DeidentifyTemplateSchema).annotate({
      description:
        'List of deidentify templates, up to page_size in ListDeidentifyTemplatesRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the next page is available then the next page token to be used in following ListDeidentifyTemplates request.',
    }),
  ),
}).annotate({ description: 'Response message for ListDeidentifyTemplates.' })

export type GooglePrivacyDlpV2ListDeidentifyTemplatesResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListDlpJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2DlpJobSchema).annotate({
      description: 'A list of DlpJobs that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for listing DLP jobs.' })

export type GooglePrivacyDlpV2ListDlpJobsResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ListDlpJobsResponseSchema
>

export const GooglePrivacyDlpV2ListInfoTypesResponseSchema = Schema.Struct({
  infoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InfoTypeDescriptionSchema).annotate({
      description: 'Set of sensitive infoTypes.',
    }),
  ),
}).annotate({ description: 'Response to the ListInfoTypes request.' })

export type GooglePrivacyDlpV2ListInfoTypesResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ListInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2ListInspectTemplatesResponseSchema = Schema.Struct({
  inspectTemplates: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2InspectTemplateSchema).annotate({
      description: 'List of inspectTemplates, up to page_size in ListInspectTemplatesRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the next page is available then the next page token to be used in following ListInspectTemplates request.',
    }),
  ),
}).annotate({ description: 'Response message for ListInspectTemplates.' })

export type GooglePrivacyDlpV2ListInspectTemplatesResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ListInspectTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListJobTriggersResponseSchema = Schema.Struct({
  jobTriggers: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2JobTriggerSchema).annotate({
      description: 'List of triggeredJobs, up to page_size in ListJobTriggersRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the next page is available then the next page token to be used in following ListJobTriggers request.',
    }),
  ),
}).annotate({ description: 'Response message for ListJobTriggers.' })

export type GooglePrivacyDlpV2ListJobTriggersResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ListJobTriggersResponseSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeStatsSchema = Schema.Struct({
  largeCustomDictionary: Schema.optionalKey(
    GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema.annotate({
      description: 'StoredInfoType where findings are defined by a dictionary of phrases.',
    }),
  ),
}).annotate({ description: 'Statistics for a StoredInfoType.' })

export type GooglePrivacyDlpV2StoredInfoTypeStats = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StoredInfoTypeStatsSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeVersionSchema = Schema.Struct({
  config: Schema.optionalKey(
    GooglePrivacyDlpV2StoredInfoTypeConfigSchema.annotate({
      description: 'StoredInfoType configuration.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Create timestamp of the version. Read-only, determined by the system when the version is created.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ErrorSchema).annotate({
      description:
        "Errors that occurred when creating this storedInfoType version, or anomalies detected in the storedInfoType data that render it unusable. Only the five most recent errors will be displayed, with the most recent error appearing first. For example, some of the data for stored custom dictionaries is put in the user's Cloud Storage bucket, and if this data is modified or deleted by the user or another system, the dictionary becomes invalid. If any errors occur, fix the problem indicated by the error message and use the UpdateStoredInfoType API method to create another version of the storedInfoType to continue using it, reusing the same `config` if it was not the source of the error.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STORED_INFO_TYPE_STATE_UNSPECIFIED',
      'PENDING',
      'READY',
      'FAILED',
      'INVALID',
    ]).annotate({
      description:
        'Stored info type version state. Read-only, updated by the system during dictionary creation.',
    }),
  ),
  stats: Schema.optionalKey(
    GooglePrivacyDlpV2StoredInfoTypeStatsSchema.annotate({
      description: 'Statistics about this storedInfoType version.',
    }),
  ),
}).annotate({
  description:
    'Version of a StoredInfoType, including the configuration used to build it, create timestamp, and current state.',
})

export type GooglePrivacyDlpV2StoredInfoTypeVersion = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StoredInfoTypeVersionSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeSchema = Schema.Struct({
  currentVersion: Schema.optionalKey(
    GooglePrivacyDlpV2StoredInfoTypeVersionSchema.annotate({
      description: 'Current version of the stored info type.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name.' })),
  pendingVersions: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2StoredInfoTypeVersionSchema).annotate({
      description: 'Pending versions of the stored info type. Empty if no versions are pending.',
    }),
  ),
}).annotate({
  description:
    'StoredInfoType resource message that contains information about the current version and any pending updates.',
})

export type GooglePrivacyDlpV2StoredInfoType = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2StoredInfoTypeSchema
>

export const GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the next page is available then the next page token to be used in following ListStoredInfoTypes request.',
    }),
  ),
  storedInfoTypes: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2StoredInfoTypeSchema).annotate({
      description: 'List of storedInfoTypes, up to page_size in ListStoredInfoTypesRequest.',
    }),
  ),
}).annotate({ description: 'Response message for ListStoredInfoTypes.' })

export type GooglePrivacyDlpV2ListStoredInfoTypesResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2RecordTransformationSchema = Schema.Struct({
  containerTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Findings container modification timestamp, if applicable.',
    }),
  ),
  containerVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Container version, if available ("generation" for Cloud Storage).',
    }),
  ),
  fieldId: Schema.optionalKey(
    GooglePrivacyDlpV2FieldIdSchema.annotate({
      description: 'For record transformations, provide a field.',
    }),
  ),
})

export type GooglePrivacyDlpV2RecordTransformation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RecordTransformationSchema
>

export const GooglePrivacyDlpV2RedactImageRequestSchema = Schema.Struct({
  byteItem: Schema.optionalKey(
    GooglePrivacyDlpV2ByteContentItemSchema.annotate({
      description: 'The content must be PNG, JPEG, SVG or BMP.',
    }),
  ),
  imageRedactionConfigs: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2ImageRedactionConfigSchema).annotate({
      description: 'The configuration for specifying what content to redact from images.',
    }),
  ),
  includeFindings: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the response should include findings along with the redacted image.',
    }),
  ),
  inspectConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectConfigSchema.annotate({
      description: 'Configuration for the inspector.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
}).annotate({
  description:
    'Request to search for potentially sensitive info in an image and redact it by covering it with a colored rectangle.',
})

export type GooglePrivacyDlpV2RedactImageRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RedactImageRequestSchema
>

export const GooglePrivacyDlpV2RedactImageResponseSchema = Schema.Struct({
  extractedText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If an image was being inspected and the InspectConfig's include_quote was set to true, then this field will include all text, if any, that was found in the image.",
    }),
  ),
  inspectResult: Schema.optionalKey(
    GooglePrivacyDlpV2InspectResultSchema.annotate({
      description: 'The findings. Populated when include_findings in the request is true.',
    }),
  ),
  redactedImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The redacted image. The type will be the same as the original image.',
    }),
  ),
}).annotate({ description: 'Results of redacting an image.' })

export type GooglePrivacyDlpV2RedactImageResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2RedactImageResponseSchema
>

export const GooglePrivacyDlpV2ReidentifyContentRequestSchema = Schema.Struct({
  inspectConfig: Schema.optionalKey(
    GooglePrivacyDlpV2InspectConfigSchema.annotate({
      description: 'Configuration for the inspector.',
    }),
  ),
  inspectTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
    }),
  ),
  item: Schema.optionalKey(
    GooglePrivacyDlpV2ContentItemSchema.annotate({
      description: 'The item to re-identify. Will be treated as text.',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. This field has no effect.' }),
  ),
  reidentifyConfig: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyConfigSchema.annotate({
      description:
        'Configuration for the re-identification of the content item. This field shares the same proto message type that is used for de-identification, however its usage here is for the reversal of the previous de-identification. Re-identification is performed by examining the transformations used to de-identify the items and executing the reverse. This requires that only reversible transformations be provided here. The reversible transformations are: - `CryptoDeterministicConfig` - `CryptoReplaceFfxFpeConfig`',
    }),
  ),
  reidentifyTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
    }),
  ),
}).annotate({ description: 'Request to re-identify an item.' })

export type GooglePrivacyDlpV2ReidentifyContentRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ReidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2ReidentifyContentResponseSchema = Schema.Struct({
  item: Schema.optionalKey(
    GooglePrivacyDlpV2ContentItemSchema.annotate({ description: 'The re-identified item.' }),
  ),
  overview: Schema.optionalKey(
    GooglePrivacyDlpV2TransformationOverviewSchema.annotate({
      description: 'An overview of the changes that were made to the `item`.',
    }),
  ),
}).annotate({ description: 'Results of re-identifying an item.' })

export type GooglePrivacyDlpV2ReidentifyContentResponse = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2ReidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2TransformationDescriptionSchema = Schema.Struct({
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable string representation of the `RecordCondition` corresponding to this transformation. Set if a `RecordCondition` was used to determine whether or not to apply this transformation. Examples: * (age_field > 85) * (age_field <= 18) * (zip_field exists) * (zip_field == 01234) && (city_field != "Springville") * (zip_field == 01234) && (age_field <= 18) && (city_field exists)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of the transformation. This is empty for a RECORD_SUPPRESSION, or is the output of calling toString() on the `PrimitiveTransformation` protocol buffer message for any other type of transformation.',
    }),
  ),
  infoType: Schema.optionalKey(
    GooglePrivacyDlpV2InfoTypeSchema.annotate({
      description: 'Set if the transformation was limited to a specific `InfoType`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The transformation type.' }),
  ),
}).annotate({
  description: 'A flattened description of a `PrimitiveTransformation` or `RecordSuppression`.',
})

export type GooglePrivacyDlpV2TransformationDescription = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationDescriptionSchema
>

export const GooglePrivacyDlpV2TransformationResultStatusSchema = Schema.Struct({
  details: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({ description: 'Detailed error codes and messages' }),
  ),
  resultStatusType: Schema.optionalKey(
    Schema.Literals([
      'STATE_TYPE_UNSPECIFIED',
      'INVALID_TRANSFORM',
      'BIGQUERY_MAX_ROW_SIZE_EXCEEDED',
      'METADATA_UNRETRIEVABLE',
      'SUCCESS',
    ]).annotate({
      description:
        'Transformation result status type, this will be either SUCCESS, or it will be the reason for why the transformation was not completely successful.',
    }),
  ),
})

export type GooglePrivacyDlpV2TransformationResultStatus = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationResultStatusSchema
>

export const GooglePrivacyDlpV2TransformationLocationSchema = Schema.Struct({
  containerType: Schema.optionalKey(
    Schema.Literals([
      'TRANSFORM_UNKNOWN_CONTAINER',
      'TRANSFORM_BODY',
      'TRANSFORM_METADATA',
      'TRANSFORM_TABLE',
    ]).annotate({
      description:
        'Information about the functionality of the container where this finding occurred, if available.',
    }),
  ),
  findingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For infotype transformations, link to the corresponding findings ID so that location information does not need to be duplicated. Each findings ID correlates to an entry in the findings output table, this table only gets created when users specify to save findings (add the save findings action to the request).',
    }),
  ),
  recordTransformation: Schema.optionalKey(
    GooglePrivacyDlpV2RecordTransformationSchema.annotate({
      description: 'For record transformations, provide a field and container information.',
    }),
  ),
}).annotate({ description: 'Specifies the location of a transformation.' })

export type GooglePrivacyDlpV2TransformationLocation = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationLocationSchema
>

export const GooglePrivacyDlpV2TransformationDetailsSchema = Schema.Struct({
  containerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The top level name of the container where the transformation is located (this will be the source file name or table name).',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the job that completed the transformation.',
    }),
  ),
  statusDetails: Schema.optionalKey(
    GooglePrivacyDlpV2TransformationResultStatusSchema.annotate({
      description:
        'Status of the transformation, if transformation was not successful, this will specify what caused it to fail, otherwise it will show that the transformation was successful.',
    }),
  ),
  transformation: Schema.optionalKey(
    Schema.Array(GooglePrivacyDlpV2TransformationDescriptionSchema).annotate({
      description:
        'Description of transformation. This would only contain more than one element if there were multiple matching transformations and which one to apply was ambiguous. Not set for states that contain no transformation, currently only state that contains no transformation is TransformationResultStateType.METADATA_UNRETRIEVABLE.',
    }),
  ),
  transformationLocation: Schema.optionalKey(
    GooglePrivacyDlpV2TransformationLocationSchema.annotate({
      description: 'The precise location of the transformed content in the original container.',
    }),
  ),
  transformedBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of bytes that were transformed. If transformation was unsuccessful or did not take place because there was no content to transform, this will be zero.',
    }),
  ),
}).annotate({
  description:
    'Details about a single transformation. This object contains a description of the transformation, information about whether the transformation was successfully applied, and the precise location where the transformation occurred. These details are stored in a user-specified BigQuery table.',
})

export type GooglePrivacyDlpV2TransformationDetails = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2TransformationDetailsSchema
>

export const GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema = Schema.Struct({
  deidentifyTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2DeidentifyTemplateSchema.annotate({
      description: 'New DeidentifyTemplate value.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mask to control which fields get updated.' }),
  ),
}).annotate({ description: 'Request message for UpdateDeidentifyTemplate.' })

export type GooglePrivacyDlpV2UpdateDeidentifyTemplateRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema = Schema.Struct({
  inspectTemplate: Schema.optionalKey(
    GooglePrivacyDlpV2InspectTemplateSchema.annotate({ description: 'New InspectTemplate value.' }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mask to control which fields get updated.' }),
  ),
}).annotate({ description: 'Request message for UpdateInspectTemplate.' })

export type GooglePrivacyDlpV2UpdateInspectTemplateRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateJobTriggerRequestSchema = Schema.Struct({
  jobTrigger: Schema.optionalKey(
    GooglePrivacyDlpV2JobTriggerSchema.annotate({ description: 'New JobTrigger value.' }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mask to control which fields get updated.' }),
  ),
}).annotate({ description: 'Request message for UpdateJobTrigger.' })

export type GooglePrivacyDlpV2UpdateJobTriggerRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2UpdateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema = Schema.Struct({
  config: Schema.optionalKey(
    GooglePrivacyDlpV2StoredInfoTypeConfigSchema.annotate({
      description:
        'Updated configuration for the storedInfoType. If not provided, a new version of the storedInfoType will be created with the existing configuration.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mask to control which fields get updated.' }),
  ),
}).annotate({ description: 'Request message for UpdateStoredInfoType.' })

export type GooglePrivacyDlpV2UpdateStoredInfoTypeRequest = Schema.Schema.Type<
  typeof GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema
>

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
      languageCode: Schema.optionalKey(Schema.String),
      locationId: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ListInfoTypesResponseSchema),
})

export const getV2NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2StoredInfoTypeSchema),
})

export const deleteV2NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV2NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2StoredInfoTypeSchema),
})

export const postV2NameActivateHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ActivateJobTriggerRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2DlpJobSchema),
})

export const postV2NameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2CancelDlpJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV2NameFinishHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2FinishDlpJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV2NameHybridInspectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2HybridInspectResponseSchema),
})

export const postV2ParentContentDeidentifyHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2DeidentifyContentRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2DeidentifyContentResponseSchema),
})

export const postV2ParentContentInspectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2InspectContentRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2InspectContentResponseSchema),
})

export const postV2ParentContentReidentifyHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ReidentifyContentRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ReidentifyContentResponseSchema),
})

export const getV2ParentDeidentifyTemplatesHandler = defineHandler({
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
      locationId: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema),
})

export const postV2ParentDeidentifyTemplatesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2DeidentifyTemplateSchema),
})

export const getV2ParentDlpJobsHandler = defineHandler({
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
      locationId: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
      type: Schema.optionalKey(
        Schema.Literals(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ListDlpJobsResponseSchema),
})

export const postV2ParentDlpJobsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2CreateDlpJobRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2DlpJobSchema),
})

export const postV2ParentImageRedactHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2RedactImageRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2RedactImageResponseSchema),
})

export const getV2ParentInfoTypesHandler = defineHandler({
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
      languageCode: Schema.optionalKey(Schema.String),
      locationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ListInfoTypesResponseSchema),
})

export const getV2ParentInspectTemplatesHandler = defineHandler({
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
      locationId: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ListInspectTemplatesResponseSchema),
})

export const postV2ParentInspectTemplatesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2CreateInspectTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2InspectTemplateSchema),
})

export const getV2ParentJobTriggersHandler = defineHandler({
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
      locationId: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
      type: Schema.optionalKey(
        Schema.Literals(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ListJobTriggersResponseSchema),
})

export const postV2ParentJobTriggersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2CreateJobTriggerRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2JobTriggerSchema),
})

export const getV2ParentStoredInfoTypesHandler = defineHandler({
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
      locationId: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema),
})

export const postV2ParentStoredInfoTypesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema),
  response: Schema.toStandardSchemaV1(GooglePrivacyDlpV2StoredInfoTypeSchema),
})
