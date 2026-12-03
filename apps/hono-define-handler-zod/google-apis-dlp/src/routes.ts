import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GooglePrivacyDlpV2TransformationConfigSchema = z
  .object({
    deidentifyTemplate: z
      .string()
      .meta({
        description:
          'De-identify template. If this template is specified, it will serve as the default de-identify template. This template cannot contain `record_transformations` since it can be used for unstructured content such as free-form text files. If this template is not set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify unstructured content.',
      })
      .exactOptional(),
    imageRedactTemplate: z
      .string()
      .meta({
        description:
          'Image redact template. If this template is specified, it will serve as the de-identify template for images. If this template is not set, all findings in the image will be redacted with a black box.',
      })
      .exactOptional(),
    structuredDeidentifyTemplate: z
      .string()
      .meta({
        description:
          'Structured de-identify template. If this template is specified, it will serve as the de-identify template for structured content such as delimited files and tables. If this template is not set but the `deidentify_template` is set, then `deidentify_template` will also apply to the structured content. If neither template is set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify structured content.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'User specified templates and configs for how to deidentify structured, unstructures, and image files. User must provide either a unstructured deidentify template or at least one redact image config.',
  })

export type GooglePrivacyDlpV2TransformationConfig = z.infer<
  typeof GooglePrivacyDlpV2TransformationConfigSchema
>

export const GooglePrivacyDlpV2BigQueryTableSchema = z
  .object({
    datasetId: z.string().meta({ description: 'Dataset ID of the table.' }).exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'The Google Cloud Platform project ID of the project containing the table. If omitted, project ID is inferred from the API call.',
      })
      .exactOptional(),
    tableId: z.string().meta({ description: 'Name of the table.' }).exactOptional(),
  })
  .meta({
    description:
      'Message defining the location of a BigQuery table. A table is uniquely identified by its project_id, dataset_id, and table_name. Within a query a table is often referenced with a string in the format of: `:.` or `..`.',
  })

export type GooglePrivacyDlpV2BigQueryTable = z.infer<typeof GooglePrivacyDlpV2BigQueryTableSchema>

export const GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema = z
  .object({
    table: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description:
        'The BigQuery table in which to store the output. This may be an existing table or in a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_transformation_details_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details.',
    }).exactOptional(),
  })
  .meta({ description: 'Config for storing transformation details.' })

export type GooglePrivacyDlpV2TransformationDetailsStorageConfig = z.infer<
  typeof GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema
>

export const GooglePrivacyDlpV2DeidentifySchema = z
  .object({
    cloudStorageOutput: z
      .string()
      .meta({
        description:
          'Required. User settable Cloud Storage bucket and folders to store de-identified files. This field must be set for cloud storage deidentification. The output Cloud Storage bucket must be different from the input bucket. De-identified files will overwrite files in the output path. Form of: gs://bucket/folder/ or gs://bucket',
      })
      .exactOptional(),
    fileTypesToTransform: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "List of user-specified file type groups to transform. If specified, only the files with these filetypes will be transformed. If empty, all supported files will be transformed. Supported types may be automatically added over time. If a file type is set in this field that isn't supported by the Deidentify action then the job will fail and will not be successfully created/started. Currently the only filetypes supported are: IMAGES, TEXT_FILES, CSV, TSV.",
      })
      .exactOptional(),
    transformationConfig: GooglePrivacyDlpV2TransformationConfigSchema.meta({
      description:
        'User specified deidentify templates and configs for structured, unstructured, and image files.',
    }).exactOptional(),
    transformationDetailsStorageConfig:
      GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema.meta({
        description:
          'Config for storing transformation details. This is separate from the de-identified content, and contains metadata about the successful transformations and/or failures that occurred while de-identifying. This needs to be set in order for users to access information about the status of each transformation (see TransformationDetails message for more information about what is noted).',
      }).exactOptional(),
  })
  .meta({
    description:
      'Create a de-identified copy of the requested table or files. A TransformationDetail will be created for each transformation. If any rows in BigQuery are skipped during de-identification (transformation errors or row size exceeds BigQuery insert API limits) they are placed in the failure output table. If the original row exceeds the BigQuery insert API limit it will be truncated when written to the failure output table. The failure output table can be set in the action.deidentify.output.big_query_output.deidentified_failure_output_table field, if no table is set, a table will be automatically created in the same project and dataset as the original table. Compatible with: Inspect',
  })

export type GooglePrivacyDlpV2Deidentify = z.infer<typeof GooglePrivacyDlpV2DeidentifySchema>

export const GooglePrivacyDlpV2JobNotificationEmailsSchema = z
  .object({})
  .meta({
    description:
      'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
  })

export type GooglePrivacyDlpV2JobNotificationEmails = z.infer<
  typeof GooglePrivacyDlpV2JobNotificationEmailsSchema
>

export const GooglePrivacyDlpV2PublishToPubSubSchema = z
  .object({
    topic: z
      .string()
      .meta({
        description:
          'Cloud Pub/Sub topic to send notifications to. The topic must have given publishing access rights to the DLP API service account executing the long running DlpJob sending the notifications. Format is projects/{project}/topics/{topic}.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Publish a message into a given Pub/Sub topic when DlpJob has completed. The message contains a single field, `DlpJobName`, which is equal to the finished job's [`DlpJob.name`](https://cloud.google.com/dlp/docs/reference/rest/v2/projects.dlpJobs#DlpJob). Compatible with: Inspect, Risk",
  })

export type GooglePrivacyDlpV2PublishToPubSub = z.infer<
  typeof GooglePrivacyDlpV2PublishToPubSubSchema
>

export const GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema = z
  .object({})
  .meta({
    description:
      'Publish findings of a DlpJob to Data Catalog. In Data Catalog, tag templates are applied to the resource that Cloud DLP scanned. Data Catalog tag templates are stored in the same project and region where the BigQuery table exists. For Cloud DLP to create and apply the tag template, the Cloud DLP service agent must have the `roles/datacatalog.tagTemplateOwner` permission on the project. The tag template contains fields summarizing the results of the DlpJob. Any field values previously written by another DlpJob are deleted. InfoType naming patterns are strictly enforced when using this feature. Findings are persisted in Data Catalog storage and are governed by service-specific policies for Data Catalog. For more information, see [Service Specific Terms](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. This action is allowed only if all resources being scanned are BigQuery tables. Compatible with: Inspect',
  })

export type GooglePrivacyDlpV2PublishFindingsToCloudDataCatalog = z.infer<
  typeof GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema
>

export const GooglePrivacyDlpV2PublishSummaryToCsccSchema = z
  .object({})
  .meta({
    description:
      'Publish the result summary of a DlpJob to [Security Command Center](https://cloud.google.com/security-command-center). This action is available for only projects that belong to an organization. This action publishes the count of finding instances and their infoTypes. The summary of findings are persisted in Security Command Center and are governed by [service-specific policies for Security Command Center](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. Compatible with: Inspect',
  })

export type GooglePrivacyDlpV2PublishSummaryToCscc = z.infer<
  typeof GooglePrivacyDlpV2PublishSummaryToCsccSchema
>

export const GooglePrivacyDlpV2PublishToStackdriverSchema = z
  .object({})
  .meta({
    description:
      "Enable Stackdriver metric dlp.googleapis.com/finding_count. This will publish a metric to stack driver on each infotype requested and how many findings were found for it. CustomDetectors will be bucketed as 'Custom' under the Stackdriver label 'info_type'.",
  })

export type GooglePrivacyDlpV2PublishToStackdriver = z.infer<
  typeof GooglePrivacyDlpV2PublishToStackdriverSchema
>

export const GooglePrivacyDlpV2OutputStorageConfigSchema = z
  .object({
    outputSchema: z
      .enum([
        'OUTPUT_SCHEMA_UNSPECIFIED',
        'BASIC_COLUMNS',
        'GCS_COLUMNS',
        'DATASTORE_COLUMNS',
        'BIG_QUERY_COLUMNS',
        'ALL_COLUMNS',
      ])
      .meta({
        description:
          'Schema used for writing the findings for Inspect jobs. This field is only used for Inspect and must be unspecified for Risk jobs. Columns are derived from the `Finding` object. If appending to an existing table, any columns from the predefined schema that are missing will be added. No columns in the existing table will be deleted. If unspecified, then all available columns will be used for a new table or an (existing) table with no schema, and no changes will be made to an existing table that has a schema. Only for use with external storage.',
      })
      .exactOptional(),
    table: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description:
        'Store findings in an existing table or a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details. For Inspect, each column in an existing output table must have the same name, type, and mode of a field in the `Finding` object. For Risk, an existing output table should be the output of a previous Risk analysis job run on the same source table, with the same privacy metric and quasi-identifiers. Risk jobs that analyze the same table but compute a different privacy metric, or use different sets of quasi-identifiers, cannot store their results in the same table.',
    }).exactOptional(),
  })
  .meta({ description: 'Cloud repository for storing output.' })

export type GooglePrivacyDlpV2OutputStorageConfig = z.infer<
  typeof GooglePrivacyDlpV2OutputStorageConfigSchema
>

export const GooglePrivacyDlpV2SaveFindingsSchema = z
  .object({
    outputConfig: GooglePrivacyDlpV2OutputStorageConfigSchema.meta({
      description: 'Location to store findings outside of DLP.',
    }).exactOptional(),
  })
  .meta({
    description:
      'If set, the detailed findings will be persisted to the specified OutputStorageConfig. Only a single instance of this action can be specified. Compatible with: Inspect, Risk',
  })

export type GooglePrivacyDlpV2SaveFindings = z.infer<typeof GooglePrivacyDlpV2SaveFindingsSchema>

export const GooglePrivacyDlpV2ActionSchema = z
  .object({
    deidentify: GooglePrivacyDlpV2DeidentifySchema.meta({
      description: 'Create a de-identified copy of the input data.',
    }).exactOptional(),
    jobNotificationEmails: GooglePrivacyDlpV2JobNotificationEmailsSchema.meta({
      description:
        'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
    }).exactOptional(),
    pubSub: GooglePrivacyDlpV2PublishToPubSubSchema.meta({
      description: 'Publish a notification to a Pub/Sub topic.',
    }).exactOptional(),
    publishFindingsToCloudDataCatalog:
      GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema.meta({
        description: 'Publish findings to Cloud Datahub.',
      }).exactOptional(),
    publishSummaryToCscc: GooglePrivacyDlpV2PublishSummaryToCsccSchema.meta({
      description: 'Publish summary to Cloud Security Command Center (Alpha).',
    }).exactOptional(),
    publishToStackdriver: GooglePrivacyDlpV2PublishToStackdriverSchema.meta({
      description: 'Enable Stackdriver metric dlp.googleapis.com/finding_count.',
    }).exactOptional(),
    saveFindings: GooglePrivacyDlpV2SaveFindingsSchema.meta({
      description: 'Save resulting findings in a provided location.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A task to execute on the completion of a job. See https://cloud.google.com/dlp/docs/concepts-actions to learn more.',
  })

export type GooglePrivacyDlpV2Action = z.infer<typeof GooglePrivacyDlpV2ActionSchema>

export const GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema = z
  .object({
    transformationCount: z
      .string()
      .meta({ description: 'Number of successfully applied transformations.' })
      .exactOptional(),
    transformationErrorCount: z
      .string()
      .meta({ description: 'Number of errors encountered while trying to apply transformations.' })
      .exactOptional(),
    transformedBytes: z
      .string()
      .meta({ description: 'Total size in bytes that were transformed in some way.' })
      .exactOptional(),
  })
  .meta({ description: 'Summary of what was modified during a transformation.' })

export type GooglePrivacyDlpV2DeidentifyDataSourceStats = z.infer<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema
>

export const GooglePrivacyDlpV2AllInfoTypesSchema = z
  .object({})
  .meta({ description: 'Apply transformation to all findings.' })

export type GooglePrivacyDlpV2AllInfoTypes = z.infer<typeof GooglePrivacyDlpV2AllInfoTypesSchema>

export const GooglePrivacyDlpV2AllTextSchema = z
  .object({})
  .meta({ description: 'Apply to all text.' })

export type GooglePrivacyDlpV2AllText = z.infer<typeof GooglePrivacyDlpV2AllTextSchema>

export const GooglePrivacyDlpV2ColorSchema = z
  .object({
    blue: z
      .float32()
      .meta({ description: 'The amount of blue in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    green: z
      .float32()
      .meta({ description: 'The amount of green in the color as a value in the interval [0, 1].' })
      .exactOptional(),
    red: z
      .float32()
      .meta({ description: 'The amount of red in the color as a value in the interval [0, 1].' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a color in the RGB color space.' })

export type GooglePrivacyDlpV2Color = z.infer<typeof GooglePrivacyDlpV2ColorSchema>

export const GooglePrivacyDlpV2InfoTypeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the information type. Either a name of your choosing when creating a CustomInfoType, or one of the names listed at https://cloud.google.com/dlp/docs/infotypes-reference when specifying a built-in type. When sending Cloud DLP results to Data Catalog, infoType names should conform to the pattern `[A-Za-z0-9$_-]{1,64}`.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional version name for this InfoType.' })
      .exactOptional(),
  })
  .meta({ description: 'Type of information detected by the API.' })

export type GooglePrivacyDlpV2InfoType = z.infer<typeof GooglePrivacyDlpV2InfoTypeSchema>

export const GooglePrivacyDlpV2SelectedInfoTypesSchema = z
  .object({
    infoTypes: z
      .array(GooglePrivacyDlpV2InfoTypeSchema)
      .meta({
        description:
          'Required. InfoTypes to apply the transformation to. Required. Provided InfoType must be unique within the ImageTransformations message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Apply transformation to the selected info_types.' })

export type GooglePrivacyDlpV2SelectedInfoTypes = z.infer<
  typeof GooglePrivacyDlpV2SelectedInfoTypesSchema
>

export const GooglePrivacyDlpV2ImageTransformationSchema = z
  .object({
    allInfoTypes: GooglePrivacyDlpV2AllInfoTypesSchema.meta({
      description:
        "Apply transformation to all findings not specified in other ImageTransformation's selected_info_types. Only one instance is allowed within the ImageTransformations message.",
    }).exactOptional(),
    allText: GooglePrivacyDlpV2AllTextSchema.meta({
      description:
        "Apply transformation to all text that doesn't match an infoType. Only one instance is allowed within the ImageTransformations message.",
    }).exactOptional(),
    redactionColor: GooglePrivacyDlpV2ColorSchema.meta({
      description:
        'The color to use when redacting content from an image. If not specified, the default is black.',
    }).exactOptional(),
    selectedInfoTypes: GooglePrivacyDlpV2SelectedInfoTypesSchema.meta({
      description: 'Apply transformation to the selected info_types.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for determining how redaction of images should occur.' })

export type GooglePrivacyDlpV2ImageTransformation = z.infer<
  typeof GooglePrivacyDlpV2ImageTransformationSchema
>

export const GooglePrivacyDlpV2ImageTransformationsSchema = z
  .object({ transforms: z.array(GooglePrivacyDlpV2ImageTransformationSchema).exactOptional() })
  .meta({ description: 'A type of transformation that is applied over images.' })

export type GooglePrivacyDlpV2ImageTransformations = z.infer<
  typeof GooglePrivacyDlpV2ImageTransformationsSchema
>

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })

export type GoogleTypeTimeOfDay = z.infer<typeof GoogleTypeTimeOfDaySchema>

export const GooglePrivacyDlpV2ValueSchema = z
  .object({
    booleanValue: z.boolean().meta({ description: 'boolean' }).exactOptional(),
    dateValue: GoogleTypeDateSchema.meta({ description: 'date' }).exactOptional(),
    dayOfWeekValue: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'day of week' })
      .exactOptional(),
    floatValue: z.number().meta({ description: 'float' }).exactOptional(),
    integerValue: z.string().meta({ description: 'integer' }).exactOptional(),
    stringValue: z.string().meta({ description: 'string' }).exactOptional(),
    timeValue: GoogleTypeTimeOfDaySchema.meta({ description: 'time of day' }).exactOptional(),
    timestampValue: z.string().meta({ description: 'timestamp' }).exactOptional(),
  })
  .meta({
    description:
      "Set of primitive values supported by the system. Note that for the purposes of inspection or transformation, the number of bytes considered to comprise a 'Value' is based on its representation as a UTF-8 encoded string. For example, if 'integer_value' is set to 123456789, the number of bytes would be counted as 9, even though an int64 only holds up to 8 bytes of data.",
  })

export type GooglePrivacyDlpV2Value = z.infer<typeof GooglePrivacyDlpV2ValueSchema>

export const GooglePrivacyDlpV2BucketSchema = z
  .object({
    max: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'Upper bound of the range, exclusive; type must match min.',
    }).exactOptional(),
    min: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'Lower bound of the range, inclusive. Type should be the same as max if used.',
    }).exactOptional(),
    replacementValue: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'Required. Replacement value for this bucket.',
    }).exactOptional(),
  })
  .meta({ description: 'Bucket is represented as a range, along with replacement values.' })

export type GooglePrivacyDlpV2Bucket = z.infer<typeof GooglePrivacyDlpV2BucketSchema>

export const GooglePrivacyDlpV2BucketingConfigSchema = z
  .object({
    buckets: z
      .array(GooglePrivacyDlpV2BucketSchema)
      .meta({ description: 'Set of buckets. Ranges must be non-overlapping.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Generalization function that buckets values based on ranges. The ranges and replacement values are dynamically provided by the user for custom behavior, such as 1-30 -> LOW 31-65 -> MEDIUM 66-100 -> HIGH This can be used on data of type: number, long, string, timestamp. If the bound `Value` type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
  })

export type GooglePrivacyDlpV2BucketingConfig = z.infer<
  typeof GooglePrivacyDlpV2BucketingConfigSchema
>

export const GooglePrivacyDlpV2CharsToIgnoreSchema = z
  .object({
    charactersToSkip: z
      .string()
      .meta({ description: 'Characters to not transform when masking.' })
      .exactOptional(),
    commonCharactersToIgnore: z
      .enum([
        'COMMON_CHARS_TO_IGNORE_UNSPECIFIED',
        'NUMERIC',
        'ALPHA_UPPER_CASE',
        'ALPHA_LOWER_CASE',
        'PUNCTUATION',
        'WHITESPACE',
      ])
      .meta({
        description:
          'Common characters to not transform when masking. Useful to avoid removing punctuation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Characters to skip when doing deidentification of a value. These will be left alone and skipped.',
  })

export type GooglePrivacyDlpV2CharsToIgnore = z.infer<typeof GooglePrivacyDlpV2CharsToIgnoreSchema>

export const GooglePrivacyDlpV2CharacterMaskConfigSchema = z
  .object({
    charactersToIgnore: z
      .array(GooglePrivacyDlpV2CharsToIgnoreSchema)
      .meta({
        description:
          'When masking a string, items in this list will be skipped when replacing characters. For example, if the input string is `555-555-5555` and you instruct Cloud DLP to skip `-` and mask 5 characters with `*`, Cloud DLP returns `***-**5-5555`.',
      })
      .exactOptional(),
    maskingCharacter: z
      .string()
      .meta({
        description:
          'Character to use to mask the sensitive values—for example, `*` for an alphabetic string such as a name, or `0` for a numeric string such as ZIP code or credit card number. This string must have a length of 1. If not supplied, this value defaults to `*` for strings, and `0` for digits.',
      })
      .exactOptional(),
    numberToMask: z
      .int32()
      .meta({
        description:
          'Number of characters to mask. If not set, all matching chars will be masked. Skipped characters do not count towards this tally. If `number_to_mask` is negative, this denotes inverse masking. Cloud DLP masks all but a number of characters. For example, suppose you have the following values: - `masking_character` is `*` - `number_to_mask` is `-4` - `reverse_order` is `false` - `CharsToIgnore` includes `-` - Input string is `1234-5678-9012-3456` The resulting de-identified string is `****-****-****-3456`. Cloud DLP masks all but the last four characters. If `reverse_order` is `true`, all but the first four characters are masked as `1234-****-****-****`.',
      })
      .exactOptional(),
    reverseOrder: z
      .boolean()
      .meta({
        description:
          'Mask characters in reverse order. For example, if `masking_character` is `0`, `number_to_mask` is `14`, and `reverse_order` is `false`, then the input string `1234-5678-9012-3456` is masked as `00000000000000-3456`. If `masking_character` is `*`, `number_to_mask` is `3`, and `reverse_order` is `true`, then the string `12345` is masked as `12***`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Partially mask a string by replacing a given number of characters with a fixed character. Masking can start from the beginning or end of the string. This can be used on data of any type (numbers, longs, and so on) and when de-identifying structured data we'll attempt to preserve the original data's type. (This allows you to take a long like 123 and modify it to a string like **3.",
  })

export type GooglePrivacyDlpV2CharacterMaskConfig = z.infer<
  typeof GooglePrivacyDlpV2CharacterMaskConfigSchema
>

export const GooglePrivacyDlpV2FieldIdSchema = z
  .object({ name: z.string().meta({ description: 'Name describing the field.' }).exactOptional() })
  .meta({ description: 'General identifier of a data field in a storage service.' })

export type GooglePrivacyDlpV2FieldId = z.infer<typeof GooglePrivacyDlpV2FieldIdSchema>

export const GooglePrivacyDlpV2KmsWrappedCryptoKeySchema = z
  .object({
    cryptoKeyName: z
      .string()
      .meta({
        description: 'Required. The resource name of the KMS CryptoKey to use for unwrapping.',
      })
      .exactOptional(),
    wrappedKey: z
      .string()
      .meta({ description: 'Required. The wrapped data crypto key.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. Authorization requires the following IAM permissions when sending a request to perform a crypto transformation using a KMS-wrapped crypto key: dlp.kms.encrypt For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key). Note: When you use Cloud KMS for cryptographic operations, [charges apply](https://cloud.google.com/kms/pricing).',
  })

export type GooglePrivacyDlpV2KmsWrappedCryptoKey = z.infer<
  typeof GooglePrivacyDlpV2KmsWrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2TransientCryptoKeySchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. Name of the key. This is an arbitrary string used to differentiate different keys. A unique key is generated per name: two separate `TransientCryptoKey` protos share the same generated key if their names are the same. When the data crypto key is generated, this name is not used in any way (repeating the api call will result in a different key being generated).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Use this to have a random data crypto key generated. It will be discarded after the request finishes.',
  })

export type GooglePrivacyDlpV2TransientCryptoKey = z.infer<
  typeof GooglePrivacyDlpV2TransientCryptoKeySchema
>

export const GooglePrivacyDlpV2UnwrappedCryptoKeySchema = z
  .object({
    key: z.string().meta({ description: 'Required. A 128/192/256 bit key.' }).exactOptional(),
  })
  .meta({
    description:
      'Using raw keys is prone to security risks due to accidentally leaking the key. Choose another type of key if possible.',
  })

export type GooglePrivacyDlpV2UnwrappedCryptoKey = z.infer<
  typeof GooglePrivacyDlpV2UnwrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2CryptoKeySchema = z
  .object({
    kmsWrapped: GooglePrivacyDlpV2KmsWrappedCryptoKeySchema.meta({
      description: 'Key wrapped using Cloud KMS',
    }).exactOptional(),
    transient: GooglePrivacyDlpV2TransientCryptoKeySchema.meta({
      description: 'Transient crypto key',
    }).exactOptional(),
    unwrapped: GooglePrivacyDlpV2UnwrappedCryptoKeySchema.meta({
      description: 'Unwrapped crypto key',
    }).exactOptional(),
  })
  .meta({
    description:
      'This is a data encryption key (DEK) (as opposed to a key encryption key (KEK) stored by Cloud Key Management Service (Cloud KMS). When using Cloud KMS to wrap or unwrap a DEK, be sure to set an appropriate IAM policy on the KEK to ensure an attacker cannot unwrap the DEK.',
  })

export type GooglePrivacyDlpV2CryptoKey = z.infer<typeof GooglePrivacyDlpV2CryptoKeySchema>

export const GooglePrivacyDlpV2CryptoDeterministicConfigSchema = z
  .object({
    context: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        'A context may be used for higher security and maintaining referential integrity such that the same identifier in two different contexts will be given a distinct surrogate. The context is appended to plaintext value being encrypted. On decryption the provided context is validated against the value used during encryption. If a context was provided during encryption, same context must be provided during decryption as well. If the context is not set, plaintext would be used as is for encryption. If the context is set but: 1. there is no record present when transforming a given value or 2. the field is not present when transforming a given value, plaintext would be used as is for encryption. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s.',
    }).exactOptional(),
    cryptoKey: GooglePrivacyDlpV2CryptoKeySchema.meta({
      description:
        'The key used by the encryption function. For deterministic encryption using AES-SIV, the provided key is internally expanded to 64 bytes prior to use.',
    }).exactOptional(),
    surrogateInfoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        "The custom info type to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom info type followed by the number of characters comprising the surrogate. The following scheme defines the format: {info type name}({surrogate character count}):{surrogate} For example, if the name of custom info type is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom info type 'Surrogate'. This facilitates reversal of the surrogate when it occurs in free text. Note: For record transformations where the entire cell in a table is being transformed, surrogates are not mandatory. Surrogates are used to denote the location of the token and are necessary for re-identification in free form text. In order for inspection to work properly, the name of this info type must not occur naturally anywhere in your data; otherwise, inspection may either - reverse a surrogate that does not correspond to an actual identifier - be unable to parse the surrogate and result in an error Therefore, choose your custom info type name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE.",
    }).exactOptional(),
  })
  .meta({
    description:
      'Pseudonymization method that generates deterministic encryption for the given input. Outputs a base64 encoded representation of the encrypted output. Uses AES-SIV based on the RFC https://tools.ietf.org/html/rfc5297.',
  })

export type GooglePrivacyDlpV2CryptoDeterministicConfig = z.infer<
  typeof GooglePrivacyDlpV2CryptoDeterministicConfigSchema
>

export const GooglePrivacyDlpV2CryptoHashConfigSchema = z
  .object({
    cryptoKey: GooglePrivacyDlpV2CryptoKeySchema.meta({
      description: 'The key used by the hash function.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. The key size must be either 32 or 64 bytes. Outputs a base64 encoded representation of the hashed output (for example, L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=). Currently, only string and integer values can be hashed. See https://cloud.google.com/dlp/docs/pseudonymization to learn more.',
  })

export type GooglePrivacyDlpV2CryptoHashConfig = z.infer<
  typeof GooglePrivacyDlpV2CryptoHashConfigSchema
>

export const GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema = z
  .object({
    commonAlphabet: z
      .enum([
        'FFX_COMMON_NATIVE_ALPHABET_UNSPECIFIED',
        'NUMERIC',
        'HEXADECIMAL',
        'UPPER_CASE_ALPHA_NUMERIC',
        'ALPHA_NUMERIC',
      ])
      .meta({ description: 'Common alphabets.' })
      .exactOptional(),
    context: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        "The 'tweak', a context may be used for higher security since the same identifier in two different contexts won't be given the same surrogate. If the context is not set, a default tweak will be used. If the context is set but: 1. there is no record present when transforming a given value or 1. the field is not present when transforming a given value, a default tweak will be used. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s. Currently, the referenced field may be of value type integer or string. The tweak is constructed as a sequence of bytes in big endian byte order such that: - a 64 bit integer is encoded followed by a single byte of value 1 - a string is encoded in UTF-8 format followed by a single byte of value 2",
    }).exactOptional(),
    cryptoKey: GooglePrivacyDlpV2CryptoKeySchema.meta({
      description: 'Required. The key used by the encryption algorithm.',
    }).exactOptional(),
    customAlphabet: z
      .string()
      .meta({
        description:
          'This is supported by mapping these to the alphanumeric characters that the FFX mode natively supports. This happens before/after encryption/decryption. Each character listed must appear only once. Number of characters must be in the range [2, 95]. This must be encoded as ASCII. The order of characters does not matter. The full list of allowed characters is: 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ~`!@#$%^&*()_-+={[}]|\\:;"\'<,>.?/',
      })
      .exactOptional(),
    radix: z
      .int32()
      .meta({ description: 'The native way to select the alphabet. Must be in the range [2, 95].' })
      .exactOptional(),
    surrogateInfoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        "The custom infoType to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom infoType followed by the number of characters comprising the surrogate. The following scheme defines the format: info_type_name(surrogate_character_count):surrogate For example, if the name of custom infoType is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom infoType [`SurrogateType`](https://cloud.google.com/dlp/docs/reference/rest/v2/InspectConfig#surrogatetype). This facilitates reversal of the surrogate when it occurs in free text. In order for inspection to work properly, the name of this infoType must not occur naturally anywhere in your data; otherwise, inspection may find a surrogate that does not correspond to an actual identifier. Therefore, choose your custom infoType name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE",
    }).exactOptional(),
  })
  .meta({
    description:
      'Replaces an identifier with a surrogate using Format Preserving Encryption (FPE) with the FFX mode of operation; however when used in the `ReidentifyContent` API method, it serves the opposite function by reversing the surrogate back into the original identifier. The identifier must be encoded as ASCII. For a given crypto key and context, the same identifier will be replaced with the same surrogate. Identifiers must be at least two characters long. In the case that the identifier is the empty string, it will be skipped. See https://cloud.google.com/dlp/docs/pseudonymization to learn more. Note: We recommend using CryptoDeterministicConfig for all use cases which do not require preserving the input alphabet space and size, plus warrant referential integrity.',
  })

export type GooglePrivacyDlpV2CryptoReplaceFfxFpeConfig = z.infer<
  typeof GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema
>

export const GooglePrivacyDlpV2DateShiftConfigSchema = z
  .object({
    context: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        'Points to the field that contains the context, for example, an entity id. If set, must also set cryptoKey. If set, shift will be consistent for the given context.',
    }).exactOptional(),
    cryptoKey: GooglePrivacyDlpV2CryptoKeySchema.meta({
      description:
        'Causes the shift to be computed based on this key and the context. This results in the same shift for the same context and crypto_key. If set, must also set context. Can only be applied to table items.',
    }).exactOptional(),
    lowerBoundDays: z
      .int32()
      .meta({
        description:
          'Required. For example, -5 means shift date to at most 5 days back in the past.',
      })
      .exactOptional(),
    upperBoundDays: z
      .int32()
      .meta({
        description:
          'Required. Range of shift in days. Actual shift will be selected at random within this range (inclusive ends). Negative means shift to earlier in time. Must not be more than 365250 days (1000 years) each direction. For example, 3 means shift date to at most 3 days into the future.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Shifts dates by random number of days, with option to be consistent for the same context. See https://cloud.google.com/dlp/docs/concepts-date-shifting to learn more.',
  })

export type GooglePrivacyDlpV2DateShiftConfig = z.infer<
  typeof GooglePrivacyDlpV2DateShiftConfigSchema
>

export const GooglePrivacyDlpV2FixedSizeBucketingConfigSchema = z
  .object({
    bucketSize: z
      .number()
      .meta({
        description:
          'Required. Size of each bucket (except for minimum and maximum buckets). So if `lower_bound` = 10, `upper_bound` = 89, and `bucket_size` = 10, then the following buckets would be used: -10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-89, 89+. Precision up to 2 decimals works.',
      })
      .exactOptional(),
    lowerBound: GooglePrivacyDlpV2ValueSchema.meta({
      description:
        'Required. Lower bound value of buckets. All values less than `lower_bound` are grouped together into a single bucket; for example if `lower_bound` = 10, then all values less than 10 are replaced with the value "-10".',
    }).exactOptional(),
    upperBound: GooglePrivacyDlpV2ValueSchema.meta({
      description:
        'Required. Upper bound value of buckets. All values greater than upper_bound are grouped together into a single bucket; for example if `upper_bound` = 89, then all values greater than 89 are replaced with the value "89+".',
    }).exactOptional(),
  })
  .meta({
    description:
      'Buckets values based on fixed size ranges. The Bucketing transformation can provide all of this functionality, but requires more configuration. This message is provided as a convenience to the user for simple bucketing strategies. The transformed value will be a hyphenated string of {lower_bound}-{upper_bound}. For example, if lower_bound = 10 and upper_bound = 20, all values that are within this bucket will be replaced with "10-20". This can be used on data of type: double, long. If the bound Value type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
  })

export type GooglePrivacyDlpV2FixedSizeBucketingConfig = z.infer<
  typeof GooglePrivacyDlpV2FixedSizeBucketingConfigSchema
>

export const GooglePrivacyDlpV2RedactConfigSchema = z
  .object({})
  .meta({
    description:
      "Redact a given value. For example, if used with an `InfoTypeTransformation` transforming PHONE_NUMBER, and input 'My phone number is 206-555-0123', the output would be 'My phone number is '.",
  })

export type GooglePrivacyDlpV2RedactConfig = z.infer<typeof GooglePrivacyDlpV2RedactConfigSchema>

export const GooglePrivacyDlpV2ReplaceValueConfigSchema = z
  .object({
    newValue: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'Value to replace it with.',
    }).exactOptional(),
  })
  .meta({ description: 'Replace each input value with a given `Value`.' })

export type GooglePrivacyDlpV2ReplaceValueConfig = z.infer<
  typeof GooglePrivacyDlpV2ReplaceValueConfigSchema
>

export const GooglePrivacyDlpV2WordListSchema = z
  .object({
    words: z
      .array(z.string())
      .meta({
        description:
          'Words or phrases defining the dictionary. The dictionary must contain at least one phrase and every phrase must contain at least 2 characters that are letters or digits. [required]',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message defining a list of words or phrases to search for in the data.' })

export type GooglePrivacyDlpV2WordList = z.infer<typeof GooglePrivacyDlpV2WordListSchema>

export const GooglePrivacyDlpV2ReplaceDictionaryConfigSchema = z
  .object({
    wordList: GooglePrivacyDlpV2WordListSchema.meta({
      description:
        'A list of words to select from for random replacement. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries.',
    }).exactOptional(),
  })
  .meta({
    description: 'Replace each input value with a value randomly selected from the dictionary.',
  })

export type GooglePrivacyDlpV2ReplaceDictionaryConfig = z.infer<
  typeof GooglePrivacyDlpV2ReplaceDictionaryConfigSchema
>

export const GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema = z
  .object({})
  .meta({ description: 'Replace each matching finding with the name of the info_type.' })

export type GooglePrivacyDlpV2ReplaceWithInfoTypeConfig = z.infer<
  typeof GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2TimePartConfigSchema = z
  .object({
    partToExtract: z
      .enum([
        'TIME_PART_UNSPECIFIED',
        'YEAR',
        'MONTH',
        'DAY_OF_MONTH',
        'DAY_OF_WEEK',
        'WEEK_OF_YEAR',
        'HOUR_OF_DAY',
      ])
      .meta({ description: 'The part of the time to keep.' })
      .exactOptional(),
  })
  .meta({
    description:
      'For use with `Date`, `Timestamp`, and `TimeOfDay`, extract or preserve a portion of the value.',
  })

export type GooglePrivacyDlpV2TimePartConfig = z.infer<
  typeof GooglePrivacyDlpV2TimePartConfigSchema
>

export const GooglePrivacyDlpV2PrimitiveTransformationSchema = z
  .object({
    bucketingConfig: GooglePrivacyDlpV2BucketingConfigSchema.meta({
      description: 'Bucketing',
    }).exactOptional(),
    characterMaskConfig: GooglePrivacyDlpV2CharacterMaskConfigSchema.meta({
      description: 'Mask',
    }).exactOptional(),
    cryptoDeterministicConfig: GooglePrivacyDlpV2CryptoDeterministicConfigSchema.meta({
      description: 'Deterministic Crypto',
    }).exactOptional(),
    cryptoHashConfig: GooglePrivacyDlpV2CryptoHashConfigSchema.meta({
      description: 'Crypto',
    }).exactOptional(),
    cryptoReplaceFfxFpeConfig: GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema.meta({
      description: 'Ffx-Fpe',
    }).exactOptional(),
    dateShiftConfig: GooglePrivacyDlpV2DateShiftConfigSchema.meta({
      description: 'Date Shift',
    }).exactOptional(),
    fixedSizeBucketingConfig: GooglePrivacyDlpV2FixedSizeBucketingConfigSchema.meta({
      description: 'Fixed size bucketing',
    }).exactOptional(),
    redactConfig: GooglePrivacyDlpV2RedactConfigSchema.meta({
      description: 'Redact',
    }).exactOptional(),
    replaceConfig: GooglePrivacyDlpV2ReplaceValueConfigSchema.meta({
      description: 'Replace with a specified value.',
    }).exactOptional(),
    replaceDictionaryConfig: GooglePrivacyDlpV2ReplaceDictionaryConfigSchema.meta({
      description: 'Replace with a value randomly drawn (with replacement) from a dictionary.',
    }).exactOptional(),
    replaceWithInfoTypeConfig: GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema.meta({
      description: 'Replace with infotype',
    }).exactOptional(),
    timePartConfig: GooglePrivacyDlpV2TimePartConfigSchema.meta({
      description: 'Time extraction',
    }).exactOptional(),
  })
  .meta({ description: 'A rule for transforming a value.' })

export type GooglePrivacyDlpV2PrimitiveTransformation = z.infer<
  typeof GooglePrivacyDlpV2PrimitiveTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationSchema = z
  .object({
    infoTypes: z
      .array(GooglePrivacyDlpV2InfoTypeSchema)
      .meta({
        description:
          'InfoTypes to apply the transformation to. An empty list will cause this transformation to apply to all findings that correspond to infoTypes that were requested in `InspectConfig`.',
      })
      .exactOptional(),
    primitiveTransformation: GooglePrivacyDlpV2PrimitiveTransformationSchema.meta({
      description: 'Required. Primitive transformation to apply to the infoType.',
    }).exactOptional(),
  })
  .meta({
    description: 'A transformation to apply to text that is identified as a specific info_type.',
  })

export type GooglePrivacyDlpV2InfoTypeTransformation = z.infer<
  typeof GooglePrivacyDlpV2InfoTypeTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationsSchema = z
  .object({
    transformations: z
      .array(GooglePrivacyDlpV2InfoTypeTransformationSchema)
      .meta({
        description:
          'Required. Transformation for each infoType. Cannot specify more than one for a given infoType.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A type of transformation that will scan unstructured text and apply various `PrimitiveTransformation`s to each finding, where the transformation is applied to only values that were identified as a specific info_type.',
  })

export type GooglePrivacyDlpV2InfoTypeTransformations = z.infer<
  typeof GooglePrivacyDlpV2InfoTypeTransformationsSchema
>

export const GooglePrivacyDlpV2ConditionSchema = z
  .object({
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Required. Field within the record this condition is evaluated against.',
    }).exactOptional(),
    operator: z
      .enum([
        'RELATIONAL_OPERATOR_UNSPECIFIED',
        'EQUAL_TO',
        'NOT_EQUAL_TO',
        'GREATER_THAN',
        'LESS_THAN',
        'GREATER_THAN_OR_EQUALS',
        'LESS_THAN_OR_EQUALS',
        'EXISTS',
      ])
      .meta({
        description: 'Required. Operator used to compare the field or infoType to the value.',
      })
      .exactOptional(),
    value: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'Value to compare against. [Mandatory, except for `EXISTS` tests.]',
    }).exactOptional(),
  })
  .meta({
    description:
      "The field type of `value` and `field` do not need to match to be considered equal, but not all comparisons are possible. EQUAL_TO and NOT_EQUAL_TO attempt to compare even with incompatible types, but all other comparisons are invalid with incompatible types. A `value` of type: - `string` can be compared against all other types - `boolean` can only be compared against other booleans - `integer` can be compared against doubles or a string if the string value can be parsed as an integer. - `double` can be compared against integers or a string if the string can be parsed as a double. - `Timestamp` can be compared against strings in RFC 3339 date string format. - `TimeOfDay` can be compared against timestamps and strings in the format of 'HH:mm:ss'. If we fail to compare do to type mismatch, a warning will be given and the condition will evaluate to false.",
  })

export type GooglePrivacyDlpV2Condition = z.infer<typeof GooglePrivacyDlpV2ConditionSchema>

export const GooglePrivacyDlpV2ConditionsSchema = z
  .object({
    conditions: z
      .array(GooglePrivacyDlpV2ConditionSchema)
      .meta({ description: 'A collection of conditions.' })
      .exactOptional(),
  })
  .meta({ description: 'A collection of conditions.' })

export type GooglePrivacyDlpV2Conditions = z.infer<typeof GooglePrivacyDlpV2ConditionsSchema>

export const GooglePrivacyDlpV2ExpressionsSchema = z
  .object({
    conditions: GooglePrivacyDlpV2ConditionsSchema.meta({
      description: 'Conditions to apply to the expression.',
    }).exactOptional(),
    logicalOperator: z
      .enum(['LOGICAL_OPERATOR_UNSPECIFIED', 'AND'])
      .meta({
        description:
          'The operator to apply to the result of conditions. Default and currently only supported value is `AND`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An expression, consisting of an operator and conditions.' })

export type GooglePrivacyDlpV2Expressions = z.infer<typeof GooglePrivacyDlpV2ExpressionsSchema>

export const GooglePrivacyDlpV2RecordConditionSchema = z
  .object({
    expressions: GooglePrivacyDlpV2ExpressionsSchema.meta({
      description: 'An expression.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A condition for determining whether a transformation should be applied to a field.',
  })

export type GooglePrivacyDlpV2RecordCondition = z.infer<
  typeof GooglePrivacyDlpV2RecordConditionSchema
>

export const GooglePrivacyDlpV2FieldTransformationSchema = z
  .object({
    condition: GooglePrivacyDlpV2RecordConditionSchema.meta({
      description:
        'Only apply the transformation if the condition evaluates to true for the given `RecordCondition`. The conditions are allowed to reference fields that are not used in the actual transformation. Example Use Cases: - Apply a different bucket transformation to an age column if the zip code column for the same record is within a specific range. - Redact a field if the date of birth field is greater than 85.',
    }).exactOptional(),
    fields: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({
        description:
          'Required. Input field(s) to apply the transformation to. When you have columns that reference their position within a list, omit the index from the FieldId. FieldId name matching ignores the index. For example, instead of "contact.nums[0].type", use "contact.nums.type".',
      })
      .exactOptional(),
    infoTypeTransformations: GooglePrivacyDlpV2InfoTypeTransformationsSchema.meta({
      description:
        'Treat the contents of the field as free text, and selectively transform content that matches an `InfoType`.',
    }).exactOptional(),
    primitiveTransformation: GooglePrivacyDlpV2PrimitiveTransformationSchema.meta({
      description: 'Apply the transformation to the entire field.',
    }).exactOptional(),
  })
  .meta({ description: 'The transformation to apply to the field.' })

export type GooglePrivacyDlpV2FieldTransformation = z.infer<
  typeof GooglePrivacyDlpV2FieldTransformationSchema
>

export const GooglePrivacyDlpV2RecordSuppressionSchema = z
  .object({
    condition: GooglePrivacyDlpV2RecordConditionSchema.meta({
      description:
        'A condition that when it evaluates to true will result in the record being evaluated to be suppressed from the transformed content.',
    }).exactOptional(),
  })
  .meta({
    description: 'Configuration to suppress records whose suppression conditions evaluate to true.',
  })

export type GooglePrivacyDlpV2RecordSuppression = z.infer<
  typeof GooglePrivacyDlpV2RecordSuppressionSchema
>

export const GooglePrivacyDlpV2RecordTransformationsSchema = z
  .object({
    fieldTransformations: z
      .array(GooglePrivacyDlpV2FieldTransformationSchema)
      .meta({ description: 'Transform the record by applying various field transformations.' })
      .exactOptional(),
    recordSuppressions: z
      .array(GooglePrivacyDlpV2RecordSuppressionSchema)
      .meta({
        description:
          'Configuration defining which records get suppressed entirely. Records that match any suppression rule are omitted from the output.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A type of transformation that is applied over structured data such as a table.',
  })

export type GooglePrivacyDlpV2RecordTransformations = z.infer<
  typeof GooglePrivacyDlpV2RecordTransformationsSchema
>

export const GooglePrivacyDlpV2LeaveUntransformedSchema = z
  .object({})
  .meta({
    description:
      'Skips the data without modifying it if the requested transformation would cause an error. For example, if a `DateShift` transformation were applied an an IP address, this mode would leave the IP address unchanged in the response.',
  })

export type GooglePrivacyDlpV2LeaveUntransformed = z.infer<
  typeof GooglePrivacyDlpV2LeaveUntransformedSchema
>

export const GooglePrivacyDlpV2ThrowErrorSchema = z
  .object({})
  .meta({ description: 'Throw an error and fail the request when a transformation error occurs.' })

export type GooglePrivacyDlpV2ThrowError = z.infer<typeof GooglePrivacyDlpV2ThrowErrorSchema>

export const GooglePrivacyDlpV2TransformationErrorHandlingSchema = z
  .object({
    leaveUntransformed: GooglePrivacyDlpV2LeaveUntransformedSchema.meta({
      description: 'Ignore errors',
    }).exactOptional(),
    throwError: GooglePrivacyDlpV2ThrowErrorSchema.meta({
      description: 'Throw an error',
    }).exactOptional(),
  })
  .meta({
    description:
      'How to handle transformation errors during de-identification. A transformation error occurs when the requested transformation is incompatible with the data. For example, trying to de-identify an IP address using a `DateShift` transformation would result in a transformation error, since date info cannot be extracted from an IP address. Information about any incompatible transformations, and how they were handled, is returned in the response as part of the `TransformationOverviews`.',
  })

export type GooglePrivacyDlpV2TransformationErrorHandling = z.infer<
  typeof GooglePrivacyDlpV2TransformationErrorHandlingSchema
>

export const GooglePrivacyDlpV2DeidentifyConfigSchema = z
  .object({
    imageTransformations: GooglePrivacyDlpV2ImageTransformationsSchema.meta({
      description: 'Treat the dataset as an image and redact.',
    }).exactOptional(),
    infoTypeTransformations: GooglePrivacyDlpV2InfoTypeTransformationsSchema.meta({
      description:
        'Treat the dataset as free-form text and apply the same free text transformation everywhere.',
    }).exactOptional(),
    recordTransformations: GooglePrivacyDlpV2RecordTransformationsSchema.meta({
      description:
        'Treat the dataset as structured. Transformations can be applied to specific locations within structured datasets, such as transforming a column within a table.',
    }).exactOptional(),
    transformationErrorHandling: GooglePrivacyDlpV2TransformationErrorHandlingSchema.meta({
      description:
        'Mode for handling transformation errors. If left unspecified, the default mode is `TransformationErrorHandling.ThrowError`.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration that controls how the data will change.' })

export type GooglePrivacyDlpV2DeidentifyConfig = z.infer<
  typeof GooglePrivacyDlpV2DeidentifyConfigSchema
>

export const GooglePrivacyDlpV2DeidentifyTemplateSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of an inspectTemplate.',
        readOnly: true,
      })
      .exactOptional(),
    deidentifyConfig: GooglePrivacyDlpV2DeidentifyConfigSchema.meta({
      description: 'The core content of the template.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Short description (max 256 chars).' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Display name (max 256 chars).' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of an inspectTemplate.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DeidentifyTemplates contains instructions on how to de-identify content. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
  })

export type GooglePrivacyDlpV2DeidentifyTemplate = z.infer<
  typeof GooglePrivacyDlpV2DeidentifyTemplateSchema
>

export const GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema = z
  .object({
    snapshotDeidentifyTemplate: GooglePrivacyDlpV2DeidentifyTemplateSchema.meta({
      description:
        'Snapshot of the state of the DeidentifyTemplate from the Deidentify action at the time this job was run.',
    }).exactOptional(),
    snapshotImageRedactTemplate: GooglePrivacyDlpV2DeidentifyTemplateSchema.meta({
      description:
        'Snapshot of the state of the image redact DeidentifyTemplate from the Deidentify action at the time this job was run.',
    }).exactOptional(),
    snapshotStructuredDeidentifyTemplate: GooglePrivacyDlpV2DeidentifyTemplateSchema.meta({
      description:
        'Snapshot of the state of the structured DeidentifyTemplate from the Deidentify action at the time this job was run.',
    }).exactOptional(),
  })
  .meta({ description: 'De-id options.' })

export type GooglePrivacyDlpV2RequestedDeidentifyOptions = z.infer<
  typeof GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema
>

export const GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema = z
  .object({
    deidentifyStats: GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema.meta({
      description: 'Stats about de-identification.',
    }).exactOptional(),
    requestedOptions: GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema.meta({
      description: 'De-identification config used for the request.',
    }).exactOptional(),
  })
  .meta({ description: 'The results of a Deidentify action from an Inspect job.' })

export type GooglePrivacyDlpV2DeidentifyDataSourceDetails = z.infer<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2ActionDetailsSchema = z
  .object({
    deidentifyDetails: GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema.meta({
      description: 'Outcome of a de-identification action.',
    }).exactOptional(),
  })
  .meta({ description: 'The results of an Action.' })

export type GooglePrivacyDlpV2ActionDetails = z.infer<typeof GooglePrivacyDlpV2ActionDetailsSchema>

export const GooglePrivacyDlpV2ActivateJobTriggerRequestSchema = z
  .object({})
  .meta({ description: 'Request message for ActivateJobTrigger.' })

export type GooglePrivacyDlpV2ActivateJobTriggerRequest = z.infer<
  typeof GooglePrivacyDlpV2ActivateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2ValueFrequencySchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'How many times the value is contained in the field.' })
      .exactOptional(),
    value: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'A value contained in the field in question.',
    }).exactOptional(),
  })
  .meta({ description: 'A value of a field, including its frequency.' })

export type GooglePrivacyDlpV2ValueFrequency = z.infer<
  typeof GooglePrivacyDlpV2ValueFrequencySchema
>

export const GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema = z
  .object({
    bucketSize: z
      .string()
      .meta({ description: 'Total number of values in this bucket.' })
      .exactOptional(),
    bucketValueCount: z
      .string()
      .meta({ description: 'Total number of distinct values in this bucket.' })
      .exactOptional(),
    bucketValues: z
      .array(GooglePrivacyDlpV2ValueFrequencySchema)
      .meta({
        description:
          'Sample of value frequencies in this bucket. The total number of values returned per bucket is capped at 20.',
      })
      .exactOptional(),
    valueFrequencyLowerBound: z
      .string()
      .meta({ description: 'Lower bound on the value frequency of the values in this bucket.' })
      .exactOptional(),
    valueFrequencyUpperBound: z
      .string()
      .meta({ description: 'Upper bound on the value frequency of the values in this bucket.' })
      .exactOptional(),
  })
  .meta({ description: 'Histogram of value frequencies in the column.' })

export type GooglePrivacyDlpV2CategoricalStatsHistogramBucket = z.infer<
  typeof GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema
>

export const GooglePrivacyDlpV2CategoricalStatsResultSchema = z
  .object({
    valueFrequencyHistogramBuckets: z
      .array(GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema)
      .meta({ description: 'Histogram of value frequencies in the column.' })
      .exactOptional(),
  })
  .meta({ description: 'Result of the categorical stats computation.' })

export type GooglePrivacyDlpV2CategoricalStatsResult = z.infer<
  typeof GooglePrivacyDlpV2CategoricalStatsResultSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema = z
  .object({
    estimatedProbability: z
      .number()
      .meta({
        description:
          'The estimated probability that a given individual sharing these quasi-identifier values is in the dataset. This value, typically called δ, is the ratio between the number of records in the dataset with these quasi-identifier values, and the total number of individuals (inside *and* outside the dataset) with these quasi-identifier values. For example, if there are 15 individuals in the dataset who share the same quasi-identifier values, and an estimated 100 people in the entire population with these values, then δ is 0.15.',
      })
      .exactOptional(),
    quasiIdsValues: z
      .array(GooglePrivacyDlpV2ValueSchema)
      .meta({ description: 'The quasi-identifier values.' })
      .exactOptional(),
  })
  .meta({ description: 'A tuple of values for the quasi-identifier columns.' })

export type GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValues = z.infer<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema = z
  .object({
    bucketSize: z
      .string()
      .meta({ description: 'Number of records within these probability bounds.' })
      .exactOptional(),
    bucketValueCount: z
      .string()
      .meta({
        description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
      })
      .exactOptional(),
    bucketValues: z
      .array(GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema)
      .meta({
        description:
          'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
      })
      .exactOptional(),
    maxProbability: z
      .number()
      .meta({ description: 'Always greater than or equal to min_probability.' })
      .exactOptional(),
    minProbability: z.number().meta({ description: 'Between 0 and 1.' }).exactOptional(),
  })
  .meta({
    description:
      'A DeltaPresenceEstimationHistogramBucket message with the following values: min_probability: 0.1 max_probability: 0.2 frequency: 42 means that there are 42 records for which δ is in [0.1, 0.2). An important particular case is when min_probability = max_probability = 1: then, every individual who shares this quasi-identifier combination is in the dataset.',
  })

export type GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucket = z.infer<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema = z
  .object({
    deltaPresenceEstimationHistogram: z
      .array(GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema)
      .meta({
        description:
          "The intervals [min_probability, max_probability) do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_probability: 0, max_probability: 0.1, frequency: 17} {min_probability: 0.2, max_probability: 0.3, frequency: 42} {min_probability: 0.3, max_probability: 0.4, frequency: 99} mean that there are no record with an estimated probability in [0.1, 0.2) nor larger or equal to 0.4.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Result of the δ-presence computation. Note that these results are an estimation, not exact values.',
  })

export type GooglePrivacyDlpV2DeltaPresenceEstimationResult = z.infer<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema
>

export const GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema = z
  .object({
    equivalenceClassSize: z
      .string()
      .meta({
        description:
          'Size of the equivalence class, for example number of rows with the above set of values.',
      })
      .exactOptional(),
    quasiIdsValues: z
      .array(GooglePrivacyDlpV2ValueSchema)
      .meta({
        description:
          'Set of values defining the equivalence class. One value per quasi-identifier column in the original KAnonymity metric message. The order is always the same as the original request.',
      })
      .exactOptional(),
  })
  .meta({ description: "The set of columns' values that share the same ldiversity value" })

export type GooglePrivacyDlpV2KAnonymityEquivalenceClass = z.infer<
  typeof GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2KAnonymityHistogramBucketSchema = z
  .object({
    bucketSize: z
      .string()
      .meta({ description: 'Total number of equivalence classes in this bucket.' })
      .exactOptional(),
    bucketValueCount: z
      .string()
      .meta({ description: 'Total number of distinct equivalence classes in this bucket.' })
      .exactOptional(),
    bucketValues: z
      .array(GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema)
      .meta({
        description:
          'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
      })
      .exactOptional(),
    equivalenceClassSizeLowerBound: z
      .string()
      .meta({ description: 'Lower bound on the size of the equivalence classes in this bucket.' })
      .exactOptional(),
    equivalenceClassSizeUpperBound: z
      .string()
      .meta({ description: 'Upper bound on the size of the equivalence classes in this bucket.' })
      .exactOptional(),
  })
  .meta({ description: 'Histogram of k-anonymity equivalence classes.' })

export type GooglePrivacyDlpV2KAnonymityHistogramBucket = z.infer<
  typeof GooglePrivacyDlpV2KAnonymityHistogramBucketSchema
>

export const GooglePrivacyDlpV2KAnonymityResultSchema = z
  .object({
    equivalenceClassHistogramBuckets: z
      .array(GooglePrivacyDlpV2KAnonymityHistogramBucketSchema)
      .meta({ description: 'Histogram of k-anonymity equivalence classes.' })
      .exactOptional(),
  })
  .meta({ description: 'Result of the k-anonymity computation.' })

export type GooglePrivacyDlpV2KAnonymityResult = z.infer<
  typeof GooglePrivacyDlpV2KAnonymityResultSchema
>

export const GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema = z
  .object({
    estimatedAnonymity: z
      .string()
      .meta({ description: 'The estimated anonymity for these quasi-identifier values.' })
      .exactOptional(),
    quasiIdsValues: z
      .array(GooglePrivacyDlpV2ValueSchema)
      .meta({ description: 'The quasi-identifier values.' })
      .exactOptional(),
  })
  .meta({ description: 'A tuple of values for the quasi-identifier columns.' })

export type GooglePrivacyDlpV2KMapEstimationQuasiIdValues = z.infer<
  typeof GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema = z
  .object({
    bucketSize: z
      .string()
      .meta({ description: 'Number of records within these anonymity bounds.' })
      .exactOptional(),
    bucketValueCount: z
      .string()
      .meta({
        description: 'Total number of distinct quasi-identifier tuple values in this bucket.',
      })
      .exactOptional(),
    bucketValues: z
      .array(GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema)
      .meta({
        description:
          'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
      })
      .exactOptional(),
    maxAnonymity: z
      .string()
      .meta({ description: 'Always greater than or equal to min_anonymity.' })
      .exactOptional(),
    minAnonymity: z.string().meta({ description: 'Always positive.' }).exactOptional(),
  })
  .meta({
    description:
      'A KMapEstimationHistogramBucket message with the following values: min_anonymity: 3 max_anonymity: 5 frequency: 42 means that there are 42 records whose quasi-identifier values correspond to 3, 4 or 5 people in the overlying population. An important particular case is when min_anonymity = max_anonymity = 1: the frequency field then corresponds to the number of uniquely identifiable records.',
  })

export type GooglePrivacyDlpV2KMapEstimationHistogramBucket = z.infer<
  typeof GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2KMapEstimationResultSchema = z
  .object({
    kMapEstimationHistogram: z
      .array(GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema)
      .meta({
        description:
          "The intervals [min_anonymity, max_anonymity] do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_anonymity: 1, max_anonymity: 1, frequency: 17} {min_anonymity: 2, max_anonymity: 3, frequency: 42} {min_anonymity: 5, max_anonymity: 10, frequency: 99} mean that there are no record with an estimated anonymity of 4, 5, or larger than 10.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Result of the reidentifiability analysis. Note that these results are an estimation, not exact values.',
  })

export type GooglePrivacyDlpV2KMapEstimationResult = z.infer<
  typeof GooglePrivacyDlpV2KMapEstimationResultSchema
>

export const GooglePrivacyDlpV2LDiversityEquivalenceClassSchema = z
  .object({
    equivalenceClassSize: z
      .string()
      .meta({ description: 'Size of the k-anonymity equivalence class.' })
      .exactOptional(),
    numDistinctSensitiveValues: z
      .string()
      .meta({ description: 'Number of distinct sensitive values in this equivalence class.' })
      .exactOptional(),
    quasiIdsValues: z
      .array(GooglePrivacyDlpV2ValueSchema)
      .meta({
        description:
          'Quasi-identifier values defining the k-anonymity equivalence class. The order is always the same as the original request.',
      })
      .exactOptional(),
    topSensitiveValues: z
      .array(GooglePrivacyDlpV2ValueFrequencySchema)
      .meta({ description: 'Estimated frequencies of top sensitive values.' })
      .exactOptional(),
  })
  .meta({ description: "The set of columns' values that share the same ldiversity value." })

export type GooglePrivacyDlpV2LDiversityEquivalenceClass = z.infer<
  typeof GooglePrivacyDlpV2LDiversityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2LDiversityHistogramBucketSchema = z
  .object({
    bucketSize: z
      .string()
      .meta({ description: 'Total number of equivalence classes in this bucket.' })
      .exactOptional(),
    bucketValueCount: z
      .string()
      .meta({ description: 'Total number of distinct equivalence classes in this bucket.' })
      .exactOptional(),
    bucketValues: z
      .array(GooglePrivacyDlpV2LDiversityEquivalenceClassSchema)
      .meta({
        description:
          'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
      })
      .exactOptional(),
    sensitiveValueFrequencyLowerBound: z
      .string()
      .meta({
        description:
          'Lower bound on the sensitive value frequencies of the equivalence classes in this bucket.',
      })
      .exactOptional(),
    sensitiveValueFrequencyUpperBound: z
      .string()
      .meta({
        description:
          'Upper bound on the sensitive value frequencies of the equivalence classes in this bucket.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Histogram of l-diversity equivalence class sensitive value frequencies.' })

export type GooglePrivacyDlpV2LDiversityHistogramBucket = z.infer<
  typeof GooglePrivacyDlpV2LDiversityHistogramBucketSchema
>

export const GooglePrivacyDlpV2LDiversityResultSchema = z
  .object({
    sensitiveValueFrequencyHistogramBuckets: z
      .array(GooglePrivacyDlpV2LDiversityHistogramBucketSchema)
      .meta({
        description: 'Histogram of l-diversity equivalence class sensitive value frequencies.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Result of the l-diversity computation.' })

export type GooglePrivacyDlpV2LDiversityResult = z.infer<
  typeof GooglePrivacyDlpV2LDiversityResultSchema
>

export const GooglePrivacyDlpV2NumericalStatsResultSchema = z
  .object({
    maxValue: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'Maximum value appearing in the column.',
    }).exactOptional(),
    minValue: GooglePrivacyDlpV2ValueSchema.meta({
      description: 'Minimum value appearing in the column.',
    }).exactOptional(),
    quantileValues: z
      .array(GooglePrivacyDlpV2ValueSchema)
      .meta({
        description:
          'List of 99 values that partition the set of field values into 100 equal sized buckets.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Result of the numerical stats computation.' })

export type GooglePrivacyDlpV2NumericalStatsResult = z.infer<
  typeof GooglePrivacyDlpV2NumericalStatsResultSchema
>

export const GooglePrivacyDlpV2CategoricalStatsConfigSchema = z
  .object({
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        'Field to compute categorical stats on. All column types are supported except for arrays and structs. However, it may be more informative to use NumericalStats when the field type is supported, depending on the data.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Compute numerical stats over an individual column, including number of distinct values and value count distribution.',
  })

export type GooglePrivacyDlpV2CategoricalStatsConfig = z.infer<
  typeof GooglePrivacyDlpV2CategoricalStatsConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdentifierFieldSchema = z
  .object({
    customTag: z
      .string()
      .meta({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      })
      .exactOptional(),
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Identifies the column.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
  })

export type GooglePrivacyDlpV2QuasiIdentifierField = z.infer<
  typeof GooglePrivacyDlpV2QuasiIdentifierFieldSchema
>

export const GooglePrivacyDlpV2StatisticalTableSchema = z
  .object({
    quasiIds: z
      .array(GooglePrivacyDlpV2QuasiIdentifierFieldSchema)
      .meta({ description: 'Required. Quasi-identifier columns.' })
      .exactOptional(),
    relativeFrequency: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
    }).exactOptional(),
    table: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description: 'Required. Auxiliary table location.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An auxiliary table containing statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
  })

export type GooglePrivacyDlpV2StatisticalTable = z.infer<
  typeof GooglePrivacyDlpV2StatisticalTableSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const GooglePrivacyDlpV2QuasiIdSchema = z
  .object({
    customTag: z
      .string()
      .meta({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      })
      .exactOptional(),
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Required. Identifies the column.',
    }).exactOptional(),
    inferred: GoogleProtobufEmptySchema.meta({
      description:
        'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
    }).exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
    }).exactOptional(),
  })
  .meta({ description: 'A column with a semantic tag attached.' })

export type GooglePrivacyDlpV2QuasiId = z.infer<typeof GooglePrivacyDlpV2QuasiIdSchema>

export const GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema = z
  .object({
    auxiliaryTables: z
      .array(GooglePrivacyDlpV2StatisticalTableSchema)
      .meta({
        description:
          'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers field must appear in exactly one field of one auxiliary table.',
      })
      .exactOptional(),
    quasiIds: z
      .array(GooglePrivacyDlpV2QuasiIdSchema)
      .meta({
        description:
          'Required. Fields considered to be quasi-identifiers. No two fields can have the same tag.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'δ-presence metric, used to estimate how likely it is for an attacker to figure out that one given individual appears in a de-identified dataset. Similarly to the k-map metric, we cannot compute δ-presence exactly without knowing the attack dataset, so we use a statistical model instead.',
  })

export type GooglePrivacyDlpV2DeltaPresenceEstimationConfig = z.infer<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema
>

export const GooglePrivacyDlpV2EntityIdSchema = z
  .object({
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Composite key indicating which field contains the entity identifier.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An entity in a dataset is a field or set of fields that correspond to a single person. For example, in medical records the `EntityId` might be a patient identifier, or for financial records it might be an account identifier. This message is used when generalizations or analysis must take into account that multiple rows correspond to the same entity.',
  })

export type GooglePrivacyDlpV2EntityId = z.infer<typeof GooglePrivacyDlpV2EntityIdSchema>

export const GooglePrivacyDlpV2KAnonymityConfigSchema = z
  .object({
    entityId: GooglePrivacyDlpV2EntityIdSchema.meta({
      description:
        'Message indicating that multiple rows might be associated to a single individual. If the same entity_id is associated to multiple quasi-identifier tuples over distinct rows, we consider the entire collection of tuples as the composite quasi-identifier. This collection is a multiset: the order in which the different tuples appear in the dataset is ignored, but their frequency is taken into account. Important note: a maximum of 1000 rows can be associated to a single entity ID. If more rows are associated with the same entity ID, some might be ignored.',
    }).exactOptional(),
    quasiIds: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({
        description:
          'Set of fields to compute k-anonymity over. When multiple fields are specified, they are considered a single composite key. Structs and repeated data types are not supported; however, nested fields are supported so long as they are not structs themselves or nested within a repeated field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'k-anonymity metric, used for analysis of reidentification risk.' })

export type GooglePrivacyDlpV2KAnonymityConfig = z.infer<
  typeof GooglePrivacyDlpV2KAnonymityConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdFieldSchema = z
  .object({
    customTag: z.string().meta({ description: 'A auxiliary field.' }).exactOptional(),
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Identifies the column.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
  })

export type GooglePrivacyDlpV2QuasiIdField = z.infer<typeof GooglePrivacyDlpV2QuasiIdFieldSchema>

export const GooglePrivacyDlpV2AuxiliaryTableSchema = z
  .object({
    quasiIds: z
      .array(GooglePrivacyDlpV2QuasiIdFieldSchema)
      .meta({ description: 'Required. Quasi-identifier columns.' })
      .exactOptional(),
    relativeFrequency: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
    }).exactOptional(),
    table: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description: 'Required. Auxiliary table location.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An auxiliary table contains statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
  })

export type GooglePrivacyDlpV2AuxiliaryTable = z.infer<
  typeof GooglePrivacyDlpV2AuxiliaryTableSchema
>

export const GooglePrivacyDlpV2TaggedFieldSchema = z
  .object({
    customTag: z
      .string()
      .meta({
        description:
          'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
      })
      .exactOptional(),
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Required. Identifies the column.',
    }).exactOptional(),
    inferred: GoogleProtobufEmptySchema.meta({
      description:
        'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
    }).exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
    }).exactOptional(),
  })
  .meta({ description: 'A column with a semantic tag attached.' })

export type GooglePrivacyDlpV2TaggedField = z.infer<typeof GooglePrivacyDlpV2TaggedFieldSchema>

export const GooglePrivacyDlpV2KMapEstimationConfigSchema = z
  .object({
    auxiliaryTables: z
      .array(GooglePrivacyDlpV2AuxiliaryTableSchema)
      .meta({
        description:
          'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers column must appear in exactly one column of one auxiliary table.',
      })
      .exactOptional(),
    quasiIds: z
      .array(GooglePrivacyDlpV2TaggedFieldSchema)
      .meta({
        description:
          'Required. Fields considered to be quasi-identifiers. No two columns can have the same tag.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Reidentifiability metric. This corresponds to a risk model similar to what is called "journalist risk" in the literature, except the attack dataset is statistically modeled instead of being perfectly known. This can be done using publicly available data (like the US Census), or using a custom statistical model (indicated as one or several BigQuery tables), or by extrapolating from the distribution of values in the input dataset.',
  })

export type GooglePrivacyDlpV2KMapEstimationConfig = z.infer<
  typeof GooglePrivacyDlpV2KMapEstimationConfigSchema
>

export const GooglePrivacyDlpV2LDiversityConfigSchema = z
  .object({
    quasiIds: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({
        description:
          'Set of quasi-identifiers indicating how equivalence classes are defined for the l-diversity computation. When multiple fields are specified, they are considered a single composite key.',
      })
      .exactOptional(),
    sensitiveAttribute: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Sensitive field for computing the l-value.',
    }).exactOptional(),
  })
  .meta({ description: 'l-diversity metric, used for analysis of reidentification risk.' })

export type GooglePrivacyDlpV2LDiversityConfig = z.infer<
  typeof GooglePrivacyDlpV2LDiversityConfigSchema
>

export const GooglePrivacyDlpV2NumericalStatsConfigSchema = z
  .object({
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        'Field to compute numerical stats on. Supported types are integer, float, date, datetime, timestamp, time.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Compute numerical stats over an individual column, including min, max, and quantiles.',
  })

export type GooglePrivacyDlpV2NumericalStatsConfig = z.infer<
  typeof GooglePrivacyDlpV2NumericalStatsConfigSchema
>

export const GooglePrivacyDlpV2PrivacyMetricSchema = z
  .object({
    categoricalStatsConfig: GooglePrivacyDlpV2CategoricalStatsConfigSchema.meta({
      description: 'Categorical stats',
    }).exactOptional(),
    deltaPresenceEstimationConfig: GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema.meta({
      description: 'delta-presence',
    }).exactOptional(),
    kAnonymityConfig: GooglePrivacyDlpV2KAnonymityConfigSchema.meta({
      description: 'K-anonymity',
    }).exactOptional(),
    kMapEstimationConfig: GooglePrivacyDlpV2KMapEstimationConfigSchema.meta({
      description: 'k-map',
    }).exactOptional(),
    lDiversityConfig: GooglePrivacyDlpV2LDiversityConfigSchema.meta({
      description: 'l-diversity',
    }).exactOptional(),
    numericalStatsConfig: GooglePrivacyDlpV2NumericalStatsConfigSchema.meta({
      description: 'Numerical stats',
    }).exactOptional(),
  })
  .meta({ description: 'Privacy metric to compute for reidentification risk analysis.' })

export type GooglePrivacyDlpV2PrivacyMetric = z.infer<typeof GooglePrivacyDlpV2PrivacyMetricSchema>

export const GooglePrivacyDlpV2RiskAnalysisJobConfigSchema = z
  .object({
    actions: z
      .array(GooglePrivacyDlpV2ActionSchema)
      .meta({
        description:
          'Actions to execute at the completion of the job. Are executed in the order provided.',
      })
      .exactOptional(),
    privacyMetric: GooglePrivacyDlpV2PrivacyMetricSchema.meta({
      description: 'Privacy metric to compute.',
    }).exactOptional(),
    sourceTable: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description: 'Input dataset to compute metrics over.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration for a risk analysis job. See https://cloud.google.com/dlp/docs/concepts-risk-analysis to learn more.',
  })

export type GooglePrivacyDlpV2RiskAnalysisJobConfig = z.infer<
  typeof GooglePrivacyDlpV2RiskAnalysisJobConfigSchema
>

export const GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema = z
  .object({
    jobConfig: GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.meta({
      description: 'The job config for the risk job.',
    }).exactOptional(),
  })
  .meta({ description: 'Risk analysis options.' })

export type GooglePrivacyDlpV2RequestedRiskAnalysisOptions = z.infer<
  typeof GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema
>

export const GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema = z
  .object({
    categoricalStatsResult: GooglePrivacyDlpV2CategoricalStatsResultSchema.meta({
      description: 'Categorical stats result',
    }).exactOptional(),
    deltaPresenceEstimationResult: GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema.meta({
      description: 'Delta-presence result',
    }).exactOptional(),
    kAnonymityResult: GooglePrivacyDlpV2KAnonymityResultSchema.meta({
      description: 'K-anonymity result',
    }).exactOptional(),
    kMapEstimationResult: GooglePrivacyDlpV2KMapEstimationResultSchema.meta({
      description: 'K-map result',
    }).exactOptional(),
    lDiversityResult: GooglePrivacyDlpV2LDiversityResultSchema.meta({
      description: 'L-divesity result',
    }).exactOptional(),
    numericalStatsResult: GooglePrivacyDlpV2NumericalStatsResultSchema.meta({
      description: 'Numerical stats result',
    }).exactOptional(),
    requestedOptions: GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema.meta({
      description: 'The configuration used for this job.',
    }).exactOptional(),
    requestedPrivacyMetric: GooglePrivacyDlpV2PrivacyMetricSchema.meta({
      description: 'Privacy metric to compute.',
    }).exactOptional(),
    requestedSourceTable: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description: 'Input dataset to compute metrics over.',
    }).exactOptional(),
  })
  .meta({ description: 'Result of a risk analysis operation request.' })

export type GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails = z.infer<
  typeof GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema
>

export const GooglePrivacyDlpV2BigQueryFieldSchema = z
  .object({
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Designated field in the BigQuery table.',
    }).exactOptional(),
    table: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description: 'Source table of the field.',
    }).exactOptional(),
  })
  .meta({ description: 'Message defining a field of a BigQuery table.' })

export type GooglePrivacyDlpV2BigQueryField = z.infer<typeof GooglePrivacyDlpV2BigQueryFieldSchema>

export const GooglePrivacyDlpV2BigQueryKeySchema = z
  .object({
    rowNumber: z
      .string()
      .meta({
        description:
          'Row number inferred at the time the table was scanned. This value is nondeterministic, cannot be queried, and may be null for inspection jobs. To locate findings within a table, specify `inspect_job.storage_config.big_query_options.identifying_fields` in `CreateDlpJobRequest`.',
      })
      .exactOptional(),
    tableReference: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description: 'Complete BigQuery table reference.',
    }).exactOptional(),
  })
  .meta({ description: 'Row key for identifying a record in BigQuery table.' })

export type GooglePrivacyDlpV2BigQueryKey = z.infer<typeof GooglePrivacyDlpV2BigQueryKeySchema>

export const GooglePrivacyDlpV2BigQueryOptionsSchema = z
  .object({
    excludedFields: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({
        description:
          'References to fields excluded from scanning. This allows you to skip inspection of entire columns which you know have no findings.',
      })
      .exactOptional(),
    identifyingFields: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({
        description:
          'Table fields that may uniquely identify a row within the table. When `actions.saveFindings.outputConfig.table` is specified, the values of columns specified here are available in the output table under `location.content_locations.record_location.record_key.id_values`. Nested fields such as `person.birthdate.year` are allowed.',
      })
      .exactOptional(),
    includedFields: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({ description: 'Limit scanning only to these fields.' })
      .exactOptional(),
    rowsLimit: z
      .string()
      .meta({
        description:
          'Max number of rows to scan. If the table has more rows than this value, the rest of the rows are omitted. If not set, or if set to 0, all rows will be scanned. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
      })
      .exactOptional(),
    rowsLimitPercent: z
      .int32()
      .meta({
        description:
          'Max percentage of rows to scan. The rest are omitted. The number of rows scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
      })
      .exactOptional(),
    sampleMethod: z.enum(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START']).exactOptional(),
    tableReference: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description: 'Complete BigQuery table reference.',
    }).exactOptional(),
  })
  .meta({ description: 'Options defining BigQuery table and row identifiers.' })

export type GooglePrivacyDlpV2BigQueryOptions = z.infer<
  typeof GooglePrivacyDlpV2BigQueryOptionsSchema
>

export const GooglePrivacyDlpV2BoundingBoxSchema = z
  .object({
    height: z
      .int32()
      .meta({ description: 'Height of the bounding box in pixels.' })
      .exactOptional(),
    left: z
      .int32()
      .meta({ description: 'Left coordinate of the bounding box. (0,0) is upper left.' })
      .exactOptional(),
    top: z
      .int32()
      .meta({ description: 'Top coordinate of the bounding box. (0,0) is upper left.' })
      .exactOptional(),
    width: z.int32().meta({ description: 'Width of the bounding box in pixels.' }).exactOptional(),
  })
  .meta({ description: 'Bounding box encompassing detected text within an image.' })

export type GooglePrivacyDlpV2BoundingBox = z.infer<typeof GooglePrivacyDlpV2BoundingBoxSchema>

export const GooglePrivacyDlpV2ByteContentItemSchema = z
  .object({
    data: z.string().meta({ description: 'Content data to inspect or redact.' }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description: 'The type of data stored in the bytes string. Default will be TEXT_UTF8.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container for bytes to inspect or redact.' })

export type GooglePrivacyDlpV2ByteContentItem = z.infer<
  typeof GooglePrivacyDlpV2ByteContentItemSchema
>

export const GooglePrivacyDlpV2CancelDlpJobRequestSchema = z
  .object({})
  .meta({ description: 'The request message for canceling a DLP job.' })

export type GooglePrivacyDlpV2CancelDlpJobRequest = z.infer<
  typeof GooglePrivacyDlpV2CancelDlpJobRequestSchema
>

export const GooglePrivacyDlpV2CloudStorageFileSetSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'The url, in the format `gs:///`. Trailing wildcard in the path is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message representing a set of files in Cloud Storage.' })

export type GooglePrivacyDlpV2CloudStorageFileSet = z.infer<
  typeof GooglePrivacyDlpV2CloudStorageFileSetSchema
>

export const GooglePrivacyDlpV2CloudStorageRegexFileSetSchema = z
  .object({
    bucketName: z
      .string()
      .meta({ description: 'The name of a Cloud Storage bucket. Required.' })
      .exactOptional(),
    excludeRegex: z
      .array(z.string())
      .meta({
        description:
          'A list of regular expressions matching file paths to exclude. All files in the bucket that match at least one of these regular expressions will be excluded from the scan. Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
      })
      .exactOptional(),
    includeRegex: z
      .array(z.string())
      .meta({
        description:
          'A list of regular expressions matching file paths to include. All files in the bucket that match at least one of these regular expressions will be included in the set of files, except for those that also match an item in `exclude_regex`. Leaving this field empty will match all files by default (this is equivalent to including `.*` in the list). Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Message representing a set of files in a Cloud Storage bucket. Regular expressions are used to allow fine-grained control over which files in the bucket to include. Included files are those that match at least one item in `include_regex` and do not match any items in `exclude_regex`. Note that a file that matches items from both lists will _not_ be included. For a match to occur, the entire file path (i.e., everything in the url after the bucket name) must match the regular expression. For example, given the input `{bucket_name: "mybucket", include_regex: ["directory1/.*"], exclude_regex: ["directory1/excluded.*"]}`: * `gs://mybucket/directory1/myfile` will be included * `gs://mybucket/directory1/directory2/myfile` will be included (`.*` matches across `/`) * `gs://mybucket/directory0/directory1/myfile` will _not_ be included (the full path doesn\'t match any items in `include_regex`) * `gs://mybucket/directory1/excludedfile` will _not_ be included (the path matches an item in `exclude_regex`) If `include_regex` is left empty, it will match all files by default (this is equivalent to setting `include_regex: [".*"]`). Some other common use cases: * `{bucket_name: "mybucket", exclude_regex: [".*\\.pdf"]}` will include all files in `mybucket` except for .pdf files * `{bucket_name: "mybucket", include_regex: ["directory/[^/]+"]}` will include all files directly under `gs://mybucket/directory/`, without matching across `/`',
  })

export type GooglePrivacyDlpV2CloudStorageRegexFileSet = z.infer<
  typeof GooglePrivacyDlpV2CloudStorageRegexFileSetSchema
>

export const GooglePrivacyDlpV2FileSetSchema = z
  .object({
    regexFileSet: GooglePrivacyDlpV2CloudStorageRegexFileSetSchema.meta({
      description:
        'The regex-filtered set of files to scan. Exactly one of `url` or `regex_file_set` must be set.',
    }).exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The Cloud Storage url of the file(s) to scan, in the format `gs:///`. Trailing wildcard in the path is allowed. If the url ends in a trailing slash, the bucket or directory represented by the url will be scanned non-recursively (content in sub-directories will not be scanned). This means that `gs://mybucket/` is equivalent to `gs://mybucket/*`, and `gs://mybucket/directory/` is equivalent to `gs://mybucket/directory/*`. Exactly one of `url` or `regex_file_set` must be set.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of files to scan.' })

export type GooglePrivacyDlpV2FileSet = z.infer<typeof GooglePrivacyDlpV2FileSetSchema>

export const GooglePrivacyDlpV2CloudStorageOptionsSchema = z
  .object({
    bytesLimitPerFile: z
      .string()
      .meta({
        description:
          "Max number of bytes to scan from a file. If a scanned file's size is bigger than this value then the rest of the bytes are omitted. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.",
      })
      .exactOptional(),
    bytesLimitPerFilePercent: z
      .int32()
      .meta({
        description:
          'Max percentage of bytes to scan from a file. The rest are omitted. The number of bytes scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.',
      })
      .exactOptional(),
    fileSet: GooglePrivacyDlpV2FileSetSchema.meta({
      description: 'The set of one or more files to scan.',
    }).exactOptional(),
    fileTypes: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          "List of file type groups to include in the scan. If empty, all files are scanned and available data format processors are applied. In addition, the binary content of the selected files is always scanned as well. Images are scanned only as binary if the specified region does not support image inspection and no file_types were specified. Image inspection is restricted to 'global', 'us', 'asia', and 'europe'.",
      })
      .exactOptional(),
    filesLimitPercent: z
      .int32()
      .meta({
        description:
          'Limits the number of files to scan to this percentage of the input FileSet. Number of files scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0.',
      })
      .exactOptional(),
    sampleMethod: z.enum(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START']).exactOptional(),
  })
  .meta({ description: 'Options defining a file or a set of files within a Cloud Storage bucket.' })

export type GooglePrivacyDlpV2CloudStorageOptions = z.infer<
  typeof GooglePrivacyDlpV2CloudStorageOptionsSchema
>

export const GooglePrivacyDlpV2CloudStoragePathSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          'A url representing a file or path (no wildcards) in Cloud Storage. Example: gs://[BUCKET_NAME]/dictionary.txt',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message representing a single file or path in Cloud Storage.' })

export type GooglePrivacyDlpV2CloudStoragePath = z.infer<
  typeof GooglePrivacyDlpV2CloudStoragePathSchema
>

export const GooglePrivacyDlpV2ContainerSchema = z
  .object({
    fullPath: z
      .string()
      .meta({
        description:
          "A string representation of the full container name. Examples: - BigQuery: 'Project:DataSetId.TableId' - Cloud Storage: 'gs://Bucket/folders/filename.txt'",
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Project where the finding was found. Can be different from the project that owns the finding.',
      })
      .exactOptional(),
    relativePath: z
      .string()
      .meta({
        description:
          'The rest of the path after the root. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the relative path is `table_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the relative path is `folder/filename.txt`',
      })
      .exactOptional(),
    rootPath: z
      .string()
      .meta({
        description:
          'The root of the container. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the root is `dataset_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the root is `gs://bucket`',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Container type, for example BigQuery or Cloud Storage.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          "Findings container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'Findings container version, if available ("generation" for Cloud Storage).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a container that may contain DLP findings. Examples of a container include a file, table, or database record.',
  })

export type GooglePrivacyDlpV2Container = z.infer<typeof GooglePrivacyDlpV2ContainerSchema>

export const GooglePrivacyDlpV2RowSchema = z
  .object({
    values: z
      .array(GooglePrivacyDlpV2ValueSchema)
      .meta({ description: 'Individual cells.' })
      .exactOptional(),
  })
  .meta({ description: 'Values of the row.' })

export type GooglePrivacyDlpV2Row = z.infer<typeof GooglePrivacyDlpV2RowSchema>

export const GooglePrivacyDlpV2TableSchema = z
  .object({
    headers: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({ description: 'Headers of the table.' })
      .exactOptional(),
    rows: z
      .array(GooglePrivacyDlpV2RowSchema)
      .meta({ description: 'Rows of the table.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Structured content to inspect. Up to 50,000 `Value`s per request allowed. See https://cloud.google.com/dlp/docs/inspecting-structured-text#inspecting_a_table to learn more.',
  })

export type GooglePrivacyDlpV2Table = z.infer<typeof GooglePrivacyDlpV2TableSchema>

export const GooglePrivacyDlpV2ContentItemSchema = z.object({
  byteItem: GooglePrivacyDlpV2ByteContentItemSchema.meta({
    description: 'Content data to inspect or redact. Replaces `type` and `data`.',
  }).exactOptional(),
  table: GooglePrivacyDlpV2TableSchema.meta({
    description:
      'Structured content for inspection. See https://cloud.google.com/dlp/docs/inspecting-text#inspecting_a_table to learn more.',
  }).exactOptional(),
  value: z.string().meta({ description: 'String data to inspect or redact.' }).exactOptional(),
})

export type GooglePrivacyDlpV2ContentItem = z.infer<typeof GooglePrivacyDlpV2ContentItemSchema>

export const GooglePrivacyDlpV2DocumentLocationSchema = z
  .object({
    fileOffset: z
      .string()
      .meta({
        description:
          'Offset of the line, from the beginning of the file, where the finding is located.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of a finding within a document.' })

export type GooglePrivacyDlpV2DocumentLocation = z.infer<
  typeof GooglePrivacyDlpV2DocumentLocationSchema
>

export const GooglePrivacyDlpV2ImageLocationSchema = z
  .object({
    boundingBoxes: z
      .array(GooglePrivacyDlpV2BoundingBoxSchema)
      .meta({
        description: 'Bounding boxes locating the pixels within the image containing the finding.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the finding within an image.' })

export type GooglePrivacyDlpV2ImageLocation = z.infer<typeof GooglePrivacyDlpV2ImageLocationSchema>

export const GooglePrivacyDlpV2StorageMetadataLabelSchema = z
  .object({ key: z.string().exactOptional() })
  .meta({
    description: 'Storage metadata label to indicate which metadata entry contains findings.',
  })

export type GooglePrivacyDlpV2StorageMetadataLabel = z.infer<
  typeof GooglePrivacyDlpV2StorageMetadataLabelSchema
>

export const GooglePrivacyDlpV2MetadataLocationSchema = z
  .object({
    storageLabel: GooglePrivacyDlpV2StorageMetadataLabelSchema.meta({
      description: 'Storage metadata.',
    }).exactOptional(),
    type: z
      .enum(['METADATATYPE_UNSPECIFIED', 'STORAGE_METADATA'])
      .meta({ description: 'Type of metadata containing the finding.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata Location' })

export type GooglePrivacyDlpV2MetadataLocation = z.infer<
  typeof GooglePrivacyDlpV2MetadataLocationSchema
>

export const GooglePrivacyDlpV2PartitionIdSchema = z
  .object({
    namespaceId: z
      .string()
      .meta({ description: 'If not empty, the ID of the namespace to which the entities belong.' })
      .exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'The ID of the project to which the entities belong.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Datastore partition ID. A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty. A partition ID contains several dimensions: project ID and namespace ID.',
  })

export type GooglePrivacyDlpV2PartitionId = z.infer<typeof GooglePrivacyDlpV2PartitionIdSchema>

export const GooglePrivacyDlpV2PathElementSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The auto-allocated ID of the entity. Never equal to zero. Values less than zero are discouraged and may not be supported in the future.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind of the entity. A kind matching regex `__.*__` is reserved/read-only. A kind must not contain more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the entity. A name matching regex `__.*__` is reserved/read-only. A name must not be more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A (kind, ID/name) pair used to construct a key path. If either name or ID is set, the element is complete. If neither is set, the element is incomplete.',
  })

export type GooglePrivacyDlpV2PathElement = z.infer<typeof GooglePrivacyDlpV2PathElementSchema>

export const GooglePrivacyDlpV2KeySchema = z
  .object({
    partitionId: GooglePrivacyDlpV2PartitionIdSchema.meta({
      description:
        'Entities are partitioned into subsets, currently identified by a project ID and namespace ID. Queries are scoped to a single partition.',
    }).exactOptional(),
    path: z
      .array(GooglePrivacyDlpV2PathElementSchema)
      .meta({
        description:
          "The entity path. An entity path consists of one or more elements composed of a kind and a string or numerical identifier, which identify entities. The first element identifies a _root entity_, the second element identifies a _child_ of the root entity, the third element identifies a child of the second entity, and so forth. The entities identified by all prefixes of the path are called the element's _ancestors_. A path can never be empty, and a path can have at most 100 elements.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A unique identifier for a Datastore entity. If a key's partition ID or any of its path kinds or names are reserved/read-only, the key is reserved/read-only. A reserved/read-only key is forbidden in certain documented contexts.",
  })

export type GooglePrivacyDlpV2Key = z.infer<typeof GooglePrivacyDlpV2KeySchema>

export const GooglePrivacyDlpV2DatastoreKeySchema = z
  .object({
    entityKey: GooglePrivacyDlpV2KeySchema.meta({
      description: 'Datastore entity key.',
    }).exactOptional(),
  })
  .meta({ description: 'Record key for a finding in Cloud Datastore.' })

export type GooglePrivacyDlpV2DatastoreKey = z.infer<typeof GooglePrivacyDlpV2DatastoreKeySchema>

export const GooglePrivacyDlpV2RecordKeySchema = z
  .object({
    bigQueryKey: GooglePrivacyDlpV2BigQueryKeySchema.exactOptional(),
    datastoreKey: GooglePrivacyDlpV2DatastoreKeySchema.exactOptional(),
    idValues: z
      .array(z.string())
      .meta({
        description:
          'Values of identifying columns in the given row. Order of values matches the order of `identifying_fields` specified in the scanning request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message for a unique key indicating a record that contains a finding.' })

export type GooglePrivacyDlpV2RecordKey = z.infer<typeof GooglePrivacyDlpV2RecordKeySchema>

export const GooglePrivacyDlpV2TableLocationSchema = z
  .object({
    rowIndex: z
      .string()
      .meta({
        description:
          'The zero-based index of the row where the finding is located. Only populated for resources that have a natural ordering, not BigQuery. In BigQuery, to identify the row a finding came from, populate BigQueryOptions.identifying_fields with your primary key column names and when you store the findings the value of those columns will be stored inside of Finding.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of a finding within a table.' })

export type GooglePrivacyDlpV2TableLocation = z.infer<typeof GooglePrivacyDlpV2TableLocationSchema>

export const GooglePrivacyDlpV2RecordLocationSchema = z
  .object({
    fieldId: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Field id of the field containing the finding.',
    }).exactOptional(),
    recordKey: GooglePrivacyDlpV2RecordKeySchema.meta({
      description: 'Key of the finding.',
    }).exactOptional(),
    tableLocation: GooglePrivacyDlpV2TableLocationSchema.meta({
      description: 'Location within a `ContentItem.Table`.',
    }).exactOptional(),
  })
  .meta({ description: 'Location of a finding within a row or record.' })

export type GooglePrivacyDlpV2RecordLocation = z.infer<
  typeof GooglePrivacyDlpV2RecordLocationSchema
>

export const GooglePrivacyDlpV2ContentLocationSchema = z
  .object({
    containerName: z
      .string()
      .meta({
        description:
          'Name of the container where the finding is located. The top level name is the source file name or table name. Names of some common storage containers are formatted as follows: * BigQuery tables: `{project_id}:{dataset_id}.{table_id}` * Cloud Storage files: `gs://{bucket}/{path}` * Datastore namespace: {namespace} Nested names could be absent if the embedded object has no string identifier (for example, an image contained within a document).',
      })
      .exactOptional(),
    containerTimestamp: z
      .string()
      .meta({
        description:
          "Finding container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
      })
      .exactOptional(),
    containerVersion: z
      .string()
      .meta({
        description: 'Finding container version, if available ("generation" for Cloud Storage).',
      })
      .exactOptional(),
    documentLocation: GooglePrivacyDlpV2DocumentLocationSchema.meta({
      description: 'Location data for document files.',
    }).exactOptional(),
    imageLocation: GooglePrivacyDlpV2ImageLocationSchema.meta({
      description: "Location within an image's pixels.",
    }).exactOptional(),
    metadataLocation: GooglePrivacyDlpV2MetadataLocationSchema.meta({
      description: 'Location within the metadata for inspected content.',
    }).exactOptional(),
    recordLocation: GooglePrivacyDlpV2RecordLocationSchema.meta({
      description: 'Location within a row or record of a database table.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Precise location of the finding within a document, record, image, or metadata container.',
  })

export type GooglePrivacyDlpV2ContentLocation = z.infer<
  typeof GooglePrivacyDlpV2ContentLocationSchema
>

export const GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema = z
  .object({
    deidentifyTemplate: GooglePrivacyDlpV2DeidentifyTemplateSchema.meta({
      description: 'Required. The DeidentifyTemplate to create.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    templateId: z
      .string()
      .meta({
        description:
          'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CreateDeidentifyTemplate.' })

export type GooglePrivacyDlpV2CreateDeidentifyTemplateRequest = z.infer<
  typeof GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2RegexSchema = z
  .object({
    groupIndexes: z
      .array(z.int32())
      .meta({
        description:
          'The index of the submatch to extract as findings. When not specified, the entire match is returned. No more than 3 may be included.',
      })
      .exactOptional(),
    pattern: z
      .string()
      .meta({
        description:
          'Pattern defining the regular expression. Its syntax (https://github.com/google/re2/wiki/Syntax) can be found under the google/re2 repository on GitHub.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message defining a custom regular expression.' })

export type GooglePrivacyDlpV2Regex = z.infer<typeof GooglePrivacyDlpV2RegexSchema>

export const GooglePrivacyDlpV2LikelihoodAdjustmentSchema = z
  .object({
    fixedLikelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({ description: 'Set the likelihood of a finding to a fixed value.' })
      .exactOptional(),
    relativeLikelihood: z
      .int32()
      .meta({
        description:
          'Increase or decrease the likelihood by the specified number of levels. For example, if a finding would be `POSSIBLE` without the detection rule and `relative_likelihood` is 1, then it is upgraded to `LIKELY`, while a value of -1 would downgrade it to `UNLIKELY`. Likelihood may never drop below `VERY_UNLIKELY` or exceed `VERY_LIKELY`, so applying an adjustment of 1 followed by an adjustment of -1 when base likelihood is `VERY_LIKELY` will result in a final likelihood of `LIKELY`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Message for specifying an adjustment to the likelihood of a finding as part of a detection rule.',
  })

export type GooglePrivacyDlpV2LikelihoodAdjustment = z.infer<
  typeof GooglePrivacyDlpV2LikelihoodAdjustmentSchema
>

export const GooglePrivacyDlpV2ProximitySchema = z
  .object({
    windowAfter: z
      .int32()
      .meta({ description: 'Number of characters after the finding to consider.' })
      .exactOptional(),
    windowBefore: z
      .int32()
      .meta({
        description:
          'Number of characters before the finding to consider. For tabular data, if you want to modify the likelihood of an entire column of findngs, set this to 1. For more information, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Message for specifying a window around a finding to apply a detection rule.',
  })

export type GooglePrivacyDlpV2Proximity = z.infer<typeof GooglePrivacyDlpV2ProximitySchema>

export const GooglePrivacyDlpV2HotwordRuleSchema = z
  .object({
    hotwordRegex: GooglePrivacyDlpV2RegexSchema.meta({
      description: 'Regular expression pattern defining what qualifies as a hotword.',
    }).exactOptional(),
    likelihoodAdjustment: GooglePrivacyDlpV2LikelihoodAdjustmentSchema.meta({
      description: 'Likelihood adjustment to apply to all matching findings.',
    }).exactOptional(),
    proximity: GooglePrivacyDlpV2ProximitySchema.meta({
      description:
        'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The finding itself will be included in the window, so that hotwords can be used to match substrings of the finding itself. Suppose you want Cloud DLP to promote the likelihood of the phone number regex "\\(\\d{3}\\) \\d{3}-\\d{4}" if the area code is known to be the area code of a company\'s office. In this case, use the hotword regex "\\(xxx\\)", where "xxx" is the area code in question. For tabular data, if you want to modify the likelihood of an entire column of findngs, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
    }).exactOptional(),
  })
  .meta({
    description:
      'The rule that adjusts the likelihood of findings within a certain proximity of hotwords.',
  })

export type GooglePrivacyDlpV2HotwordRule = z.infer<typeof GooglePrivacyDlpV2HotwordRuleSchema>

export const GooglePrivacyDlpV2DetectionRuleSchema = z
  .object({
    hotwordRule: GooglePrivacyDlpV2HotwordRuleSchema.meta({
      description: 'Hotword-based detection rule.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Deprecated; use `InspectionRuleSet` instead. Rule for modifying a `CustomInfoType` to alter behavior under certain circumstances, depending on the specific details of the rule. Not supported for the `surrogate_type` custom infoType.',
  })

export type GooglePrivacyDlpV2DetectionRule = z.infer<typeof GooglePrivacyDlpV2DetectionRuleSchema>

export const GooglePrivacyDlpV2DictionarySchema = z
  .object({
    cloudStoragePath: GooglePrivacyDlpV2CloudStoragePathSchema.meta({
      description:
        'Newline-delimited file of words in Cloud Storage. Only a single file is accepted.',
    }).exactOptional(),
    wordList: GooglePrivacyDlpV2WordListSchema.meta({
      description: 'List of words or phrases to search for.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Custom information type based on a dictionary of words or phrases. This can be used to match sensitive information specific to the data, such as a list of employee IDs or job titles. Dictionary words are case-insensitive and all characters other than letters and digits in the unicode [Basic Multilingual Plane](https://en.wikipedia.org/wiki/Plane_%28Unicode%29#Basic_Multilingual_Plane) will be replaced with whitespace when scanning for matches, so the dictionary phrase "Sam Johnson" will match all three phrases "sam johnson", "Sam, Johnson", and "Sam (Johnson)". Additionally, the characters surrounding any match must be of a different type than the adjacent characters within the word, so letters must be next to non-letters and digits next to non-digits. For example, the dictionary word "jen" will match the first three letters of the text "jen123" but will return no matches for "jennifer". Dictionary words containing a large number of characters that are not letters or digits may result in unexpected findings because such characters are treated as whitespace. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries. For dictionaries that do not fit within these constraints, consider using `LargeCustomDictionaryConfig` in the `StoredInfoType` API.',
  })

export type GooglePrivacyDlpV2Dictionary = z.infer<typeof GooglePrivacyDlpV2DictionarySchema>

export const GooglePrivacyDlpV2StoredTypeSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Timestamp indicating when the version of the `StoredInfoType` used for inspection was created. Output-only field, populated by the system.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name of the requested `StoredInfoType`, for example `organizations/433245324/storedInfoTypes/432452342` or `projects/project-id/storedInfoTypes/432452342`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a StoredInfoType to use with scanning.' })

export type GooglePrivacyDlpV2StoredType = z.infer<typeof GooglePrivacyDlpV2StoredTypeSchema>

export const GooglePrivacyDlpV2SurrogateTypeSchema = z
  .object({})
  .meta({
    description:
      'Message for detecting output from deidentification transformations such as [`CryptoReplaceFfxFpeConfig`](https://cloud.google.com/dlp/docs/reference/rest/v2/organizations.deidentifyTemplates#cryptoreplaceffxfpeconfig). These types of transformations are those that perform pseudonymization, thereby producing a "surrogate" as output. This should be used in conjunction with a field on the transformation such as `surrogate_info_type`. This CustomInfoType does not support the use of `detection_rules`.',
  })

export type GooglePrivacyDlpV2SurrogateType = z.infer<typeof GooglePrivacyDlpV2SurrogateTypeSchema>

export const GooglePrivacyDlpV2CustomInfoTypeSchema = z
  .object({
    detectionRules: z
      .array(GooglePrivacyDlpV2DetectionRuleSchema)
      .meta({
        description:
          'Set of detection rules to apply to all findings of this CustomInfoType. Rules are applied in order that they are specified. Not supported for the `surrogate_type` CustomInfoType.',
      })
      .exactOptional(),
    dictionary: GooglePrivacyDlpV2DictionarySchema.meta({
      description: 'A list of phrases to detect as a CustomInfoType.',
    }).exactOptional(),
    exclusionType: z
      .enum(['EXCLUSION_TYPE_UNSPECIFIED', 'EXCLUSION_TYPE_EXCLUDE'])
      .meta({
        description:
          'If set to EXCLUSION_TYPE_EXCLUDE this infoType will not cause a finding to be returned. It still can be used for rules matching.',
      })
      .exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        'CustomInfoType can either be a new infoType, or an extension of built-in infoType, when the name matches one of existing infoTypes and that infoType is specified in `InspectContent.info_types` field. Specifying the latter adds findings to the one detected by the system. If built-in info type is not specified in `InspectContent.info_types` list then the name is treated as a custom info type.',
    }).exactOptional(),
    likelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({
        description:
          'Likelihood to return for this CustomInfoType. This base value can be altered by a detection rule if the finding meets the criteria specified by the rule. Defaults to `VERY_LIKELY` if not specified.',
      })
      .exactOptional(),
    regex: GooglePrivacyDlpV2RegexSchema.meta({
      description: 'Regular expression based CustomInfoType.',
    }).exactOptional(),
    storedType: GooglePrivacyDlpV2StoredTypeSchema.meta({
      description:
        'Load an existing `StoredInfoType` resource for use in `InspectDataSource`. Not currently supported in `InspectContent`.',
    }).exactOptional(),
    surrogateType: GooglePrivacyDlpV2SurrogateTypeSchema.meta({
      description:
        'Message for detecting output from deidentification transformations that support reversing.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Custom information type provided by the user. Used to find domain-specific sensitive information configurable to the data in question.',
  })

export type GooglePrivacyDlpV2CustomInfoType = z.infer<
  typeof GooglePrivacyDlpV2CustomInfoTypeSchema
>

export const GooglePrivacyDlpV2InfoTypeLimitSchema = z
  .object({
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        'Type of information the findings limit applies to. Only one limit per info_type should be provided. If InfoTypeLimit does not have an info_type, the DLP API applies the limit against all info_types that are found but not specified in another InfoTypeLimit.',
    }).exactOptional(),
    maxFindings: z
      .int32()
      .meta({ description: 'Max findings limit for the given infoType.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Max findings configuration per infoType, per content item or long running DlpJob.',
  })

export type GooglePrivacyDlpV2InfoTypeLimit = z.infer<typeof GooglePrivacyDlpV2InfoTypeLimitSchema>

export const GooglePrivacyDlpV2FindingLimitsSchema = z
  .object({
    maxFindingsPerInfoType: z
      .array(GooglePrivacyDlpV2InfoTypeLimitSchema)
      .meta({ description: 'Configuration of findings limit given for specified infoTypes.' })
      .exactOptional(),
    maxFindingsPerItem: z
      .int32()
      .meta({
        description:
          "Max number of findings that are returned for each item scanned. When set within an InspectContentRequest, this field is ignored. This value isn't a hard limit. If the number of findings for an item reaches this limit, the inspection of that item ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns for the item can be multiple times higher than this value.",
      })
      .exactOptional(),
    maxFindingsPerRequest: z
      .int32()
      .meta({
        description:
          "Max number of findings that are returned per request or job. If you set this field in an InspectContentRequest, the resulting maximum value is the value that you set or 3,000, whichever is lower. This value isn't a hard limit. If an inspection reaches this limit, the inspection ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than this value.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Configuration to control the number of findings returned for inspection. This is not used for de-identification or data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error.",
  })

export type GooglePrivacyDlpV2FindingLimits = z.infer<typeof GooglePrivacyDlpV2FindingLimitsSchema>

export const GooglePrivacyDlpV2ExcludeByHotwordSchema = z
  .object({
    hotwordRegex: GooglePrivacyDlpV2RegexSchema.meta({
      description: 'Regular expression pattern defining what qualifies as a hotword.',
    }).exactOptional(),
    proximity: GooglePrivacyDlpV2ProximitySchema.meta({
      description:
        'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The windowBefore property in proximity should be set to 1 if the hotword needs to be included in a column header.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The rule to exclude findings based on a hotword. For record inspection of tables, column names are considered hotwords. An example of this is to exclude a finding if it belongs to a BigQuery column that matches a specific pattern.',
  })

export type GooglePrivacyDlpV2ExcludeByHotword = z.infer<
  typeof GooglePrivacyDlpV2ExcludeByHotwordSchema
>

export const GooglePrivacyDlpV2ExcludeInfoTypesSchema = z
  .object({
    infoTypes: z
      .array(GooglePrivacyDlpV2InfoTypeSchema)
      .meta({
        description:
          'InfoType list in ExclusionRule rule drops a finding when it overlaps or contained within with a finding of an infoType from this list. For example, for `InspectionRuleSet.info_types` containing "PHONE_NUMBER"` and `exclusion_rule` containing `exclude_info_types.info_types` with "EMAIL_ADDRESS" the phone number findings are dropped if they overlap with EMAIL_ADDRESS finding. That leads to "555-222-2222@example.org" to generate only a single finding, namely email address.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of excluded infoTypes.' })

export type GooglePrivacyDlpV2ExcludeInfoTypes = z.infer<
  typeof GooglePrivacyDlpV2ExcludeInfoTypesSchema
>

export const GooglePrivacyDlpV2ExclusionRuleSchema = z
  .object({
    dictionary: GooglePrivacyDlpV2DictionarySchema.meta({
      description: 'Dictionary which defines the rule.',
    }).exactOptional(),
    excludeByHotword: GooglePrivacyDlpV2ExcludeByHotwordSchema.meta({
      description:
        'Drop if the hotword rule is contained in the proximate context. For tabular data, the context includes the column name.',
    }).exactOptional(),
    excludeInfoTypes: GooglePrivacyDlpV2ExcludeInfoTypesSchema.meta({
      description: 'Set of infoTypes for which findings would affect this rule.',
    }).exactOptional(),
    matchingType: z
      .enum([
        'MATCHING_TYPE_UNSPECIFIED',
        'MATCHING_TYPE_FULL_MATCH',
        'MATCHING_TYPE_PARTIAL_MATCH',
        'MATCHING_TYPE_INVERSE_MATCH',
      ])
      .meta({ description: 'How the rule is applied, see MatchingType documentation for details.' })
      .exactOptional(),
    regex: GooglePrivacyDlpV2RegexSchema.meta({
      description: 'Regular expression which defines the rule.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The rule that specifies conditions when findings of infoTypes specified in `InspectionRuleSet` are removed from results.',
  })

export type GooglePrivacyDlpV2ExclusionRule = z.infer<typeof GooglePrivacyDlpV2ExclusionRuleSchema>

export const GooglePrivacyDlpV2InspectionRuleSchema = z
  .object({
    exclusionRule: GooglePrivacyDlpV2ExclusionRuleSchema.meta({
      description: 'Exclusion rule.',
    }).exactOptional(),
    hotwordRule: GooglePrivacyDlpV2HotwordRuleSchema.meta({
      description: 'Hotword-based detection rule.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A single inspection rule to be applied to infoTypes, specified in `InspectionRuleSet`.',
  })

export type GooglePrivacyDlpV2InspectionRule = z.infer<
  typeof GooglePrivacyDlpV2InspectionRuleSchema
>

export const GooglePrivacyDlpV2InspectionRuleSetSchema = z
  .object({
    infoTypes: z
      .array(GooglePrivacyDlpV2InfoTypeSchema)
      .meta({ description: 'List of infoTypes this rule set is applied to.' })
      .exactOptional(),
    rules: z
      .array(GooglePrivacyDlpV2InspectionRuleSchema)
      .meta({
        description: 'Set of rules to be applied to infoTypes. The rules are applied in order.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Rule set for modifying a set of infoTypes to alter behavior under certain circumstances, depending on the specific details of the rules within the set.',
  })

export type GooglePrivacyDlpV2InspectionRuleSet = z.infer<
  typeof GooglePrivacyDlpV2InspectionRuleSetSchema
>

export const GooglePrivacyDlpV2InspectConfigSchema = z
  .object({
    contentOptions: z
      .array(z.enum(['CONTENT_UNSPECIFIED', 'CONTENT_TEXT', 'CONTENT_IMAGE']))
      .meta({ description: 'Deprecated and unused.' })
      .exactOptional(),
    customInfoTypes: z
      .array(GooglePrivacyDlpV2CustomInfoTypeSchema)
      .meta({
        description:
          'CustomInfoTypes provided by the user. See https://cloud.google.com/dlp/docs/creating-custom-infotypes to learn more.',
      })
      .exactOptional(),
    excludeInfoTypes: z
      .boolean()
      .meta({
        description:
          'When true, excludes type information of the findings. This is not used for data profiling.',
      })
      .exactOptional(),
    includeQuote: z
      .boolean()
      .meta({
        description:
          'When true, a contextual quote from the data that triggered a finding is included in the response; see Finding.quote. This is not used for data profiling.',
      })
      .exactOptional(),
    infoTypes: z
      .array(GooglePrivacyDlpV2InfoTypeSchema)
      .meta({
        description:
          'Restricts what info_types to look for. The values must correspond to InfoType values returned by ListInfoTypes or listed at https://cloud.google.com/dlp/docs/infotypes-reference. When no InfoTypes or CustomInfoTypes are specified in a request, the system may automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated. If you need precise control and predictability as to what detectors are run you should specify specific InfoTypes listed in the reference, otherwise a default list will be used, which may change over time.',
      })
      .exactOptional(),
    limits: GooglePrivacyDlpV2FindingLimitsSchema.meta({
      description:
        "Configuration to control the number of findings returned. This is not used for data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error. When set within an InspectJobConfig, the specified maximum values aren't hard limits. If an inspection job reaches these limits, the job ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than these maximum values.",
    }).exactOptional(),
    minLikelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({
        description:
          'Only returns findings equal or above this threshold. The default is POSSIBLE. See https://cloud.google.com/dlp/docs/likelihood to learn more.',
      })
      .exactOptional(),
    ruleSet: z
      .array(GooglePrivacyDlpV2InspectionRuleSetSchema)
      .meta({
        description:
          'Set of rules to apply to the findings for this InspectConfig. Exclusion rules, contained in the set are executed in the end, other rules are executed in the order they are specified for each info type.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration description of the scanning process. When used with redactContent only info_types and min_likelihood are currently used.',
  })

export type GooglePrivacyDlpV2InspectConfig = z.infer<typeof GooglePrivacyDlpV2InspectConfigSchema>

export const GooglePrivacyDlpV2KindExpressionSchema = z
  .object({ name: z.string().meta({ description: 'The name of the kind.' }).exactOptional() })
  .meta({ description: 'A representation of a Datastore kind.' })

export type GooglePrivacyDlpV2KindExpression = z.infer<
  typeof GooglePrivacyDlpV2KindExpressionSchema
>

export const GooglePrivacyDlpV2DatastoreOptionsSchema = z
  .object({
    kind: GooglePrivacyDlpV2KindExpressionSchema.meta({
      description: 'The kind to process.',
    }).exactOptional(),
    partitionId: GooglePrivacyDlpV2PartitionIdSchema.meta({
      description:
        'A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty.',
    }).exactOptional(),
  })
  .meta({ description: 'Options defining a data set within Google Cloud Datastore.' })

export type GooglePrivacyDlpV2DatastoreOptions = z.infer<
  typeof GooglePrivacyDlpV2DatastoreOptionsSchema
>

export const GooglePrivacyDlpV2TableOptionsSchema = z
  .object({
    identifyingFields: z
      .array(GooglePrivacyDlpV2FieldIdSchema)
      .meta({
        description:
          "The columns that are the primary keys for table objects included in ContentItem. A copy of this cell's value will stored alongside alongside each finding so that the finding can be traced to the specific row it came from. No more than 3 may be provided.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Instructions regarding the table content being inspected.' })

export type GooglePrivacyDlpV2TableOptions = z.infer<typeof GooglePrivacyDlpV2TableOptionsSchema>

export const GooglePrivacyDlpV2HybridOptionsSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'A short description of where the data is coming from. Will be stored once in the job. 256 max length.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'To organize findings, these labels will be added to each finding. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      })
      .exactOptional(),
    requiredFindingLabelKeys: z
      .array(z.string())
      .meta({
        description:
          "These are labels that each inspection request must include within their 'finding_labels' map. Request may contain others, but any missing one of these will be rejected. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. No more than 10 keys can be required.",
      })
      .exactOptional(),
    tableOptions: GooglePrivacyDlpV2TableOptionsSchema.meta({
      description:
        'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration to control jobs where the content being inspected is outside of Google Cloud Platform.',
  })

export type GooglePrivacyDlpV2HybridOptions = z.infer<typeof GooglePrivacyDlpV2HybridOptionsSchema>

export const GooglePrivacyDlpV2TimespanConfigSchema = z
  .object({
    enableAutoPopulationOfTimespanConfig: z
      .boolean()
      .meta({
        description:
          'When the job is started by a JobTrigger we will automatically figure out a valid start_time to avoid scanning files that have not been modified since the last time the JobTrigger executed. This will be based on the time of the execution of the last run of the JobTrigger or the timespan end_time used in the last run of the JobTrigger.',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Exclude files, tables, or rows newer than this value. If not set, no upper time limit is applied.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Exclude files, tables, or rows older than this value. If not set, no lower time limit is applied.',
      })
      .exactOptional(),
    timestampField: GooglePrivacyDlpV2FieldIdSchema.meta({
      description:
        'Specification of the field containing the timestamp of scanned items. Used for data sources like Datastore and BigQuery. *For BigQuery* If this value is not specified and the table was modified between the given start and end times, the entire table will be scanned. If this value is specified, then rows are filtered based on the given start and end times. Rows with a `NULL` value in the provided BigQuery column are skipped. Valid data types of the provided BigQuery column are: `INTEGER`, `DATE`, `TIMESTAMP`, and `DATETIME`. If your BigQuery table is [partitioned at ingestion time](https://cloud.google.com/bigquery/docs/partitioned-tables#ingestion_time), you can use any of the following pseudo-columns as your timestamp field. When used with Cloud DLP, these pseudo-column names are case sensitive. - _PARTITIONTIME - _PARTITIONDATE - _PARTITION_LOAD_TIME *For Datastore* If this value is specified, then entities are filtered based on the given start and end times. If an entity does not contain the provided timestamp property or contains empty or invalid values, then it is included. Valid data types of the provided timestamp property are: `TIMESTAMP`. See the [known issue](https://cloud.google.com/dlp/docs/known-issues#bq-timespan) related to this operation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration of the timespan of the items to include in scanning. Currently only supported when inspecting Cloud Storage and BigQuery.',
  })

export type GooglePrivacyDlpV2TimespanConfig = z.infer<
  typeof GooglePrivacyDlpV2TimespanConfigSchema
>

export const GooglePrivacyDlpV2StorageConfigSchema = z
  .object({
    bigQueryOptions: GooglePrivacyDlpV2BigQueryOptionsSchema.meta({
      description: 'BigQuery options.',
    }).exactOptional(),
    cloudStorageOptions: GooglePrivacyDlpV2CloudStorageOptionsSchema.meta({
      description: 'Cloud Storage options.',
    }).exactOptional(),
    datastoreOptions: GooglePrivacyDlpV2DatastoreOptionsSchema.meta({
      description: 'Google Cloud Datastore options.',
    }).exactOptional(),
    hybridOptions: GooglePrivacyDlpV2HybridOptionsSchema.meta({
      description: 'Hybrid inspection options.',
    }).exactOptional(),
    timespanConfig: GooglePrivacyDlpV2TimespanConfigSchema.exactOptional(),
  })
  .meta({ description: 'Shared message indicating Cloud storage type.' })

export type GooglePrivacyDlpV2StorageConfig = z.infer<typeof GooglePrivacyDlpV2StorageConfigSchema>

export const GooglePrivacyDlpV2InspectJobConfigSchema = z
  .object({
    actions: z
      .array(GooglePrivacyDlpV2ActionSchema)
      .meta({ description: 'Actions to execute at the completion of the job.' })
      .exactOptional(),
    inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
      description: 'How and what to scan for.',
    }).exactOptional(),
    inspectTemplateName: z
      .string()
      .meta({
        description:
          'If provided, will be used as the default for all values in InspectConfig. `inspect_config` will be merged into the values persisted as part of the template.',
      })
      .exactOptional(),
    storageConfig: GooglePrivacyDlpV2StorageConfigSchema.meta({
      description: 'The data to scan.',
    }).exactOptional(),
  })
  .meta({ description: 'Controls what and how to inspect for findings.' })

export type GooglePrivacyDlpV2InspectJobConfig = z.infer<
  typeof GooglePrivacyDlpV2InspectJobConfigSchema
>

export const GooglePrivacyDlpV2CreateDlpJobRequestSchema = z
  .object({
    inspectJob: GooglePrivacyDlpV2InspectJobConfigSchema.meta({
      description: 'An inspection job scans a storage repository for InfoTypes.',
    }).exactOptional(),
    jobId: z
      .string()
      .meta({
        description:
          'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    riskJob: GooglePrivacyDlpV2RiskAnalysisJobConfigSchema.meta({
      description:
        'A risk analysis job calculates re-identification risk metrics for a BigQuery table.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Request message for CreateDlpJobRequest. Used to initiate long running jobs such as calculating risk metrics or inspecting Google Cloud Storage.',
  })

export type GooglePrivacyDlpV2CreateDlpJobRequest = z.infer<
  typeof GooglePrivacyDlpV2CreateDlpJobRequestSchema
>

export const GooglePrivacyDlpV2InspectTemplateSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of an inspectTemplate.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Short description (max 256 chars).' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Display name (max 256 chars).' }).exactOptional(),
    inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
      description: 'The core content of the template. Configuration of the scanning process.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of an inspectTemplate.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The inspectTemplate contains a configuration (set of types of sensitive data to be detected) to be used anywhere you otherwise would normally specify InspectConfig. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
  })

export type GooglePrivacyDlpV2InspectTemplate = z.infer<
  typeof GooglePrivacyDlpV2InspectTemplateSchema
>

export const GooglePrivacyDlpV2CreateInspectTemplateRequestSchema = z
  .object({
    inspectTemplate: GooglePrivacyDlpV2InspectTemplateSchema.meta({
      description: 'Required. The InspectTemplate to create.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    templateId: z
      .string()
      .meta({
        description:
          'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CreateInspectTemplate.' })

export type GooglePrivacyDlpV2CreateInspectTemplateRequest = z.infer<
  typeof GooglePrivacyDlpV2CreateInspectTemplateRequestSchema
>

export const GoogleRpcStatusSchema = z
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

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GooglePrivacyDlpV2ErrorSchema = z
  .object({
    details: GoogleRpcStatusSchema.meta({
      description: 'Detailed error codes and messages.',
    }).exactOptional(),
    timestamps: z
      .array(z.string())
      .meta({ description: 'The times the error occurred.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details information about an error encountered during job execution or the results of an unsuccessful activation of the JobTrigger.',
  })

export type GooglePrivacyDlpV2Error = z.infer<typeof GooglePrivacyDlpV2ErrorSchema>

export const GooglePrivacyDlpV2ManualSchema = z
  .object({})
  .meta({
    description: 'Job trigger option for hybrid jobs. Jobs must be manually created and finished.',
  })

export type GooglePrivacyDlpV2Manual = z.infer<typeof GooglePrivacyDlpV2ManualSchema>

export const GooglePrivacyDlpV2ScheduleSchema = z
  .object({
    recurrencePeriodDuration: z
      .string()
      .meta({
        description:
          'With this option a job is started on a regular periodic basis. For example: every day (86400 seconds). A scheduled start time will be skipped if the previous execution has not ended when its scheduled time occurs. This value must be set to a time duration greater than or equal to 1 day and can be no longer than 60 days.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Schedule for inspect job triggers.' })

export type GooglePrivacyDlpV2Schedule = z.infer<typeof GooglePrivacyDlpV2ScheduleSchema>

export const GooglePrivacyDlpV2TriggerSchema = z
  .object({
    manual: GooglePrivacyDlpV2ManualSchema.meta({
      description: 'For use with hybrid jobs. Jobs must be manually created and finished.',
    }).exactOptional(),
    schedule: GooglePrivacyDlpV2ScheduleSchema.meta({
      description: 'Create a job on a repeating basis based on the elapse of time.',
    }).exactOptional(),
  })
  .meta({ description: 'What event needs to occur for a new job to be started.' })

export type GooglePrivacyDlpV2Trigger = z.infer<typeof GooglePrivacyDlpV2TriggerSchema>

export const GooglePrivacyDlpV2JobTriggerSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. The creation timestamp of a triggeredJob.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User provided description (max 256 chars)' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Display name (max 100 chars)' }).exactOptional(),
    errors: z
      .array(GooglePrivacyDlpV2ErrorSchema)
      .meta({
        description:
          'Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.',
        readOnly: true,
      })
      .exactOptional(),
    inspectJob: GooglePrivacyDlpV2InspectJobConfigSchema.meta({
      description: 'For inspect jobs, a snapshot of the configuration.',
    }).exactOptional(),
    lastRunTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp of the last time this trigger executed.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.',
      })
      .exactOptional(),
    status: z
      .enum(['STATUS_UNSPECIFIED', 'HEALTHY', 'PAUSED', 'CANCELLED'])
      .meta({ description: 'Required. A status for this trigger.' })
      .exactOptional(),
    triggers: z
      .array(GooglePrivacyDlpV2TriggerSchema)
      .meta({
        description:
          "A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.",
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last update timestamp of a triggeredJob.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains a configuration to make dlp api calls on a repeating basis. See https://cloud.google.com/dlp/docs/concepts-job-triggers to learn more.',
  })

export type GooglePrivacyDlpV2JobTrigger = z.infer<typeof GooglePrivacyDlpV2JobTriggerSchema>

export const GooglePrivacyDlpV2CreateJobTriggerRequestSchema = z
  .object({
    jobTrigger: GooglePrivacyDlpV2JobTriggerSchema.meta({
      description: 'Required. The JobTrigger to create.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({
        description:
          'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CreateJobTrigger.' })

export type GooglePrivacyDlpV2CreateJobTriggerRequest = z.infer<
  typeof GooglePrivacyDlpV2CreateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema = z
  .object({
    bigQueryField: GooglePrivacyDlpV2BigQueryFieldSchema.meta({
      description: 'Field in a BigQuery table where each cell represents a dictionary phrase.',
    }).exactOptional(),
    cloudStorageFileSet: GooglePrivacyDlpV2CloudStorageFileSetSchema.meta({
      description: 'Set of files containing newline-delimited lists of dictionary phrases.',
    }).exactOptional(),
    outputPath: GooglePrivacyDlpV2CloudStoragePathSchema.meta({
      description:
        'Location to store dictionary artifacts in Cloud Storage. These files will only be accessible by project owners and the DLP API. If any of these artifacts are modified, the dictionary is considered invalid and can no longer be used.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration for a custom dictionary created from a data source of any size up to the maximum size defined in the [limits](https://cloud.google.com/dlp/limits) page. The artifacts of dictionary creation are stored in the specified Cloud Storage location. Consider using `CustomInfoType.Dictionary` for smaller dictionaries that satisfy the size requirements.',
  })

export type GooglePrivacyDlpV2LargeCustomDictionaryConfig = z.infer<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeConfigSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description of the StoredInfoType (max 256 characters).' })
      .exactOptional(),
    dictionary: GooglePrivacyDlpV2DictionarySchema.meta({
      description: 'Store dictionary-based CustomInfoType.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Display name of the StoredInfoType (max 256 characters).' })
      .exactOptional(),
    largeCustomDictionary: GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema.meta({
      description: 'StoredInfoType where findings are defined by a dictionary of phrases.',
    }).exactOptional(),
    regex: GooglePrivacyDlpV2RegexSchema.meta({
      description: 'Store regular expression-based StoredInfoType.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configuration for stored infoTypes. All fields and subfield are provided by the user. For more information, see https://cloud.google.com/dlp/docs/creating-custom-infotypes.',
  })

export type GooglePrivacyDlpV2StoredInfoTypeConfig = z.infer<
  typeof GooglePrivacyDlpV2StoredInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema = z
  .object({
    config: GooglePrivacyDlpV2StoredInfoTypeConfigSchema.meta({
      description: 'Required. Configuration of the storedInfoType to create.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    storedInfoTypeId: z
      .string()
      .meta({
        description:
          'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CreateStoredInfoType.' })

export type GooglePrivacyDlpV2CreateStoredInfoTypeRequest = z.infer<
  typeof GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema
>

export const GooglePrivacyDlpV2ExportSchema = z
  .object({
    profileTable: GooglePrivacyDlpV2BigQueryTableSchema.meta({
      description:
        'Store all table and column profiles in an existing table or a new table in an existing dataset. Each re-generation will result in a new row in BigQuery.',
    }).exactOptional(),
  })
  .meta({
    description:
      'If set, the detailed data profiles will be persisted to the location of your choice whenever updated.',
  })

export type GooglePrivacyDlpV2Export = z.infer<typeof GooglePrivacyDlpV2ExportSchema>

export const GooglePrivacyDlpV2PubSubConditionSchema = z
  .object({
    minimumRiskScore: z
      .enum(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH'])
      .meta({ description: 'The minimum data risk score that triggers the condition.' })
      .exactOptional(),
    minimumSensitivityScore: z
      .enum(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH'])
      .meta({ description: 'The minimum sensitivity level that triggers the condition.' })
      .exactOptional(),
  })
  .meta({ description: 'A condition consisting of a value.' })

export type GooglePrivacyDlpV2PubSubCondition = z.infer<
  typeof GooglePrivacyDlpV2PubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubExpressionsSchema = z
  .object({
    conditions: z
      .array(GooglePrivacyDlpV2PubSubConditionSchema)
      .meta({ description: 'Conditions to apply to the expression.' })
      .exactOptional(),
    logicalOperator: z
      .enum(['LOGICAL_OPERATOR_UNSPECIFIED', 'OR', 'AND'])
      .meta({ description: 'The operator to apply to the collection of conditions.' })
      .exactOptional(),
  })
  .meta({ description: 'An expression, consisting of an operator and conditions.' })

export type GooglePrivacyDlpV2PubSubExpressions = z.infer<
  typeof GooglePrivacyDlpV2PubSubExpressionsSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubConditionSchema = z
  .object({
    expressions: GooglePrivacyDlpV2PubSubExpressionsSchema.meta({
      description: 'An expression.',
    }).exactOptional(),
  })
  .meta({ description: 'A condition for determining whether a Pub/Sub should be triggered.' })

export type GooglePrivacyDlpV2DataProfilePubSubCondition = z.infer<
  typeof GooglePrivacyDlpV2DataProfilePubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubNotificationSchema = z
  .object({
    detailOfMessage: z
      .enum(['DETAIL_LEVEL_UNSPECIFIED', 'TABLE_PROFILE', 'RESOURCE_NAME'])
      .meta({
        description:
          'How much data to include in the Pub/Sub message. If the user wishes to limit the size of the message, they can use resource_name and fetch the profile fields they wish to. Per table profile (not per column).',
      })
      .exactOptional(),
    event: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'NEW_PROFILE',
        'CHANGED_PROFILE',
        'SCORE_INCREASED',
        'ERROR_CHANGED',
      ])
      .meta({
        description:
          'The type of event that triggers a Pub/Sub. At most one `PubSubNotification` per EventType is permitted.',
      })
      .exactOptional(),
    pubsubCondition: GooglePrivacyDlpV2DataProfilePubSubConditionSchema.meta({
      description: 'Conditions (e.g., data risk or sensitivity level) for triggering a Pub/Sub.',
    }).exactOptional(),
    topic: z
      .string()
      .meta({
        description:
          'Cloud Pub/Sub topic to send notifications to. Format is projects/{project}/topics/{topic}.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Send a Pub/Sub message into the given Pub/Sub topic to connect other systems to data profile generation. The message payload data will be the byte serialization of `DataProfilePubSubMessage`.',
  })

export type GooglePrivacyDlpV2PubSubNotification = z.infer<
  typeof GooglePrivacyDlpV2PubSubNotificationSchema
>

export const GooglePrivacyDlpV2DataProfileActionSchema = z
  .object({
    exportData: GooglePrivacyDlpV2ExportSchema.meta({
      description: 'Export data profiles into a provided location.',
    }).exactOptional(),
    pubSubNotification: GooglePrivacyDlpV2PubSubNotificationSchema.meta({
      description: 'Publish a message into the Pub/Sub topic.',
    }).exactOptional(),
  })
  .meta({ description: 'A task to execute when a data profile has been generated.' })

export type GooglePrivacyDlpV2DataProfileAction = z.infer<
  typeof GooglePrivacyDlpV2DataProfileActionSchema
>

export const GooglePrivacyDlpV2DataProfileLocationSchema = z
  .object({
    folderId: z
      .string()
      .meta({ description: 'The ID of the Folder within an organization to scan.' })
      .exactOptional(),
    organizationId: z
      .string()
      .meta({ description: 'The ID of an organization to scan.' })
      .exactOptional(),
  })
  .meta({ description: 'The data that will be profiled.' })

export type GooglePrivacyDlpV2DataProfileLocation = z.infer<
  typeof GooglePrivacyDlpV2DataProfileLocationSchema
>

export const GooglePrivacyDlpV2DataProfileJobConfigSchema = z
  .object({
    dataProfileActions: z
      .array(GooglePrivacyDlpV2DataProfileActionSchema)
      .meta({ description: 'Actions to execute at the completion of the job.' })
      .exactOptional(),
    inspectTemplates: z
      .array(z.string())
      .meta({
        description:
          'Detection logic for profile generation. Not all template features are used by profiles. FindingLimits, include_quote and exclude_info_types have no impact on data profiling. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region\'s data will not be scanned. For more information, see https://cloud.google.com/dlp/docs/data-profiles#data_residency.',
      })
      .exactOptional(),
    location: GooglePrivacyDlpV2DataProfileLocationSchema.meta({
      description: 'The data to scan.',
    }).exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'The project that will run the scan. The DLP service account that exists within this project must have access to all resources that are profiled, and the Cloud DLP API must be enabled.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for setting up a job to scan resources for profile generation. Only one data profile configuration may exist per organization, folder, or project. The generated data profiles are retained according to the [data retention policy] (https://cloud.google.com/dlp/docs/data-profiles#retention).',
  })

export type GooglePrivacyDlpV2DataProfileJobConfig = z.infer<
  typeof GooglePrivacyDlpV2DataProfileJobConfigSchema
>

export const GooglePrivacyDlpV2DataProfileConfigSnapshotSchema = z
  .object({
    dataProfileJob: GooglePrivacyDlpV2DataProfileJobConfigSchema.meta({
      description: 'A copy of the configuration used to generate this profile.',
    }).exactOptional(),
    inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
      description:
        'A copy of the inspection config used to generate this profile. This is a copy of the inspect_template specified in `DataProfileJobConfig`.',
    }).exactOptional(),
  })
  .meta({ description: 'Snapshot of the configurations used to generate the profile.' })

export type GooglePrivacyDlpV2DataProfileConfigSnapshot = z.infer<
  typeof GooglePrivacyDlpV2DataProfileConfigSnapshotSchema
>

export const GooglePrivacyDlpV2DataRiskLevelSchema = z
  .object({
    score: z
      .enum(['RISK_SCORE_UNSPECIFIED', 'RISK_LOW', 'RISK_MODERATE', 'RISK_HIGH'])
      .meta({ description: 'The score applied to the resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Score is a summary of all elements in the data profile. A higher number means more risk.',
  })

export type GooglePrivacyDlpV2DataRiskLevel = z.infer<typeof GooglePrivacyDlpV2DataRiskLevelSchema>

export const GooglePrivacyDlpV2OtherInfoTypeSummarySchema = z
  .object({
    estimatedPrevalence: z
      .int32()
      .meta({
        description:
          'Approximate percentage of non-null rows that contained data detected by this infotype.',
      })
      .exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description: 'The other infoType.',
    }).exactOptional(),
  })
  .meta({ description: 'Infotype details for other infoTypes found within a column.' })

export type GooglePrivacyDlpV2OtherInfoTypeSummary = z.infer<
  typeof GooglePrivacyDlpV2OtherInfoTypeSummarySchema
>

export const GooglePrivacyDlpV2InfoTypeSummarySchema = z
  .object({
    estimatedPrevalence: z
      .int32()
      .meta({ description: 'Not populated for predicted infotypes.' })
      .exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description: 'The infoType.',
    }).exactOptional(),
  })
  .meta({ description: 'The infoType details for this column.' })

export type GooglePrivacyDlpV2InfoTypeSummary = z.infer<
  typeof GooglePrivacyDlpV2InfoTypeSummarySchema
>

export const GooglePrivacyDlpV2ProfileStatusSchema = z.object({
  status: GoogleRpcStatusSchema.meta({
    description: 'Profiling status code and optional message',
  }).exactOptional(),
  timestamp: z
    .string()
    .meta({ description: 'Time when the profile generation status was updated' })
    .exactOptional(),
})

export type GooglePrivacyDlpV2ProfileStatus = z.infer<typeof GooglePrivacyDlpV2ProfileStatusSchema>

export const GooglePrivacyDlpV2SensitivityScoreSchema = z
  .object({
    score: z
      .enum([
        'SENSITIVITY_SCORE_UNSPECIFIED',
        'SENSITIVITY_LOW',
        'SENSITIVITY_MODERATE',
        'SENSITIVITY_HIGH',
      ])
      .meta({ description: 'The score applied to the resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Score is a summary of all elements in the data profile. A higher number means more sensitive.',
  })

export type GooglePrivacyDlpV2SensitivityScore = z.infer<
  typeof GooglePrivacyDlpV2SensitivityScoreSchema
>

export const GooglePrivacyDlpV2TableDataProfileSchema = z
  .object({
    configSnapshot: GooglePrivacyDlpV2DataProfileConfigSnapshotSchema.meta({
      description: 'The snapshot of the configurations used to generate the profile.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time at which the table was created.' })
      .exactOptional(),
    dataRiskLevel: GooglePrivacyDlpV2DataRiskLevelSchema.meta({
      description: 'The data risk level of this table.',
    }).exactOptional(),
    datasetId: z.string().meta({ description: 'The BigQuery dataset ID.' }).exactOptional(),
    datasetLocation: z
      .string()
      .meta({
        description:
          "The BigQuery location where the dataset's data is stored. See https://cloud.google.com/bigquery/docs/locations for supported locations.",
      })
      .exactOptional(),
    datasetProjectId: z
      .string()
      .meta({ description: 'The GCP project ID that owns the BigQuery dataset.' })
      .exactOptional(),
    encryptionStatus: z
      .enum([
        'ENCRYPTION_STATUS_UNSPECIFIED',
        'ENCRYPTION_GOOGLE_MANAGED',
        'ENCRYPTION_CUSTOMER_MANAGED',
      ])
      .meta({ description: 'How the table is encrypted.' })
      .exactOptional(),
    expirationTime: z
      .string()
      .meta({ description: 'Optional. The time when this table expires.' })
      .exactOptional(),
    failedColumnCount: z
      .string()
      .meta({ description: 'The number of columns skipped in the table because of an error.' })
      .exactOptional(),
    fullResource: z
      .string()
      .meta({
        description:
          'The resource name of the table. https://cloud.google.com/apis/design/resource_names#full_resource_name',
      })
      .exactOptional(),
    lastModifiedTime: z
      .string()
      .meta({ description: 'The time when this table was last modified' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the profile.' }).exactOptional(),
    otherInfoTypes: z
      .array(GooglePrivacyDlpV2OtherInfoTypeSummarySchema)
      .meta({ description: "Other infoTypes found in this table's data." })
      .exactOptional(),
    predictedInfoTypes: z
      .array(GooglePrivacyDlpV2InfoTypeSummarySchema)
      .meta({ description: "The infoTypes predicted from this table's data." })
      .exactOptional(),
    profileLastGenerated: z
      .string()
      .meta({ description: 'The last time the profile was generated.' })
      .exactOptional(),
    profileStatus: GooglePrivacyDlpV2ProfileStatusSchema.meta({
      description:
        'Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated.',
    }).exactOptional(),
    projectDataProfile: z
      .string()
      .meta({ description: 'The resource name to the project data profile for this table.' })
      .exactOptional(),
    resourceLabels: z
      .record(z.string(), z.string())
      .meta({
        description: 'The labels applied to the resource at the time the profile was generated.',
      })
      .exactOptional(),
    resourceVisibility: z
      .enum([
        'RESOURCE_VISIBILITY_UNSPECIFIED',
        'RESOURCE_VISIBILITY_PUBLIC',
        'RESOURCE_VISIBILITY_RESTRICTED',
      ])
      .meta({ description: 'How broadly a resource has been shared.' })
      .exactOptional(),
    rowCount: z
      .string()
      .meta({
        description:
          'Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.',
      })
      .exactOptional(),
    scannedColumnCount: z
      .string()
      .meta({ description: 'The number of columns profiled in the table.' })
      .exactOptional(),
    sensitivityScore: GooglePrivacyDlpV2SensitivityScoreSchema.meta({
      description: 'The sensitivity score of this table.',
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'DONE'])
      .meta({ description: 'State of a profile.' })
      .exactOptional(),
    tableId: z.string().meta({ description: 'The BigQuery table ID.' }).exactOptional(),
    tableSizeBytes: z
      .string()
      .meta({ description: 'The size of the table when the profile was generated.' })
      .exactOptional(),
  })
  .meta({ description: 'The profile for a scanned table.' })

export type GooglePrivacyDlpV2TableDataProfile = z.infer<
  typeof GooglePrivacyDlpV2TableDataProfileSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubMessageSchema = z
  .object({
    event: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'NEW_PROFILE',
        'CHANGED_PROFILE',
        'SCORE_INCREASED',
        'ERROR_CHANGED',
      ])
      .meta({ description: 'The event that caused the Pub/Sub message to be sent.' })
      .exactOptional(),
    profile: GooglePrivacyDlpV2TableDataProfileSchema.meta({
      description:
        'If `DetailLevel` is `TABLE_PROFILE` this will be fully populated. Otherwise, if `DetailLevel` is `RESOURCE_NAME`, then only `name` and `full_resource` will be populated.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Pub/Sub topic message for a DataProfileAction.PubSubNotification event. To receive a message of protocol buffer schema type, convert the message data to an object of this proto class.',
  })

export type GooglePrivacyDlpV2DataProfilePubSubMessage = z.infer<
  typeof GooglePrivacyDlpV2DataProfilePubSubMessageSchema
>

export const GooglePrivacyDlpV2TimeZoneSchema = z
  .object({
    offsetMinutes: z
      .int32()
      .meta({
        description:
          'Set only if the offset can be determined. Positive for time ahead of UTC. E.g. For "UTC-9", this value is -540.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Time zone of the date time object.' })

export type GooglePrivacyDlpV2TimeZone = z.infer<typeof GooglePrivacyDlpV2TimeZoneSchema>

export const GooglePrivacyDlpV2DateTimeSchema = z
  .object({
    date: GoogleTypeDateSchema.meta({
      description: 'One or more of the following must be set. Must be a valid date or time value.',
    }).exactOptional(),
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Day of week' })
      .exactOptional(),
    time: GoogleTypeTimeOfDaySchema.meta({ description: 'Time of day' }).exactOptional(),
    timeZone: GooglePrivacyDlpV2TimeZoneSchema.meta({ description: 'Time zone' }).exactOptional(),
  })
  .meta({ description: 'Message for a date time object. e.g. 2018-01-01, 5th August.' })

export type GooglePrivacyDlpV2DateTime = z.infer<typeof GooglePrivacyDlpV2DateTimeSchema>

export const GooglePrivacyDlpV2DeidentifyContentRequestSchema = z
  .object({
    deidentifyConfig: GooglePrivacyDlpV2DeidentifyConfigSchema.meta({
      description:
        'Configuration for the de-identification of the content item. Items specified here will override the template referenced by the deidentify_template_name argument.',
    }).exactOptional(),
    deidentifyTemplateName: z
      .string()
      .meta({
        description:
          'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      })
      .exactOptional(),
    inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
      description:
        'Configuration for the inspector. Items specified here will override the template referenced by the inspect_template_name argument.',
    }).exactOptional(),
    inspectTemplateName: z
      .string()
      .meta({
        description:
          'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      })
      .exactOptional(),
    item: GooglePrivacyDlpV2ContentItemSchema.meta({
      description:
        'The item to de-identify. Will be treated as text. This value must be of type Table if your deidentify_config is a RecordTransformations object.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to de-identify a ContentItem.' })

export type GooglePrivacyDlpV2DeidentifyContentRequest = z.infer<
  typeof GooglePrivacyDlpV2DeidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2SummaryResultSchema = z
  .object({
    code: z
      .enum(['TRANSFORMATION_RESULT_CODE_UNSPECIFIED', 'SUCCESS', 'ERROR'])
      .meta({ description: 'Outcome of the transformation.' })
      .exactOptional(),
    count: z
      .string()
      .meta({ description: 'Number of transformations counted by this result.' })
      .exactOptional(),
    details: z
      .string()
      .meta({
        description:
          "A place for warnings or errors to show up if a transformation didn't work as expected.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection that informs the user the number of times a particular `TransformationResultCode` and error details occurred.',
  })

export type GooglePrivacyDlpV2SummaryResult = z.infer<typeof GooglePrivacyDlpV2SummaryResultSchema>

export const GooglePrivacyDlpV2TransformationSummarySchema = z
  .object({
    field: GooglePrivacyDlpV2FieldIdSchema.meta({
      description: 'Set if the transformation was limited to a specific FieldId.',
    }).exactOptional(),
    fieldTransformations: z
      .array(GooglePrivacyDlpV2FieldTransformationSchema)
      .meta({
        description:
          'The field transformation that was applied. If multiple field transformations are requested for a single field, this list will contain all of them; otherwise, only one is supplied.',
      })
      .exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description: 'Set if the transformation was limited to a specific InfoType.',
    }).exactOptional(),
    recordSuppress: GooglePrivacyDlpV2RecordSuppressionSchema.meta({
      description: 'The specific suppression option these stats apply to.',
    }).exactOptional(),
    results: z
      .array(GooglePrivacyDlpV2SummaryResultSchema)
      .meta({ description: 'Collection of all transformations that took place or had an error.' })
      .exactOptional(),
    transformation: GooglePrivacyDlpV2PrimitiveTransformationSchema.meta({
      description: 'The specific transformation these stats apply to.',
    }).exactOptional(),
    transformedBytes: z
      .string()
      .meta({ description: 'Total size in bytes that were transformed in some way.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Summary of a single transformation. Only one of 'transformation', 'field_transformation', or 'record_suppress' will be set.",
  })

export type GooglePrivacyDlpV2TransformationSummary = z.infer<
  typeof GooglePrivacyDlpV2TransformationSummarySchema
>

export const GooglePrivacyDlpV2TransformationOverviewSchema = z
  .object({
    transformationSummaries: z
      .array(GooglePrivacyDlpV2TransformationSummarySchema)
      .meta({ description: 'Transformations applied to the dataset.' })
      .exactOptional(),
    transformedBytes: z
      .string()
      .meta({ description: 'Total size in bytes that were transformed in some way.' })
      .exactOptional(),
  })
  .meta({ description: 'Overview of the modifications that occurred.' })

export type GooglePrivacyDlpV2TransformationOverview = z.infer<
  typeof GooglePrivacyDlpV2TransformationOverviewSchema
>

export const GooglePrivacyDlpV2DeidentifyContentResponseSchema = z
  .object({
    item: GooglePrivacyDlpV2ContentItemSchema.meta({
      description: 'The de-identified item.',
    }).exactOptional(),
    overview: GooglePrivacyDlpV2TransformationOverviewSchema.meta({
      description: 'An overview of the changes that were made on the `item`.',
    }).exactOptional(),
  })
  .meta({ description: 'Results of de-identifying a ContentItem.' })

export type GooglePrivacyDlpV2DeidentifyContentResponse = z.infer<
  typeof GooglePrivacyDlpV2DeidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2RequestedOptionsSchema = z
  .object({
    jobConfig: GooglePrivacyDlpV2InspectJobConfigSchema.meta({
      description: 'Inspect config.',
    }).exactOptional(),
    snapshotInspectTemplate: GooglePrivacyDlpV2InspectTemplateSchema.meta({
      description:
        'If run with an InspectTemplate, a snapshot of its state at the time of this run.',
    }).exactOptional(),
  })
  .meta({ description: 'Snapshot of the inspection configuration.' })

export type GooglePrivacyDlpV2RequestedOptions = z.infer<
  typeof GooglePrivacyDlpV2RequestedOptionsSchema
>

export const GooglePrivacyDlpV2HybridInspectStatisticsSchema = z
  .object({
    abortedCount: z
      .string()
      .meta({
        description:
          'The number of hybrid inspection requests aborted because the job ran out of quota or was ended before they could be processed.',
      })
      .exactOptional(),
    pendingCount: z
      .string()
      .meta({
        description:
          'The number of hybrid requests currently being processed. Only populated when called via method `getDlpJob`. A burst of traffic may cause hybrid inspect requests to be enqueued. Processing will take place as quickly as possible, but resource limitations may impact how long a request is enqueued for.',
      })
      .exactOptional(),
    processedCount: z
      .string()
      .meta({ description: 'The number of hybrid inspection requests processed within this job.' })
      .exactOptional(),
  })
  .meta({ description: 'Statistics related to processing hybrid inspect requests.' })

export type GooglePrivacyDlpV2HybridInspectStatistics = z.infer<
  typeof GooglePrivacyDlpV2HybridInspectStatisticsSchema
>

export const GooglePrivacyDlpV2InfoTypeStatsSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'Number of findings for this infoType.' })
      .exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description: 'The type of finding this stat is for.',
    }).exactOptional(),
  })
  .meta({ description: 'Statistics regarding a specific InfoType.' })

export type GooglePrivacyDlpV2InfoTypeStats = z.infer<typeof GooglePrivacyDlpV2InfoTypeStatsSchema>

export const GooglePrivacyDlpV2ResultSchema = z
  .object({
    hybridStats: GooglePrivacyDlpV2HybridInspectStatisticsSchema.meta({
      description: 'Statistics related to the processing of hybrid inspect.',
    }).exactOptional(),
    infoTypeStats: z
      .array(GooglePrivacyDlpV2InfoTypeStatsSchema)
      .meta({
        description:
          'Statistics of how many instances of each info type were found during inspect job.',
      })
      .exactOptional(),
    processedBytes: z
      .string()
      .meta({ description: 'Total size in bytes that were processed.' })
      .exactOptional(),
    totalEstimatedBytes: z
      .string()
      .meta({ description: 'Estimate of the number of bytes to process.' })
      .exactOptional(),
  })
  .meta({
    description: 'All result fields mentioned below are updated while the job is processing.',
  })

export type GooglePrivacyDlpV2Result = z.infer<typeof GooglePrivacyDlpV2ResultSchema>

export const GooglePrivacyDlpV2InspectDataSourceDetailsSchema = z
  .object({
    requestedOptions: GooglePrivacyDlpV2RequestedOptionsSchema.meta({
      description: 'The configuration used for this job.',
    }).exactOptional(),
    result: GooglePrivacyDlpV2ResultSchema.meta({
      description: 'A summary of the outcome of this inspection job.',
    }).exactOptional(),
  })
  .meta({ description: 'The results of an inspect DataSource job.' })

export type GooglePrivacyDlpV2InspectDataSourceDetails = z.infer<
  typeof GooglePrivacyDlpV2InspectDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2DlpJobSchema = z
  .object({
    actionDetails: z
      .array(GooglePrivacyDlpV2ActionDetailsSchema)
      .meta({ description: 'Events that should occur after the job has completed.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Time when the job was created.' }).exactOptional(),
    endTime: z.string().meta({ description: 'Time when the job finished.' }).exactOptional(),
    errors: z
      .array(GooglePrivacyDlpV2ErrorSchema)
      .meta({ description: 'A stream of errors encountered running the job.' })
      .exactOptional(),
    inspectDetails: GooglePrivacyDlpV2InspectDataSourceDetailsSchema.meta({
      description: 'Results from inspecting a data source.',
    }).exactOptional(),
    jobTriggerName: z
      .string()
      .meta({
        description:
          'If created by a job trigger, the resource name of the trigger that instantiated the job.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The server-assigned name.' }).exactOptional(),
    riskDetails: GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema.meta({
      description: 'Results from analyzing risk of a data source.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'Time when the job started.' }).exactOptional(),
    state: z
      .enum(['JOB_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE', 'CANCELED', 'FAILED', 'ACTIVE'])
      .meta({ description: 'State of a job.' })
      .exactOptional(),
    type: z
      .enum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB'])
      .meta({ description: 'The type of job.' })
      .exactOptional(),
  })
  .meta({ description: 'Combines all of the information about a DLP job.' })

export type GooglePrivacyDlpV2DlpJob = z.infer<typeof GooglePrivacyDlpV2DlpJobSchema>

export const GooglePrivacyDlpV2RangeSchema = z
  .object({
    end: z
      .string()
      .meta({ description: 'Index of the last character of the range (exclusive).' })
      .exactOptional(),
    start: z
      .string()
      .meta({ description: 'Index of the first character of the range (inclusive).' })
      .exactOptional(),
  })
  .meta({ description: 'Generic half-open interval [start, end)' })

export type GooglePrivacyDlpV2Range = z.infer<typeof GooglePrivacyDlpV2RangeSchema>

export const GooglePrivacyDlpV2LocationSchema = z
  .object({
    byteRange: GooglePrivacyDlpV2RangeSchema.meta({
      description:
        "Zero-based byte offsets delimiting the finding. These are relative to the finding's containing element. Note that when the content is not textual, this references the UTF-8 encoded textual representation of the content. Omitted if content is an image.",
    }).exactOptional(),
    codepointRange: GooglePrivacyDlpV2RangeSchema.meta({
      description:
        "Unicode character offsets delimiting the finding. These are relative to the finding's containing element. Provided when the content is text.",
    }).exactOptional(),
    container: GooglePrivacyDlpV2ContainerSchema.meta({
      description: 'Information about the container where this finding occurred, if available.',
    }).exactOptional(),
    contentLocations: z
      .array(GooglePrivacyDlpV2ContentLocationSchema)
      .meta({
        description:
          'List of nested objects pointing to the precise location of the finding within the file or record.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the location of the finding.' })

export type GooglePrivacyDlpV2Location = z.infer<typeof GooglePrivacyDlpV2LocationSchema>

export const GooglePrivacyDlpV2QuoteInfoSchema = z
  .object({
    dateTime: GooglePrivacyDlpV2DateTimeSchema.meta({
      description: 'The date time indicated by the quote.',
    }).exactOptional(),
  })
  .meta({ description: 'Message for infoType-dependent details parsed from quote.' })

export type GooglePrivacyDlpV2QuoteInfo = z.infer<typeof GooglePrivacyDlpV2QuoteInfoSchema>

export const GooglePrivacyDlpV2FindingSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when finding was detected.' })
      .exactOptional(),
    findingId: z.string().meta({ description: 'The unique finding id.' }).exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        'The type of content that might have been found. Provided if `excluded_types` is false.',
    }).exactOptional(),
    jobCreateTime: z
      .string()
      .meta({ description: 'Time the job started that produced this finding.' })
      .exactOptional(),
    jobName: z.string().meta({ description: 'The job that stored the finding.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The labels associated with this `Finding`. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      })
      .exactOptional(),
    likelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({ description: 'Confidence of how likely it is that the `info_type` is correct.' })
      .exactOptional(),
    location: GooglePrivacyDlpV2LocationSchema.meta({
      description: 'Where the content was found.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name in format projects/{project}/locations/{location}/findings/{finding} Populated only when viewing persisted findings.',
      })
      .exactOptional(),
    quote: z
      .string()
      .meta({
        description:
          'The content that was found. Even if the content is not textual, it may be converted to a textual representation here. Provided if `include_quote` is true and the finding is less than or equal to 4096 bytes long. If the finding exceeds 4096 bytes in length, the quote may be omitted.',
      })
      .exactOptional(),
    quoteInfo: GooglePrivacyDlpV2QuoteInfoSchema.meta({
      description:
        'Contains data parsed from quotes. Only populated if include_quote was set to true and a supported infoType was requested. Currently supported infoTypes: DATE, DATE_OF_BIRTH and TIME.',
    }).exactOptional(),
    resourceName: z
      .string()
      .meta({ description: 'The job that stored the finding.' })
      .exactOptional(),
    triggerName: z
      .string()
      .meta({ description: 'Job trigger name, if applicable, for this finding.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a piece of potentially sensitive content.' })

export type GooglePrivacyDlpV2Finding = z.infer<typeof GooglePrivacyDlpV2FindingSchema>

export const GooglePrivacyDlpV2FinishDlpJobRequestSchema = z
  .object({})
  .meta({ description: 'The request message for finishing a DLP hybrid job.' })

export type GooglePrivacyDlpV2FinishDlpJobRequest = z.infer<
  typeof GooglePrivacyDlpV2FinishDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridFindingDetailsSchema = z
  .object({
    containerDetails: GooglePrivacyDlpV2ContainerSchema.meta({
      description: 'Details about the container where the content being inspected is from.',
    }).exactOptional(),
    fileOffset: z
      .string()
      .meta({
        description:
          'Offset in bytes of the line, from the beginning of the file, where the finding is located. Populate if the item being scanned is only part of a bigger item, such as a shard of a file and you want to track the absolute position of the finding.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels to represent user provided metadata about the data being inspected. If configured by the job, some key values may be required. The labels associated with `Finding`\'s produced by hybrid inspection. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
      })
      .exactOptional(),
    rowOffset: z
      .string()
      .meta({
        description:
          'Offset of the row for tables. Populate if the row(s) being scanned are part of a bigger dataset and you want to keep track of their absolute position.',
      })
      .exactOptional(),
    tableOptions: GooglePrivacyDlpV2TableOptionsSchema.meta({
      description:
        'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys. If not known ahead of time, can also be set within each inspect hybrid call and the two will be merged. Note that identifying_fields will only be stored to BigQuery, and only if the BigQuery action has been included.',
    }).exactOptional(),
  })
  .meta({ description: 'Populate to associate additional data with each finding.' })

export type GooglePrivacyDlpV2HybridFindingDetails = z.infer<
  typeof GooglePrivacyDlpV2HybridFindingDetailsSchema
>

export const GooglePrivacyDlpV2HybridContentItemSchema = z
  .object({
    findingDetails: GooglePrivacyDlpV2HybridFindingDetailsSchema.meta({
      description: 'Supplementary information that will be added to each finding.',
    }).exactOptional(),
    item: GooglePrivacyDlpV2ContentItemSchema.meta({
      description: 'The item to inspect.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An individual hybrid item to inspect. Will be stored temporarily during processing.',
  })

export type GooglePrivacyDlpV2HybridContentItem = z.infer<
  typeof GooglePrivacyDlpV2HybridContentItemSchema
>

export const GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema = z
  .object({
    hybridItem: GooglePrivacyDlpV2HybridContentItemSchema.meta({
      description: 'The item to inspect.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to search for potentially sensitive info in a custom location.' })

export type GooglePrivacyDlpV2HybridInspectDlpJobRequest = z.infer<
  typeof GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema = z
  .object({
    hybridItem: GooglePrivacyDlpV2HybridContentItemSchema.meta({
      description: 'The item to inspect.',
    }).exactOptional(),
  })
  .meta({ description: 'Request to search for potentially sensitive info in a custom location.' })

export type GooglePrivacyDlpV2HybridInspectJobTriggerRequest = z.infer<
  typeof GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectResponseSchema = z
  .object({})
  .meta({ description: 'Quota exceeded errors will be thrown once quota has been met.' })

export type GooglePrivacyDlpV2HybridInspectResponse = z.infer<
  typeof GooglePrivacyDlpV2HybridInspectResponseSchema
>

export const GooglePrivacyDlpV2ImageRedactionConfigSchema = z
  .object({
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description:
        'Only one per info_type should be provided per request. If not specified, and redact_all_text is false, the DLP API will redact all text that it matches against all info_types that are found, but not specified in another ImageRedactionConfig.',
    }).exactOptional(),
    redactAllText: z
      .boolean()
      .meta({
        description:
          'If true, all text found in the image, regardless whether it matches an info_type, is redacted. Only one should be provided.',
      })
      .exactOptional(),
    redactionColor: GooglePrivacyDlpV2ColorSchema.meta({
      description:
        'The color to use when redacting content from an image. If not specified, the default is black.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for determining how redaction of images should occur.' })

export type GooglePrivacyDlpV2ImageRedactionConfig = z.infer<
  typeof GooglePrivacyDlpV2ImageRedactionConfigSchema
>

export const GooglePrivacyDlpV2InfoTypeCategorySchema = z
  .object({
    industryCategory: z
      .enum(['INDUSTRY_UNSPECIFIED', 'FINANCE', 'HEALTH', 'TELECOMMUNICATIONS'])
      .meta({
        description: 'The group of relevant businesses where this infoType is commonly used',
      })
      .exactOptional(),
    locationCategory: z
      .enum([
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
      ])
      .meta({
        description:
          'The region or country that issued the ID or document represented by the infoType.',
      })
      .exactOptional(),
    typeCategory: z
      .enum([
        'TYPE_UNSPECIFIED',
        'PII',
        'SPII',
        'DEMOGRAPHIC',
        'CREDENTIAL',
        'GOVERNMENT_ID',
        'DOCUMENT',
        'CONTEXTUAL_INFORMATION',
      ])
      .meta({ description: 'The class of identifiers where this infoType belongs' })
      .exactOptional(),
  })
  .meta({
    description:
      'Classification of infoTypes to organize them according to geographic location, industry, and data type.',
  })

export type GooglePrivacyDlpV2InfoTypeCategory = z.infer<
  typeof GooglePrivacyDlpV2InfoTypeCategorySchema
>

export const GooglePrivacyDlpV2VersionDescriptionSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the version.' }).exactOptional(),
    version: z.string().meta({ description: 'Name of the version' }).exactOptional(),
  })
  .meta({ description: 'Details about each available version for an infotype.' })

export type GooglePrivacyDlpV2VersionDescription = z.infer<
  typeof GooglePrivacyDlpV2VersionDescriptionSchema
>

export const GooglePrivacyDlpV2InfoTypeDescriptionSchema = z
  .object({
    categories: z
      .array(GooglePrivacyDlpV2InfoTypeCategorySchema)
      .meta({ description: 'The category of the infoType.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of the infotype. Translated when language is provided in the request.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Human readable form of the infoType name.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Internal name of the infoType.' }).exactOptional(),
    sensitivityScore: GooglePrivacyDlpV2SensitivityScoreSchema.meta({
      description: 'The default sensitivity of the infoType.',
    }).exactOptional(),
    supportedBy: z
      .array(z.enum(['ENUM_TYPE_UNSPECIFIED', 'INSPECT', 'RISK_ANALYSIS']))
      .meta({ description: 'Which parts of the API supports this InfoType.' })
      .exactOptional(),
    versions: z
      .array(GooglePrivacyDlpV2VersionDescriptionSchema)
      .meta({ description: 'A list of available versions for the infotype.' })
      .exactOptional(),
  })
  .meta({ description: 'InfoType description.' })

export type GooglePrivacyDlpV2InfoTypeDescription = z.infer<
  typeof GooglePrivacyDlpV2InfoTypeDescriptionSchema
>

export const GooglePrivacyDlpV2InspectContentRequestSchema = z
  .object({
    inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
      description:
        'Configuration for the inspector. What specified here will override the template referenced by the inspect_template_name argument.',
    }).exactOptional(),
    inspectTemplateName: z
      .string()
      .meta({
        description:
          'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      })
      .exactOptional(),
    item: GooglePrivacyDlpV2ContentItemSchema.meta({
      description: 'The item to inspect.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to search for potentially sensitive info in a ContentItem.' })

export type GooglePrivacyDlpV2InspectContentRequest = z.infer<
  typeof GooglePrivacyDlpV2InspectContentRequestSchema
>

export const GooglePrivacyDlpV2InspectResultSchema = z
  .object({
    findings: z
      .array(GooglePrivacyDlpV2FindingSchema)
      .meta({ description: 'List of findings for an item.' })
      .exactOptional(),
    findingsTruncated: z
      .boolean()
      .meta({
        description:
          'If true, then this item might have more findings than were returned, and the findings returned are an arbitrary subset of all findings. The findings list might be truncated because the input items were too large, or because the server reached the maximum amount of resources allowed for a single API call. For best results, divide the input into smaller batches.',
      })
      .exactOptional(),
  })
  .meta({ description: 'All the findings for a single scanned item.' })

export type GooglePrivacyDlpV2InspectResult = z.infer<typeof GooglePrivacyDlpV2InspectResultSchema>

export const GooglePrivacyDlpV2InspectContentResponseSchema = z
  .object({
    result: GooglePrivacyDlpV2InspectResultSchema.meta({
      description: 'The findings.',
    }).exactOptional(),
  })
  .meta({ description: 'Results of inspecting an item.' })

export type GooglePrivacyDlpV2InspectContentResponse = z.infer<
  typeof GooglePrivacyDlpV2InspectContentResponseSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema = z
  .object({
    approxNumPhrases: z
      .string()
      .meta({ description: 'Approximate number of distinct phrases in the dictionary.' })
      .exactOptional(),
  })
  .meta({ description: 'Summary statistics of a custom dictionary.' })

export type GooglePrivacyDlpV2LargeCustomDictionaryStats = z.infer<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema
>

export const GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema = z
  .object({
    deidentifyTemplates: z
      .array(GooglePrivacyDlpV2DeidentifyTemplateSchema)
      .meta({
        description:
          'List of deidentify templates, up to page_size in ListDeidentifyTemplatesRequest.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the next page is available then the next page token to be used in following ListDeidentifyTemplates request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListDeidentifyTemplates.' })

export type GooglePrivacyDlpV2ListDeidentifyTemplatesResponse = z.infer<
  typeof GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListDlpJobsResponseSchema = z
  .object({
    jobs: z
      .array(GooglePrivacyDlpV2DlpJobSchema)
      .meta({ description: 'A list of DlpJobs that matches the specified filter in the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for listing DLP jobs.' })

export type GooglePrivacyDlpV2ListDlpJobsResponse = z.infer<
  typeof GooglePrivacyDlpV2ListDlpJobsResponseSchema
>

export const GooglePrivacyDlpV2ListInfoTypesResponseSchema = z
  .object({
    infoTypes: z
      .array(GooglePrivacyDlpV2InfoTypeDescriptionSchema)
      .meta({ description: 'Set of sensitive infoTypes.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to the ListInfoTypes request.' })

export type GooglePrivacyDlpV2ListInfoTypesResponse = z.infer<
  typeof GooglePrivacyDlpV2ListInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2ListInspectTemplatesResponseSchema = z
  .object({
    inspectTemplates: z
      .array(GooglePrivacyDlpV2InspectTemplateSchema)
      .meta({
        description: 'List of inspectTemplates, up to page_size in ListInspectTemplatesRequest.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the next page is available then the next page token to be used in following ListInspectTemplates request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListInspectTemplates.' })

export type GooglePrivacyDlpV2ListInspectTemplatesResponse = z.infer<
  typeof GooglePrivacyDlpV2ListInspectTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListJobTriggersResponseSchema = z
  .object({
    jobTriggers: z
      .array(GooglePrivacyDlpV2JobTriggerSchema)
      .meta({ description: 'List of triggeredJobs, up to page_size in ListJobTriggersRequest.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the next page is available then the next page token to be used in following ListJobTriggers request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListJobTriggers.' })

export type GooglePrivacyDlpV2ListJobTriggersResponse = z.infer<
  typeof GooglePrivacyDlpV2ListJobTriggersResponseSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeStatsSchema = z
  .object({
    largeCustomDictionary: GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema.meta({
      description: 'StoredInfoType where findings are defined by a dictionary of phrases.',
    }).exactOptional(),
  })
  .meta({ description: 'Statistics for a StoredInfoType.' })

export type GooglePrivacyDlpV2StoredInfoTypeStats = z.infer<
  typeof GooglePrivacyDlpV2StoredInfoTypeStatsSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeVersionSchema = z
  .object({
    config: GooglePrivacyDlpV2StoredInfoTypeConfigSchema.meta({
      description: 'StoredInfoType configuration.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Create timestamp of the version. Read-only, determined by the system when the version is created.',
      })
      .exactOptional(),
    errors: z
      .array(GooglePrivacyDlpV2ErrorSchema)
      .meta({
        description:
          "Errors that occurred when creating this storedInfoType version, or anomalies detected in the storedInfoType data that render it unusable. Only the five most recent errors will be displayed, with the most recent error appearing first. For example, some of the data for stored custom dictionaries is put in the user's Cloud Storage bucket, and if this data is modified or deleted by the user or another system, the dictionary becomes invalid. If any errors occur, fix the problem indicated by the error message and use the UpdateStoredInfoType API method to create another version of the storedInfoType to continue using it, reusing the same `config` if it was not the source of the error.",
      })
      .exactOptional(),
    state: z
      .enum(['STORED_INFO_TYPE_STATE_UNSPECIFIED', 'PENDING', 'READY', 'FAILED', 'INVALID'])
      .meta({
        description:
          'Stored info type version state. Read-only, updated by the system during dictionary creation.',
      })
      .exactOptional(),
    stats: GooglePrivacyDlpV2StoredInfoTypeStatsSchema.meta({
      description: 'Statistics about this storedInfoType version.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Version of a StoredInfoType, including the configuration used to build it, create timestamp, and current state.',
  })

export type GooglePrivacyDlpV2StoredInfoTypeVersion = z.infer<
  typeof GooglePrivacyDlpV2StoredInfoTypeVersionSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeSchema = z
  .object({
    currentVersion: GooglePrivacyDlpV2StoredInfoTypeVersionSchema.meta({
      description: 'Current version of the stored info type.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Resource name.' }).exactOptional(),
    pendingVersions: z
      .array(GooglePrivacyDlpV2StoredInfoTypeVersionSchema)
      .meta({
        description: 'Pending versions of the stored info type. Empty if no versions are pending.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StoredInfoType resource message that contains information about the current version and any pending updates.',
  })

export type GooglePrivacyDlpV2StoredInfoType = z.infer<
  typeof GooglePrivacyDlpV2StoredInfoTypeSchema
>

export const GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the next page is available then the next page token to be used in following ListStoredInfoTypes request.',
      })
      .exactOptional(),
    storedInfoTypes: z
      .array(GooglePrivacyDlpV2StoredInfoTypeSchema)
      .meta({
        description: 'List of storedInfoTypes, up to page_size in ListStoredInfoTypesRequest.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListStoredInfoTypes.' })

export type GooglePrivacyDlpV2ListStoredInfoTypesResponse = z.infer<
  typeof GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2RecordTransformationSchema = z.object({
  containerTimestamp: z
    .string()
    .meta({ description: 'Findings container modification timestamp, if applicable.' })
    .exactOptional(),
  containerVersion: z
    .string()
    .meta({ description: 'Container version, if available ("generation" for Cloud Storage).' })
    .exactOptional(),
  fieldId: GooglePrivacyDlpV2FieldIdSchema.meta({
    description: 'For record transformations, provide a field.',
  }).exactOptional(),
})

export type GooglePrivacyDlpV2RecordTransformation = z.infer<
  typeof GooglePrivacyDlpV2RecordTransformationSchema
>

export const GooglePrivacyDlpV2RedactImageRequestSchema = z
  .object({
    byteItem: GooglePrivacyDlpV2ByteContentItemSchema.meta({
      description: 'The content must be PNG, JPEG, SVG or BMP.',
    }).exactOptional(),
    imageRedactionConfigs: z
      .array(GooglePrivacyDlpV2ImageRedactionConfigSchema)
      .meta({ description: 'The configuration for specifying what content to redact from images.' })
      .exactOptional(),
    includeFindings: z
      .boolean()
      .meta({
        description: 'Whether the response should include findings along with the redacted image.',
      })
      .exactOptional(),
    inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
      description: 'Configuration for the inspector.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to search for potentially sensitive info in an image and redact it by covering it with a colored rectangle.',
  })

export type GooglePrivacyDlpV2RedactImageRequest = z.infer<
  typeof GooglePrivacyDlpV2RedactImageRequestSchema
>

export const GooglePrivacyDlpV2RedactImageResponseSchema = z
  .object({
    extractedText: z
      .string()
      .meta({
        description:
          "If an image was being inspected and the InspectConfig's include_quote was set to true, then this field will include all text, if any, that was found in the image.",
      })
      .exactOptional(),
    inspectResult: GooglePrivacyDlpV2InspectResultSchema.meta({
      description: 'The findings. Populated when include_findings in the request is true.',
    }).exactOptional(),
    redactedImage: z
      .string()
      .meta({ description: 'The redacted image. The type will be the same as the original image.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of redacting an image.' })

export type GooglePrivacyDlpV2RedactImageResponse = z.infer<
  typeof GooglePrivacyDlpV2RedactImageResponseSchema
>

export const GooglePrivacyDlpV2ReidentifyContentRequestSchema = z
  .object({
    inspectConfig: GooglePrivacyDlpV2InspectConfigSchema.meta({
      description: 'Configuration for the inspector.',
    }).exactOptional(),
    inspectTemplateName: z
      .string()
      .meta({
        description:
          'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      })
      .exactOptional(),
    item: GooglePrivacyDlpV2ContentItemSchema.meta({
      description: 'The item to re-identify. Will be treated as text.',
    }).exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'Deprecated. This field has no effect.' })
      .exactOptional(),
    reidentifyConfig: GooglePrivacyDlpV2DeidentifyConfigSchema.meta({
      description:
        'Configuration for the re-identification of the content item. This field shares the same proto message type that is used for de-identification, however its usage here is for the reversal of the previous de-identification. Re-identification is performed by examining the transformations used to de-identify the items and executing the reverse. This requires that only reversible transformations be provided here. The reversible transformations are: - `CryptoDeterministicConfig` - `CryptoReplaceFfxFpeConfig`',
    }).exactOptional(),
    reidentifyTemplateName: z
      .string()
      .meta({
        description:
          'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to re-identify an item.' })

export type GooglePrivacyDlpV2ReidentifyContentRequest = z.infer<
  typeof GooglePrivacyDlpV2ReidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2ReidentifyContentResponseSchema = z
  .object({
    item: GooglePrivacyDlpV2ContentItemSchema.meta({
      description: 'The re-identified item.',
    }).exactOptional(),
    overview: GooglePrivacyDlpV2TransformationOverviewSchema.meta({
      description: 'An overview of the changes that were made to the `item`.',
    }).exactOptional(),
  })
  .meta({ description: 'Results of re-identifying an item.' })

export type GooglePrivacyDlpV2ReidentifyContentResponse = z.infer<
  typeof GooglePrivacyDlpV2ReidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2TransformationDescriptionSchema = z
  .object({
    condition: z
      .string()
      .meta({
        description:
          'A human-readable string representation of the `RecordCondition` corresponding to this transformation. Set if a `RecordCondition` was used to determine whether or not to apply this transformation. Examples: * (age_field > 85) * (age_field <= 18) * (zip_field exists) * (zip_field == 01234) && (city_field != "Springville") * (zip_field == 01234) && (age_field <= 18) && (city_field exists)',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of the transformation. This is empty for a RECORD_SUPPRESSION, or is the output of calling toString() on the `PrimitiveTransformation` protocol buffer message for any other type of transformation.',
      })
      .exactOptional(),
    infoType: GooglePrivacyDlpV2InfoTypeSchema.meta({
      description: 'Set if the transformation was limited to a specific `InfoType`.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The transformation type.' })
      .exactOptional(),
  })
  .meta({
    description: 'A flattened description of a `PrimitiveTransformation` or `RecordSuppression`.',
  })

export type GooglePrivacyDlpV2TransformationDescription = z.infer<
  typeof GooglePrivacyDlpV2TransformationDescriptionSchema
>

export const GooglePrivacyDlpV2TransformationResultStatusSchema = z.object({
  details: GoogleRpcStatusSchema.meta({
    description: 'Detailed error codes and messages',
  }).exactOptional(),
  resultStatusType: z
    .enum([
      'STATE_TYPE_UNSPECIFIED',
      'INVALID_TRANSFORM',
      'BIGQUERY_MAX_ROW_SIZE_EXCEEDED',
      'METADATA_UNRETRIEVABLE',
      'SUCCESS',
    ])
    .meta({
      description:
        'Transformation result status type, this will be either SUCCESS, or it will be the reason for why the transformation was not completely successful.',
    })
    .exactOptional(),
})

export type GooglePrivacyDlpV2TransformationResultStatus = z.infer<
  typeof GooglePrivacyDlpV2TransformationResultStatusSchema
>

export const GooglePrivacyDlpV2TransformationLocationSchema = z
  .object({
    containerType: z
      .enum([
        'TRANSFORM_UNKNOWN_CONTAINER',
        'TRANSFORM_BODY',
        'TRANSFORM_METADATA',
        'TRANSFORM_TABLE',
      ])
      .meta({
        description:
          'Information about the functionality of the container where this finding occurred, if available.',
      })
      .exactOptional(),
    findingId: z
      .string()
      .meta({
        description:
          'For infotype transformations, link to the corresponding findings ID so that location information does not need to be duplicated. Each findings ID correlates to an entry in the findings output table, this table only gets created when users specify to save findings (add the save findings action to the request).',
      })
      .exactOptional(),
    recordTransformation: GooglePrivacyDlpV2RecordTransformationSchema.meta({
      description: 'For record transformations, provide a field and container information.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies the location of a transformation.' })

export type GooglePrivacyDlpV2TransformationLocation = z.infer<
  typeof GooglePrivacyDlpV2TransformationLocationSchema
>

export const GooglePrivacyDlpV2TransformationDetailsSchema = z
  .object({
    containerName: z
      .string()
      .meta({
        description:
          'The top level name of the container where the transformation is located (this will be the source file name or table name).',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({ description: 'The name of the job that completed the transformation.' })
      .exactOptional(),
    statusDetails: GooglePrivacyDlpV2TransformationResultStatusSchema.meta({
      description:
        'Status of the transformation, if transformation was not successful, this will specify what caused it to fail, otherwise it will show that the transformation was successful.',
    }).exactOptional(),
    transformation: z
      .array(GooglePrivacyDlpV2TransformationDescriptionSchema)
      .meta({
        description:
          'Description of transformation. This would only contain more than one element if there were multiple matching transformations and which one to apply was ambiguous. Not set for states that contain no transformation, currently only state that contains no transformation is TransformationResultStateType.METADATA_UNRETRIEVABLE.',
      })
      .exactOptional(),
    transformationLocation: GooglePrivacyDlpV2TransformationLocationSchema.meta({
      description: 'The precise location of the transformed content in the original container.',
    }).exactOptional(),
    transformedBytes: z
      .string()
      .meta({
        description:
          'The number of bytes that were transformed. If transformation was unsuccessful or did not take place because there was no content to transform, this will be zero.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a single transformation. This object contains a description of the transformation, information about whether the transformation was successfully applied, and the precise location where the transformation occurred. These details are stored in a user-specified BigQuery table.',
  })

export type GooglePrivacyDlpV2TransformationDetails = z.infer<
  typeof GooglePrivacyDlpV2TransformationDetailsSchema
>

export const GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema = z
  .object({
    deidentifyTemplate: GooglePrivacyDlpV2DeidentifyTemplateSchema.meta({
      description: 'New DeidentifyTemplate value.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Mask to control which fields get updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UpdateDeidentifyTemplate.' })

export type GooglePrivacyDlpV2UpdateDeidentifyTemplateRequest = z.infer<
  typeof GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema = z
  .object({
    inspectTemplate: GooglePrivacyDlpV2InspectTemplateSchema.meta({
      description: 'New InspectTemplate value.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Mask to control which fields get updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UpdateInspectTemplate.' })

export type GooglePrivacyDlpV2UpdateInspectTemplateRequest = z.infer<
  typeof GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateJobTriggerRequestSchema = z
  .object({
    jobTrigger: GooglePrivacyDlpV2JobTriggerSchema.meta({
      description: 'New JobTrigger value.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Mask to control which fields get updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UpdateJobTrigger.' })

export type GooglePrivacyDlpV2UpdateJobTriggerRequest = z.infer<
  typeof GooglePrivacyDlpV2UpdateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema = z
  .object({
    config: GooglePrivacyDlpV2StoredInfoTypeConfigSchema.meta({
      description:
        'Updated configuration for the storedInfoType. If not provided, a new version of the storedInfoType will be created with the existing configuration.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Mask to control which fields get updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for UpdateStoredInfoType.' })

export type GooglePrivacyDlpV2UpdateStoredInfoTypeRequest = z.infer<
  typeof GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema
>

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
    languageCode: z.string().exactOptional(),
    locationId: z.string().exactOptional(),
    parent: z.string().exactOptional(),
  }),
  response: GooglePrivacyDlpV2ListInfoTypesResponseSchema,
})

export const getV2NameHandler = defineHandler({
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
  response: GooglePrivacyDlpV2StoredInfoTypeSchema,
})

export const deleteV2NameHandler = defineHandler({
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
  response: GoogleProtobufEmptySchema,
})

export const patchV2NameHandler = defineHandler({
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
  json: GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema,
  response: GooglePrivacyDlpV2StoredInfoTypeSchema,
})

export const postV2NameActivateHandler = defineHandler({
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
  json: GooglePrivacyDlpV2ActivateJobTriggerRequestSchema,
  response: GooglePrivacyDlpV2DlpJobSchema,
})

export const postV2NameCancelHandler = defineHandler({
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
  json: GooglePrivacyDlpV2CancelDlpJobRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV2NameFinishHandler = defineHandler({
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
  json: GooglePrivacyDlpV2FinishDlpJobRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV2NameHybridInspectHandler = defineHandler({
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
  json: GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema,
  response: GooglePrivacyDlpV2HybridInspectResponseSchema,
})

export const postV2ParentContentDeidentifyHandler = defineHandler({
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
  json: GooglePrivacyDlpV2DeidentifyContentRequestSchema,
  response: GooglePrivacyDlpV2DeidentifyContentResponseSchema,
})

export const postV2ParentContentInspectHandler = defineHandler({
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
  json: GooglePrivacyDlpV2InspectContentRequestSchema,
  response: GooglePrivacyDlpV2InspectContentResponseSchema,
})

export const postV2ParentContentReidentifyHandler = defineHandler({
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
  json: GooglePrivacyDlpV2ReidentifyContentRequestSchema,
  response: GooglePrivacyDlpV2ReidentifyContentResponseSchema,
})

export const getV2ParentDeidentifyTemplatesHandler = defineHandler({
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
    locationId: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema,
})

export const postV2ParentDeidentifyTemplatesHandler = defineHandler({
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
  json: GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema,
  response: GooglePrivacyDlpV2DeidentifyTemplateSchema,
})

export const getV2ParentDlpJobsHandler = defineHandler({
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
    locationId: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    type: z.enum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']).exactOptional(),
  }),
  response: GooglePrivacyDlpV2ListDlpJobsResponseSchema,
})

export const postV2ParentDlpJobsHandler = defineHandler({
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
  json: GooglePrivacyDlpV2CreateDlpJobRequestSchema,
  response: GooglePrivacyDlpV2DlpJobSchema,
})

export const postV2ParentImageRedactHandler = defineHandler({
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
  json: GooglePrivacyDlpV2RedactImageRequestSchema,
  response: GooglePrivacyDlpV2RedactImageResponseSchema,
})

export const getV2ParentInfoTypesHandler = defineHandler({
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
    languageCode: z.string().exactOptional(),
    locationId: z.string().exactOptional(),
  }),
  response: GooglePrivacyDlpV2ListInfoTypesResponseSchema,
})

export const getV2ParentInspectTemplatesHandler = defineHandler({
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
    locationId: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GooglePrivacyDlpV2ListInspectTemplatesResponseSchema,
})

export const postV2ParentInspectTemplatesHandler = defineHandler({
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
  json: GooglePrivacyDlpV2CreateInspectTemplateRequestSchema,
  response: GooglePrivacyDlpV2InspectTemplateSchema,
})

export const getV2ParentJobTriggersHandler = defineHandler({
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
    locationId: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    type: z.enum(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']).exactOptional(),
  }),
  response: GooglePrivacyDlpV2ListJobTriggersResponseSchema,
})

export const postV2ParentJobTriggersHandler = defineHandler({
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
  json: GooglePrivacyDlpV2CreateJobTriggerRequestSchema,
  response: GooglePrivacyDlpV2JobTriggerSchema,
})

export const getV2ParentStoredInfoTypesHandler = defineHandler({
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
    locationId: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema,
})

export const postV2ParentStoredInfoTypesHandler = defineHandler({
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
  json: GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema,
  response: GooglePrivacyDlpV2StoredInfoTypeSchema,
})
