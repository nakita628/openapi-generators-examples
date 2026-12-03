import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GooglePrivacyDlpV2TransformationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyTemplate: v.pipe(
          v.string(),
          v.description(
            'De-identify template. If this template is specified, it will serve as the default de-identify template. This template cannot contain `record_transformations` since it can be used for unstructured content such as free-form text files. If this template is not set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify unstructured content.',
          ),
        ),
        imageRedactTemplate: v.pipe(
          v.string(),
          v.description(
            'Image redact template. If this template is specified, it will serve as the de-identify template for images. If this template is not set, all findings in the image will be redacted with a black box.',
          ),
        ),
        structuredDeidentifyTemplate: v.pipe(
          v.string(),
          v.description(
            'Structured de-identify template. If this template is specified, it will serve as the de-identify template for structured content such as delimited files and tables. If this template is not set but the `deidentify_template` is set, then `deidentify_template` will also apply to the structured content. If neither template is set, a default `ReplaceWithInfoTypeConfig` will be used to de-identify structured content.',
          ),
        ),
      }),
    ),
    v.description(
      'User specified templates and configs for how to deidentify structured, unstructures, and image files. User must provide either a unstructured deidentify template or at least one redact image config.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationConfig' }),
)

export type GooglePrivacyDlpV2TransformationConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationConfigSchema
>

export const GooglePrivacyDlpV2BigQueryTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datasetId: v.pipe(v.string(), v.description('Dataset ID of the table.')),
        projectId: v.pipe(
          v.string(),
          v.description(
            'The Google Cloud Platform project ID of the project containing the table. If omitted, project ID is inferred from the API call.',
          ),
        ),
        tableId: v.pipe(v.string(), v.description('Name of the table.')),
      }),
    ),
    v.description(
      'Message defining the location of a BigQuery table. A table is uniquely identified by its project_id, dataset_id, and table_name. Within a query a table is often referenced with a string in the format of: `:.` or `..`.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2BigQueryTable' }),
)

export type GooglePrivacyDlpV2BigQueryTable = v.InferOutput<
  typeof GooglePrivacyDlpV2BigQueryTableSchema
>

export const GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        table: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description(
            'The BigQuery table in which to store the output. This may be an existing table or in a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_transformation_details_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details.',
          ),
        ),
      }),
    ),
    v.description('Config for storing transformation details.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationDetailsStorageConfig' }),
)

export type GooglePrivacyDlpV2TransformationDetailsStorageConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema
>

export const GooglePrivacyDlpV2DeidentifySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudStorageOutput: v.pipe(
          v.string(),
          v.description(
            'Required. User settable Cloud Storage bucket and folders to store de-identified files. This field must be set for cloud storage deidentification. The output Cloud Storage bucket must be different from the input bucket. De-identified files will overwrite files in the output path. Form of: gs://bucket/folder/ or gs://bucket',
          ),
        ),
        fileTypesToTransform: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            "List of user-specified file type groups to transform. If specified, only the files with these filetypes will be transformed. If empty, all supported files will be transformed. Supported types may be automatically added over time. If a file type is set in this field that isn't supported by the Deidentify action then the job will fail and will not be successfully created/started. Currently the only filetypes supported are: IMAGES, TEXT_FILES, CSV, TSV.",
          ),
        ),
        transformationConfig: v.pipe(
          GooglePrivacyDlpV2TransformationConfigSchema,
          v.description(
            'User specified deidentify templates and configs for structured, unstructured, and image files.',
          ),
        ),
        transformationDetailsStorageConfig: v.pipe(
          GooglePrivacyDlpV2TransformationDetailsStorageConfigSchema,
          v.description(
            'Config for storing transformation details. This is separate from the de-identified content, and contains metadata about the successful transformations and/or failures that occurred while de-identifying. This needs to be set in order for users to access information about the status of each transformation (see TransformationDetails message for more information about what is noted).',
          ),
        ),
      }),
    ),
    v.description(
      'Create a de-identified copy of the requested table or files. A TransformationDetail will be created for each transformation. If any rows in BigQuery are skipped during de-identification (transformation errors or row size exceeds BigQuery insert API limits) they are placed in the failure output table. If the original row exceeds the BigQuery insert API limit it will be truncated when written to the failure output table. The failure output table can be set in the action.deidentify.output.big_query_output.deidentified_failure_output_table field, if no table is set, a table will be automatically created in the same project and dataset as the original table. Compatible with: Inspect',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Deidentify' }),
)

export type GooglePrivacyDlpV2Deidentify = v.InferOutput<typeof GooglePrivacyDlpV2DeidentifySchema>

export const GooglePrivacyDlpV2JobNotificationEmailsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2JobNotificationEmails' }),
)

export type GooglePrivacyDlpV2JobNotificationEmails = v.InferOutput<
  typeof GooglePrivacyDlpV2JobNotificationEmailsSchema
>

export const GooglePrivacyDlpV2PublishToPubSubSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        topic: v.pipe(
          v.string(),
          v.description(
            'Cloud Pub/Sub topic to send notifications to. The topic must have given publishing access rights to the DLP API service account executing the long running DlpJob sending the notifications. Format is projects/{project}/topics/{topic}.',
          ),
        ),
      }),
    ),
    v.description(
      "Publish a message into a given Pub/Sub topic when DlpJob has completed. The message contains a single field, `DlpJobName`, which is equal to the finished job's [`DlpJob.name`](https://cloud.google.com/dlp/docs/reference/rest/v2/projects.dlpJobs#DlpJob). Compatible with: Inspect, Risk",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PublishToPubSub' }),
)

export type GooglePrivacyDlpV2PublishToPubSub = v.InferOutput<
  typeof GooglePrivacyDlpV2PublishToPubSubSchema
>

export const GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Publish findings of a DlpJob to Data Catalog. In Data Catalog, tag templates are applied to the resource that Cloud DLP scanned. Data Catalog tag templates are stored in the same project and region where the BigQuery table exists. For Cloud DLP to create and apply the tag template, the Cloud DLP service agent must have the `roles/datacatalog.tagTemplateOwner` permission on the project. The tag template contains fields summarizing the results of the DlpJob. Any field values previously written by another DlpJob are deleted. InfoType naming patterns are strictly enforced when using this feature. Findings are persisted in Data Catalog storage and are governed by service-specific policies for Data Catalog. For more information, see [Service Specific Terms](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. This action is allowed only if all resources being scanned are BigQuery tables. Compatible with: Inspect',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PublishFindingsToCloudDataCatalog' }),
)

export type GooglePrivacyDlpV2PublishFindingsToCloudDataCatalog = v.InferOutput<
  typeof GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema
>

export const GooglePrivacyDlpV2PublishSummaryToCsccSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Publish the result summary of a DlpJob to [Security Command Center](https://cloud.google.com/security-command-center). This action is available for only projects that belong to an organization. This action publishes the count of finding instances and their infoTypes. The summary of findings are persisted in Security Command Center and are governed by [service-specific policies for Security Command Center](https://cloud.google.com/terms/service-terms). Only a single instance of this action can be specified. Compatible with: Inspect',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PublishSummaryToCscc' }),
)

export type GooglePrivacyDlpV2PublishSummaryToCscc = v.InferOutput<
  typeof GooglePrivacyDlpV2PublishSummaryToCsccSchema
>

export const GooglePrivacyDlpV2PublishToStackdriverSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      "Enable Stackdriver metric dlp.googleapis.com/finding_count. This will publish a metric to stack driver on each infotype requested and how many findings were found for it. CustomDetectors will be bucketed as 'Custom' under the Stackdriver label 'info_type'.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PublishToStackdriver' }),
)

export type GooglePrivacyDlpV2PublishToStackdriver = v.InferOutput<
  typeof GooglePrivacyDlpV2PublishToStackdriverSchema
>

export const GooglePrivacyDlpV2OutputStorageConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputSchema: v.pipe(
          v.picklist([
            'OUTPUT_SCHEMA_UNSPECIFIED',
            'BASIC_COLUMNS',
            'GCS_COLUMNS',
            'DATASTORE_COLUMNS',
            'BIG_QUERY_COLUMNS',
            'ALL_COLUMNS',
          ]),
          v.description(
            'Schema used for writing the findings for Inspect jobs. This field is only used for Inspect and must be unspecified for Risk jobs. Columns are derived from the `Finding` object. If appending to an existing table, any columns from the predefined schema that are missing will be added. No columns in the existing table will be deleted. If unspecified, then all available columns will be used for a new table or an (existing) table with no schema, and no changes will be made to an existing table that has a schema. Only for use with external storage.',
          ),
        ),
        table: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description(
            'Store findings in an existing table or a new table in an existing dataset. If table_id is not set a new one will be generated for you with the following format: dlp_googleapis_yyyy_mm_dd_[dlp_job_id]. Pacific time zone will be used for generating the date details. For Inspect, each column in an existing output table must have the same name, type, and mode of a field in the `Finding` object. For Risk, an existing output table should be the output of a previous Risk analysis job run on the same source table, with the same privacy metric and quasi-identifiers. Risk jobs that analyze the same table but compute a different privacy metric, or use different sets of quasi-identifiers, cannot store their results in the same table.',
          ),
        ),
      }),
    ),
    v.description('Cloud repository for storing output.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2OutputStorageConfig' }),
)

export type GooglePrivacyDlpV2OutputStorageConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2OutputStorageConfigSchema
>

export const GooglePrivacyDlpV2SaveFindingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        outputConfig: v.pipe(
          GooglePrivacyDlpV2OutputStorageConfigSchema,
          v.description('Location to store findings outside of DLP.'),
        ),
      }),
    ),
    v.description(
      'If set, the detailed findings will be persisted to the specified OutputStorageConfig. Only a single instance of this action can be specified. Compatible with: Inspect, Risk',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2SaveFindings' }),
)

export type GooglePrivacyDlpV2SaveFindings = v.InferOutput<
  typeof GooglePrivacyDlpV2SaveFindingsSchema
>

export const GooglePrivacyDlpV2ActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentify: v.pipe(
          GooglePrivacyDlpV2DeidentifySchema,
          v.description('Create a de-identified copy of the input data.'),
        ),
        jobNotificationEmails: v.pipe(
          GooglePrivacyDlpV2JobNotificationEmailsSchema,
          v.description(
            'Sends an email when the job completes. The email goes to IAM project owners and technical [Essential Contacts](https://cloud.google.com/resource-manager/docs/managing-notification-contacts).',
          ),
        ),
        pubSub: v.pipe(
          GooglePrivacyDlpV2PublishToPubSubSchema,
          v.description('Publish a notification to a Pub/Sub topic.'),
        ),
        publishFindingsToCloudDataCatalog: v.pipe(
          GooglePrivacyDlpV2PublishFindingsToCloudDataCatalogSchema,
          v.description('Publish findings to Cloud Datahub.'),
        ),
        publishSummaryToCscc: v.pipe(
          GooglePrivacyDlpV2PublishSummaryToCsccSchema,
          v.description('Publish summary to Cloud Security Command Center (Alpha).'),
        ),
        publishToStackdriver: v.pipe(
          GooglePrivacyDlpV2PublishToStackdriverSchema,
          v.description('Enable Stackdriver metric dlp.googleapis.com/finding_count.'),
        ),
        saveFindings: v.pipe(
          GooglePrivacyDlpV2SaveFindingsSchema,
          v.description('Save resulting findings in a provided location.'),
        ),
      }),
    ),
    v.description(
      'A task to execute on the completion of a job. See https://cloud.google.com/dlp/docs/concepts-actions to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Action' }),
)

export type GooglePrivacyDlpV2Action = v.InferOutput<typeof GooglePrivacyDlpV2ActionSchema>

export const GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transformationCount: v.pipe(
          v.string(),
          v.description('Number of successfully applied transformations.'),
        ),
        transformationErrorCount: v.pipe(
          v.string(),
          v.description('Number of errors encountered while trying to apply transformations.'),
        ),
        transformedBytes: v.pipe(
          v.string(),
          v.description('Total size in bytes that were transformed in some way.'),
        ),
      }),
    ),
    v.description('Summary of what was modified during a transformation.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeidentifyDataSourceStats' }),
)

export type GooglePrivacyDlpV2DeidentifyDataSourceStats = v.InferOutput<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema
>

export const GooglePrivacyDlpV2AllInfoTypesSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Apply transformation to all findings.')),
  v.metadata({ ref: 'GooglePrivacyDlpV2AllInfoTypes' }),
)

export type GooglePrivacyDlpV2AllInfoTypes = v.InferOutput<
  typeof GooglePrivacyDlpV2AllInfoTypesSchema
>

export const GooglePrivacyDlpV2AllTextSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Apply to all text.')),
  v.metadata({ ref: 'GooglePrivacyDlpV2AllText' }),
)

export type GooglePrivacyDlpV2AllText = v.InferOutput<typeof GooglePrivacyDlpV2AllTextSchema>

export const GooglePrivacyDlpV2ColorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blue: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of blue in the color as a value in the interval [0, 1].'),
        ),
        green: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of green in the color as a value in the interval [0, 1].'),
        ),
        red: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The amount of red in the color as a value in the interval [0, 1].'),
        ),
      }),
    ),
    v.description('Represents a color in the RGB color space.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Color' }),
)

export type GooglePrivacyDlpV2Color = v.InferOutput<typeof GooglePrivacyDlpV2ColorSchema>

export const GooglePrivacyDlpV2InfoTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the information type. Either a name of your choosing when creating a CustomInfoType, or one of the names listed at https://cloud.google.com/dlp/docs/infotypes-reference when specifying a built-in type. When sending Cloud DLP results to Data Catalog, infoType names should conform to the pattern `[A-Za-z0-9$_-]{1,64}`.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Optional version name for this InfoType.')),
      }),
    ),
    v.description('Type of information detected by the API.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoType' }),
)

export type GooglePrivacyDlpV2InfoType = v.InferOutput<typeof GooglePrivacyDlpV2InfoTypeSchema>

export const GooglePrivacyDlpV2SelectedInfoTypesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        infoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeSchema),
          v.description(
            'Required. InfoTypes to apply the transformation to. Required. Provided InfoType must be unique within the ImageTransformations message.',
          ),
        ),
      }),
    ),
    v.description('Apply transformation to the selected info_types.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2SelectedInfoTypes' }),
)

export type GooglePrivacyDlpV2SelectedInfoTypes = v.InferOutput<
  typeof GooglePrivacyDlpV2SelectedInfoTypesSchema
>

export const GooglePrivacyDlpV2ImageTransformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allInfoTypes: v.pipe(
          GooglePrivacyDlpV2AllInfoTypesSchema,
          v.description(
            "Apply transformation to all findings not specified in other ImageTransformation's selected_info_types. Only one instance is allowed within the ImageTransformations message.",
          ),
        ),
        allText: v.pipe(
          GooglePrivacyDlpV2AllTextSchema,
          v.description(
            "Apply transformation to all text that doesn't match an infoType. Only one instance is allowed within the ImageTransformations message.",
          ),
        ),
        redactionColor: v.pipe(
          GooglePrivacyDlpV2ColorSchema,
          v.description(
            'The color to use when redacting content from an image. If not specified, the default is black.',
          ),
        ),
        selectedInfoTypes: v.pipe(
          GooglePrivacyDlpV2SelectedInfoTypesSchema,
          v.description('Apply transformation to the selected info_types.'),
        ),
      }),
    ),
    v.description('Configuration for determining how redaction of images should occur.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ImageTransformation' }),
)

export type GooglePrivacyDlpV2ImageTransformation = v.InferOutput<
  typeof GooglePrivacyDlpV2ImageTransformationSchema
>

export const GooglePrivacyDlpV2ImageTransformationsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ transforms: v.array(GooglePrivacyDlpV2ImageTransformationSchema) })),
    v.description('A type of transformation that is applied over images.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ImageTransformations' }),
)

export type GooglePrivacyDlpV2ImageTransformations = v.InferOutput<
  typeof GooglePrivacyDlpV2ImageTransformationsSchema
>

export const GoogleTypeDateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
          ),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
    ),
  ),
  v.metadata({ ref: 'GoogleTypeDate' }),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleTypeTimeOfDaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
          ),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Minutes of hour of day. Must be from 0 to 59.'),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
    ),
  ),
  v.metadata({ ref: 'GoogleTypeTimeOfDay' }),
)

export type GoogleTypeTimeOfDay = v.InferOutput<typeof GoogleTypeTimeOfDaySchema>

export const GooglePrivacyDlpV2ValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        booleanValue: v.pipe(v.boolean(), v.description('boolean')),
        dateValue: v.pipe(GoogleTypeDateSchema, v.description('date')),
        dayOfWeekValue: v.pipe(
          v.picklist([
            'DAY_OF_WEEK_UNSPECIFIED',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ]),
          v.description('day of week'),
        ),
        floatValue: v.pipe(v.number(), v.description('float')),
        integerValue: v.pipe(v.string(), v.description('integer')),
        stringValue: v.pipe(v.string(), v.description('string')),
        timeValue: v.pipe(GoogleTypeTimeOfDaySchema, v.description('time of day')),
        timestampValue: v.pipe(v.string(), v.description('timestamp')),
      }),
    ),
    v.description(
      "Set of primitive values supported by the system. Note that for the purposes of inspection or transformation, the number of bytes considered to comprise a 'Value' is based on its representation as a UTF-8 encoded string. For example, if 'integer_value' is set to 123456789, the number of bytes would be counted as 9, even though an int64 only holds up to 8 bytes of data.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Value' }),
)

export type GooglePrivacyDlpV2Value = v.InferOutput<typeof GooglePrivacyDlpV2ValueSchema>

export const GooglePrivacyDlpV2BucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        max: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description('Upper bound of the range, exclusive; type must match min.'),
        ),
        min: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description(
            'Lower bound of the range, inclusive. Type should be the same as max if used.',
          ),
        ),
        replacementValue: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description('Required. Replacement value for this bucket.'),
        ),
      }),
    ),
    v.description('Bucket is represented as a range, along with replacement values.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Bucket' }),
)

export type GooglePrivacyDlpV2Bucket = v.InferOutput<typeof GooglePrivacyDlpV2BucketSchema>

export const GooglePrivacyDlpV2BucketingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buckets: v.pipe(
          v.array(GooglePrivacyDlpV2BucketSchema),
          v.description('Set of buckets. Ranges must be non-overlapping.'),
        ),
      }),
    ),
    v.description(
      'Generalization function that buckets values based on ranges. The ranges and replacement values are dynamically provided by the user for custom behavior, such as 1-30 -> LOW 31-65 -> MEDIUM 66-100 -> HIGH This can be used on data of type: number, long, string, timestamp. If the bound `Value` type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2BucketingConfig' }),
)

export type GooglePrivacyDlpV2BucketingConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2BucketingConfigSchema
>

export const GooglePrivacyDlpV2CharsToIgnoreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        charactersToSkip: v.pipe(
          v.string(),
          v.description('Characters to not transform when masking.'),
        ),
        commonCharactersToIgnore: v.pipe(
          v.picklist([
            'COMMON_CHARS_TO_IGNORE_UNSPECIFIED',
            'NUMERIC',
            'ALPHA_UPPER_CASE',
            'ALPHA_LOWER_CASE',
            'PUNCTUATION',
            'WHITESPACE',
          ]),
          v.description(
            'Common characters to not transform when masking. Useful to avoid removing punctuation.',
          ),
        ),
      }),
    ),
    v.description(
      'Characters to skip when doing deidentification of a value. These will be left alone and skipped.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CharsToIgnore' }),
)

export type GooglePrivacyDlpV2CharsToIgnore = v.InferOutput<
  typeof GooglePrivacyDlpV2CharsToIgnoreSchema
>

export const GooglePrivacyDlpV2CharacterMaskConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        charactersToIgnore: v.pipe(
          v.array(GooglePrivacyDlpV2CharsToIgnoreSchema),
          v.description(
            'When masking a string, items in this list will be skipped when replacing characters. For example, if the input string is `555-555-5555` and you instruct Cloud DLP to skip `-` and mask 5 characters with `*`, Cloud DLP returns `***-**5-5555`.',
          ),
        ),
        maskingCharacter: v.pipe(
          v.string(),
          v.description(
            'Character to use to mask the sensitive values—for example, `*` for an alphabetic string such as a name, or `0` for a numeric string such as ZIP code or credit card number. This string must have a length of 1. If not supplied, this value defaults to `*` for strings, and `0` for digits.',
          ),
        ),
        numberToMask: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of characters to mask. If not set, all matching chars will be masked. Skipped characters do not count towards this tally. If `number_to_mask` is negative, this denotes inverse masking. Cloud DLP masks all but a number of characters. For example, suppose you have the following values: - `masking_character` is `*` - `number_to_mask` is `-4` - `reverse_order` is `false` - `CharsToIgnore` includes `-` - Input string is `1234-5678-9012-3456` The resulting de-identified string is `****-****-****-3456`. Cloud DLP masks all but the last four characters. If `reverse_order` is `true`, all but the first four characters are masked as `1234-****-****-****`.',
          ),
        ),
        reverseOrder: v.pipe(
          v.boolean(),
          v.description(
            'Mask characters in reverse order. For example, if `masking_character` is `0`, `number_to_mask` is `14`, and `reverse_order` is `false`, then the input string `1234-5678-9012-3456` is masked as `00000000000000-3456`. If `masking_character` is `*`, `number_to_mask` is `3`, and `reverse_order` is `true`, then the string `12345` is masked as `12***`.',
          ),
        ),
      }),
    ),
    v.description(
      "Partially mask a string by replacing a given number of characters with a fixed character. Masking can start from the beginning or end of the string. This can be used on data of any type (numbers, longs, and so on) and when de-identifying structured data we'll attempt to preserve the original data's type. (This allows you to take a long like 123 and modify it to a string like **3.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CharacterMaskConfig' }),
)

export type GooglePrivacyDlpV2CharacterMaskConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2CharacterMaskConfigSchema
>

export const GooglePrivacyDlpV2FieldIdSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ name: v.pipe(v.string(), v.description('Name describing the field.')) })),
    v.description('General identifier of a data field in a storage service.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2FieldId' }),
)

export type GooglePrivacyDlpV2FieldId = v.InferOutput<typeof GooglePrivacyDlpV2FieldIdSchema>

export const GooglePrivacyDlpV2KmsWrappedCryptoKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cryptoKeyName: v.pipe(
          v.string(),
          v.description('Required. The resource name of the KMS CryptoKey to use for unwrapping.'),
        ),
        wrappedKey: v.pipe(v.string(), v.description('Required. The wrapped data crypto key.')),
      }),
    ),
    v.description(
      'Include to use an existing data crypto key wrapped by KMS. The wrapped key must be a 128-, 192-, or 256-bit key. Authorization requires the following IAM permissions when sending a request to perform a crypto transformation using a KMS-wrapped crypto key: dlp.kms.encrypt For more information, see [Creating a wrapped key] (https://cloud.google.com/dlp/docs/create-wrapped-key). Note: When you use Cloud KMS for cryptographic operations, [charges apply](https://cloud.google.com/kms/pricing).',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KmsWrappedCryptoKey' }),
)

export type GooglePrivacyDlpV2KmsWrappedCryptoKey = v.InferOutput<
  typeof GooglePrivacyDlpV2KmsWrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2TransientCryptoKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Required. Name of the key. This is an arbitrary string used to differentiate different keys. A unique key is generated per name: two separate `TransientCryptoKey` protos share the same generated key if their names are the same. When the data crypto key is generated, this name is not used in any way (repeating the api call will result in a different key being generated).',
          ),
        ),
      }),
    ),
    v.description(
      'Use this to have a random data crypto key generated. It will be discarded after the request finishes.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransientCryptoKey' }),
)

export type GooglePrivacyDlpV2TransientCryptoKey = v.InferOutput<
  typeof GooglePrivacyDlpV2TransientCryptoKeySchema
>

export const GooglePrivacyDlpV2UnwrappedCryptoKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ key: v.pipe(v.string(), v.description('Required. A 128/192/256 bit key.')) }),
    ),
    v.description(
      'Using raw keys is prone to security risks due to accidentally leaking the key. Choose another type of key if possible.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2UnwrappedCryptoKey' }),
)

export type GooglePrivacyDlpV2UnwrappedCryptoKey = v.InferOutput<
  typeof GooglePrivacyDlpV2UnwrappedCryptoKeySchema
>

export const GooglePrivacyDlpV2CryptoKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kmsWrapped: v.pipe(
          GooglePrivacyDlpV2KmsWrappedCryptoKeySchema,
          v.description('Key wrapped using Cloud KMS'),
        ),
        transient: v.pipe(
          GooglePrivacyDlpV2TransientCryptoKeySchema,
          v.description('Transient crypto key'),
        ),
        unwrapped: v.pipe(
          GooglePrivacyDlpV2UnwrappedCryptoKeySchema,
          v.description('Unwrapped crypto key'),
        ),
      }),
    ),
    v.description(
      'This is a data encryption key (DEK) (as opposed to a key encryption key (KEK) stored by Cloud Key Management Service (Cloud KMS). When using Cloud KMS to wrap or unwrap a DEK, be sure to set an appropriate IAM policy on the KEK to ensure an attacker cannot unwrap the DEK.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CryptoKey' }),
)

export type GooglePrivacyDlpV2CryptoKey = v.InferOutput<typeof GooglePrivacyDlpV2CryptoKeySchema>

export const GooglePrivacyDlpV2CryptoDeterministicConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            'A context may be used for higher security and maintaining referential integrity such that the same identifier in two different contexts will be given a distinct surrogate. The context is appended to plaintext value being encrypted. On decryption the provided context is validated against the value used during encryption. If a context was provided during encryption, same context must be provided during decryption as well. If the context is not set, plaintext would be used as is for encryption. If the context is set but: 1. there is no record present when transforming a given value or 2. the field is not present when transforming a given value, plaintext would be used as is for encryption. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s.',
          ),
        ),
        cryptoKey: v.pipe(
          GooglePrivacyDlpV2CryptoKeySchema,
          v.description(
            'The key used by the encryption function. For deterministic encryption using AES-SIV, the provided key is internally expanded to 64 bytes prior to use.',
          ),
        ),
        surrogateInfoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            "The custom info type to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom info type followed by the number of characters comprising the surrogate. The following scheme defines the format: {info type name}({surrogate character count}):{surrogate} For example, if the name of custom info type is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom info type 'Surrogate'. This facilitates reversal of the surrogate when it occurs in free text. Note: For record transformations where the entire cell in a table is being transformed, surrogates are not mandatory. Surrogates are used to denote the location of the token and are necessary for re-identification in free form text. In order for inspection to work properly, the name of this info type must not occur naturally anywhere in your data; otherwise, inspection may either - reverse a surrogate that does not correspond to an actual identifier - be unable to parse the surrogate and result in an error Therefore, choose your custom info type name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE.",
          ),
        ),
      }),
    ),
    v.description(
      'Pseudonymization method that generates deterministic encryption for the given input. Outputs a base64 encoded representation of the encrypted output. Uses AES-SIV based on the RFC https://tools.ietf.org/html/rfc5297.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CryptoDeterministicConfig' }),
)

export type GooglePrivacyDlpV2CryptoDeterministicConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2CryptoDeterministicConfigSchema
>

export const GooglePrivacyDlpV2CryptoHashConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cryptoKey: v.pipe(
          GooglePrivacyDlpV2CryptoKeySchema,
          v.description('The key used by the hash function.'),
        ),
      }),
    ),
    v.description(
      'Pseudonymization method that generates surrogates via cryptographic hashing. Uses SHA-256. The key size must be either 32 or 64 bytes. Outputs a base64 encoded representation of the hashed output (for example, L7k0BHmF1ha5U3NfGykjro4xWi1MPVQPjhMAZbSV9mM=). Currently, only string and integer values can be hashed. See https://cloud.google.com/dlp/docs/pseudonymization to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CryptoHashConfig' }),
)

export type GooglePrivacyDlpV2CryptoHashConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2CryptoHashConfigSchema
>

export const GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonAlphabet: v.pipe(
          v.picklist([
            'FFX_COMMON_NATIVE_ALPHABET_UNSPECIFIED',
            'NUMERIC',
            'HEXADECIMAL',
            'UPPER_CASE_ALPHA_NUMERIC',
            'ALPHA_NUMERIC',
          ]),
          v.description('Common alphabets.'),
        ),
        context: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            "The 'tweak', a context may be used for higher security since the same identifier in two different contexts won't be given the same surrogate. If the context is not set, a default tweak will be used. If the context is set but: 1. there is no record present when transforming a given value or 1. the field is not present when transforming a given value, a default tweak will be used. Note that case (1) is expected when an `InfoTypeTransformation` is applied to both structured and unstructured `ContentItem`s. Currently, the referenced field may be of value type integer or string. The tweak is constructed as a sequence of bytes in big endian byte order such that: - a 64 bit integer is encoded followed by a single byte of value 1 - a string is encoded in UTF-8 format followed by a single byte of value 2",
          ),
        ),
        cryptoKey: v.pipe(
          GooglePrivacyDlpV2CryptoKeySchema,
          v.description('Required. The key used by the encryption algorithm.'),
        ),
        customAlphabet: v.pipe(
          v.string(),
          v.description(
            'This is supported by mapping these to the alphanumeric characters that the FFX mode natively supports. This happens before/after encryption/decryption. Each character listed must appear only once. Number of characters must be in the range [2, 95]. This must be encoded as ASCII. The order of characters does not matter. The full list of allowed characters is: 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ~`!@#$%^&*()_-+={[}]|\\:;"\'<,>.?/',
          ),
        ),
        radix: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The native way to select the alphabet. Must be in the range [2, 95].'),
        ),
        surrogateInfoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            "The custom infoType to annotate the surrogate with. This annotation will be applied to the surrogate by prefixing it with the name of the custom infoType followed by the number of characters comprising the surrogate. The following scheme defines the format: info_type_name(surrogate_character_count):surrogate For example, if the name of custom infoType is 'MY_TOKEN_INFO_TYPE' and the surrogate is 'abc', the full replacement value will be: 'MY_TOKEN_INFO_TYPE(3):abc' This annotation identifies the surrogate when inspecting content using the custom infoType [`SurrogateType`](https://cloud.google.com/dlp/docs/reference/rest/v2/InspectConfig#surrogatetype). This facilitates reversal of the surrogate when it occurs in free text. In order for inspection to work properly, the name of this infoType must not occur naturally anywhere in your data; otherwise, inspection may find a surrogate that does not correspond to an actual identifier. Therefore, choose your custom infoType name carefully after considering what your data looks like. One way to select a name that has a high chance of yielding reliable detection is to include one or more unicode characters that are highly improbable to exist in your data. For example, assuming your data is entered from a regular ASCII keyboard, the symbol with the hex code point 29DD might be used like so: ⧝MY_TOKEN_TYPE",
          ),
        ),
      }),
    ),
    v.description(
      'Replaces an identifier with a surrogate using Format Preserving Encryption (FPE) with the FFX mode of operation; however when used in the `ReidentifyContent` API method, it serves the opposite function by reversing the surrogate back into the original identifier. The identifier must be encoded as ASCII. For a given crypto key and context, the same identifier will be replaced with the same surrogate. Identifiers must be at least two characters long. In the case that the identifier is the empty string, it will be skipped. See https://cloud.google.com/dlp/docs/pseudonymization to learn more. Note: We recommend using CryptoDeterministicConfig for all use cases which do not require preserving the input alphabet space and size, plus warrant referential integrity.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CryptoReplaceFfxFpeConfig' }),
)

export type GooglePrivacyDlpV2CryptoReplaceFfxFpeConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema
>

export const GooglePrivacyDlpV2DateShiftConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        context: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            'Points to the field that contains the context, for example, an entity id. If set, must also set cryptoKey. If set, shift will be consistent for the given context.',
          ),
        ),
        cryptoKey: v.pipe(
          GooglePrivacyDlpV2CryptoKeySchema,
          v.description(
            'Causes the shift to be computed based on this key and the context. This results in the same shift for the same context and crypto_key. If set, must also set context. Can only be applied to table items.',
          ),
        ),
        lowerBoundDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Required. For example, -5 means shift date to at most 5 days back in the past.',
          ),
        ),
        upperBoundDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Required. Range of shift in days. Actual shift will be selected at random within this range (inclusive ends). Negative means shift to earlier in time. Must not be more than 365250 days (1000 years) each direction. For example, 3 means shift date to at most 3 days into the future.',
          ),
        ),
      }),
    ),
    v.description(
      'Shifts dates by random number of days, with option to be consistent for the same context. See https://cloud.google.com/dlp/docs/concepts-date-shifting to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DateShiftConfig' }),
)

export type GooglePrivacyDlpV2DateShiftConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2DateShiftConfigSchema
>

export const GooglePrivacyDlpV2FixedSizeBucketingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketSize: v.pipe(
          v.number(),
          v.description(
            'Required. Size of each bucket (except for minimum and maximum buckets). So if `lower_bound` = 10, `upper_bound` = 89, and `bucket_size` = 10, then the following buckets would be used: -10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70, 70-80, 80-89, 89+. Precision up to 2 decimals works.',
          ),
        ),
        lowerBound: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description(
            'Required. Lower bound value of buckets. All values less than `lower_bound` are grouped together into a single bucket; for example if `lower_bound` = 10, then all values less than 10 are replaced with the value "-10".',
          ),
        ),
        upperBound: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description(
            'Required. Upper bound value of buckets. All values greater than upper_bound are grouped together into a single bucket; for example if `upper_bound` = 89, then all values greater than 89 are replaced with the value "89+".',
          ),
        ),
      }),
    ),
    v.description(
      'Buckets values based on fixed size ranges. The Bucketing transformation can provide all of this functionality, but requires more configuration. This message is provided as a convenience to the user for simple bucketing strategies. The transformed value will be a hyphenated string of {lower_bound}-{upper_bound}. For example, if lower_bound = 10 and upper_bound = 20, all values that are within this bucket will be replaced with "10-20". This can be used on data of type: double, long. If the bound Value type differs from the type of data being transformed, we will first attempt converting the type of the data to be transformed to match the type of the bound before comparing. See https://cloud.google.com/dlp/docs/concepts-bucketing to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2FixedSizeBucketingConfig' }),
)

export type GooglePrivacyDlpV2FixedSizeBucketingConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2FixedSizeBucketingConfigSchema
>

export const GooglePrivacyDlpV2RedactConfigSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      "Redact a given value. For example, if used with an `InfoTypeTransformation` transforming PHONE_NUMBER, and input 'My phone number is 206-555-0123', the output would be 'My phone number is '.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RedactConfig' }),
)

export type GooglePrivacyDlpV2RedactConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2RedactConfigSchema
>

export const GooglePrivacyDlpV2ReplaceValueConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        newValue: v.pipe(GooglePrivacyDlpV2ValueSchema, v.description('Value to replace it with.')),
      }),
    ),
    v.description('Replace each input value with a given `Value`.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ReplaceValueConfig' }),
)

export type GooglePrivacyDlpV2ReplaceValueConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2ReplaceValueConfigSchema
>

export const GooglePrivacyDlpV2WordListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        words: v.pipe(
          v.array(v.string()),
          v.description(
            'Words or phrases defining the dictionary. The dictionary must contain at least one phrase and every phrase must contain at least 2 characters that are letters or digits. [required]',
          ),
        ),
      }),
    ),
    v.description('Message defining a list of words or phrases to search for in the data.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2WordList' }),
)

export type GooglePrivacyDlpV2WordList = v.InferOutput<typeof GooglePrivacyDlpV2WordListSchema>

export const GooglePrivacyDlpV2ReplaceDictionaryConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        wordList: v.pipe(
          GooglePrivacyDlpV2WordListSchema,
          v.description(
            'A list of words to select from for random replacement. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries.',
          ),
        ),
      }),
    ),
    v.description('Replace each input value with a value randomly selected from the dictionary.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ReplaceDictionaryConfig' }),
)

export type GooglePrivacyDlpV2ReplaceDictionaryConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2ReplaceDictionaryConfigSchema
>

export const GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Replace each matching finding with the name of the info_type.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ReplaceWithInfoTypeConfig' }),
)

export type GooglePrivacyDlpV2ReplaceWithInfoTypeConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2TimePartConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        partToExtract: v.pipe(
          v.picklist([
            'TIME_PART_UNSPECIFIED',
            'YEAR',
            'MONTH',
            'DAY_OF_MONTH',
            'DAY_OF_WEEK',
            'WEEK_OF_YEAR',
            'HOUR_OF_DAY',
          ]),
          v.description('The part of the time to keep.'),
        ),
      }),
    ),
    v.description(
      'For use with `Date`, `Timestamp`, and `TimeOfDay`, extract or preserve a portion of the value.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TimePartConfig' }),
)

export type GooglePrivacyDlpV2TimePartConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2TimePartConfigSchema
>

export const GooglePrivacyDlpV2PrimitiveTransformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketingConfig: v.pipe(
          GooglePrivacyDlpV2BucketingConfigSchema,
          v.description('Bucketing'),
        ),
        characterMaskConfig: v.pipe(
          GooglePrivacyDlpV2CharacterMaskConfigSchema,
          v.description('Mask'),
        ),
        cryptoDeterministicConfig: v.pipe(
          GooglePrivacyDlpV2CryptoDeterministicConfigSchema,
          v.description('Deterministic Crypto'),
        ),
        cryptoHashConfig: v.pipe(GooglePrivacyDlpV2CryptoHashConfigSchema, v.description('Crypto')),
        cryptoReplaceFfxFpeConfig: v.pipe(
          GooglePrivacyDlpV2CryptoReplaceFfxFpeConfigSchema,
          v.description('Ffx-Fpe'),
        ),
        dateShiftConfig: v.pipe(
          GooglePrivacyDlpV2DateShiftConfigSchema,
          v.description('Date Shift'),
        ),
        fixedSizeBucketingConfig: v.pipe(
          GooglePrivacyDlpV2FixedSizeBucketingConfigSchema,
          v.description('Fixed size bucketing'),
        ),
        redactConfig: v.pipe(GooglePrivacyDlpV2RedactConfigSchema, v.description('Redact')),
        replaceConfig: v.pipe(
          GooglePrivacyDlpV2ReplaceValueConfigSchema,
          v.description('Replace with a specified value.'),
        ),
        replaceDictionaryConfig: v.pipe(
          GooglePrivacyDlpV2ReplaceDictionaryConfigSchema,
          v.description(
            'Replace with a value randomly drawn (with replacement) from a dictionary.',
          ),
        ),
        replaceWithInfoTypeConfig: v.pipe(
          GooglePrivacyDlpV2ReplaceWithInfoTypeConfigSchema,
          v.description('Replace with infotype'),
        ),
        timePartConfig: v.pipe(
          GooglePrivacyDlpV2TimePartConfigSchema,
          v.description('Time extraction'),
        ),
      }),
    ),
    v.description('A rule for transforming a value.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PrimitiveTransformation' }),
)

export type GooglePrivacyDlpV2PrimitiveTransformation = v.InferOutput<
  typeof GooglePrivacyDlpV2PrimitiveTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        infoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeSchema),
          v.description(
            'InfoTypes to apply the transformation to. An empty list will cause this transformation to apply to all findings that correspond to infoTypes that were requested in `InspectConfig`.',
          ),
        ),
        primitiveTransformation: v.pipe(
          GooglePrivacyDlpV2PrimitiveTransformationSchema,
          v.description('Required. Primitive transformation to apply to the infoType.'),
        ),
      }),
    ),
    v.description('A transformation to apply to text that is identified as a specific info_type.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoTypeTransformation' }),
)

export type GooglePrivacyDlpV2InfoTypeTransformation = v.InferOutput<
  typeof GooglePrivacyDlpV2InfoTypeTransformationSchema
>

export const GooglePrivacyDlpV2InfoTypeTransformationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transformations: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeTransformationSchema),
          v.description(
            'Required. Transformation for each infoType. Cannot specify more than one for a given infoType.',
          ),
        ),
      }),
    ),
    v.description(
      'A type of transformation that will scan unstructured text and apply various `PrimitiveTransformation`s to each finding, where the transformation is applied to only values that were identified as a specific info_type.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoTypeTransformations' }),
)

export type GooglePrivacyDlpV2InfoTypeTransformations = v.InferOutput<
  typeof GooglePrivacyDlpV2InfoTypeTransformationsSchema
>

export const GooglePrivacyDlpV2ConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Required. Field within the record this condition is evaluated against.'),
        ),
        operator: v.pipe(
          v.picklist([
            'RELATIONAL_OPERATOR_UNSPECIFIED',
            'EQUAL_TO',
            'NOT_EQUAL_TO',
            'GREATER_THAN',
            'LESS_THAN',
            'GREATER_THAN_OR_EQUALS',
            'LESS_THAN_OR_EQUALS',
            'EXISTS',
          ]),
          v.description('Required. Operator used to compare the field or infoType to the value.'),
        ),
        value: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description('Value to compare against. [Mandatory, except for `EXISTS` tests.]'),
        ),
      }),
    ),
    v.description(
      "The field type of `value` and `field` do not need to match to be considered equal, but not all comparisons are possible. EQUAL_TO and NOT_EQUAL_TO attempt to compare even with incompatible types, but all other comparisons are invalid with incompatible types. A `value` of type: - `string` can be compared against all other types - `boolean` can only be compared against other booleans - `integer` can be compared against doubles or a string if the string value can be parsed as an integer. - `double` can be compared against integers or a string if the string can be parsed as a double. - `Timestamp` can be compared against strings in RFC 3339 date string format. - `TimeOfDay` can be compared against timestamps and strings in the format of 'HH:mm:ss'. If we fail to compare do to type mismatch, a warning will be given and the condition will evaluate to false.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Condition' }),
)

export type GooglePrivacyDlpV2Condition = v.InferOutput<typeof GooglePrivacyDlpV2ConditionSchema>

export const GooglePrivacyDlpV2ConditionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conditions: v.pipe(
          v.array(GooglePrivacyDlpV2ConditionSchema),
          v.description('A collection of conditions.'),
        ),
      }),
    ),
    v.description('A collection of conditions.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Conditions' }),
)

export type GooglePrivacyDlpV2Conditions = v.InferOutput<typeof GooglePrivacyDlpV2ConditionsSchema>

export const GooglePrivacyDlpV2ExpressionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conditions: v.pipe(
          GooglePrivacyDlpV2ConditionsSchema,
          v.description('Conditions to apply to the expression.'),
        ),
        logicalOperator: v.pipe(
          v.picklist(['LOGICAL_OPERATOR_UNSPECIFIED', 'AND']),
          v.description(
            'The operator to apply to the result of conditions. Default and currently only supported value is `AND`.',
          ),
        ),
      }),
    ),
    v.description('An expression, consisting of an operator and conditions.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Expressions' }),
)

export type GooglePrivacyDlpV2Expressions = v.InferOutput<
  typeof GooglePrivacyDlpV2ExpressionsSchema
>

export const GooglePrivacyDlpV2RecordConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expressions: v.pipe(GooglePrivacyDlpV2ExpressionsSchema, v.description('An expression.')),
      }),
    ),
    v.description(
      'A condition for determining whether a transformation should be applied to a field.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RecordCondition' }),
)

export type GooglePrivacyDlpV2RecordCondition = v.InferOutput<
  typeof GooglePrivacyDlpV2RecordConditionSchema
>

export const GooglePrivacyDlpV2FieldTransformationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          GooglePrivacyDlpV2RecordConditionSchema,
          v.description(
            'Only apply the transformation if the condition evaluates to true for the given `RecordCondition`. The conditions are allowed to reference fields that are not used in the actual transformation. Example Use Cases: - Apply a different bucket transformation to an age column if the zip code column for the same record is within a specific range. - Redact a field if the date of birth field is greater than 85.',
          ),
        ),
        fields: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description(
            'Required. Input field(s) to apply the transformation to. When you have columns that reference their position within a list, omit the index from the FieldId. FieldId name matching ignores the index. For example, instead of "contact.nums[0].type", use "contact.nums.type".',
          ),
        ),
        infoTypeTransformations: v.pipe(
          GooglePrivacyDlpV2InfoTypeTransformationsSchema,
          v.description(
            'Treat the contents of the field as free text, and selectively transform content that matches an `InfoType`.',
          ),
        ),
        primitiveTransformation: v.pipe(
          GooglePrivacyDlpV2PrimitiveTransformationSchema,
          v.description('Apply the transformation to the entire field.'),
        ),
      }),
    ),
    v.description('The transformation to apply to the field.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2FieldTransformation' }),
)

export type GooglePrivacyDlpV2FieldTransformation = v.InferOutput<
  typeof GooglePrivacyDlpV2FieldTransformationSchema
>

export const GooglePrivacyDlpV2RecordSuppressionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          GooglePrivacyDlpV2RecordConditionSchema,
          v.description(
            'A condition that when it evaluates to true will result in the record being evaluated to be suppressed from the transformed content.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration to suppress records whose suppression conditions evaluate to true.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RecordSuppression' }),
)

export type GooglePrivacyDlpV2RecordSuppression = v.InferOutput<
  typeof GooglePrivacyDlpV2RecordSuppressionSchema
>

export const GooglePrivacyDlpV2RecordTransformationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldTransformations: v.pipe(
          v.array(GooglePrivacyDlpV2FieldTransformationSchema),
          v.description('Transform the record by applying various field transformations.'),
        ),
        recordSuppressions: v.pipe(
          v.array(GooglePrivacyDlpV2RecordSuppressionSchema),
          v.description(
            'Configuration defining which records get suppressed entirely. Records that match any suppression rule are omitted from the output.',
          ),
        ),
      }),
    ),
    v.description('A type of transformation that is applied over structured data such as a table.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RecordTransformations' }),
)

export type GooglePrivacyDlpV2RecordTransformations = v.InferOutput<
  typeof GooglePrivacyDlpV2RecordTransformationsSchema
>

export const GooglePrivacyDlpV2LeaveUntransformedSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Skips the data without modifying it if the requested transformation would cause an error. For example, if a `DateShift` transformation were applied an an IP address, this mode would leave the IP address unchanged in the response.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LeaveUntransformed' }),
)

export type GooglePrivacyDlpV2LeaveUntransformed = v.InferOutput<
  typeof GooglePrivacyDlpV2LeaveUntransformedSchema
>

export const GooglePrivacyDlpV2ThrowErrorSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Throw an error and fail the request when a transformation error occurs.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ThrowError' }),
)

export type GooglePrivacyDlpV2ThrowError = v.InferOutput<typeof GooglePrivacyDlpV2ThrowErrorSchema>

export const GooglePrivacyDlpV2TransformationErrorHandlingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        leaveUntransformed: v.pipe(
          GooglePrivacyDlpV2LeaveUntransformedSchema,
          v.description('Ignore errors'),
        ),
        throwError: v.pipe(GooglePrivacyDlpV2ThrowErrorSchema, v.description('Throw an error')),
      }),
    ),
    v.description(
      'How to handle transformation errors during de-identification. A transformation error occurs when the requested transformation is incompatible with the data. For example, trying to de-identify an IP address using a `DateShift` transformation would result in a transformation error, since date info cannot be extracted from an IP address. Information about any incompatible transformations, and how they were handled, is returned in the response as part of the `TransformationOverviews`.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationErrorHandling' }),
)

export type GooglePrivacyDlpV2TransformationErrorHandling = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationErrorHandlingSchema
>

export const GooglePrivacyDlpV2DeidentifyConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageTransformations: v.pipe(
          GooglePrivacyDlpV2ImageTransformationsSchema,
          v.description('Treat the dataset as an image and redact.'),
        ),
        infoTypeTransformations: v.pipe(
          GooglePrivacyDlpV2InfoTypeTransformationsSchema,
          v.description(
            'Treat the dataset as free-form text and apply the same free text transformation everywhere.',
          ),
        ),
        recordTransformations: v.pipe(
          GooglePrivacyDlpV2RecordTransformationsSchema,
          v.description(
            'Treat the dataset as structured. Transformations can be applied to specific locations within structured datasets, such as transforming a column within a table.',
          ),
        ),
        transformationErrorHandling: v.pipe(
          GooglePrivacyDlpV2TransformationErrorHandlingSchema,
          v.description(
            'Mode for handling transformation errors. If left unspecified, the default mode is `TransformationErrorHandling.ThrowError`.',
          ),
        ),
      }),
    ),
    v.description('The configuration that controls how the data will change.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeidentifyConfig' }),
)

export type GooglePrivacyDlpV2DeidentifyConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2DeidentifyConfigSchema
>

export const GooglePrivacyDlpV2DeidentifyTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The creation timestamp of an inspectTemplate.'),
          v.metadata({ readOnly: true }),
        ),
        deidentifyConfig: v.pipe(
          GooglePrivacyDlpV2DeidentifyConfigSchema,
          v.description('The core content of the template.'),
        ),
        description: v.pipe(v.string(), v.description('Short description (max 256 chars).')),
        displayName: v.pipe(v.string(), v.description('Display name (max 256 chars).')),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/deidentifyTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/deidentifyTemplates/TEMPLATE_ID`',
          ),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The last update timestamp of an inspectTemplate.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'DeidentifyTemplates contains instructions on how to de-identify content. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeidentifyTemplate' }),
)

export type GooglePrivacyDlpV2DeidentifyTemplate = v.InferOutput<
  typeof GooglePrivacyDlpV2DeidentifyTemplateSchema
>

export const GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        snapshotDeidentifyTemplate: v.pipe(
          GooglePrivacyDlpV2DeidentifyTemplateSchema,
          v.description(
            'Snapshot of the state of the DeidentifyTemplate from the Deidentify action at the time this job was run.',
          ),
        ),
        snapshotImageRedactTemplate: v.pipe(
          GooglePrivacyDlpV2DeidentifyTemplateSchema,
          v.description(
            'Snapshot of the state of the image redact DeidentifyTemplate from the Deidentify action at the time this job was run.',
          ),
        ),
        snapshotStructuredDeidentifyTemplate: v.pipe(
          GooglePrivacyDlpV2DeidentifyTemplateSchema,
          v.description(
            'Snapshot of the state of the structured DeidentifyTemplate from the Deidentify action at the time this job was run.',
          ),
        ),
      }),
    ),
    v.description('De-id options.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RequestedDeidentifyOptions' }),
)

export type GooglePrivacyDlpV2RequestedDeidentifyOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema
>

export const GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyStats: v.pipe(
          GooglePrivacyDlpV2DeidentifyDataSourceStatsSchema,
          v.description('Stats about de-identification.'),
        ),
        requestedOptions: v.pipe(
          GooglePrivacyDlpV2RequestedDeidentifyOptionsSchema,
          v.description('De-identification config used for the request.'),
        ),
      }),
    ),
    v.description('The results of a Deidentify action from an Inspect job.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeidentifyDataSourceDetails' }),
)

export type GooglePrivacyDlpV2DeidentifyDataSourceDetails = v.InferOutput<
  typeof GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2ActionDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyDetails: v.pipe(
          GooglePrivacyDlpV2DeidentifyDataSourceDetailsSchema,
          v.description('Outcome of a de-identification action.'),
        ),
      }),
    ),
    v.description('The results of an Action.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ActionDetails' }),
)

export type GooglePrivacyDlpV2ActionDetails = v.InferOutput<
  typeof GooglePrivacyDlpV2ActionDetailsSchema
>

export const GooglePrivacyDlpV2ActivateJobTriggerRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Request message for ActivateJobTrigger.')),
  v.metadata({ ref: 'GooglePrivacyDlpV2ActivateJobTriggerRequest' }),
)

export type GooglePrivacyDlpV2ActivateJobTriggerRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2ActivateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2ValueFrequencySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(
          v.string(),
          v.description('How many times the value is contained in the field.'),
        ),
        value: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description('A value contained in the field in question.'),
        ),
      }),
    ),
    v.description('A value of a field, including its frequency.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ValueFrequency' }),
)

export type GooglePrivacyDlpV2ValueFrequency = v.InferOutput<
  typeof GooglePrivacyDlpV2ValueFrequencySchema
>

export const GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketSize: v.pipe(v.string(), v.description('Total number of values in this bucket.')),
        bucketValueCount: v.pipe(
          v.string(),
          v.description('Total number of distinct values in this bucket.'),
        ),
        bucketValues: v.pipe(
          v.array(GooglePrivacyDlpV2ValueFrequencySchema),
          v.description(
            'Sample of value frequencies in this bucket. The total number of values returned per bucket is capped at 20.',
          ),
        ),
        valueFrequencyLowerBound: v.pipe(
          v.string(),
          v.description('Lower bound on the value frequency of the values in this bucket.'),
        ),
        valueFrequencyUpperBound: v.pipe(
          v.string(),
          v.description('Upper bound on the value frequency of the values in this bucket.'),
        ),
      }),
    ),
    v.description('Histogram of value frequencies in the column.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CategoricalStatsHistogramBucket' }),
)

export type GooglePrivacyDlpV2CategoricalStatsHistogramBucket = v.InferOutput<
  typeof GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema
>

export const GooglePrivacyDlpV2CategoricalStatsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        valueFrequencyHistogramBuckets: v.pipe(
          v.array(GooglePrivacyDlpV2CategoricalStatsHistogramBucketSchema),
          v.description('Histogram of value frequencies in the column.'),
        ),
      }),
    ),
    v.description('Result of the categorical stats computation.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CategoricalStatsResult' }),
)

export type GooglePrivacyDlpV2CategoricalStatsResult = v.InferOutput<
  typeof GooglePrivacyDlpV2CategoricalStatsResultSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimatedProbability: v.pipe(
          v.number(),
          v.description(
            'The estimated probability that a given individual sharing these quasi-identifier values is in the dataset. This value, typically called δ, is the ratio between the number of records in the dataset with these quasi-identifier values, and the total number of individuals (inside *and* outside the dataset) with these quasi-identifier values. For example, if there are 15 individuals in the dataset who share the same quasi-identifier values, and an estimated 100 people in the entire population with these values, then δ is 0.15.',
          ),
        ),
        quasiIdsValues: v.pipe(
          v.array(GooglePrivacyDlpV2ValueSchema),
          v.description('The quasi-identifier values.'),
        ),
      }),
    ),
    v.description('A tuple of values for the quasi-identifier columns.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValues' }),
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValues = v.InferOutput<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketSize: v.pipe(
          v.string(),
          v.description('Number of records within these probability bounds.'),
        ),
        bucketValueCount: v.pipe(
          v.string(),
          v.description('Total number of distinct quasi-identifier tuple values in this bucket.'),
        ),
        bucketValues: v.pipe(
          v.array(GooglePrivacyDlpV2DeltaPresenceEstimationQuasiIdValuesSchema),
          v.description(
            'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
          ),
        ),
        maxProbability: v.pipe(
          v.number(),
          v.description('Always greater than or equal to min_probability.'),
        ),
        minProbability: v.pipe(v.number(), v.description('Between 0 and 1.')),
      }),
    ),
    v.description(
      'A DeltaPresenceEstimationHistogramBucket message with the following values: min_probability: 0.1 max_probability: 0.2 frequency: 42 means that there are 42 records for which δ is in [0.1, 0.2). An important particular case is when min_probability = max_probability = 1: then, every individual who shares this quasi-identifier combination is in the dataset.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucket' }),
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucket = v.InferOutput<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deltaPresenceEstimationHistogram: v.pipe(
          v.array(GooglePrivacyDlpV2DeltaPresenceEstimationHistogramBucketSchema),
          v.description(
            "The intervals [min_probability, max_probability) do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_probability: 0, max_probability: 0.1, frequency: 17} {min_probability: 0.2, max_probability: 0.3, frequency: 42} {min_probability: 0.3, max_probability: 0.4, frequency: 99} mean that there are no record with an estimated probability in [0.1, 0.2) nor larger or equal to 0.4.",
          ),
        ),
      }),
    ),
    v.description(
      'Result of the δ-presence computation. Note that these results are an estimation, not exact values.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationResult' }),
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationResult = v.InferOutput<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema
>

export const GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        equivalenceClassSize: v.pipe(
          v.string(),
          v.description(
            'Size of the equivalence class, for example number of rows with the above set of values.',
          ),
        ),
        quasiIdsValues: v.pipe(
          v.array(GooglePrivacyDlpV2ValueSchema),
          v.description(
            'Set of values defining the equivalence class. One value per quasi-identifier column in the original KAnonymity metric message. The order is always the same as the original request.',
          ),
        ),
      }),
    ),
    v.description("The set of columns' values that share the same ldiversity value"),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KAnonymityEquivalenceClass' }),
)

export type GooglePrivacyDlpV2KAnonymityEquivalenceClass = v.InferOutput<
  typeof GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2KAnonymityHistogramBucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketSize: v.pipe(
          v.string(),
          v.description('Total number of equivalence classes in this bucket.'),
        ),
        bucketValueCount: v.pipe(
          v.string(),
          v.description('Total number of distinct equivalence classes in this bucket.'),
        ),
        bucketValues: v.pipe(
          v.array(GooglePrivacyDlpV2KAnonymityEquivalenceClassSchema),
          v.description(
            'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
          ),
        ),
        equivalenceClassSizeLowerBound: v.pipe(
          v.string(),
          v.description('Lower bound on the size of the equivalence classes in this bucket.'),
        ),
        equivalenceClassSizeUpperBound: v.pipe(
          v.string(),
          v.description('Upper bound on the size of the equivalence classes in this bucket.'),
        ),
      }),
    ),
    v.description('Histogram of k-anonymity equivalence classes.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KAnonymityHistogramBucket' }),
)

export type GooglePrivacyDlpV2KAnonymityHistogramBucket = v.InferOutput<
  typeof GooglePrivacyDlpV2KAnonymityHistogramBucketSchema
>

export const GooglePrivacyDlpV2KAnonymityResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        equivalenceClassHistogramBuckets: v.pipe(
          v.array(GooglePrivacyDlpV2KAnonymityHistogramBucketSchema),
          v.description('Histogram of k-anonymity equivalence classes.'),
        ),
      }),
    ),
    v.description('Result of the k-anonymity computation.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KAnonymityResult' }),
)

export type GooglePrivacyDlpV2KAnonymityResult = v.InferOutput<
  typeof GooglePrivacyDlpV2KAnonymityResultSchema
>

export const GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimatedAnonymity: v.pipe(
          v.string(),
          v.description('The estimated anonymity for these quasi-identifier values.'),
        ),
        quasiIdsValues: v.pipe(
          v.array(GooglePrivacyDlpV2ValueSchema),
          v.description('The quasi-identifier values.'),
        ),
      }),
    ),
    v.description('A tuple of values for the quasi-identifier columns.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KMapEstimationQuasiIdValues' }),
)

export type GooglePrivacyDlpV2KMapEstimationQuasiIdValues = v.InferOutput<
  typeof GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema
>

export const GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketSize: v.pipe(
          v.string(),
          v.description('Number of records within these anonymity bounds.'),
        ),
        bucketValueCount: v.pipe(
          v.string(),
          v.description('Total number of distinct quasi-identifier tuple values in this bucket.'),
        ),
        bucketValues: v.pipe(
          v.array(GooglePrivacyDlpV2KMapEstimationQuasiIdValuesSchema),
          v.description(
            'Sample of quasi-identifier tuple values in this bucket. The total number of classes returned per bucket is capped at 20.',
          ),
        ),
        maxAnonymity: v.pipe(
          v.string(),
          v.description('Always greater than or equal to min_anonymity.'),
        ),
        minAnonymity: v.pipe(v.string(), v.description('Always positive.')),
      }),
    ),
    v.description(
      'A KMapEstimationHistogramBucket message with the following values: min_anonymity: 3 max_anonymity: 5 frequency: 42 means that there are 42 records whose quasi-identifier values correspond to 3, 4 or 5 people in the overlying population. An important particular case is when min_anonymity = max_anonymity = 1: the frequency field then corresponds to the number of uniquely identifiable records.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KMapEstimationHistogramBucket' }),
)

export type GooglePrivacyDlpV2KMapEstimationHistogramBucket = v.InferOutput<
  typeof GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema
>

export const GooglePrivacyDlpV2KMapEstimationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kMapEstimationHistogram: v.pipe(
          v.array(GooglePrivacyDlpV2KMapEstimationHistogramBucketSchema),
          v.description(
            "The intervals [min_anonymity, max_anonymity] do not overlap. If a value doesn't correspond to any such interval, the associated frequency is zero. For example, the following records: {min_anonymity: 1, max_anonymity: 1, frequency: 17} {min_anonymity: 2, max_anonymity: 3, frequency: 42} {min_anonymity: 5, max_anonymity: 10, frequency: 99} mean that there are no record with an estimated anonymity of 4, 5, or larger than 10.",
          ),
        ),
      }),
    ),
    v.description(
      'Result of the reidentifiability analysis. Note that these results are an estimation, not exact values.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KMapEstimationResult' }),
)

export type GooglePrivacyDlpV2KMapEstimationResult = v.InferOutput<
  typeof GooglePrivacyDlpV2KMapEstimationResultSchema
>

export const GooglePrivacyDlpV2LDiversityEquivalenceClassSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        equivalenceClassSize: v.pipe(
          v.string(),
          v.description('Size of the k-anonymity equivalence class.'),
        ),
        numDistinctSensitiveValues: v.pipe(
          v.string(),
          v.description('Number of distinct sensitive values in this equivalence class.'),
        ),
        quasiIdsValues: v.pipe(
          v.array(GooglePrivacyDlpV2ValueSchema),
          v.description(
            'Quasi-identifier values defining the k-anonymity equivalence class. The order is always the same as the original request.',
          ),
        ),
        topSensitiveValues: v.pipe(
          v.array(GooglePrivacyDlpV2ValueFrequencySchema),
          v.description('Estimated frequencies of top sensitive values.'),
        ),
      }),
    ),
    v.description("The set of columns' values that share the same ldiversity value."),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LDiversityEquivalenceClass' }),
)

export type GooglePrivacyDlpV2LDiversityEquivalenceClass = v.InferOutput<
  typeof GooglePrivacyDlpV2LDiversityEquivalenceClassSchema
>

export const GooglePrivacyDlpV2LDiversityHistogramBucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketSize: v.pipe(
          v.string(),
          v.description('Total number of equivalence classes in this bucket.'),
        ),
        bucketValueCount: v.pipe(
          v.string(),
          v.description('Total number of distinct equivalence classes in this bucket.'),
        ),
        bucketValues: v.pipe(
          v.array(GooglePrivacyDlpV2LDiversityEquivalenceClassSchema),
          v.description(
            'Sample of equivalence classes in this bucket. The total number of classes returned per bucket is capped at 20.',
          ),
        ),
        sensitiveValueFrequencyLowerBound: v.pipe(
          v.string(),
          v.description(
            'Lower bound on the sensitive value frequencies of the equivalence classes in this bucket.',
          ),
        ),
        sensitiveValueFrequencyUpperBound: v.pipe(
          v.string(),
          v.description(
            'Upper bound on the sensitive value frequencies of the equivalence classes in this bucket.',
          ),
        ),
      }),
    ),
    v.description('Histogram of l-diversity equivalence class sensitive value frequencies.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LDiversityHistogramBucket' }),
)

export type GooglePrivacyDlpV2LDiversityHistogramBucket = v.InferOutput<
  typeof GooglePrivacyDlpV2LDiversityHistogramBucketSchema
>

export const GooglePrivacyDlpV2LDiversityResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sensitiveValueFrequencyHistogramBuckets: v.pipe(
          v.array(GooglePrivacyDlpV2LDiversityHistogramBucketSchema),
          v.description('Histogram of l-diversity equivalence class sensitive value frequencies.'),
        ),
      }),
    ),
    v.description('Result of the l-diversity computation.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LDiversityResult' }),
)

export type GooglePrivacyDlpV2LDiversityResult = v.InferOutput<
  typeof GooglePrivacyDlpV2LDiversityResultSchema
>

export const GooglePrivacyDlpV2NumericalStatsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxValue: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description('Maximum value appearing in the column.'),
        ),
        minValue: v.pipe(
          GooglePrivacyDlpV2ValueSchema,
          v.description('Minimum value appearing in the column.'),
        ),
        quantileValues: v.pipe(
          v.array(GooglePrivacyDlpV2ValueSchema),
          v.description(
            'List of 99 values that partition the set of field values into 100 equal sized buckets.',
          ),
        ),
      }),
    ),
    v.description('Result of the numerical stats computation.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2NumericalStatsResult' }),
)

export type GooglePrivacyDlpV2NumericalStatsResult = v.InferOutput<
  typeof GooglePrivacyDlpV2NumericalStatsResultSchema
>

export const GooglePrivacyDlpV2CategoricalStatsConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            'Field to compute categorical stats on. All column types are supported except for arrays and structs. However, it may be more informative to use NumericalStats when the field type is supported, depending on the data.',
          ),
        ),
      }),
    ),
    v.description(
      'Compute numerical stats over an individual column, including number of distinct values and value count distribution.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CategoricalStatsConfig' }),
)

export type GooglePrivacyDlpV2CategoricalStatsConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2CategoricalStatsConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdentifierFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customTag: v.pipe(
          v.string(),
          v.description(
            'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
          ),
        ),
        field: v.pipe(GooglePrivacyDlpV2FieldIdSchema, v.description('Identifies the column.')),
      }),
    ),
    v.description(
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2QuasiIdentifierField' }),
)

export type GooglePrivacyDlpV2QuasiIdentifierField = v.InferOutput<
  typeof GooglePrivacyDlpV2QuasiIdentifierFieldSchema
>

export const GooglePrivacyDlpV2StatisticalTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quasiIds: v.pipe(
          v.array(GooglePrivacyDlpV2QuasiIdentifierFieldSchema),
          v.description('Required. Quasi-identifier columns.'),
        ),
        relativeFrequency: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
          ),
        ),
        table: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description('Required. Auxiliary table location.'),
        ),
      }),
    ),
    v.description(
      'An auxiliary table containing statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StatisticalTable' }),
)

export type GooglePrivacyDlpV2StatisticalTable = v.InferOutput<
  typeof GooglePrivacyDlpV2StatisticalTableSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'GoogleProtobufEmpty' }),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const GooglePrivacyDlpV2QuasiIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customTag: v.pipe(
          v.string(),
          v.description(
            'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
          ),
        ),
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Required. Identifies the column.'),
        ),
        inferred: v.pipe(
          GoogleProtobufEmptySchema,
          v.description(
            'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
          ),
        ),
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
          ),
        ),
      }),
    ),
    v.description('A column with a semantic tag attached.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2QuasiId' }),
)

export type GooglePrivacyDlpV2QuasiId = v.InferOutput<typeof GooglePrivacyDlpV2QuasiIdSchema>

export const GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auxiliaryTables: v.pipe(
          v.array(GooglePrivacyDlpV2StatisticalTableSchema),
          v.description(
            'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers field must appear in exactly one field of one auxiliary table.',
          ),
        ),
        quasiIds: v.pipe(
          v.array(GooglePrivacyDlpV2QuasiIdSchema),
          v.description(
            'Required. Fields considered to be quasi-identifiers. No two fields can have the same tag.',
          ),
        ),
        regionCode: v.pipe(
          v.string(),
          v.description(
            'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
          ),
        ),
      }),
    ),
    v.description(
      'δ-presence metric, used to estimate how likely it is for an attacker to figure out that one given individual appears in a de-identified dataset. Similarly to the k-map metric, we cannot compute δ-presence exactly without knowing the attack dataset, so we use a statistical model instead.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeltaPresenceEstimationConfig' }),
)

export type GooglePrivacyDlpV2DeltaPresenceEstimationConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema
>

export const GooglePrivacyDlpV2EntityIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Composite key indicating which field contains the entity identifier.'),
        ),
      }),
    ),
    v.description(
      'An entity in a dataset is a field or set of fields that correspond to a single person. For example, in medical records the `EntityId` might be a patient identifier, or for financial records it might be an account identifier. This message is used when generalizations or analysis must take into account that multiple rows correspond to the same entity.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2EntityId' }),
)

export type GooglePrivacyDlpV2EntityId = v.InferOutput<typeof GooglePrivacyDlpV2EntityIdSchema>

export const GooglePrivacyDlpV2KAnonymityConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityId: v.pipe(
          GooglePrivacyDlpV2EntityIdSchema,
          v.description(
            'Message indicating that multiple rows might be associated to a single individual. If the same entity_id is associated to multiple quasi-identifier tuples over distinct rows, we consider the entire collection of tuples as the composite quasi-identifier. This collection is a multiset: the order in which the different tuples appear in the dataset is ignored, but their frequency is taken into account. Important note: a maximum of 1000 rows can be associated to a single entity ID. If more rows are associated with the same entity ID, some might be ignored.',
          ),
        ),
        quasiIds: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description(
            'Set of fields to compute k-anonymity over. When multiple fields are specified, they are considered a single composite key. Structs and repeated data types are not supported; however, nested fields are supported so long as they are not structs themselves or nested within a repeated field.',
          ),
        ),
      }),
    ),
    v.description('k-anonymity metric, used for analysis of reidentification risk.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KAnonymityConfig' }),
)

export type GooglePrivacyDlpV2KAnonymityConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2KAnonymityConfigSchema
>

export const GooglePrivacyDlpV2QuasiIdFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customTag: v.pipe(v.string(), v.description('A auxiliary field.')),
        field: v.pipe(GooglePrivacyDlpV2FieldIdSchema, v.description('Identifies the column.')),
      }),
    ),
    v.description(
      'A quasi-identifier column has a custom_tag, used to know which column in the data corresponds to which column in the statistical model.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2QuasiIdField' }),
)

export type GooglePrivacyDlpV2QuasiIdField = v.InferOutput<
  typeof GooglePrivacyDlpV2QuasiIdFieldSchema
>

export const GooglePrivacyDlpV2AuxiliaryTableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quasiIds: v.pipe(
          v.array(GooglePrivacyDlpV2QuasiIdFieldSchema),
          v.description('Required. Quasi-identifier columns.'),
        ),
        relativeFrequency: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            'Required. The relative frequency column must contain a floating-point number between 0 and 1 (inclusive). Null values are assumed to be zero.',
          ),
        ),
        table: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description('Required. Auxiliary table location.'),
        ),
      }),
    ),
    v.description(
      'An auxiliary table contains statistical information on the relative frequency of different quasi-identifiers values. It has one or several quasi-identifiers columns, and one column that indicates the relative frequency of each quasi-identifier tuple. If a tuple is present in the data but not in the auxiliary table, the corresponding relative frequency is assumed to be zero (and thus, the tuple is highly reidentifiable).',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2AuxiliaryTable' }),
)

export type GooglePrivacyDlpV2AuxiliaryTable = v.InferOutput<
  typeof GooglePrivacyDlpV2AuxiliaryTableSchema
>

export const GooglePrivacyDlpV2TaggedFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customTag: v.pipe(
          v.string(),
          v.description(
            'A column can be tagged with a custom tag. In this case, the user must indicate an auxiliary table that contains statistical information on the possible values of this column (below).',
          ),
        ),
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Required. Identifies the column.'),
        ),
        inferred: v.pipe(
          GoogleProtobufEmptySchema,
          v.description(
            'If no semantic tag is indicated, we infer the statistical model from the distribution of values in the input data',
          ),
        ),
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            'A column can be tagged with a InfoType to use the relevant public dataset as a statistical model of population, if available. We currently support US ZIP codes, region codes, ages and genders. To programmatically obtain the list of supported InfoTypes, use ListInfoTypes with the supported_by=RISK_ANALYSIS filter.',
          ),
        ),
      }),
    ),
    v.description('A column with a semantic tag attached.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TaggedField' }),
)

export type GooglePrivacyDlpV2TaggedField = v.InferOutput<
  typeof GooglePrivacyDlpV2TaggedFieldSchema
>

export const GooglePrivacyDlpV2KMapEstimationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auxiliaryTables: v.pipe(
          v.array(GooglePrivacyDlpV2AuxiliaryTableSchema),
          v.description(
            'Several auxiliary tables can be used in the analysis. Each custom_tag used to tag a quasi-identifiers column must appear in exactly one column of one auxiliary table.',
          ),
        ),
        quasiIds: v.pipe(
          v.array(GooglePrivacyDlpV2TaggedFieldSchema),
          v.description(
            'Required. Fields considered to be quasi-identifiers. No two columns can have the same tag.',
          ),
        ),
        regionCode: v.pipe(
          v.string(),
          v.description(
            'ISO 3166-1 alpha-2 region code to use in the statistical modeling. Set if no column is tagged with a region-specific InfoType (like US_ZIP_5) or a region code.',
          ),
        ),
      }),
    ),
    v.description(
      'Reidentifiability metric. This corresponds to a risk model similar to what is called "journalist risk" in the literature, except the attack dataset is statistically modeled instead of being perfectly known. This can be done using publicly available data (like the US Census), or using a custom statistical model (indicated as one or several BigQuery tables), or by extrapolating from the distribution of values in the input dataset.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KMapEstimationConfig' }),
)

export type GooglePrivacyDlpV2KMapEstimationConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2KMapEstimationConfigSchema
>

export const GooglePrivacyDlpV2LDiversityConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quasiIds: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description(
            'Set of quasi-identifiers indicating how equivalence classes are defined for the l-diversity computation. When multiple fields are specified, they are considered a single composite key.',
          ),
        ),
        sensitiveAttribute: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Sensitive field for computing the l-value.'),
        ),
      }),
    ),
    v.description('l-diversity metric, used for analysis of reidentification risk.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LDiversityConfig' }),
)

export type GooglePrivacyDlpV2LDiversityConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2LDiversityConfigSchema
>

export const GooglePrivacyDlpV2NumericalStatsConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            'Field to compute numerical stats on. Supported types are integer, float, date, datetime, timestamp, time.',
          ),
        ),
      }),
    ),
    v.description(
      'Compute numerical stats over an individual column, including min, max, and quantiles.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2NumericalStatsConfig' }),
)

export type GooglePrivacyDlpV2NumericalStatsConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2NumericalStatsConfigSchema
>

export const GooglePrivacyDlpV2PrivacyMetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoricalStatsConfig: v.pipe(
          GooglePrivacyDlpV2CategoricalStatsConfigSchema,
          v.description('Categorical stats'),
        ),
        deltaPresenceEstimationConfig: v.pipe(
          GooglePrivacyDlpV2DeltaPresenceEstimationConfigSchema,
          v.description('delta-presence'),
        ),
        kAnonymityConfig: v.pipe(
          GooglePrivacyDlpV2KAnonymityConfigSchema,
          v.description('K-anonymity'),
        ),
        kMapEstimationConfig: v.pipe(
          GooglePrivacyDlpV2KMapEstimationConfigSchema,
          v.description('k-map'),
        ),
        lDiversityConfig: v.pipe(
          GooglePrivacyDlpV2LDiversityConfigSchema,
          v.description('l-diversity'),
        ),
        numericalStatsConfig: v.pipe(
          GooglePrivacyDlpV2NumericalStatsConfigSchema,
          v.description('Numerical stats'),
        ),
      }),
    ),
    v.description('Privacy metric to compute for reidentification risk analysis.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PrivacyMetric' }),
)

export type GooglePrivacyDlpV2PrivacyMetric = v.InferOutput<
  typeof GooglePrivacyDlpV2PrivacyMetricSchema
>

export const GooglePrivacyDlpV2RiskAnalysisJobConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actions: v.pipe(
          v.array(GooglePrivacyDlpV2ActionSchema),
          v.description(
            'Actions to execute at the completion of the job. Are executed in the order provided.',
          ),
        ),
        privacyMetric: v.pipe(
          GooglePrivacyDlpV2PrivacyMetricSchema,
          v.description('Privacy metric to compute.'),
        ),
        sourceTable: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description('Input dataset to compute metrics over.'),
        ),
      }),
    ),
    v.description(
      'Configuration for a risk analysis job. See https://cloud.google.com/dlp/docs/concepts-risk-analysis to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RiskAnalysisJobConfig' }),
)

export type GooglePrivacyDlpV2RiskAnalysisJobConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2RiskAnalysisJobConfigSchema
>

export const GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobConfig: v.pipe(
          GooglePrivacyDlpV2RiskAnalysisJobConfigSchema,
          v.description('The job config for the risk job.'),
        ),
      }),
    ),
    v.description('Risk analysis options.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RequestedRiskAnalysisOptions' }),
)

export type GooglePrivacyDlpV2RequestedRiskAnalysisOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema
>

export const GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoricalStatsResult: v.pipe(
          GooglePrivacyDlpV2CategoricalStatsResultSchema,
          v.description('Categorical stats result'),
        ),
        deltaPresenceEstimationResult: v.pipe(
          GooglePrivacyDlpV2DeltaPresenceEstimationResultSchema,
          v.description('Delta-presence result'),
        ),
        kAnonymityResult: v.pipe(
          GooglePrivacyDlpV2KAnonymityResultSchema,
          v.description('K-anonymity result'),
        ),
        kMapEstimationResult: v.pipe(
          GooglePrivacyDlpV2KMapEstimationResultSchema,
          v.description('K-map result'),
        ),
        lDiversityResult: v.pipe(
          GooglePrivacyDlpV2LDiversityResultSchema,
          v.description('L-divesity result'),
        ),
        numericalStatsResult: v.pipe(
          GooglePrivacyDlpV2NumericalStatsResultSchema,
          v.description('Numerical stats result'),
        ),
        requestedOptions: v.pipe(
          GooglePrivacyDlpV2RequestedRiskAnalysisOptionsSchema,
          v.description('The configuration used for this job.'),
        ),
        requestedPrivacyMetric: v.pipe(
          GooglePrivacyDlpV2PrivacyMetricSchema,
          v.description('Privacy metric to compute.'),
        ),
        requestedSourceTable: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description('Input dataset to compute metrics over.'),
        ),
      }),
    ),
    v.description('Result of a risk analysis operation request.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails' }),
)

export type GooglePrivacyDlpV2AnalyzeDataSourceRiskDetails = v.InferOutput<
  typeof GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema
>

export const GooglePrivacyDlpV2BigQueryFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Designated field in the BigQuery table.'),
        ),
        table: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description('Source table of the field.'),
        ),
      }),
    ),
    v.description('Message defining a field of a BigQuery table.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2BigQueryField' }),
)

export type GooglePrivacyDlpV2BigQueryField = v.InferOutput<
  typeof GooglePrivacyDlpV2BigQueryFieldSchema
>

export const GooglePrivacyDlpV2BigQueryKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rowNumber: v.pipe(
          v.string(),
          v.description(
            'Row number inferred at the time the table was scanned. This value is nondeterministic, cannot be queried, and may be null for inspection jobs. To locate findings within a table, specify `inspect_job.storage_config.big_query_options.identifying_fields` in `CreateDlpJobRequest`.',
          ),
        ),
        tableReference: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description('Complete BigQuery table reference.'),
        ),
      }),
    ),
    v.description('Row key for identifying a record in BigQuery table.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2BigQueryKey' }),
)

export type GooglePrivacyDlpV2BigQueryKey = v.InferOutput<
  typeof GooglePrivacyDlpV2BigQueryKeySchema
>

export const GooglePrivacyDlpV2BigQueryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        excludedFields: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description(
            'References to fields excluded from scanning. This allows you to skip inspection of entire columns which you know have no findings.',
          ),
        ),
        identifyingFields: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description(
            'Table fields that may uniquely identify a row within the table. When `actions.saveFindings.outputConfig.table` is specified, the values of columns specified here are available in the output table under `location.content_locations.record_location.record_key.id_values`. Nested fields such as `person.birthdate.year` are allowed.',
          ),
        ),
        includedFields: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description('Limit scanning only to these fields.'),
        ),
        rowsLimit: v.pipe(
          v.string(),
          v.description(
            'Max number of rows to scan. If the table has more rows than this value, the rest of the rows are omitted. If not set, or if set to 0, all rows will be scanned. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
          ),
        ),
        rowsLimitPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Max percentage of rows to scan. The rest are omitted. The number of rows scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of rows_limit and rows_limit_percent can be specified. Cannot be used in conjunction with TimespanConfig.',
          ),
        ),
        sampleMethod: v.picklist(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START']),
        tableReference: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description('Complete BigQuery table reference.'),
        ),
      }),
    ),
    v.description('Options defining BigQuery table and row identifiers.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2BigQueryOptions' }),
)

export type GooglePrivacyDlpV2BigQueryOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2BigQueryOptionsSchema
>

export const GooglePrivacyDlpV2BoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Height of the bounding box in pixels.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Left coordinate of the bounding box. (0,0) is upper left.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Top coordinate of the bounding box. (0,0) is upper left.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Width of the bounding box in pixels.'),
        ),
      }),
    ),
    v.description('Bounding box encompassing detected text within an image.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2BoundingBox' }),
)

export type GooglePrivacyDlpV2BoundingBox = v.InferOutput<
  typeof GooglePrivacyDlpV2BoundingBoxSchema
>

export const GooglePrivacyDlpV2ByteContentItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.string(), v.description('Content data to inspect or redact.')),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of data stored in the bytes string. Default will be TEXT_UTF8.'),
        ),
      }),
    ),
    v.description('Container for bytes to inspect or redact.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ByteContentItem' }),
)

export type GooglePrivacyDlpV2ByteContentItem = v.InferOutput<
  typeof GooglePrivacyDlpV2ByteContentItemSchema
>

export const GooglePrivacyDlpV2CancelDlpJobRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The request message for canceling a DLP job.')),
  v.metadata({ ref: 'GooglePrivacyDlpV2CancelDlpJobRequest' }),
)

export type GooglePrivacyDlpV2CancelDlpJobRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2CancelDlpJobRequestSchema
>

export const GooglePrivacyDlpV2CloudStorageFileSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        url: v.pipe(
          v.string(),
          v.description(
            'The url, in the format `gs:///`. Trailing wildcard in the path is allowed.',
          ),
        ),
      }),
    ),
    v.description('Message representing a set of files in Cloud Storage.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CloudStorageFileSet' }),
)

export type GooglePrivacyDlpV2CloudStorageFileSet = v.InferOutput<
  typeof GooglePrivacyDlpV2CloudStorageFileSetSchema
>

export const GooglePrivacyDlpV2CloudStorageRegexFileSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucketName: v.pipe(
          v.string(),
          v.description('The name of a Cloud Storage bucket. Required.'),
        ),
        excludeRegex: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of regular expressions matching file paths to exclude. All files in the bucket that match at least one of these regular expressions will be excluded from the scan. Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
          ),
        ),
        includeRegex: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of regular expressions matching file paths to include. All files in the bucket that match at least one of these regular expressions will be included in the set of files, except for those that also match an item in `exclude_regex`. Leaving this field empty will match all files by default (this is equivalent to including `.*` in the list). Regular expressions use RE2 [syntax](https://github.com/google/re2/wiki/Syntax); a guide can be found under the google/re2 repository on GitHub.',
          ),
        ),
      }),
    ),
    v.description(
      'Message representing a set of files in a Cloud Storage bucket. Regular expressions are used to allow fine-grained control over which files in the bucket to include. Included files are those that match at least one item in `include_regex` and do not match any items in `exclude_regex`. Note that a file that matches items from both lists will _not_ be included. For a match to occur, the entire file path (i.e., everything in the url after the bucket name) must match the regular expression. For example, given the input `{bucket_name: "mybucket", include_regex: ["directory1/.*"], exclude_regex: ["directory1/excluded.*"]}`: * `gs://mybucket/directory1/myfile` will be included * `gs://mybucket/directory1/directory2/myfile` will be included (`.*` matches across `/`) * `gs://mybucket/directory0/directory1/myfile` will _not_ be included (the full path doesn\'t match any items in `include_regex`) * `gs://mybucket/directory1/excludedfile` will _not_ be included (the path matches an item in `exclude_regex`) If `include_regex` is left empty, it will match all files by default (this is equivalent to setting `include_regex: [".*"]`). Some other common use cases: * `{bucket_name: "mybucket", exclude_regex: [".*\\.pdf"]}` will include all files in `mybucket` except for .pdf files * `{bucket_name: "mybucket", include_regex: ["directory/[^/]+"]}` will include all files directly under `gs://mybucket/directory/`, without matching across `/`',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CloudStorageRegexFileSet' }),
)

export type GooglePrivacyDlpV2CloudStorageRegexFileSet = v.InferOutput<
  typeof GooglePrivacyDlpV2CloudStorageRegexFileSetSchema
>

export const GooglePrivacyDlpV2FileSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        regexFileSet: v.pipe(
          GooglePrivacyDlpV2CloudStorageRegexFileSetSchema,
          v.description(
            'The regex-filtered set of files to scan. Exactly one of `url` or `regex_file_set` must be set.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The Cloud Storage url of the file(s) to scan, in the format `gs:///`. Trailing wildcard in the path is allowed. If the url ends in a trailing slash, the bucket or directory represented by the url will be scanned non-recursively (content in sub-directories will not be scanned). This means that `gs://mybucket/` is equivalent to `gs://mybucket/*`, and `gs://mybucket/directory/` is equivalent to `gs://mybucket/directory/*`. Exactly one of `url` or `regex_file_set` must be set.',
          ),
        ),
      }),
    ),
    v.description('Set of files to scan.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2FileSet' }),
)

export type GooglePrivacyDlpV2FileSet = v.InferOutput<typeof GooglePrivacyDlpV2FileSetSchema>

export const GooglePrivacyDlpV2CloudStorageOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bytesLimitPerFile: v.pipe(
          v.string(),
          v.description(
            "Max number of bytes to scan from a file. If a scanned file's size is bigger than this value then the rest of the bytes are omitted. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.",
          ),
        ),
        bytesLimitPerFilePercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Max percentage of bytes to scan from a file. The rest are omitted. The number of bytes scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0. Only one of bytes_limit_per_file and bytes_limit_per_file_percent can be specified. Cannot be set if de-identification is requested.',
          ),
        ),
        fileSet: v.pipe(
          GooglePrivacyDlpV2FileSetSchema,
          v.description('The set of one or more files to scan.'),
        ),
        fileTypes: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            "List of file type groups to include in the scan. If empty, all files are scanned and available data format processors are applied. In addition, the binary content of the selected files is always scanned as well. Images are scanned only as binary if the specified region does not support image inspection and no file_types were specified. Image inspection is restricted to 'global', 'us', 'asia', and 'europe'.",
          ),
        ),
        filesLimitPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Limits the number of files to scan to this percentage of the input FileSet. Number of files scanned is rounded down. Must be between 0 and 100, inclusively. Both 0 and 100 means no limit. Defaults to 0.',
          ),
        ),
        sampleMethod: v.picklist(['SAMPLE_METHOD_UNSPECIFIED', 'TOP', 'RANDOM_START']),
      }),
    ),
    v.description('Options defining a file or a set of files within a Cloud Storage bucket.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CloudStorageOptions' }),
)

export type GooglePrivacyDlpV2CloudStorageOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2CloudStorageOptionsSchema
>

export const GooglePrivacyDlpV2CloudStoragePathSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.pipe(
          v.string(),
          v.description(
            'A url representing a file or path (no wildcards) in Cloud Storage. Example: gs://[BUCKET_NAME]/dictionary.txt',
          ),
        ),
      }),
    ),
    v.description('Message representing a single file or path in Cloud Storage.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CloudStoragePath' }),
)

export type GooglePrivacyDlpV2CloudStoragePath = v.InferOutput<
  typeof GooglePrivacyDlpV2CloudStoragePathSchema
>

export const GooglePrivacyDlpV2ContainerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullPath: v.pipe(
          v.string(),
          v.description(
            "A string representation of the full container name. Examples: - BigQuery: 'Project:DataSetId.TableId' - Cloud Storage: 'gs://Bucket/folders/filename.txt'",
          ),
        ),
        projectId: v.pipe(
          v.string(),
          v.description(
            'Project where the finding was found. Can be different from the project that owns the finding.',
          ),
        ),
        relativePath: v.pipe(
          v.string(),
          v.description(
            'The rest of the path after the root. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the relative path is `table_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the relative path is `folder/filename.txt`',
          ),
        ),
        rootPath: v.pipe(
          v.string(),
          v.description(
            'The root of the container. Examples: - For BigQuery table `project_id:dataset_id.table_id`, the root is `dataset_id` - For Cloud Storage file `gs://bucket/folder/filename.txt`, the root is `gs://bucket`',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description('Container type, for example BigQuery or Cloud Storage.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description(
            "Findings container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'Findings container version, if available ("generation" for Cloud Storage).',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a container that may contain DLP findings. Examples of a container include a file, table, or database record.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Container' }),
)

export type GooglePrivacyDlpV2Container = v.InferOutput<typeof GooglePrivacyDlpV2ContainerSchema>

export const GooglePrivacyDlpV2RowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        values: v.pipe(v.array(GooglePrivacyDlpV2ValueSchema), v.description('Individual cells.')),
      }),
    ),
    v.description('Values of the row.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Row' }),
)

export type GooglePrivacyDlpV2Row = v.InferOutput<typeof GooglePrivacyDlpV2RowSchema>

export const GooglePrivacyDlpV2TableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        headers: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description('Headers of the table.'),
        ),
        rows: v.pipe(v.array(GooglePrivacyDlpV2RowSchema), v.description('Rows of the table.')),
      }),
    ),
    v.description(
      'Structured content to inspect. Up to 50,000 `Value`s per request allowed. See https://cloud.google.com/dlp/docs/inspecting-structured-text#inspecting_a_table to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Table' }),
)

export type GooglePrivacyDlpV2Table = v.InferOutput<typeof GooglePrivacyDlpV2TableSchema>

export const GooglePrivacyDlpV2ContentItemSchema = v.pipe(
  v.partial(
    v.object({
      byteItem: v.pipe(
        GooglePrivacyDlpV2ByteContentItemSchema,
        v.description('Content data to inspect or redact. Replaces `type` and `data`.'),
      ),
      table: v.pipe(
        GooglePrivacyDlpV2TableSchema,
        v.description(
          'Structured content for inspection. See https://cloud.google.com/dlp/docs/inspecting-text#inspecting_a_table to learn more.',
        ),
      ),
      value: v.pipe(v.string(), v.description('String data to inspect or redact.')),
    }),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ContentItem' }),
)

export type GooglePrivacyDlpV2ContentItem = v.InferOutput<
  typeof GooglePrivacyDlpV2ContentItemSchema
>

export const GooglePrivacyDlpV2DocumentLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileOffset: v.pipe(
          v.string(),
          v.description(
            'Offset of the line, from the beginning of the file, where the finding is located.',
          ),
        ),
      }),
    ),
    v.description('Location of a finding within a document.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DocumentLocation' }),
)

export type GooglePrivacyDlpV2DocumentLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2DocumentLocationSchema
>

export const GooglePrivacyDlpV2ImageLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boundingBoxes: v.pipe(
          v.array(GooglePrivacyDlpV2BoundingBoxSchema),
          v.description(
            'Bounding boxes locating the pixels within the image containing the finding.',
          ),
        ),
      }),
    ),
    v.description('Location of the finding within an image.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ImageLocation' }),
)

export type GooglePrivacyDlpV2ImageLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2ImageLocationSchema
>

export const GooglePrivacyDlpV2StorageMetadataLabelSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ key: v.string() })),
    v.description('Storage metadata label to indicate which metadata entry contains findings.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StorageMetadataLabel' }),
)

export type GooglePrivacyDlpV2StorageMetadataLabel = v.InferOutput<
  typeof GooglePrivacyDlpV2StorageMetadataLabelSchema
>

export const GooglePrivacyDlpV2MetadataLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        storageLabel: v.pipe(
          GooglePrivacyDlpV2StorageMetadataLabelSchema,
          v.description('Storage metadata.'),
        ),
        type: v.pipe(
          v.picklist(['METADATATYPE_UNSPECIFIED', 'STORAGE_METADATA']),
          v.description('Type of metadata containing the finding.'),
        ),
      }),
    ),
    v.description('Metadata Location'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2MetadataLocation' }),
)

export type GooglePrivacyDlpV2MetadataLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2MetadataLocationSchema
>

export const GooglePrivacyDlpV2PartitionIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        namespaceId: v.pipe(
          v.string(),
          v.description('If not empty, the ID of the namespace to which the entities belong.'),
        ),
        projectId: v.pipe(
          v.string(),
          v.description('The ID of the project to which the entities belong.'),
        ),
      }),
    ),
    v.description(
      'Datastore partition ID. A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty. A partition ID contains several dimensions: project ID and namespace ID.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PartitionId' }),
)

export type GooglePrivacyDlpV2PartitionId = v.InferOutput<
  typeof GooglePrivacyDlpV2PartitionIdSchema
>

export const GooglePrivacyDlpV2PathElementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'The auto-allocated ID of the entity. Never equal to zero. Values less than zero are discouraged and may not be supported in the future.',
          ),
        ),
        kind: v.pipe(
          v.string(),
          v.description(
            'The kind of the entity. A kind matching regex `__.*__` is reserved/read-only. A kind must not contain more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the entity. A name matching regex `__.*__` is reserved/read-only. A name must not be more than 1500 bytes when UTF-8 encoded. Cannot be `""`.',
          ),
        ),
      }),
    ),
    v.description(
      'A (kind, ID/name) pair used to construct a key path. If either name or ID is set, the element is complete. If neither is set, the element is incomplete.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PathElement' }),
)

export type GooglePrivacyDlpV2PathElement = v.InferOutput<
  typeof GooglePrivacyDlpV2PathElementSchema
>

export const GooglePrivacyDlpV2KeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        partitionId: v.pipe(
          GooglePrivacyDlpV2PartitionIdSchema,
          v.description(
            'Entities are partitioned into subsets, currently identified by a project ID and namespace ID. Queries are scoped to a single partition.',
          ),
        ),
        path: v.pipe(
          v.array(GooglePrivacyDlpV2PathElementSchema),
          v.description(
            "The entity path. An entity path consists of one or more elements composed of a kind and a string or numerical identifier, which identify entities. The first element identifies a _root entity_, the second element identifies a _child_ of the root entity, the third element identifies a child of the second entity, and so forth. The entities identified by all prefixes of the path are called the element's _ancestors_. A path can never be empty, and a path can have at most 100 elements.",
          ),
        ),
      }),
    ),
    v.description(
      "A unique identifier for a Datastore entity. If a key's partition ID or any of its path kinds or names are reserved/read-only, the key is reserved/read-only. A reserved/read-only key is forbidden in certain documented contexts.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Key' }),
)

export type GooglePrivacyDlpV2Key = v.InferOutput<typeof GooglePrivacyDlpV2KeySchema>

export const GooglePrivacyDlpV2DatastoreKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entityKey: v.pipe(GooglePrivacyDlpV2KeySchema, v.description('Datastore entity key.')),
      }),
    ),
    v.description('Record key for a finding in Cloud Datastore.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DatastoreKey' }),
)

export type GooglePrivacyDlpV2DatastoreKey = v.InferOutput<
  typeof GooglePrivacyDlpV2DatastoreKeySchema
>

export const GooglePrivacyDlpV2RecordKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bigQueryKey: GooglePrivacyDlpV2BigQueryKeySchema,
        datastoreKey: GooglePrivacyDlpV2DatastoreKeySchema,
        idValues: v.pipe(
          v.array(v.string()),
          v.description(
            'Values of identifying columns in the given row. Order of values matches the order of `identifying_fields` specified in the scanning request.',
          ),
        ),
      }),
    ),
    v.description('Message for a unique key indicating a record that contains a finding.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RecordKey' }),
)

export type GooglePrivacyDlpV2RecordKey = v.InferOutput<typeof GooglePrivacyDlpV2RecordKeySchema>

export const GooglePrivacyDlpV2TableLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rowIndex: v.pipe(
          v.string(),
          v.description(
            'The zero-based index of the row where the finding is located. Only populated for resources that have a natural ordering, not BigQuery. In BigQuery, to identify the row a finding came from, populate BigQueryOptions.identifying_fields with your primary key column names and when you store the findings the value of those columns will be stored inside of Finding.',
          ),
        ),
      }),
    ),
    v.description('Location of a finding within a table.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TableLocation' }),
)

export type GooglePrivacyDlpV2TableLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2TableLocationSchema
>

export const GooglePrivacyDlpV2RecordLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldId: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Field id of the field containing the finding.'),
        ),
        recordKey: v.pipe(GooglePrivacyDlpV2RecordKeySchema, v.description('Key of the finding.')),
        tableLocation: v.pipe(
          GooglePrivacyDlpV2TableLocationSchema,
          v.description('Location within a `ContentItem.Table`.'),
        ),
      }),
    ),
    v.description('Location of a finding within a row or record.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RecordLocation' }),
)

export type GooglePrivacyDlpV2RecordLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2RecordLocationSchema
>

export const GooglePrivacyDlpV2ContentLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerName: v.pipe(
          v.string(),
          v.description(
            'Name of the container where the finding is located. The top level name is the source file name or table name. Names of some common storage containers are formatted as follows: * BigQuery tables: `{project_id}:{dataset_id}.{table_id}` * Cloud Storage files: `gs://{bucket}/{path}` * Datastore namespace: {namespace} Nested names could be absent if the embedded object has no string identifier (for example, an image contained within a document).',
          ),
        ),
        containerTimestamp: v.pipe(
          v.string(),
          v.description(
            "Finding container modification timestamp, if applicable. For Cloud Storage, this field contains the last file modification timestamp. For a BigQuery table, this field contains the last_modified_time property. For Datastore, this field isn't populated.",
          ),
        ),
        containerVersion: v.pipe(
          v.string(),
          v.description(
            'Finding container version, if available ("generation" for Cloud Storage).',
          ),
        ),
        documentLocation: v.pipe(
          GooglePrivacyDlpV2DocumentLocationSchema,
          v.description('Location data for document files.'),
        ),
        imageLocation: v.pipe(
          GooglePrivacyDlpV2ImageLocationSchema,
          v.description("Location within an image's pixels."),
        ),
        metadataLocation: v.pipe(
          GooglePrivacyDlpV2MetadataLocationSchema,
          v.description('Location within the metadata for inspected content.'),
        ),
        recordLocation: v.pipe(
          GooglePrivacyDlpV2RecordLocationSchema,
          v.description('Location within a row or record of a database table.'),
        ),
      }),
    ),
    v.description(
      'Precise location of the finding within a document, record, image, or metadata container.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ContentLocation' }),
)

export type GooglePrivacyDlpV2ContentLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2ContentLocationSchema
>

export const GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyTemplate: v.pipe(
          GooglePrivacyDlpV2DeidentifyTemplateSchema,
          v.description('Required. The DeidentifyTemplate to create.'),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        templateId: v.pipe(
          v.string(),
          v.description(
            'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          ),
        ),
      }),
    ),
    v.description('Request message for CreateDeidentifyTemplate.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CreateDeidentifyTemplateRequest' }),
)

export type GooglePrivacyDlpV2CreateDeidentifyTemplateRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2CreateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2RegexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        groupIndexes: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'The index of the submatch to extract as findings. When not specified, the entire match is returned. No more than 3 may be included.',
          ),
        ),
        pattern: v.pipe(
          v.string(),
          v.description(
            'Pattern defining the regular expression. Its syntax (https://github.com/google/re2/wiki/Syntax) can be found under the google/re2 repository on GitHub.',
          ),
        ),
      }),
    ),
    v.description('Message defining a custom regular expression.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Regex' }),
)

export type GooglePrivacyDlpV2Regex = v.InferOutput<typeof GooglePrivacyDlpV2RegexSchema>

export const GooglePrivacyDlpV2LikelihoodAdjustmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fixedLikelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description('Set the likelihood of a finding to a fixed value.'),
        ),
        relativeLikelihood: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Increase or decrease the likelihood by the specified number of levels. For example, if a finding would be `POSSIBLE` without the detection rule and `relative_likelihood` is 1, then it is upgraded to `LIKELY`, while a value of -1 would downgrade it to `UNLIKELY`. Likelihood may never drop below `VERY_UNLIKELY` or exceed `VERY_LIKELY`, so applying an adjustment of 1 followed by an adjustment of -1 when base likelihood is `VERY_LIKELY` will result in a final likelihood of `LIKELY`.',
          ),
        ),
      }),
    ),
    v.description(
      'Message for specifying an adjustment to the likelihood of a finding as part of a detection rule.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LikelihoodAdjustment' }),
)

export type GooglePrivacyDlpV2LikelihoodAdjustment = v.InferOutput<
  typeof GooglePrivacyDlpV2LikelihoodAdjustmentSchema
>

export const GooglePrivacyDlpV2ProximitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        windowAfter: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of characters after the finding to consider.'),
        ),
        windowBefore: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of characters before the finding to consider. For tabular data, if you want to modify the likelihood of an entire column of findngs, set this to 1. For more information, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
          ),
        ),
      }),
    ),
    v.description('Message for specifying a window around a finding to apply a detection rule.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Proximity' }),
)

export type GooglePrivacyDlpV2Proximity = v.InferOutput<typeof GooglePrivacyDlpV2ProximitySchema>

export const GooglePrivacyDlpV2HotwordRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hotwordRegex: v.pipe(
          GooglePrivacyDlpV2RegexSchema,
          v.description('Regular expression pattern defining what qualifies as a hotword.'),
        ),
        likelihoodAdjustment: v.pipe(
          GooglePrivacyDlpV2LikelihoodAdjustmentSchema,
          v.description('Likelihood adjustment to apply to all matching findings.'),
        ),
        proximity: v.pipe(
          GooglePrivacyDlpV2ProximitySchema,
          v.description(
            'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The finding itself will be included in the window, so that hotwords can be used to match substrings of the finding itself. Suppose you want Cloud DLP to promote the likelihood of the phone number regex "\\(\\d{3}\\) \\d{3}-\\d{4}" if the area code is known to be the area code of a company\'s office. In this case, use the hotword regex "\\(xxx\\)", where "xxx" is the area code in question. For tabular data, if you want to modify the likelihood of an entire column of findngs, see [Hotword example: Set the match likelihood of a table column] (https://cloud.google.com/dlp/docs/creating-custom-infotypes-likelihood#match-column-values).',
          ),
        ),
      }),
    ),
    v.description(
      'The rule that adjusts the likelihood of findings within a certain proximity of hotwords.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HotwordRule' }),
)

export type GooglePrivacyDlpV2HotwordRule = v.InferOutput<
  typeof GooglePrivacyDlpV2HotwordRuleSchema
>

export const GooglePrivacyDlpV2DetectionRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hotwordRule: v.pipe(
          GooglePrivacyDlpV2HotwordRuleSchema,
          v.description('Hotword-based detection rule.'),
        ),
      }),
    ),
    v.description(
      'Deprecated; use `InspectionRuleSet` instead. Rule for modifying a `CustomInfoType` to alter behavior under certain circumstances, depending on the specific details of the rule. Not supported for the `surrogate_type` custom infoType.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DetectionRule' }),
)

export type GooglePrivacyDlpV2DetectionRule = v.InferOutput<
  typeof GooglePrivacyDlpV2DetectionRuleSchema
>

export const GooglePrivacyDlpV2DictionarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudStoragePath: v.pipe(
          GooglePrivacyDlpV2CloudStoragePathSchema,
          v.description(
            'Newline-delimited file of words in Cloud Storage. Only a single file is accepted.',
          ),
        ),
        wordList: v.pipe(
          GooglePrivacyDlpV2WordListSchema,
          v.description('List of words or phrases to search for.'),
        ),
      }),
    ),
    v.description(
      'Custom information type based on a dictionary of words or phrases. This can be used to match sensitive information specific to the data, such as a list of employee IDs or job titles. Dictionary words are case-insensitive and all characters other than letters and digits in the unicode [Basic Multilingual Plane](https://en.wikipedia.org/wiki/Plane_%28Unicode%29#Basic_Multilingual_Plane) will be replaced with whitespace when scanning for matches, so the dictionary phrase "Sam Johnson" will match all three phrases "sam johnson", "Sam, Johnson", and "Sam (Johnson)". Additionally, the characters surrounding any match must be of a different type than the adjacent characters within the word, so letters must be next to non-letters and digits next to non-digits. For example, the dictionary word "jen" will match the first three letters of the text "jen123" but will return no matches for "jennifer". Dictionary words containing a large number of characters that are not letters or digits may result in unexpected findings because such characters are treated as whitespace. The [limits](https://cloud.google.com/dlp/limits) page contains details about the size limits of dictionaries. For dictionaries that do not fit within these constraints, consider using `LargeCustomDictionaryConfig` in the `StoredInfoType` API.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Dictionary' }),
)

export type GooglePrivacyDlpV2Dictionary = v.InferOutput<typeof GooglePrivacyDlpV2DictionarySchema>

export const GooglePrivacyDlpV2StoredTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description(
            'Timestamp indicating when the version of the `StoredInfoType` used for inspection was created. Output-only field, populated by the system.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Resource name of the requested `StoredInfoType`, for example `organizations/433245324/storedInfoTypes/432452342` or `projects/project-id/storedInfoTypes/432452342`.',
          ),
        ),
      }),
    ),
    v.description('A reference to a StoredInfoType to use with scanning.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StoredType' }),
)

export type GooglePrivacyDlpV2StoredType = v.InferOutput<typeof GooglePrivacyDlpV2StoredTypeSchema>

export const GooglePrivacyDlpV2SurrogateTypeSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Message for detecting output from deidentification transformations such as [`CryptoReplaceFfxFpeConfig`](https://cloud.google.com/dlp/docs/reference/rest/v2/organizations.deidentifyTemplates#cryptoreplaceffxfpeconfig). These types of transformations are those that perform pseudonymization, thereby producing a "surrogate" as output. This should be used in conjunction with a field on the transformation such as `surrogate_info_type`. This CustomInfoType does not support the use of `detection_rules`.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2SurrogateType' }),
)

export type GooglePrivacyDlpV2SurrogateType = v.InferOutput<
  typeof GooglePrivacyDlpV2SurrogateTypeSchema
>

export const GooglePrivacyDlpV2CustomInfoTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detectionRules: v.pipe(
          v.array(GooglePrivacyDlpV2DetectionRuleSchema),
          v.description(
            'Set of detection rules to apply to all findings of this CustomInfoType. Rules are applied in order that they are specified. Not supported for the `surrogate_type` CustomInfoType.',
          ),
        ),
        dictionary: v.pipe(
          GooglePrivacyDlpV2DictionarySchema,
          v.description('A list of phrases to detect as a CustomInfoType.'),
        ),
        exclusionType: v.pipe(
          v.picklist(['EXCLUSION_TYPE_UNSPECIFIED', 'EXCLUSION_TYPE_EXCLUDE']),
          v.description(
            'If set to EXCLUSION_TYPE_EXCLUDE this infoType will not cause a finding to be returned. It still can be used for rules matching.',
          ),
        ),
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            'CustomInfoType can either be a new infoType, or an extension of built-in infoType, when the name matches one of existing infoTypes and that infoType is specified in `InspectContent.info_types` field. Specifying the latter adds findings to the one detected by the system. If built-in info type is not specified in `InspectContent.info_types` list then the name is treated as a custom info type.',
          ),
        ),
        likelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description(
            'Likelihood to return for this CustomInfoType. This base value can be altered by a detection rule if the finding meets the criteria specified by the rule. Defaults to `VERY_LIKELY` if not specified.',
          ),
        ),
        regex: v.pipe(
          GooglePrivacyDlpV2RegexSchema,
          v.description('Regular expression based CustomInfoType.'),
        ),
        storedType: v.pipe(
          GooglePrivacyDlpV2StoredTypeSchema,
          v.description(
            'Load an existing `StoredInfoType` resource for use in `InspectDataSource`. Not currently supported in `InspectContent`.',
          ),
        ),
        surrogateType: v.pipe(
          GooglePrivacyDlpV2SurrogateTypeSchema,
          v.description(
            'Message for detecting output from deidentification transformations that support reversing.',
          ),
        ),
      }),
    ),
    v.description(
      'Custom information type provided by the user. Used to find domain-specific sensitive information configurable to the data in question.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CustomInfoType' }),
)

export type GooglePrivacyDlpV2CustomInfoType = v.InferOutput<
  typeof GooglePrivacyDlpV2CustomInfoTypeSchema
>

export const GooglePrivacyDlpV2InfoTypeLimitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            'Type of information the findings limit applies to. Only one limit per info_type should be provided. If InfoTypeLimit does not have an info_type, the DLP API applies the limit against all info_types that are found but not specified in another InfoTypeLimit.',
          ),
        ),
        maxFindings: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Max findings limit for the given infoType.'),
        ),
      }),
    ),
    v.description(
      'Max findings configuration per infoType, per content item or long running DlpJob.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoTypeLimit' }),
)

export type GooglePrivacyDlpV2InfoTypeLimit = v.InferOutput<
  typeof GooglePrivacyDlpV2InfoTypeLimitSchema
>

export const GooglePrivacyDlpV2FindingLimitsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxFindingsPerInfoType: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeLimitSchema),
          v.description('Configuration of findings limit given for specified infoTypes.'),
        ),
        maxFindingsPerItem: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Max number of findings that are returned for each item scanned. When set within an InspectContentRequest, this field is ignored. This value isn't a hard limit. If the number of findings for an item reaches this limit, the inspection of that item ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns for the item can be multiple times higher than this value.",
          ),
        ),
        maxFindingsPerRequest: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Max number of findings that are returned per request or job. If you set this field in an InspectContentRequest, the resulting maximum value is the value that you set or 3,000, whichever is lower. This value isn't a hard limit. If an inspection reaches this limit, the inspection ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than this value.",
          ),
        ),
      }),
    ),
    v.description(
      "Configuration to control the number of findings returned for inspection. This is not used for de-identification or data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2FindingLimits' }),
)

export type GooglePrivacyDlpV2FindingLimits = v.InferOutput<
  typeof GooglePrivacyDlpV2FindingLimitsSchema
>

export const GooglePrivacyDlpV2ExcludeByHotwordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hotwordRegex: v.pipe(
          GooglePrivacyDlpV2RegexSchema,
          v.description('Regular expression pattern defining what qualifies as a hotword.'),
        ),
        proximity: v.pipe(
          GooglePrivacyDlpV2ProximitySchema,
          v.description(
            'Range of characters within which the entire hotword must reside. The total length of the window cannot exceed 1000 characters. The windowBefore property in proximity should be set to 1 if the hotword needs to be included in a column header.',
          ),
        ),
      }),
    ),
    v.description(
      'The rule to exclude findings based on a hotword. For record inspection of tables, column names are considered hotwords. An example of this is to exclude a finding if it belongs to a BigQuery column that matches a specific pattern.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ExcludeByHotword' }),
)

export type GooglePrivacyDlpV2ExcludeByHotword = v.InferOutput<
  typeof GooglePrivacyDlpV2ExcludeByHotwordSchema
>

export const GooglePrivacyDlpV2ExcludeInfoTypesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        infoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeSchema),
          v.description(
            'InfoType list in ExclusionRule rule drops a finding when it overlaps or contained within with a finding of an infoType from this list. For example, for `InspectionRuleSet.info_types` containing "PHONE_NUMBER"` and `exclusion_rule` containing `exclude_info_types.info_types` with "EMAIL_ADDRESS" the phone number findings are dropped if they overlap with EMAIL_ADDRESS finding. That leads to "555-222-2222@example.org" to generate only a single finding, namely email address.',
          ),
        ),
      }),
    ),
    v.description('List of excluded infoTypes.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ExcludeInfoTypes' }),
)

export type GooglePrivacyDlpV2ExcludeInfoTypes = v.InferOutput<
  typeof GooglePrivacyDlpV2ExcludeInfoTypesSchema
>

export const GooglePrivacyDlpV2ExclusionRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dictionary: v.pipe(
          GooglePrivacyDlpV2DictionarySchema,
          v.description('Dictionary which defines the rule.'),
        ),
        excludeByHotword: v.pipe(
          GooglePrivacyDlpV2ExcludeByHotwordSchema,
          v.description(
            'Drop if the hotword rule is contained in the proximate context. For tabular data, the context includes the column name.',
          ),
        ),
        excludeInfoTypes: v.pipe(
          GooglePrivacyDlpV2ExcludeInfoTypesSchema,
          v.description('Set of infoTypes for which findings would affect this rule.'),
        ),
        matchingType: v.pipe(
          v.picklist([
            'MATCHING_TYPE_UNSPECIFIED',
            'MATCHING_TYPE_FULL_MATCH',
            'MATCHING_TYPE_PARTIAL_MATCH',
            'MATCHING_TYPE_INVERSE_MATCH',
          ]),
          v.description('How the rule is applied, see MatchingType documentation for details.'),
        ),
        regex: v.pipe(
          GooglePrivacyDlpV2RegexSchema,
          v.description('Regular expression which defines the rule.'),
        ),
      }),
    ),
    v.description(
      'The rule that specifies conditions when findings of infoTypes specified in `InspectionRuleSet` are removed from results.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ExclusionRule' }),
)

export type GooglePrivacyDlpV2ExclusionRule = v.InferOutput<
  typeof GooglePrivacyDlpV2ExclusionRuleSchema
>

export const GooglePrivacyDlpV2InspectionRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exclusionRule: v.pipe(
          GooglePrivacyDlpV2ExclusionRuleSchema,
          v.description('Exclusion rule.'),
        ),
        hotwordRule: v.pipe(
          GooglePrivacyDlpV2HotwordRuleSchema,
          v.description('Hotword-based detection rule.'),
        ),
      }),
    ),
    v.description(
      'A single inspection rule to be applied to infoTypes, specified in `InspectionRuleSet`.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectionRule' }),
)

export type GooglePrivacyDlpV2InspectionRule = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectionRuleSchema
>

export const GooglePrivacyDlpV2InspectionRuleSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        infoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeSchema),
          v.description('List of infoTypes this rule set is applied to.'),
        ),
        rules: v.pipe(
          v.array(GooglePrivacyDlpV2InspectionRuleSchema),
          v.description('Set of rules to be applied to infoTypes. The rules are applied in order.'),
        ),
      }),
    ),
    v.description(
      'Rule set for modifying a set of infoTypes to alter behavior under certain circumstances, depending on the specific details of the rules within the set.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectionRuleSet' }),
)

export type GooglePrivacyDlpV2InspectionRuleSet = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectionRuleSetSchema
>

export const GooglePrivacyDlpV2InspectConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentOptions: v.pipe(
          v.array(v.picklist(['CONTENT_UNSPECIFIED', 'CONTENT_TEXT', 'CONTENT_IMAGE'])),
          v.description('Deprecated and unused.'),
        ),
        customInfoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2CustomInfoTypeSchema),
          v.description(
            'CustomInfoTypes provided by the user. See https://cloud.google.com/dlp/docs/creating-custom-infotypes to learn more.',
          ),
        ),
        excludeInfoTypes: v.pipe(
          v.boolean(),
          v.description(
            'When true, excludes type information of the findings. This is not used for data profiling.',
          ),
        ),
        includeQuote: v.pipe(
          v.boolean(),
          v.description(
            'When true, a contextual quote from the data that triggered a finding is included in the response; see Finding.quote. This is not used for data profiling.',
          ),
        ),
        infoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeSchema),
          v.description(
            'Restricts what info_types to look for. The values must correspond to InfoType values returned by ListInfoTypes or listed at https://cloud.google.com/dlp/docs/infotypes-reference. When no InfoTypes or CustomInfoTypes are specified in a request, the system may automatically choose what detectors to run. By default this may be all types, but may change over time as detectors are updated. If you need precise control and predictability as to what detectors are run you should specify specific InfoTypes listed in the reference, otherwise a default list will be used, which may change over time.',
          ),
        ),
        limits: v.pipe(
          GooglePrivacyDlpV2FindingLimitsSchema,
          v.description(
            "Configuration to control the number of findings returned. This is not used for data profiling. When redacting sensitive data from images, finding limits don't apply. They can cause unexpected or inconsistent results, where only some data is redacted. Don't include finding limits in RedactImage requests. Otherwise, Cloud DLP returns an error. When set within an InspectJobConfig, the specified maximum values aren't hard limits. If an inspection job reaches these limits, the job ends gradually, not abruptly. Therefore, the actual number of findings that Cloud DLP returns can be multiple times higher than these maximum values.",
          ),
        ),
        minLikelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description(
            'Only returns findings equal or above this threshold. The default is POSSIBLE. See https://cloud.google.com/dlp/docs/likelihood to learn more.',
          ),
        ),
        ruleSet: v.pipe(
          v.array(GooglePrivacyDlpV2InspectionRuleSetSchema),
          v.description(
            'Set of rules to apply to the findings for this InspectConfig. Exclusion rules, contained in the set are executed in the end, other rules are executed in the order they are specified for each info type.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration description of the scanning process. When used with redactContent only info_types and min_likelihood are currently used.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectConfig' }),
)

export type GooglePrivacyDlpV2InspectConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectConfigSchema
>

export const GooglePrivacyDlpV2KindExpressionSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ name: v.pipe(v.string(), v.description('The name of the kind.')) })),
    v.description('A representation of a Datastore kind.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2KindExpression' }),
)

export type GooglePrivacyDlpV2KindExpression = v.InferOutput<
  typeof GooglePrivacyDlpV2KindExpressionSchema
>

export const GooglePrivacyDlpV2DatastoreOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kind: v.pipe(GooglePrivacyDlpV2KindExpressionSchema, v.description('The kind to process.')),
        partitionId: v.pipe(
          GooglePrivacyDlpV2PartitionIdSchema,
          v.description(
            'A partition ID identifies a grouping of entities. The grouping is always by project and namespace, however the namespace ID may be empty.',
          ),
        ),
      }),
    ),
    v.description('Options defining a data set within Google Cloud Datastore.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DatastoreOptions' }),
)

export type GooglePrivacyDlpV2DatastoreOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2DatastoreOptionsSchema
>

export const GooglePrivacyDlpV2TableOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        identifyingFields: v.pipe(
          v.array(GooglePrivacyDlpV2FieldIdSchema),
          v.description(
            "The columns that are the primary keys for table objects included in ContentItem. A copy of this cell's value will stored alongside alongside each finding so that the finding can be traced to the specific row it came from. No more than 3 may be provided.",
          ),
        ),
      }),
    ),
    v.description('Instructions regarding the table content being inspected.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TableOptions' }),
)

export type GooglePrivacyDlpV2TableOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2TableOptionsSchema
>

export const GooglePrivacyDlpV2HybridOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'A short description of where the data is coming from. Will be stored once in the job. 256 max length.',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'To organize findings, these labels will be added to each finding. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
          ),
        ),
        requiredFindingLabelKeys: v.pipe(
          v.array(v.string()),
          v.description(
            "These are labels that each inspection request must include within their 'finding_labels' map. Request may contain others, but any missing one of these will be rejected. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. No more than 10 keys can be required.",
          ),
        ),
        tableOptions: v.pipe(
          GooglePrivacyDlpV2TableOptionsSchema,
          v.description(
            'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration to control jobs where the content being inspected is outside of Google Cloud Platform.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HybridOptions' }),
)

export type GooglePrivacyDlpV2HybridOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2HybridOptionsSchema
>

export const GooglePrivacyDlpV2TimespanConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableAutoPopulationOfTimespanConfig: v.pipe(
          v.boolean(),
          v.description(
            'When the job is started by a JobTrigger we will automatically figure out a valid start_time to avoid scanning files that have not been modified since the last time the JobTrigger executed. This will be based on the time of the execution of the last run of the JobTrigger or the timespan end_time used in the last run of the JobTrigger.',
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.description(
            'Exclude files, tables, or rows newer than this value. If not set, no upper time limit is applied.',
          ),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Exclude files, tables, or rows older than this value. If not set, no lower time limit is applied.',
          ),
        ),
        timestampField: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description(
            'Specification of the field containing the timestamp of scanned items. Used for data sources like Datastore and BigQuery. *For BigQuery* If this value is not specified and the table was modified between the given start and end times, the entire table will be scanned. If this value is specified, then rows are filtered based on the given start and end times. Rows with a `NULL` value in the provided BigQuery column are skipped. Valid data types of the provided BigQuery column are: `INTEGER`, `DATE`, `TIMESTAMP`, and `DATETIME`. If your BigQuery table is [partitioned at ingestion time](https://cloud.google.com/bigquery/docs/partitioned-tables#ingestion_time), you can use any of the following pseudo-columns as your timestamp field. When used with Cloud DLP, these pseudo-column names are case sensitive. - _PARTITIONTIME - _PARTITIONDATE - _PARTITION_LOAD_TIME *For Datastore* If this value is specified, then entities are filtered based on the given start and end times. If an entity does not contain the provided timestamp property or contains empty or invalid values, then it is included. Valid data types of the provided timestamp property are: `TIMESTAMP`. See the [known issue](https://cloud.google.com/dlp/docs/known-issues#bq-timespan) related to this operation.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration of the timespan of the items to include in scanning. Currently only supported when inspecting Cloud Storage and BigQuery.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TimespanConfig' }),
)

export type GooglePrivacyDlpV2TimespanConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2TimespanConfigSchema
>

export const GooglePrivacyDlpV2StorageConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bigQueryOptions: v.pipe(
          GooglePrivacyDlpV2BigQueryOptionsSchema,
          v.description('BigQuery options.'),
        ),
        cloudStorageOptions: v.pipe(
          GooglePrivacyDlpV2CloudStorageOptionsSchema,
          v.description('Cloud Storage options.'),
        ),
        datastoreOptions: v.pipe(
          GooglePrivacyDlpV2DatastoreOptionsSchema,
          v.description('Google Cloud Datastore options.'),
        ),
        hybridOptions: v.pipe(
          GooglePrivacyDlpV2HybridOptionsSchema,
          v.description('Hybrid inspection options.'),
        ),
        timespanConfig: GooglePrivacyDlpV2TimespanConfigSchema,
      }),
    ),
    v.description('Shared message indicating Cloud storage type.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StorageConfig' }),
)

export type GooglePrivacyDlpV2StorageConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2StorageConfigSchema
>

export const GooglePrivacyDlpV2InspectJobConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actions: v.pipe(
          v.array(GooglePrivacyDlpV2ActionSchema),
          v.description('Actions to execute at the completion of the job.'),
        ),
        inspectConfig: v.pipe(
          GooglePrivacyDlpV2InspectConfigSchema,
          v.description('How and what to scan for.'),
        ),
        inspectTemplateName: v.pipe(
          v.string(),
          v.description(
            'If provided, will be used as the default for all values in InspectConfig. `inspect_config` will be merged into the values persisted as part of the template.',
          ),
        ),
        storageConfig: v.pipe(
          GooglePrivacyDlpV2StorageConfigSchema,
          v.description('The data to scan.'),
        ),
      }),
    ),
    v.description('Controls what and how to inspect for findings.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectJobConfig' }),
)

export type GooglePrivacyDlpV2InspectJobConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectJobConfigSchema
>

export const GooglePrivacyDlpV2CreateDlpJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inspectJob: v.pipe(
          GooglePrivacyDlpV2InspectJobConfigSchema,
          v.description('An inspection job scans a storage repository for InfoTypes.'),
        ),
        jobId: v.pipe(
          v.string(),
          v.description(
            'The job id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          ),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        riskJob: v.pipe(
          GooglePrivacyDlpV2RiskAnalysisJobConfigSchema,
          v.description(
            'A risk analysis job calculates re-identification risk metrics for a BigQuery table.',
          ),
        ),
      }),
    ),
    v.description(
      'Request message for CreateDlpJobRequest. Used to initiate long running jobs such as calculating risk metrics or inspecting Google Cloud Storage.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CreateDlpJobRequest' }),
)

export type GooglePrivacyDlpV2CreateDlpJobRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2CreateDlpJobRequestSchema
>

export const GooglePrivacyDlpV2InspectTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The creation timestamp of an inspectTemplate.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(v.string(), v.description('Short description (max 256 chars).')),
        displayName: v.pipe(v.string(), v.description('Display name (max 256 chars).')),
        inspectConfig: v.pipe(
          GooglePrivacyDlpV2InspectConfigSchema,
          v.description('The core content of the template. Configuration of the scanning process.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The template name. The template will have one of the following formats: `projects/PROJECT_ID/inspectTemplates/TEMPLATE_ID` OR `organizations/ORGANIZATION_ID/inspectTemplates/TEMPLATE_ID`;',
          ),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The last update timestamp of an inspectTemplate.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The inspectTemplate contains a configuration (set of types of sensitive data to be detected) to be used anywhere you otherwise would normally specify InspectConfig. See https://cloud.google.com/dlp/docs/concepts-templates to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectTemplate' }),
)

export type GooglePrivacyDlpV2InspectTemplate = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectTemplateSchema
>

export const GooglePrivacyDlpV2CreateInspectTemplateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inspectTemplate: v.pipe(
          GooglePrivacyDlpV2InspectTemplateSchema,
          v.description('Required. The InspectTemplate to create.'),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        templateId: v.pipe(
          v.string(),
          v.description(
            'The template id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          ),
        ),
      }),
    ),
    v.description('Request message for CreateInspectTemplate.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CreateInspectTemplateRequest' }),
)

export type GooglePrivacyDlpV2CreateInspectTemplateRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2CreateInspectTemplateRequestSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GoogleRpcStatus' }),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GooglePrivacyDlpV2ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        details: v.pipe(GoogleRpcStatusSchema, v.description('Detailed error codes and messages.')),
        timestamps: v.pipe(v.array(v.string()), v.description('The times the error occurred.')),
      }),
    ),
    v.description(
      'Details information about an error encountered during job execution or the results of an unsuccessful activation of the JobTrigger.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Error' }),
)

export type GooglePrivacyDlpV2Error = v.InferOutput<typeof GooglePrivacyDlpV2ErrorSchema>

export const GooglePrivacyDlpV2ManualSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Job trigger option for hybrid jobs. Jobs must be manually created and finished.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Manual' }),
)

export type GooglePrivacyDlpV2Manual = v.InferOutput<typeof GooglePrivacyDlpV2ManualSchema>

export const GooglePrivacyDlpV2ScheduleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recurrencePeriodDuration: v.pipe(
          v.string(),
          v.description(
            'With this option a job is started on a regular periodic basis. For example: every day (86400 seconds). A scheduled start time will be skipped if the previous execution has not ended when its scheduled time occurs. This value must be set to a time duration greater than or equal to 1 day and can be no longer than 60 days.',
          ),
        ),
      }),
    ),
    v.description('Schedule for inspect job triggers.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Schedule' }),
)

export type GooglePrivacyDlpV2Schedule = v.InferOutput<typeof GooglePrivacyDlpV2ScheduleSchema>

export const GooglePrivacyDlpV2TriggerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        manual: v.pipe(
          GooglePrivacyDlpV2ManualSchema,
          v.description('For use with hybrid jobs. Jobs must be manually created and finished.'),
        ),
        schedule: v.pipe(
          GooglePrivacyDlpV2ScheduleSchema,
          v.description('Create a job on a repeating basis based on the elapse of time.'),
        ),
      }),
    ),
    v.description('What event needs to occur for a new job to be started.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Trigger' }),
)

export type GooglePrivacyDlpV2Trigger = v.InferOutput<typeof GooglePrivacyDlpV2TriggerSchema>

export const GooglePrivacyDlpV2JobTriggerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The creation timestamp of a triggeredJob.'),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(v.string(), v.description('User provided description (max 256 chars)')),
        displayName: v.pipe(v.string(), v.description('Display name (max 100 chars)')),
        errors: v.pipe(
          v.array(GooglePrivacyDlpV2ErrorSchema),
          v.description(
            'Output only. A stream of errors encountered when the trigger was activated. Repeated errors may result in the JobTrigger automatically being paused. Will return the last 100 errors. Whenever the JobTrigger is modified this list will be cleared.',
          ),
          v.metadata({ readOnly: true }),
        ),
        inspectJob: v.pipe(
          GooglePrivacyDlpV2InspectJobConfigSchema,
          v.description('For inspect jobs, a snapshot of the configuration.'),
        ),
        lastRunTime: v.pipe(
          v.string(),
          v.description('Output only. The timestamp of the last time this trigger executed.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Unique resource name for the triggeredJob, assigned by the service when the triggeredJob is created, for example `projects/dlp-test-project/jobTriggers/53234423`.',
          ),
        ),
        status: v.pipe(
          v.picklist(['STATUS_UNSPECIFIED', 'HEALTHY', 'PAUSED', 'CANCELLED']),
          v.description('Required. A status for this trigger.'),
        ),
        triggers: v.pipe(
          v.array(GooglePrivacyDlpV2TriggerSchema),
          v.description(
            "A list of triggers which will be OR'ed together. Only one in the list needs to trigger for a job to be started. The list may contain only a single Schedule trigger and must have at least one object.",
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The last update timestamp of a triggeredJob.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Contains a configuration to make dlp api calls on a repeating basis. See https://cloud.google.com/dlp/docs/concepts-job-triggers to learn more.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2JobTrigger' }),
)

export type GooglePrivacyDlpV2JobTrigger = v.InferOutput<typeof GooglePrivacyDlpV2JobTriggerSchema>

export const GooglePrivacyDlpV2CreateJobTriggerRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobTrigger: v.pipe(
          GooglePrivacyDlpV2JobTriggerSchema,
          v.description('Required. The JobTrigger to create.'),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        triggerId: v.pipe(
          v.string(),
          v.description(
            'The trigger id can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          ),
        ),
      }),
    ),
    v.description('Request message for CreateJobTrigger.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CreateJobTriggerRequest' }),
)

export type GooglePrivacyDlpV2CreateJobTriggerRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2CreateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bigQueryField: v.pipe(
          GooglePrivacyDlpV2BigQueryFieldSchema,
          v.description(
            'Field in a BigQuery table where each cell represents a dictionary phrase.',
          ),
        ),
        cloudStorageFileSet: v.pipe(
          GooglePrivacyDlpV2CloudStorageFileSetSchema,
          v.description('Set of files containing newline-delimited lists of dictionary phrases.'),
        ),
        outputPath: v.pipe(
          GooglePrivacyDlpV2CloudStoragePathSchema,
          v.description(
            'Location to store dictionary artifacts in Cloud Storage. These files will only be accessible by project owners and the DLP API. If any of these artifacts are modified, the dictionary is considered invalid and can no longer be used.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration for a custom dictionary created from a data source of any size up to the maximum size defined in the [limits](https://cloud.google.com/dlp/limits) page. The artifacts of dictionary creation are stored in the specified Cloud Storage location. Consider using `CustomInfoType.Dictionary` for smaller dictionaries that satisfy the size requirements.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LargeCustomDictionaryConfig' }),
)

export type GooglePrivacyDlpV2LargeCustomDictionaryConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Description of the StoredInfoType (max 256 characters).'),
        ),
        dictionary: v.pipe(
          GooglePrivacyDlpV2DictionarySchema,
          v.description('Store dictionary-based CustomInfoType.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Display name of the StoredInfoType (max 256 characters).'),
        ),
        largeCustomDictionary: v.pipe(
          GooglePrivacyDlpV2LargeCustomDictionaryConfigSchema,
          v.description('StoredInfoType where findings are defined by a dictionary of phrases.'),
        ),
        regex: v.pipe(
          GooglePrivacyDlpV2RegexSchema,
          v.description('Store regular expression-based StoredInfoType.'),
        ),
      }),
    ),
    v.description(
      'Configuration for stored infoTypes. All fields and subfield are provided by the user. For more information, see https://cloud.google.com/dlp/docs/creating-custom-infotypes.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StoredInfoTypeConfig' }),
)

export type GooglePrivacyDlpV2StoredInfoTypeConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2StoredInfoTypeConfigSchema
>

export const GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
          v.description('Required. Configuration of the storedInfoType to create.'),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        storedInfoTypeId: v.pipe(
          v.string(),
          v.description(
            'The storedInfoType ID can contain uppercase and lowercase letters, numbers, and hyphens; that is, it must match the regular expression: `[a-zA-Z\\d-_]+`. The maximum length is 100 characters. Can be empty to allow the system to generate one.',
          ),
        ),
      }),
    ),
    v.description('Request message for CreateStoredInfoType.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2CreateStoredInfoTypeRequest' }),
)

export type GooglePrivacyDlpV2CreateStoredInfoTypeRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2CreateStoredInfoTypeRequestSchema
>

export const GooglePrivacyDlpV2ExportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        profileTable: v.pipe(
          GooglePrivacyDlpV2BigQueryTableSchema,
          v.description(
            'Store all table and column profiles in an existing table or a new table in an existing dataset. Each re-generation will result in a new row in BigQuery.',
          ),
        ),
      }),
    ),
    v.description(
      'If set, the detailed data profiles will be persisted to the location of your choice whenever updated.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Export' }),
)

export type GooglePrivacyDlpV2Export = v.InferOutput<typeof GooglePrivacyDlpV2ExportSchema>

export const GooglePrivacyDlpV2PubSubConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        minimumRiskScore: v.pipe(
          v.picklist(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH']),
          v.description('The minimum data risk score that triggers the condition.'),
        ),
        minimumSensitivityScore: v.pipe(
          v.picklist(['PROFILE_SCORE_BUCKET_UNSPECIFIED', 'HIGH', 'MEDIUM_OR_HIGH']),
          v.description('The minimum sensitivity level that triggers the condition.'),
        ),
      }),
    ),
    v.description('A condition consisting of a value.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PubSubCondition' }),
)

export type GooglePrivacyDlpV2PubSubCondition = v.InferOutput<
  typeof GooglePrivacyDlpV2PubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubExpressionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conditions: v.pipe(
          v.array(GooglePrivacyDlpV2PubSubConditionSchema),
          v.description('Conditions to apply to the expression.'),
        ),
        logicalOperator: v.pipe(
          v.picklist(['LOGICAL_OPERATOR_UNSPECIFIED', 'OR', 'AND']),
          v.description('The operator to apply to the collection of conditions.'),
        ),
      }),
    ),
    v.description('An expression, consisting of an operator and conditions.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PubSubExpressions' }),
)

export type GooglePrivacyDlpV2PubSubExpressions = v.InferOutput<
  typeof GooglePrivacyDlpV2PubSubExpressionsSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expressions: v.pipe(
          GooglePrivacyDlpV2PubSubExpressionsSchema,
          v.description('An expression.'),
        ),
      }),
    ),
    v.description('A condition for determining whether a Pub/Sub should be triggered.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DataProfilePubSubCondition' }),
)

export type GooglePrivacyDlpV2DataProfilePubSubCondition = v.InferOutput<
  typeof GooglePrivacyDlpV2DataProfilePubSubConditionSchema
>

export const GooglePrivacyDlpV2PubSubNotificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detailOfMessage: v.pipe(
          v.picklist(['DETAIL_LEVEL_UNSPECIFIED', 'TABLE_PROFILE', 'RESOURCE_NAME']),
          v.description(
            'How much data to include in the Pub/Sub message. If the user wishes to limit the size of the message, they can use resource_name and fetch the profile fields they wish to. Per table profile (not per column).',
          ),
        ),
        event: v.pipe(
          v.picklist([
            'EVENT_TYPE_UNSPECIFIED',
            'NEW_PROFILE',
            'CHANGED_PROFILE',
            'SCORE_INCREASED',
            'ERROR_CHANGED',
          ]),
          v.description(
            'The type of event that triggers a Pub/Sub. At most one `PubSubNotification` per EventType is permitted.',
          ),
        ),
        pubsubCondition: v.pipe(
          GooglePrivacyDlpV2DataProfilePubSubConditionSchema,
          v.description(
            'Conditions (e.g., data risk or sensitivity level) for triggering a Pub/Sub.',
          ),
        ),
        topic: v.pipe(
          v.string(),
          v.description(
            'Cloud Pub/Sub topic to send notifications to. Format is projects/{project}/topics/{topic}.',
          ),
        ),
      }),
    ),
    v.description(
      'Send a Pub/Sub message into the given Pub/Sub topic to connect other systems to data profile generation. The message payload data will be the byte serialization of `DataProfilePubSubMessage`.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2PubSubNotification' }),
)

export type GooglePrivacyDlpV2PubSubNotification = v.InferOutput<
  typeof GooglePrivacyDlpV2PubSubNotificationSchema
>

export const GooglePrivacyDlpV2DataProfileActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportData: v.pipe(
          GooglePrivacyDlpV2ExportSchema,
          v.description('Export data profiles into a provided location.'),
        ),
        pubSubNotification: v.pipe(
          GooglePrivacyDlpV2PubSubNotificationSchema,
          v.description('Publish a message into the Pub/Sub topic.'),
        ),
      }),
    ),
    v.description('A task to execute when a data profile has been generated.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DataProfileAction' }),
)

export type GooglePrivacyDlpV2DataProfileAction = v.InferOutput<
  typeof GooglePrivacyDlpV2DataProfileActionSchema
>

export const GooglePrivacyDlpV2DataProfileLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        folderId: v.pipe(
          v.string(),
          v.description('The ID of the Folder within an organization to scan.'),
        ),
        organizationId: v.pipe(v.string(), v.description('The ID of an organization to scan.')),
      }),
    ),
    v.description('The data that will be profiled.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DataProfileLocation' }),
)

export type GooglePrivacyDlpV2DataProfileLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2DataProfileLocationSchema
>

export const GooglePrivacyDlpV2DataProfileJobConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataProfileActions: v.pipe(
          v.array(GooglePrivacyDlpV2DataProfileActionSchema),
          v.description('Actions to execute at the completion of the job.'),
        ),
        inspectTemplates: v.pipe(
          v.array(v.string()),
          v.description(
            'Detection logic for profile generation. Not all template features are used by profiles. FindingLimits, include_quote and exclude_info_types have no impact on data profiling. Multiple templates may be provided if there is data in multiple regions. At most one template must be specified per-region (including "global"). Each region is scanned using the applicable template. If no region-specific template is specified, but a "global" template is specified, it will be copied to that region and used instead. If no global or region-specific template is provided for a region with data, that region\'s data will not be scanned. For more information, see https://cloud.google.com/dlp/docs/data-profiles#data_residency.',
          ),
        ),
        location: v.pipe(
          GooglePrivacyDlpV2DataProfileLocationSchema,
          v.description('The data to scan.'),
        ),
        projectId: v.pipe(
          v.string(),
          v.description(
            'The project that will run the scan. The DLP service account that exists within this project must have access to all resources that are profiled, and the Cloud DLP API must be enabled.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration for setting up a job to scan resources for profile generation. Only one data profile configuration may exist per organization, folder, or project. The generated data profiles are retained according to the [data retention policy] (https://cloud.google.com/dlp/docs/data-profiles#retention).',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DataProfileJobConfig' }),
)

export type GooglePrivacyDlpV2DataProfileJobConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2DataProfileJobConfigSchema
>

export const GooglePrivacyDlpV2DataProfileConfigSnapshotSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataProfileJob: v.pipe(
          GooglePrivacyDlpV2DataProfileJobConfigSchema,
          v.description('A copy of the configuration used to generate this profile.'),
        ),
        inspectConfig: v.pipe(
          GooglePrivacyDlpV2InspectConfigSchema,
          v.description(
            'A copy of the inspection config used to generate this profile. This is a copy of the inspect_template specified in `DataProfileJobConfig`.',
          ),
        ),
      }),
    ),
    v.description('Snapshot of the configurations used to generate the profile.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DataProfileConfigSnapshot' }),
)

export type GooglePrivacyDlpV2DataProfileConfigSnapshot = v.InferOutput<
  typeof GooglePrivacyDlpV2DataProfileConfigSnapshotSchema
>

export const GooglePrivacyDlpV2DataRiskLevelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.picklist(['RISK_SCORE_UNSPECIFIED', 'RISK_LOW', 'RISK_MODERATE', 'RISK_HIGH']),
          v.description('The score applied to the resource.'),
        ),
      }),
    ),
    v.description(
      'Score is a summary of all elements in the data profile. A higher number means more risk.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DataRiskLevel' }),
)

export type GooglePrivacyDlpV2DataRiskLevel = v.InferOutput<
  typeof GooglePrivacyDlpV2DataRiskLevelSchema
>

export const GooglePrivacyDlpV2OtherInfoTypeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimatedPrevalence: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Approximate percentage of non-null rows that contained data detected by this infotype.',
          ),
        ),
        infoType: v.pipe(GooglePrivacyDlpV2InfoTypeSchema, v.description('The other infoType.')),
      }),
    ),
    v.description('Infotype details for other infoTypes found within a column.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2OtherInfoTypeSummary' }),
)

export type GooglePrivacyDlpV2OtherInfoTypeSummary = v.InferOutput<
  typeof GooglePrivacyDlpV2OtherInfoTypeSummarySchema
>

export const GooglePrivacyDlpV2InfoTypeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimatedPrevalence: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Not populated for predicted infotypes.'),
        ),
        infoType: v.pipe(GooglePrivacyDlpV2InfoTypeSchema, v.description('The infoType.')),
      }),
    ),
    v.description('The infoType details for this column.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoTypeSummary' }),
)

export type GooglePrivacyDlpV2InfoTypeSummary = v.InferOutput<
  typeof GooglePrivacyDlpV2InfoTypeSummarySchema
>

export const GooglePrivacyDlpV2ProfileStatusSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        GoogleRpcStatusSchema,
        v.description('Profiling status code and optional message'),
      ),
      timestamp: v.pipe(
        v.string(),
        v.description('Time when the profile generation status was updated'),
      ),
    }),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ProfileStatus' }),
)

export type GooglePrivacyDlpV2ProfileStatus = v.InferOutput<
  typeof GooglePrivacyDlpV2ProfileStatusSchema
>

export const GooglePrivacyDlpV2SensitivityScoreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        score: v.pipe(
          v.picklist([
            'SENSITIVITY_SCORE_UNSPECIFIED',
            'SENSITIVITY_LOW',
            'SENSITIVITY_MODERATE',
            'SENSITIVITY_HIGH',
          ]),
          v.description('The score applied to the resource.'),
        ),
      }),
    ),
    v.description(
      'Score is a summary of all elements in the data profile. A higher number means more sensitive.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2SensitivityScore' }),
)

export type GooglePrivacyDlpV2SensitivityScore = v.InferOutput<
  typeof GooglePrivacyDlpV2SensitivityScoreSchema
>

export const GooglePrivacyDlpV2TableDataProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configSnapshot: v.pipe(
          GooglePrivacyDlpV2DataProfileConfigSnapshotSchema,
          v.description('The snapshot of the configurations used to generate the profile.'),
        ),
        createTime: v.pipe(v.string(), v.description('The time at which the table was created.')),
        dataRiskLevel: v.pipe(
          GooglePrivacyDlpV2DataRiskLevelSchema,
          v.description('The data risk level of this table.'),
        ),
        datasetId: v.pipe(v.string(), v.description('The BigQuery dataset ID.')),
        datasetLocation: v.pipe(
          v.string(),
          v.description(
            "The BigQuery location where the dataset's data is stored. See https://cloud.google.com/bigquery/docs/locations for supported locations.",
          ),
        ),
        datasetProjectId: v.pipe(
          v.string(),
          v.description('The GCP project ID that owns the BigQuery dataset.'),
        ),
        encryptionStatus: v.pipe(
          v.picklist([
            'ENCRYPTION_STATUS_UNSPECIFIED',
            'ENCRYPTION_GOOGLE_MANAGED',
            'ENCRYPTION_CUSTOMER_MANAGED',
          ]),
          v.description('How the table is encrypted.'),
        ),
        expirationTime: v.pipe(
          v.string(),
          v.description('Optional. The time when this table expires.'),
        ),
        failedColumnCount: v.pipe(
          v.string(),
          v.description('The number of columns skipped in the table because of an error.'),
        ),
        fullResource: v.pipe(
          v.string(),
          v.description(
            'The resource name of the table. https://cloud.google.com/apis/design/resource_names#full_resource_name',
          ),
        ),
        lastModifiedTime: v.pipe(
          v.string(),
          v.description('The time when this table was last modified'),
        ),
        name: v.pipe(v.string(), v.description('The name of the profile.')),
        otherInfoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2OtherInfoTypeSummarySchema),
          v.description("Other infoTypes found in this table's data."),
        ),
        predictedInfoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeSummarySchema),
          v.description("The infoTypes predicted from this table's data."),
        ),
        profileLastGenerated: v.pipe(
          v.string(),
          v.description('The last time the profile was generated.'),
        ),
        profileStatus: v.pipe(
          GooglePrivacyDlpV2ProfileStatusSchema,
          v.description(
            'Success or error status from the most recent profile generation attempt. May be empty if the profile is still being generated.',
          ),
        ),
        projectDataProfile: v.pipe(
          v.string(),
          v.description('The resource name to the project data profile for this table.'),
        ),
        resourceLabels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'The labels applied to the resource at the time the profile was generated.',
          ),
        ),
        resourceVisibility: v.pipe(
          v.picklist([
            'RESOURCE_VISIBILITY_UNSPECIFIED',
            'RESOURCE_VISIBILITY_PUBLIC',
            'RESOURCE_VISIBILITY_RESTRICTED',
          ]),
          v.description('How broadly a resource has been shared.'),
        ),
        rowCount: v.pipe(
          v.string(),
          v.description(
            'Number of rows in the table when the profile was generated. This will not be populated for BigLake tables.',
          ),
        ),
        scannedColumnCount: v.pipe(
          v.string(),
          v.description('The number of columns profiled in the table.'),
        ),
        sensitivityScore: v.pipe(
          GooglePrivacyDlpV2SensitivityScoreSchema,
          v.description('The sensitivity score of this table.'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'DONE']),
          v.description('State of a profile.'),
        ),
        tableId: v.pipe(v.string(), v.description('The BigQuery table ID.')),
        tableSizeBytes: v.pipe(
          v.string(),
          v.description('The size of the table when the profile was generated.'),
        ),
      }),
    ),
    v.description('The profile for a scanned table.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TableDataProfile' }),
)

export type GooglePrivacyDlpV2TableDataProfile = v.InferOutput<
  typeof GooglePrivacyDlpV2TableDataProfileSchema
>

export const GooglePrivacyDlpV2DataProfilePubSubMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        event: v.pipe(
          v.picklist([
            'EVENT_TYPE_UNSPECIFIED',
            'NEW_PROFILE',
            'CHANGED_PROFILE',
            'SCORE_INCREASED',
            'ERROR_CHANGED',
          ]),
          v.description('The event that caused the Pub/Sub message to be sent.'),
        ),
        profile: v.pipe(
          GooglePrivacyDlpV2TableDataProfileSchema,
          v.description(
            'If `DetailLevel` is `TABLE_PROFILE` this will be fully populated. Otherwise, if `DetailLevel` is `RESOURCE_NAME`, then only `name` and `full_resource` will be populated.',
          ),
        ),
      }),
    ),
    v.description(
      'Pub/Sub topic message for a DataProfileAction.PubSubNotification event. To receive a message of protocol buffer schema type, convert the message data to an object of this proto class.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DataProfilePubSubMessage' }),
)

export type GooglePrivacyDlpV2DataProfilePubSubMessage = v.InferOutput<
  typeof GooglePrivacyDlpV2DataProfilePubSubMessageSchema
>

export const GooglePrivacyDlpV2TimeZoneSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        offsetMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Set only if the offset can be determined. Positive for time ahead of UTC. E.g. For "UTC-9", this value is -540.',
          ),
        ),
      }),
    ),
    v.description('Time zone of the date time object.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TimeZone' }),
)

export type GooglePrivacyDlpV2TimeZone = v.InferOutput<typeof GooglePrivacyDlpV2TimeZoneSchema>

export const GooglePrivacyDlpV2DateTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        date: v.pipe(
          GoogleTypeDateSchema,
          v.description(
            'One or more of the following must be set. Must be a valid date or time value.',
          ),
        ),
        dayOfWeek: v.pipe(
          v.picklist([
            'DAY_OF_WEEK_UNSPECIFIED',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ]),
          v.description('Day of week'),
        ),
        time: v.pipe(GoogleTypeTimeOfDaySchema, v.description('Time of day')),
        timeZone: v.pipe(GooglePrivacyDlpV2TimeZoneSchema, v.description('Time zone')),
      }),
    ),
    v.description('Message for a date time object. e.g. 2018-01-01, 5th August.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DateTime' }),
)

export type GooglePrivacyDlpV2DateTime = v.InferOutput<typeof GooglePrivacyDlpV2DateTimeSchema>

export const GooglePrivacyDlpV2DeidentifyContentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyConfig: v.pipe(
          GooglePrivacyDlpV2DeidentifyConfigSchema,
          v.description(
            'Configuration for the de-identification of the content item. Items specified here will override the template referenced by the deidentify_template_name argument.',
          ),
        ),
        deidentifyTemplateName: v.pipe(
          v.string(),
          v.description(
            'Template to use. Any configuration directly specified in deidentify_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          ),
        ),
        inspectConfig: v.pipe(
          GooglePrivacyDlpV2InspectConfigSchema,
          v.description(
            'Configuration for the inspector. Items specified here will override the template referenced by the inspect_template_name argument.',
          ),
        ),
        inspectTemplateName: v.pipe(
          v.string(),
          v.description(
            'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          ),
        ),
        item: v.pipe(
          GooglePrivacyDlpV2ContentItemSchema,
          v.description(
            'The item to de-identify. Will be treated as text. This value must be of type Table if your deidentify_config is a RecordTransformations object.',
          ),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
      }),
    ),
    v.description('Request to de-identify a ContentItem.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeidentifyContentRequest' }),
)

export type GooglePrivacyDlpV2DeidentifyContentRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2DeidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2SummaryResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.picklist(['TRANSFORMATION_RESULT_CODE_UNSPECIFIED', 'SUCCESS', 'ERROR']),
          v.description('Outcome of the transformation.'),
        ),
        count: v.pipe(
          v.string(),
          v.description('Number of transformations counted by this result.'),
        ),
        details: v.pipe(
          v.string(),
          v.description(
            "A place for warnings or errors to show up if a transformation didn't work as expected.",
          ),
        ),
      }),
    ),
    v.description(
      'A collection that informs the user the number of times a particular `TransformationResultCode` and error details occurred.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2SummaryResult' }),
)

export type GooglePrivacyDlpV2SummaryResult = v.InferOutput<
  typeof GooglePrivacyDlpV2SummaryResultSchema
>

export const GooglePrivacyDlpV2TransformationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field: v.pipe(
          GooglePrivacyDlpV2FieldIdSchema,
          v.description('Set if the transformation was limited to a specific FieldId.'),
        ),
        fieldTransformations: v.pipe(
          v.array(GooglePrivacyDlpV2FieldTransformationSchema),
          v.description(
            'The field transformation that was applied. If multiple field transformations are requested for a single field, this list will contain all of them; otherwise, only one is supplied.',
          ),
        ),
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description('Set if the transformation was limited to a specific InfoType.'),
        ),
        recordSuppress: v.pipe(
          GooglePrivacyDlpV2RecordSuppressionSchema,
          v.description('The specific suppression option these stats apply to.'),
        ),
        results: v.pipe(
          v.array(GooglePrivacyDlpV2SummaryResultSchema),
          v.description('Collection of all transformations that took place or had an error.'),
        ),
        transformation: v.pipe(
          GooglePrivacyDlpV2PrimitiveTransformationSchema,
          v.description('The specific transformation these stats apply to.'),
        ),
        transformedBytes: v.pipe(
          v.string(),
          v.description('Total size in bytes that were transformed in some way.'),
        ),
      }),
    ),
    v.description(
      "Summary of a single transformation. Only one of 'transformation', 'field_transformation', or 'record_suppress' will be set.",
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationSummary' }),
)

export type GooglePrivacyDlpV2TransformationSummary = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationSummarySchema
>

export const GooglePrivacyDlpV2TransformationOverviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        transformationSummaries: v.pipe(
          v.array(GooglePrivacyDlpV2TransformationSummarySchema),
          v.description('Transformations applied to the dataset.'),
        ),
        transformedBytes: v.pipe(
          v.string(),
          v.description('Total size in bytes that were transformed in some way.'),
        ),
      }),
    ),
    v.description('Overview of the modifications that occurred.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationOverview' }),
)

export type GooglePrivacyDlpV2TransformationOverview = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationOverviewSchema
>

export const GooglePrivacyDlpV2DeidentifyContentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item: v.pipe(GooglePrivacyDlpV2ContentItemSchema, v.description('The de-identified item.')),
        overview: v.pipe(
          GooglePrivacyDlpV2TransformationOverviewSchema,
          v.description('An overview of the changes that were made on the `item`.'),
        ),
      }),
    ),
    v.description('Results of de-identifying a ContentItem.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DeidentifyContentResponse' }),
)

export type GooglePrivacyDlpV2DeidentifyContentResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2DeidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2RequestedOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobConfig: v.pipe(
          GooglePrivacyDlpV2InspectJobConfigSchema,
          v.description('Inspect config.'),
        ),
        snapshotInspectTemplate: v.pipe(
          GooglePrivacyDlpV2InspectTemplateSchema,
          v.description(
            'If run with an InspectTemplate, a snapshot of its state at the time of this run.',
          ),
        ),
      }),
    ),
    v.description('Snapshot of the inspection configuration.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RequestedOptions' }),
)

export type GooglePrivacyDlpV2RequestedOptions = v.InferOutput<
  typeof GooglePrivacyDlpV2RequestedOptionsSchema
>

export const GooglePrivacyDlpV2HybridInspectStatisticsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        abortedCount: v.pipe(
          v.string(),
          v.description(
            'The number of hybrid inspection requests aborted because the job ran out of quota or was ended before they could be processed.',
          ),
        ),
        pendingCount: v.pipe(
          v.string(),
          v.description(
            'The number of hybrid requests currently being processed. Only populated when called via method `getDlpJob`. A burst of traffic may cause hybrid inspect requests to be enqueued. Processing will take place as quickly as possible, but resource limitations may impact how long a request is enqueued for.',
          ),
        ),
        processedCount: v.pipe(
          v.string(),
          v.description('The number of hybrid inspection requests processed within this job.'),
        ),
      }),
    ),
    v.description('Statistics related to processing hybrid inspect requests.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HybridInspectStatistics' }),
)

export type GooglePrivacyDlpV2HybridInspectStatistics = v.InferOutput<
  typeof GooglePrivacyDlpV2HybridInspectStatisticsSchema
>

export const GooglePrivacyDlpV2InfoTypeStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        count: v.pipe(v.string(), v.description('Number of findings for this infoType.')),
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description('The type of finding this stat is for.'),
        ),
      }),
    ),
    v.description('Statistics regarding a specific InfoType.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoTypeStats' }),
)

export type GooglePrivacyDlpV2InfoTypeStats = v.InferOutput<
  typeof GooglePrivacyDlpV2InfoTypeStatsSchema
>

export const GooglePrivacyDlpV2ResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hybridStats: v.pipe(
          GooglePrivacyDlpV2HybridInspectStatisticsSchema,
          v.description('Statistics related to the processing of hybrid inspect.'),
        ),
        infoTypeStats: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeStatsSchema),
          v.description(
            'Statistics of how many instances of each info type were found during inspect job.',
          ),
        ),
        processedBytes: v.pipe(
          v.string(),
          v.description('Total size in bytes that were processed.'),
        ),
        totalEstimatedBytes: v.pipe(
          v.string(),
          v.description('Estimate of the number of bytes to process.'),
        ),
      }),
    ),
    v.description('All result fields mentioned below are updated while the job is processing.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Result' }),
)

export type GooglePrivacyDlpV2Result = v.InferOutput<typeof GooglePrivacyDlpV2ResultSchema>

export const GooglePrivacyDlpV2InspectDataSourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requestedOptions: v.pipe(
          GooglePrivacyDlpV2RequestedOptionsSchema,
          v.description('The configuration used for this job.'),
        ),
        result: v.pipe(
          GooglePrivacyDlpV2ResultSchema,
          v.description('A summary of the outcome of this inspection job.'),
        ),
      }),
    ),
    v.description('The results of an inspect DataSource job.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectDataSourceDetails' }),
)

export type GooglePrivacyDlpV2InspectDataSourceDetails = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectDataSourceDetailsSchema
>

export const GooglePrivacyDlpV2DlpJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionDetails: v.pipe(
          v.array(GooglePrivacyDlpV2ActionDetailsSchema),
          v.description('Events that should occur after the job has completed.'),
        ),
        createTime: v.pipe(v.string(), v.description('Time when the job was created.')),
        endTime: v.pipe(v.string(), v.description('Time when the job finished.')),
        errors: v.pipe(
          v.array(GooglePrivacyDlpV2ErrorSchema),
          v.description('A stream of errors encountered running the job.'),
        ),
        inspectDetails: v.pipe(
          GooglePrivacyDlpV2InspectDataSourceDetailsSchema,
          v.description('Results from inspecting a data source.'),
        ),
        jobTriggerName: v.pipe(
          v.string(),
          v.description(
            'If created by a job trigger, the resource name of the trigger that instantiated the job.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The server-assigned name.')),
        riskDetails: v.pipe(
          GooglePrivacyDlpV2AnalyzeDataSourceRiskDetailsSchema,
          v.description('Results from analyzing risk of a data source.'),
        ),
        startTime: v.pipe(v.string(), v.description('Time when the job started.')),
        state: v.pipe(
          v.picklist([
            'JOB_STATE_UNSPECIFIED',
            'PENDING',
            'RUNNING',
            'DONE',
            'CANCELED',
            'FAILED',
            'ACTIVE',
          ]),
          v.description('State of a job.'),
        ),
        type: v.pipe(
          v.picklist(['DLP_JOB_TYPE_UNSPECIFIED', 'INSPECT_JOB', 'RISK_ANALYSIS_JOB']),
          v.description('The type of job.'),
        ),
      }),
    ),
    v.description('Combines all of the information about a DLP job.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2DlpJob' }),
)

export type GooglePrivacyDlpV2DlpJob = v.InferOutput<typeof GooglePrivacyDlpV2DlpJobSchema>

export const GooglePrivacyDlpV2RangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        end: v.pipe(
          v.string(),
          v.description('Index of the last character of the range (exclusive).'),
        ),
        start: v.pipe(
          v.string(),
          v.description('Index of the first character of the range (inclusive).'),
        ),
      }),
    ),
    v.description('Generic half-open interval [start, end)'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Range' }),
)

export type GooglePrivacyDlpV2Range = v.InferOutput<typeof GooglePrivacyDlpV2RangeSchema>

export const GooglePrivacyDlpV2LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        byteRange: v.pipe(
          GooglePrivacyDlpV2RangeSchema,
          v.description(
            "Zero-based byte offsets delimiting the finding. These are relative to the finding's containing element. Note that when the content is not textual, this references the UTF-8 encoded textual representation of the content. Omitted if content is an image.",
          ),
        ),
        codepointRange: v.pipe(
          GooglePrivacyDlpV2RangeSchema,
          v.description(
            "Unicode character offsets delimiting the finding. These are relative to the finding's containing element. Provided when the content is text.",
          ),
        ),
        container: v.pipe(
          GooglePrivacyDlpV2ContainerSchema,
          v.description(
            'Information about the container where this finding occurred, if available.',
          ),
        ),
        contentLocations: v.pipe(
          v.array(GooglePrivacyDlpV2ContentLocationSchema),
          v.description(
            'List of nested objects pointing to the precise location of the finding within the file or record.',
          ),
        ),
      }),
    ),
    v.description('Specifies the location of the finding.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Location' }),
)

export type GooglePrivacyDlpV2Location = v.InferOutput<typeof GooglePrivacyDlpV2LocationSchema>

export const GooglePrivacyDlpV2QuoteInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dateTime: v.pipe(
          GooglePrivacyDlpV2DateTimeSchema,
          v.description('The date time indicated by the quote.'),
        ),
      }),
    ),
    v.description('Message for infoType-dependent details parsed from quote.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2QuoteInfo' }),
)

export type GooglePrivacyDlpV2QuoteInfo = v.InferOutput<typeof GooglePrivacyDlpV2QuoteInfoSchema>

export const GooglePrivacyDlpV2FindingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('Timestamp when finding was detected.')),
        findingId: v.pipe(v.string(), v.description('The unique finding id.')),
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            'The type of content that might have been found. Provided if `excluded_types` is false.',
          ),
        ),
        jobCreateTime: v.pipe(
          v.string(),
          v.description('Time the job started that produced this finding.'),
        ),
        jobName: v.pipe(v.string(), v.description('The job that stored the finding.')),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'The labels associated with this `Finding`. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
          ),
        ),
        likelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description('Confidence of how likely it is that the `info_type` is correct.'),
        ),
        location: v.pipe(
          GooglePrivacyDlpV2LocationSchema,
          v.description('Where the content was found.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Resource name in format projects/{project}/locations/{location}/findings/{finding} Populated only when viewing persisted findings.',
          ),
        ),
        quote: v.pipe(
          v.string(),
          v.description(
            'The content that was found. Even if the content is not textual, it may be converted to a textual representation here. Provided if `include_quote` is true and the finding is less than or equal to 4096 bytes long. If the finding exceeds 4096 bytes in length, the quote may be omitted.',
          ),
        ),
        quoteInfo: v.pipe(
          GooglePrivacyDlpV2QuoteInfoSchema,
          v.description(
            'Contains data parsed from quotes. Only populated if include_quote was set to true and a supported infoType was requested. Currently supported infoTypes: DATE, DATE_OF_BIRTH and TIME.',
          ),
        ),
        resourceName: v.pipe(v.string(), v.description('The job that stored the finding.')),
        triggerName: v.pipe(
          v.string(),
          v.description('Job trigger name, if applicable, for this finding.'),
        ),
      }),
    ),
    v.description('Represents a piece of potentially sensitive content.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2Finding' }),
)

export type GooglePrivacyDlpV2Finding = v.InferOutput<typeof GooglePrivacyDlpV2FindingSchema>

export const GooglePrivacyDlpV2FinishDlpJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request message for finishing a DLP hybrid job.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2FinishDlpJobRequest' }),
)

export type GooglePrivacyDlpV2FinishDlpJobRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2FinishDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridFindingDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerDetails: v.pipe(
          GooglePrivacyDlpV2ContainerSchema,
          v.description('Details about the container where the content being inspected is from.'),
        ),
        fileOffset: v.pipe(
          v.string(),
          v.description(
            'Offset in bytes of the line, from the beginning of the file, where the finding is located. Populate if the item being scanned is only part of a bigger item, such as a shard of a file and you want to track the absolute position of the finding.',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Labels to represent user provided metadata about the data being inspected. If configured by the job, some key values may be required. The labels associated with `Finding`\'s produced by hybrid inspection. Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. No more than 10 labels can be associated with a given finding. Examples: * `"environment" : "production"` * `"pipeline" : "etl"`',
          ),
        ),
        rowOffset: v.pipe(
          v.string(),
          v.description(
            'Offset of the row for tables. Populate if the row(s) being scanned are part of a bigger dataset and you want to keep track of their absolute position.',
          ),
        ),
        tableOptions: v.pipe(
          GooglePrivacyDlpV2TableOptionsSchema,
          v.description(
            'If the container is a table, additional information to make findings meaningful such as the columns that are primary keys. If not known ahead of time, can also be set within each inspect hybrid call and the two will be merged. Note that identifying_fields will only be stored to BigQuery, and only if the BigQuery action has been included.',
          ),
        ),
      }),
    ),
    v.description('Populate to associate additional data with each finding.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HybridFindingDetails' }),
)

export type GooglePrivacyDlpV2HybridFindingDetails = v.InferOutput<
  typeof GooglePrivacyDlpV2HybridFindingDetailsSchema
>

export const GooglePrivacyDlpV2HybridContentItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        findingDetails: v.pipe(
          GooglePrivacyDlpV2HybridFindingDetailsSchema,
          v.description('Supplementary information that will be added to each finding.'),
        ),
        item: v.pipe(GooglePrivacyDlpV2ContentItemSchema, v.description('The item to inspect.')),
      }),
    ),
    v.description(
      'An individual hybrid item to inspect. Will be stored temporarily during processing.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HybridContentItem' }),
)

export type GooglePrivacyDlpV2HybridContentItem = v.InferOutput<
  typeof GooglePrivacyDlpV2HybridContentItemSchema
>

export const GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hybridItem: v.pipe(
          GooglePrivacyDlpV2HybridContentItemSchema,
          v.description('The item to inspect.'),
        ),
      }),
    ),
    v.description('Request to search for potentially sensitive info in a custom location.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HybridInspectDlpJobRequest' }),
)

export type GooglePrivacyDlpV2HybridInspectDlpJobRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2HybridInspectDlpJobRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hybridItem: v.pipe(
          GooglePrivacyDlpV2HybridContentItemSchema,
          v.description('The item to inspect.'),
        ),
      }),
    ),
    v.description('Request to search for potentially sensitive info in a custom location.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HybridInspectJobTriggerRequest' }),
)

export type GooglePrivacyDlpV2HybridInspectJobTriggerRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2HybridInspectJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2HybridInspectResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Quota exceeded errors will be thrown once quota has been met.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2HybridInspectResponse' }),
)

export type GooglePrivacyDlpV2HybridInspectResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2HybridInspectResponseSchema
>

export const GooglePrivacyDlpV2ImageRedactionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description(
            'Only one per info_type should be provided per request. If not specified, and redact_all_text is false, the DLP API will redact all text that it matches against all info_types that are found, but not specified in another ImageRedactionConfig.',
          ),
        ),
        redactAllText: v.pipe(
          v.boolean(),
          v.description(
            'If true, all text found in the image, regardless whether it matches an info_type, is redacted. Only one should be provided.',
          ),
        ),
        redactionColor: v.pipe(
          GooglePrivacyDlpV2ColorSchema,
          v.description(
            'The color to use when redacting content from an image. If not specified, the default is black.',
          ),
        ),
      }),
    ),
    v.description('Configuration for determining how redaction of images should occur.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ImageRedactionConfig' }),
)

export type GooglePrivacyDlpV2ImageRedactionConfig = v.InferOutput<
  typeof GooglePrivacyDlpV2ImageRedactionConfigSchema
>

export const GooglePrivacyDlpV2InfoTypeCategorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        industryCategory: v.pipe(
          v.picklist(['INDUSTRY_UNSPECIFIED', 'FINANCE', 'HEALTH', 'TELECOMMUNICATIONS']),
          v.description('The group of relevant businesses where this infoType is commonly used'),
        ),
        locationCategory: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The region or country that issued the ID or document represented by the infoType.',
          ),
        ),
        typeCategory: v.pipe(
          v.picklist([
            'TYPE_UNSPECIFIED',
            'PII',
            'SPII',
            'DEMOGRAPHIC',
            'CREDENTIAL',
            'GOVERNMENT_ID',
            'DOCUMENT',
            'CONTEXTUAL_INFORMATION',
          ]),
          v.description('The class of identifiers where this infoType belongs'),
        ),
      }),
    ),
    v.description(
      'Classification of infoTypes to organize them according to geographic location, industry, and data type.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoTypeCategory' }),
)

export type GooglePrivacyDlpV2InfoTypeCategory = v.InferOutput<
  typeof GooglePrivacyDlpV2InfoTypeCategorySchema
>

export const GooglePrivacyDlpV2VersionDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the version.')),
        version: v.pipe(v.string(), v.description('Name of the version')),
      }),
    ),
    v.description('Details about each available version for an infotype.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2VersionDescription' }),
)

export type GooglePrivacyDlpV2VersionDescription = v.InferOutput<
  typeof GooglePrivacyDlpV2VersionDescriptionSchema
>

export const GooglePrivacyDlpV2InfoTypeDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categories: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeCategorySchema),
          v.description('The category of the infoType.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Description of the infotype. Translated when language is provided in the request.',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('Human readable form of the infoType name.')),
        name: v.pipe(v.string(), v.description('Internal name of the infoType.')),
        sensitivityScore: v.pipe(
          GooglePrivacyDlpV2SensitivityScoreSchema,
          v.description('The default sensitivity of the infoType.'),
        ),
        supportedBy: v.pipe(
          v.array(v.picklist(['ENUM_TYPE_UNSPECIFIED', 'INSPECT', 'RISK_ANALYSIS'])),
          v.description('Which parts of the API supports this InfoType.'),
        ),
        versions: v.pipe(
          v.array(GooglePrivacyDlpV2VersionDescriptionSchema),
          v.description('A list of available versions for the infotype.'),
        ),
      }),
    ),
    v.description('InfoType description.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InfoTypeDescription' }),
)

export type GooglePrivacyDlpV2InfoTypeDescription = v.InferOutput<
  typeof GooglePrivacyDlpV2InfoTypeDescriptionSchema
>

export const GooglePrivacyDlpV2InspectContentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inspectConfig: v.pipe(
          GooglePrivacyDlpV2InspectConfigSchema,
          v.description(
            'Configuration for the inspector. What specified here will override the template referenced by the inspect_template_name argument.',
          ),
        ),
        inspectTemplateName: v.pipe(
          v.string(),
          v.description(
            'Template to use. Any configuration directly specified in inspect_config will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          ),
        ),
        item: v.pipe(GooglePrivacyDlpV2ContentItemSchema, v.description('The item to inspect.')),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
      }),
    ),
    v.description('Request to search for potentially sensitive info in a ContentItem.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectContentRequest' }),
)

export type GooglePrivacyDlpV2InspectContentRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectContentRequestSchema
>

export const GooglePrivacyDlpV2InspectResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        findings: v.pipe(
          v.array(GooglePrivacyDlpV2FindingSchema),
          v.description('List of findings for an item.'),
        ),
        findingsTruncated: v.pipe(
          v.boolean(),
          v.description(
            'If true, then this item might have more findings than were returned, and the findings returned are an arbitrary subset of all findings. The findings list might be truncated because the input items were too large, or because the server reached the maximum amount of resources allowed for a single API call. For best results, divide the input into smaller batches.',
          ),
        ),
      }),
    ),
    v.description('All the findings for a single scanned item.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectResult' }),
)

export type GooglePrivacyDlpV2InspectResult = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectResultSchema
>

export const GooglePrivacyDlpV2InspectContentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(GooglePrivacyDlpV2InspectResultSchema, v.description('The findings.')),
      }),
    ),
    v.description('Results of inspecting an item.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2InspectContentResponse' }),
)

export type GooglePrivacyDlpV2InspectContentResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2InspectContentResponseSchema
>

export const GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approxNumPhrases: v.pipe(
          v.string(),
          v.description('Approximate number of distinct phrases in the dictionary.'),
        ),
      }),
    ),
    v.description('Summary statistics of a custom dictionary.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2LargeCustomDictionaryStats' }),
)

export type GooglePrivacyDlpV2LargeCustomDictionaryStats = v.InferOutput<
  typeof GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema
>

export const GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyTemplates: v.pipe(
          v.array(GooglePrivacyDlpV2DeidentifyTemplateSchema),
          v.description(
            'List of deidentify templates, up to page_size in ListDeidentifyTemplatesRequest.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If the next page is available then the next page token to be used in following ListDeidentifyTemplates request.',
          ),
        ),
      }),
    ),
    v.description('Response message for ListDeidentifyTemplates.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ListDeidentifyTemplatesResponse' }),
)

export type GooglePrivacyDlpV2ListDeidentifyTemplatesResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2ListDeidentifyTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListDlpJobsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobs: v.pipe(
          v.array(GooglePrivacyDlpV2DlpJobSchema),
          v.description('A list of DlpJobs that matches the specified filter in the request.'),
        ),
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      }),
    ),
    v.description('The response message for listing DLP jobs.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ListDlpJobsResponse' }),
)

export type GooglePrivacyDlpV2ListDlpJobsResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2ListDlpJobsResponseSchema
>

export const GooglePrivacyDlpV2ListInfoTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        infoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2InfoTypeDescriptionSchema),
          v.description('Set of sensitive infoTypes.'),
        ),
      }),
    ),
    v.description('Response to the ListInfoTypes request.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ListInfoTypesResponse' }),
)

export type GooglePrivacyDlpV2ListInfoTypesResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2ListInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2ListInspectTemplatesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inspectTemplates: v.pipe(
          v.array(GooglePrivacyDlpV2InspectTemplateSchema),
          v.description(
            'List of inspectTemplates, up to page_size in ListInspectTemplatesRequest.',
          ),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If the next page is available then the next page token to be used in following ListInspectTemplates request.',
          ),
        ),
      }),
    ),
    v.description('Response message for ListInspectTemplates.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ListInspectTemplatesResponse' }),
)

export type GooglePrivacyDlpV2ListInspectTemplatesResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2ListInspectTemplatesResponseSchema
>

export const GooglePrivacyDlpV2ListJobTriggersResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobTriggers: v.pipe(
          v.array(GooglePrivacyDlpV2JobTriggerSchema),
          v.description('List of triggeredJobs, up to page_size in ListJobTriggersRequest.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If the next page is available then the next page token to be used in following ListJobTriggers request.',
          ),
        ),
      }),
    ),
    v.description('Response message for ListJobTriggers.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ListJobTriggersResponse' }),
)

export type GooglePrivacyDlpV2ListJobTriggersResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2ListJobTriggersResponseSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeStatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        largeCustomDictionary: v.pipe(
          GooglePrivacyDlpV2LargeCustomDictionaryStatsSchema,
          v.description('StoredInfoType where findings are defined by a dictionary of phrases.'),
        ),
      }),
    ),
    v.description('Statistics for a StoredInfoType.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StoredInfoTypeStats' }),
)

export type GooglePrivacyDlpV2StoredInfoTypeStats = v.InferOutput<
  typeof GooglePrivacyDlpV2StoredInfoTypeStatsSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
          v.description('StoredInfoType configuration.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Create timestamp of the version. Read-only, determined by the system when the version is created.',
          ),
        ),
        errors: v.pipe(
          v.array(GooglePrivacyDlpV2ErrorSchema),
          v.description(
            "Errors that occurred when creating this storedInfoType version, or anomalies detected in the storedInfoType data that render it unusable. Only the five most recent errors will be displayed, with the most recent error appearing first. For example, some of the data for stored custom dictionaries is put in the user's Cloud Storage bucket, and if this data is modified or deleted by the user or another system, the dictionary becomes invalid. If any errors occur, fix the problem indicated by the error message and use the UpdateStoredInfoType API method to create another version of the storedInfoType to continue using it, reusing the same `config` if it was not the source of the error.",
          ),
        ),
        state: v.pipe(
          v.picklist([
            'STORED_INFO_TYPE_STATE_UNSPECIFIED',
            'PENDING',
            'READY',
            'FAILED',
            'INVALID',
          ]),
          v.description(
            'Stored info type version state. Read-only, updated by the system during dictionary creation.',
          ),
        ),
        stats: v.pipe(
          GooglePrivacyDlpV2StoredInfoTypeStatsSchema,
          v.description('Statistics about this storedInfoType version.'),
        ),
      }),
    ),
    v.description(
      'Version of a StoredInfoType, including the configuration used to build it, create timestamp, and current state.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StoredInfoTypeVersion' }),
)

export type GooglePrivacyDlpV2StoredInfoTypeVersion = v.InferOutput<
  typeof GooglePrivacyDlpV2StoredInfoTypeVersionSchema
>

export const GooglePrivacyDlpV2StoredInfoTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentVersion: v.pipe(
          GooglePrivacyDlpV2StoredInfoTypeVersionSchema,
          v.description('Current version of the stored info type.'),
        ),
        name: v.pipe(v.string(), v.description('Resource name.')),
        pendingVersions: v.pipe(
          v.array(GooglePrivacyDlpV2StoredInfoTypeVersionSchema),
          v.description(
            'Pending versions of the stored info type. Empty if no versions are pending.',
          ),
        ),
      }),
    ),
    v.description(
      'StoredInfoType resource message that contains information about the current version and any pending updates.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2StoredInfoType' }),
)

export type GooglePrivacyDlpV2StoredInfoType = v.InferOutput<
  typeof GooglePrivacyDlpV2StoredInfoTypeSchema
>

export const GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If the next page is available then the next page token to be used in following ListStoredInfoTypes request.',
          ),
        ),
        storedInfoTypes: v.pipe(
          v.array(GooglePrivacyDlpV2StoredInfoTypeSchema),
          v.description('List of storedInfoTypes, up to page_size in ListStoredInfoTypesRequest.'),
        ),
      }),
    ),
    v.description('Response message for ListStoredInfoTypes.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ListStoredInfoTypesResponse' }),
)

export type GooglePrivacyDlpV2ListStoredInfoTypesResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2ListStoredInfoTypesResponseSchema
>

export const GooglePrivacyDlpV2RecordTransformationSchema = v.pipe(
  v.partial(
    v.object({
      containerTimestamp: v.pipe(
        v.string(),
        v.description('Findings container modification timestamp, if applicable.'),
      ),
      containerVersion: v.pipe(
        v.string(),
        v.description('Container version, if available ("generation" for Cloud Storage).'),
      ),
      fieldId: v.pipe(
        GooglePrivacyDlpV2FieldIdSchema,
        v.description('For record transformations, provide a field.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RecordTransformation' }),
)

export type GooglePrivacyDlpV2RecordTransformation = v.InferOutput<
  typeof GooglePrivacyDlpV2RecordTransformationSchema
>

export const GooglePrivacyDlpV2RedactImageRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        byteItem: v.pipe(
          GooglePrivacyDlpV2ByteContentItemSchema,
          v.description('The content must be PNG, JPEG, SVG or BMP.'),
        ),
        imageRedactionConfigs: v.pipe(
          v.array(GooglePrivacyDlpV2ImageRedactionConfigSchema),
          v.description('The configuration for specifying what content to redact from images.'),
        ),
        includeFindings: v.pipe(
          v.boolean(),
          v.description(
            'Whether the response should include findings along with the redacted image.',
          ),
        ),
        inspectConfig: v.pipe(
          GooglePrivacyDlpV2InspectConfigSchema,
          v.description('Configuration for the inspector.'),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
      }),
    ),
    v.description(
      'Request to search for potentially sensitive info in an image and redact it by covering it with a colored rectangle.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RedactImageRequest' }),
)

export type GooglePrivacyDlpV2RedactImageRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2RedactImageRequestSchema
>

export const GooglePrivacyDlpV2RedactImageResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        extractedText: v.pipe(
          v.string(),
          v.description(
            "If an image was being inspected and the InspectConfig's include_quote was set to true, then this field will include all text, if any, that was found in the image.",
          ),
        ),
        inspectResult: v.pipe(
          GooglePrivacyDlpV2InspectResultSchema,
          v.description('The findings. Populated when include_findings in the request is true.'),
        ),
        redactedImage: v.pipe(
          v.string(),
          v.description('The redacted image. The type will be the same as the original image.'),
        ),
      }),
    ),
    v.description('Results of redacting an image.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2RedactImageResponse' }),
)

export type GooglePrivacyDlpV2RedactImageResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2RedactImageResponseSchema
>

export const GooglePrivacyDlpV2ReidentifyContentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inspectConfig: v.pipe(
          GooglePrivacyDlpV2InspectConfigSchema,
          v.description('Configuration for the inspector.'),
        ),
        inspectTemplateName: v.pipe(
          v.string(),
          v.description(
            'Template to use. Any configuration directly specified in `inspect_config` will override those set in the template. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          ),
        ),
        item: v.pipe(
          GooglePrivacyDlpV2ContentItemSchema,
          v.description('The item to re-identify. Will be treated as text.'),
        ),
        locationId: v.pipe(v.string(), v.description('Deprecated. This field has no effect.')),
        reidentifyConfig: v.pipe(
          GooglePrivacyDlpV2DeidentifyConfigSchema,
          v.description(
            'Configuration for the re-identification of the content item. This field shares the same proto message type that is used for de-identification, however its usage here is for the reversal of the previous de-identification. Re-identification is performed by examining the transformations used to de-identify the items and executing the reverse. This requires that only reversible transformations be provided here. The reversible transformations are: - `CryptoDeterministicConfig` - `CryptoReplaceFfxFpeConfig`',
          ),
        ),
        reidentifyTemplateName: v.pipe(
          v.string(),
          v.description(
            'Template to use. References an instance of `DeidentifyTemplate`. Any configuration directly specified in `reidentify_config` or `inspect_config` will override those set in the template. The `DeidentifyTemplate` used must include only reversible transformations. Singular fields that are set in this request will replace their corresponding fields in the template. Repeated fields are appended. Singular sub-messages and groups are recursively merged.',
          ),
        ),
      }),
    ),
    v.description('Request to re-identify an item.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ReidentifyContentRequest' }),
)

export type GooglePrivacyDlpV2ReidentifyContentRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2ReidentifyContentRequestSchema
>

export const GooglePrivacyDlpV2ReidentifyContentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item: v.pipe(GooglePrivacyDlpV2ContentItemSchema, v.description('The re-identified item.')),
        overview: v.pipe(
          GooglePrivacyDlpV2TransformationOverviewSchema,
          v.description('An overview of the changes that were made to the `item`.'),
        ),
      }),
    ),
    v.description('Results of re-identifying an item.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2ReidentifyContentResponse' }),
)

export type GooglePrivacyDlpV2ReidentifyContentResponse = v.InferOutput<
  typeof GooglePrivacyDlpV2ReidentifyContentResponseSchema
>

export const GooglePrivacyDlpV2TransformationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          v.string(),
          v.description(
            'A human-readable string representation of the `RecordCondition` corresponding to this transformation. Set if a `RecordCondition` was used to determine whether or not to apply this transformation. Examples: * (age_field > 85) * (age_field <= 18) * (zip_field exists) * (zip_field == 01234) && (city_field != "Springville") * (zip_field == 01234) && (age_field <= 18) && (city_field exists)',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'A description of the transformation. This is empty for a RECORD_SUPPRESSION, or is the output of calling toString() on the `PrimitiveTransformation` protocol buffer message for any other type of transformation.',
          ),
        ),
        infoType: v.pipe(
          GooglePrivacyDlpV2InfoTypeSchema,
          v.description('Set if the transformation was limited to a specific `InfoType`.'),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The transformation type.'),
        ),
      }),
    ),
    v.description('A flattened description of a `PrimitiveTransformation` or `RecordSuppression`.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationDescription' }),
)

export type GooglePrivacyDlpV2TransformationDescription = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationDescriptionSchema
>

export const GooglePrivacyDlpV2TransformationResultStatusSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(GoogleRpcStatusSchema, v.description('Detailed error codes and messages')),
      resultStatusType: v.pipe(
        v.picklist([
          'STATE_TYPE_UNSPECIFIED',
          'INVALID_TRANSFORM',
          'BIGQUERY_MAX_ROW_SIZE_EXCEEDED',
          'METADATA_UNRETRIEVABLE',
          'SUCCESS',
        ]),
        v.description(
          'Transformation result status type, this will be either SUCCESS, or it will be the reason for why the transformation was not completely successful.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationResultStatus' }),
)

export type GooglePrivacyDlpV2TransformationResultStatus = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationResultStatusSchema
>

export const GooglePrivacyDlpV2TransformationLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerType: v.pipe(
          v.picklist([
            'TRANSFORM_UNKNOWN_CONTAINER',
            'TRANSFORM_BODY',
            'TRANSFORM_METADATA',
            'TRANSFORM_TABLE',
          ]),
          v.description(
            'Information about the functionality of the container where this finding occurred, if available.',
          ),
        ),
        findingId: v.pipe(
          v.string(),
          v.description(
            'For infotype transformations, link to the corresponding findings ID so that location information does not need to be duplicated. Each findings ID correlates to an entry in the findings output table, this table only gets created when users specify to save findings (add the save findings action to the request).',
          ),
        ),
        recordTransformation: v.pipe(
          GooglePrivacyDlpV2RecordTransformationSchema,
          v.description('For record transformations, provide a field and container information.'),
        ),
      }),
    ),
    v.description('Specifies the location of a transformation.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationLocation' }),
)

export type GooglePrivacyDlpV2TransformationLocation = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationLocationSchema
>

export const GooglePrivacyDlpV2TransformationDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerName: v.pipe(
          v.string(),
          v.description(
            'The top level name of the container where the transformation is located (this will be the source file name or table name).',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description('The name of the job that completed the transformation.'),
        ),
        statusDetails: v.pipe(
          GooglePrivacyDlpV2TransformationResultStatusSchema,
          v.description(
            'Status of the transformation, if transformation was not successful, this will specify what caused it to fail, otherwise it will show that the transformation was successful.',
          ),
        ),
        transformation: v.pipe(
          v.array(GooglePrivacyDlpV2TransformationDescriptionSchema),
          v.description(
            'Description of transformation. This would only contain more than one element if there were multiple matching transformations and which one to apply was ambiguous. Not set for states that contain no transformation, currently only state that contains no transformation is TransformationResultStateType.METADATA_UNRETRIEVABLE.',
          ),
        ),
        transformationLocation: v.pipe(
          GooglePrivacyDlpV2TransformationLocationSchema,
          v.description(
            'The precise location of the transformed content in the original container.',
          ),
        ),
        transformedBytes: v.pipe(
          v.string(),
          v.description(
            'The number of bytes that were transformed. If transformation was unsuccessful or did not take place because there was no content to transform, this will be zero.',
          ),
        ),
      }),
    ),
    v.description(
      'Details about a single transformation. This object contains a description of the transformation, information about whether the transformation was successfully applied, and the precise location where the transformation occurred. These details are stored in a user-specified BigQuery table.',
    ),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2TransformationDetails' }),
)

export type GooglePrivacyDlpV2TransformationDetails = v.InferOutput<
  typeof GooglePrivacyDlpV2TransformationDetailsSchema
>

export const GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deidentifyTemplate: v.pipe(
          GooglePrivacyDlpV2DeidentifyTemplateSchema,
          v.description('New DeidentifyTemplate value.'),
        ),
        updateMask: v.pipe(v.string(), v.description('Mask to control which fields get updated.')),
      }),
    ),
    v.description('Request message for UpdateDeidentifyTemplate.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2UpdateDeidentifyTemplateRequest' }),
)

export type GooglePrivacyDlpV2UpdateDeidentifyTemplateRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2UpdateDeidentifyTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inspectTemplate: v.pipe(
          GooglePrivacyDlpV2InspectTemplateSchema,
          v.description('New InspectTemplate value.'),
        ),
        updateMask: v.pipe(v.string(), v.description('Mask to control which fields get updated.')),
      }),
    ),
    v.description('Request message for UpdateInspectTemplate.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2UpdateInspectTemplateRequest' }),
)

export type GooglePrivacyDlpV2UpdateInspectTemplateRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2UpdateInspectTemplateRequestSchema
>

export const GooglePrivacyDlpV2UpdateJobTriggerRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobTrigger: v.pipe(
          GooglePrivacyDlpV2JobTriggerSchema,
          v.description('New JobTrigger value.'),
        ),
        updateMask: v.pipe(v.string(), v.description('Mask to control which fields get updated.')),
      }),
    ),
    v.description('Request message for UpdateJobTrigger.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2UpdateJobTriggerRequest' }),
)

export type GooglePrivacyDlpV2UpdateJobTriggerRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2UpdateJobTriggerRequestSchema
>

export const GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          GooglePrivacyDlpV2StoredInfoTypeConfigSchema,
          v.description(
            'Updated configuration for the storedInfoType. If not provided, a new version of the storedInfoType will be created with the existing configuration.',
          ),
        ),
        updateMask: v.pipe(v.string(), v.description('Mask to control which fields get updated.')),
      }),
    ),
    v.description('Request message for UpdateStoredInfoType.'),
  ),
  v.metadata({ ref: 'GooglePrivacyDlpV2UpdateStoredInfoTypeRequest' }),
)

export type GooglePrivacyDlpV2UpdateStoredInfoTypeRequest = v.InferOutput<
  typeof GooglePrivacyDlpV2UpdateStoredInfoTypeRequestSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
