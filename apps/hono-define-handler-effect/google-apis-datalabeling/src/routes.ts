import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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

export const GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when create instruction request was created.',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1alpha1CreateInstructionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when export dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelStatsSchema = Schema.Struct({
  exampleCount: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
    }),
  ),
}).annotate({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1alpha1LabelStats = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsDestinationSchema = Schema.Struct({
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
    }),
  ),
  outputUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The output uri of destination file.' }),
  ),
}).annotate({
  description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
})

export type GoogleCloudDatalabelingV1alpha1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema = Schema.Struct({
  outputFolderUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Cloud Storage directory to export data to.' }),
  ),
}).annotate({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1alpha1GcsFolderDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1GcsDestinationSchema.annotate({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }),
  ),
  gcsFolderDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema.annotate({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }),
  ),
}).annotate({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1alpha1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"',
    }),
  ),
  exportCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples exported successfully.',
    }),
  ),
  labelStats: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelStatsSchema.annotate({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1OutputConfigSchema.annotate({
      description: 'Output only. output_config in the ExportData request.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to export',
    }),
  ),
}).annotate({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema = Schema.Struct({
  annotatedDatasetDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
    }),
  ),
  annotatedDatasetDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
    }),
  ),
  contributorEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Instruction resource name.' }),
  ),
  labelGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
    }),
  ),
  questionDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
    }),
  ),
  replicaCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
    }),
  ),
  userEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
    }),
  ),
}).annotate({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1alpha1HumanAnnotationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when import dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ouptut only. The name of imported dataset.' }),
  ),
  importCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples imported successfully.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to import',
    }),
  ),
}).annotate({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema = Schema.Struct({
  basicConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
      description: 'Basic human annotation config used in labeling request.',
    }),
  ),
}).annotate({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when labeling request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
    }),
  ),
  imageBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image bounding box operation.',
    }),
  ),
  imageBoundingPolyDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema.annotate({
      description: 'Details of label image bounding poly operation.',
    }),
  ),
  imageClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema.annotate({
      description: 'Details of label image classification operation.',
    }),
  ),
  imageOrientedBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image oriented bounding box operation.',
    }),
  ),
  imagePolylineDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema.annotate({
      description: 'Details of label image polyline operation.',
    }),
  ),
  imageSegmentationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema.annotate({
      description: 'Details of label image segmentation operation.',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Progress of label operation. Range: [0, 100].',
    }),
  ),
  textClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema.annotate({
      description: 'Details of label text classification operation.',
    }),
  ),
  textEntityExtractionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema.annotate({
      description: 'Details of label text entity extraction operation.',
    }),
  ),
  videoClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema.annotate({
      description: 'Details of label video classification operation.',
    }),
  ),
  videoEventDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema.annotate({
      description: 'Details of label video event operation.',
    }),
  ),
  videoObjectDetectionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema.annotate({
      description: 'Details of label video object detection operation.',
    }),
  ),
  videoObjectTrackingDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema.annotate({
      description: 'Details of label video object tracking operation.',
    }),
  ),
}).annotate({
  description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
})

export type GoogleCloudDatalabelingV1alpha1LabelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelStatsSchema = Schema.Struct({
  exampleCount: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
    }),
  ),
}).annotate({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1beta1LabelStats = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
  instructionMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Instruction message showed on contributors UI.',
    }),
  ),
}).annotate({
  description: 'Config for image bounding poly (and bounding box) human labeling task.',
})

export type GoogleCloudDatalabelingV1beta1BoundingPolyConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EventConfigSchema = Schema.Struct({
  annotationSpecSets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The list of annotation spec set resource name. Similar to video classification, we support selecting event from multiple AnnotationSpecSet at the same time.',
    }),
  ),
  clipLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 60s.',
    }),
  ),
  overlapLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 1s.',
    }),
  ),
}).annotate({ description: 'Config for video event human labeling task.' })

export type GoogleCloudDatalabelingV1beta1EventConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1EventConfigSchema
>

export const GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema = Schema.Struct({
  annotatedDatasetDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
    }),
  ),
  annotatedDatasetDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
    }),
  ),
  contributorEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Instruction resource name.' }),
  ),
  labelGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
    }),
  ),
  questionDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
    }),
  ),
  replicaCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
    }),
  ),
  userEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
    }),
  ),
}).annotate({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1beta1HumanAnnotationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema = Schema.Struct({
  allowMultiLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one image.',
    }),
  ),
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
  answerAggregationType: Schema.optionalKey(
    Schema.Literals([
      'STRING_AGGREGATION_TYPE_UNSPECIFIED',
      'MAJORITY_VOTE',
      'UNANIMOUS_VOTE',
      'NO_AGGREGATION',
    ]).annotate({ description: 'Optional. The type of how to aggregate answers.' }),
  ),
}).annotate({ description: 'Config for image classification human labeling task.' })

export type GoogleCloudDatalabelingV1beta1ImageClassificationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
  extractionFrameRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Required. Number of frames per second to be extracted from the video.',
    }),
  ),
}).annotate({
  description:
    'Config for video object detection human labeling task. Object detection will be conducted on the images extracted from the video, and those objects will be labeled with bounding boxes. User need to specify the number of images to be extracted per second as the extraction frame rate.',
})

export type GoogleCloudDatalabelingV1beta1ObjectDetectionConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
  clipLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 20s.',
    }),
  ),
  overlapLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 0.3s.',
    }),
  ),
}).annotate({ description: 'Config for video object tracking human labeling task.' })

export type GoogleCloudDatalabelingV1beta1ObjectTrackingConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineConfigSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
  instructionMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Instruction message showed on contributors UI.',
    }),
  ),
}).annotate({ description: 'Config for image polyline human labeling task.' })

export type GoogleCloudDatalabelingV1beta1PolylineConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1PolylineConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SegmentationConfigSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Annotation spec set resource name. format: projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}',
    }),
  ),
  instructionMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instruction message showed on labelers UI.' }),
  ),
}).annotate({ description: 'Config for image segmentation' })

export type GoogleCloudDatalabelingV1beta1SegmentationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1SegmentationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SentimentConfigSchema = Schema.Struct({
  enableLabelSentimentSelection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, contributors will have the option to select sentiment of the label they selected, to mark it as negative or positive label. Default is false.',
    }),
  ),
}).annotate({ description: 'Config for setting up sentiments.' })

export type GoogleCloudDatalabelingV1beta1SentimentConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1SentimentConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema = Schema.Struct({
  allowMultiLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one text segment.',
    }),
  ),
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
  sentimentConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1SentimentConfigSchema.annotate({
      description:
        'Optional. Configs for sentiment selection. We deprecate sentiment analysis in data labeling side as it is incompatible with uCAIP.',
    }),
  ),
}).annotate({ description: 'Config for text classification human labeling task.' })

export type GoogleCloudDatalabelingV1beta1TextClassificationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
}).annotate({ description: 'Config for text entity extraction human labeling task.' })

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema = Schema.Struct({
  allowMultiLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If allow_multi_label is true, contributors are able to choose multiple labels from one annotation spec set.',
    }),
  ),
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Annotation spec set resource name.' }),
  ),
}).annotate({
  description: 'Annotation spec set with the setting of allowing multi labels or not.',
})

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema = Schema.Struct({
  annotationSpecSetConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema).annotate({
      description:
        'Required. The list of annotation spec set configs. Since watching a video clip takes much longer time than an image, we support label with multiple AnnotationSpecSet at the same time. Labels in each AnnotationSpecSet will be shown in a group to contributors. Contributors can select one or more (depending on whether to allow multi label) from each group.',
    }),
  ),
  applyShotDetection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Option to apply shot detection on the video.',
    }),
  ),
}).annotate({
  description:
    'Config for video classification human labeling task. Currently two types of video classification are supported: 1. Assign labels on the entire video. 2. Split the video into multiple video clips based on camera shot, and assign labels on each video clip.',
})

export type GoogleCloudDatalabelingV1beta1VideoClassificationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema = Schema.Struct({
  boundingPolyConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.annotate({
      description: 'Configuration for image bounding box and bounding poly task.',
    }),
  ),
  eventConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EventConfigSchema.annotate({
      description: 'Configuration for video event labeling task.',
    }),
  ),
  humanAnnotationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
      description:
        'HumanAnnotationConfig used when requesting the human labeling task for this AnnotatedDataset.',
    }),
  ),
  imageClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.annotate({
      description: 'Configuration for image classification task.',
    }),
  ),
  objectDetectionConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.annotate({
      description: 'Configuration for video object detection task.',
    }),
  ),
  objectTrackingConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.annotate({
      description: 'Configuration for video object tracking task.',
    }),
  ),
  polylineConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1PolylineConfigSchema.annotate({
      description: 'Configuration for image polyline task.',
    }),
  ),
  segmentationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1SegmentationConfigSchema.annotate({
      description: 'Configuration for image segmentation task.',
    }),
  ),
  textClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.annotate({
      description: 'Configuration for text classification task.',
    }),
  ),
  textEntityExtractionConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema.annotate({
      description: 'Configuration for text entity extraction task.',
    }),
  ),
  videoClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.annotate({
      description: 'Configuration for video classification task.',
    }),
  ),
}).annotate({ description: 'Metadata on AnnotatedDataset.' })

export type GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema = Schema.Struct({
  annotationSource: Schema.optionalKey(
    Schema.Literals(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR']).annotate({
      description: 'Output only. Source of the annotation.',
    }),
  ),
  annotationType: Schema.optionalKey(
    Schema.Literals([
      'ANNOTATION_TYPE_UNSPECIFIED',
      'IMAGE_CLASSIFICATION_ANNOTATION',
      'IMAGE_BOUNDING_BOX_ANNOTATION',
      'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION',
      'IMAGE_BOUNDING_POLY_ANNOTATION',
      'IMAGE_POLYLINE_ANNOTATION',
      'IMAGE_SEGMENTATION_ANNOTATION',
      'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION',
      'VIDEO_OBJECT_TRACKING_ANNOTATION',
      'VIDEO_OBJECT_DETECTION_ANNOTATION',
      'VIDEO_EVENT_ANNOTATION',
      'TEXT_CLASSIFICATION_ANNOTATION',
      'TEXT_ENTITY_EXTRACTION_ANNOTATION',
      'GENERAL_CLASSIFICATION_ANNOTATION',
    ]).annotate({
      description:
        'Output only. Type of the annotation. It is specified when starting labeling task.',
    }),
  ),
  blockingResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The names of any related resources that are blocking changes to the annotated dataset.',
    }),
  ),
  completedExampleCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of examples that have annotation in the annotated dataset.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Time the AnnotatedDataset was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The description of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 10000 characters.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The display name of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 64 characters.',
    }),
  ),
  exampleCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of examples in the annotated dataset.',
    }),
  ),
  labelStats: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelStatsSchema.annotate({
      description: 'Output only. Per label statistics.',
    }),
  ),
  metadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema.annotate({
      description: 'Output only. Additional information about AnnotatedDataset.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. AnnotatedDataset resource name in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}',
    }),
  ),
}).annotate({
  description:
    'AnnotatedDataset is a set holding annotations for data in a Dataset. Each labeling task will generate an AnnotatedDataset under the Dataset that the task is requested for.',
})

export type GoogleCloudDatalabelingV1beta1AnnotatedDataset = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorMetadataSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Comments from contributors.' }),
  ),
  labelVotes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of contributors that choose this label.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence score corresponding to a label. For examle, if 3 contributors have answered the question and 2 of them agree on the final label, the confidence score will be 0.67 (2/3).',
    }),
  ),
  totalVotes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of contributors that answer this question.',
    }),
  ),
}).annotate({ description: 'General information useful for labels coming from contributors.' })

export type GoogleCloudDatalabelingV1beta1OperatorMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1OperatorMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema = Schema.Struct({
  operatorMetadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1OperatorMetadataSchema.annotate({
      description: 'Metadata related to human labeling.',
    }),
  ),
}).annotate({ description: 'Additional information associated with the annotation.' })

export type GoogleCloudDatalabelingV1beta1AnnotationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided description of the annotation specification. The description can be up to 10,000 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The display name of the AnnotationSpec. Maximum of 64 characters.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. This is the integer index of the AnnotationSpec. The index for the whole AnnotationSpecSet is sequential starting from 0. For example, an AnnotationSpecSet with classes `dog` and `cat`, might contain one AnnotationSpec with `{ display_name: "dog", index: 0 }` and one AnnotationSpec with `{ display_name: "cat", index: 1 }`. This is especially useful for model training as it encodes the string labels into numeric values.',
    }),
  ),
}).annotate({
  description:
    'Container of information related to one possible annotation that can be used in a labeling task. For example, an image classification task where images are labeled as `dog` or `cat` must reference an AnnotationSpec for `dog` and an AnnotationSpec for `cat`.',
})

export type GoogleCloudDatalabelingV1beta1AnnotationSpec = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSchema
>

export const GoogleCloudDatalabelingV1beta1VertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Y coordinate.' }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
})

export type GoogleCloudDatalabelingV1beta1Vertex = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1VertexSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolySchema = Schema.Struct({
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1VertexSchema).annotate({
      description: 'The bounding polygon vertices.',
    }),
  ),
}).annotate({ description: 'A bounding polygon in the image.' })

export type GoogleCloudDatalabelingV1beta1BoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedVertexSchema = Schema.Struct({
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'X coordinate.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Y coordinate.' }),
  ),
}).annotate({
  description:
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
})

export type GoogleCloudDatalabelingV1beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1NormalizedVertexSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema).annotate({
      description: 'The bounding polygon normalized vertices.',
    }),
  ),
}).annotate({ description: 'Normalized bounding polygon.' })

export type GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'Label of object in this bounding polygon.',
    }),
  ),
  boundingPoly: Schema.optionalKey(GoogleCloudDatalabelingV1beta1BoundingPolySchema),
  normalizedBoundingPoly: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
  ),
}).annotate({
  description:
    'Image bounding poly annotation. It represents a polygon including bounding box in the image.',
})

export type GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({ description: 'Label of image.' }),
  ),
}).annotate({ description: 'Image classification annotation definition.' })

export type GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema = Schema.Struct({
  normalizedVertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema).annotate({
      description: 'The normalized polyline vertices.',
    }),
  ),
}).annotate({ description: 'Normalized polyline.' })

export type GoogleCloudDatalabelingV1beta1NormalizedPolyline = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineSchema = Schema.Struct({
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1VertexSchema).annotate({
      description: 'The polyline vertices.',
    }),
  ),
}).annotate({ description: 'A line with multiple line segments.' })

export type GoogleCloudDatalabelingV1beta1Polyline = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1PolylineSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'Label of this polyline.',
    }),
  ),
  normalizedPolyline: Schema.optionalKey(GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema),
  polyline: Schema.optionalKey(GoogleCloudDatalabelingV1beta1PolylineSchema),
}).annotate({ description: 'A polyline for the image annotation.' })

export type GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema = Schema.Struct({
  annotationColors: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudDatalabelingV1beta1AnnotationSpecSchema).annotate({
      description:
        'The mapping between rgb color and annotation spec. The key is the rgb color represented in format of rgb(0, 0, 0). The value is the AnnotationSpec.',
    }),
  ),
  imageBytes: Schema.optionalKey(
    Schema.String.annotate({ description: "A byte string of a full image's color map." }),
  ),
  mimeType: Schema.optionalKey(Schema.String.annotate({ description: 'Image format.' })),
}).annotate({ description: 'Image segmentation annotation.' })

export type GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'Label of the text.',
    }),
  ),
}).annotate({ description: 'Text classification annotation.' })

export type GoogleCloudDatalabelingV1beta1TextClassificationAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1SequentialSegmentSchema = Schema.Struct({
  end: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'End position (exclusive).' }),
  ),
  start: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Start position (inclusive).' }),
  ),
}).annotate({ description: 'Start and end position in a sequence (e.g. text segment).' })

export type GoogleCloudDatalabelingV1beta1SequentialSegment = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1SequentialSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'Label of the text entities.',
    }),
  ),
  sequentialSegment: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1SequentialSegmentSchema.annotate({
      description: 'Position of the entity.',
    }),
  ),
}).annotate({ description: 'Text entity extraction annotation.' })

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TimeSegmentSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'End of the time segment (exclusive), represented as the duration since the example start.',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start of the time segment (inclusive), represented as the duration since the example start.',
    }),
  ),
}).annotate({
  description: 'A time period inside of an example that has a time dimension (e.g. video).',
})

export type GoogleCloudDatalabelingV1beta1TimeSegment = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1TimeSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'Label of the segment specified by time_segment.',
    }),
  ),
  timeSegment: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TimeSegmentSchema.annotate({
      description: 'The time segment of the video to which the annotation applies.',
    }),
  ),
}).annotate({ description: 'Video classification annotation.' })

export type GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'Label of the event in this annotation.',
    }),
  ),
  timeSegment: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TimeSegmentSchema.annotate({
      description: 'The time segment of the video to which the annotation applies.',
    }),
  ),
}).annotate({ description: 'Video event annotation.' })

export type GoogleCloudDatalabelingV1beta1VideoEventAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema = Schema.Struct({
  boundingPoly: Schema.optionalKey(GoogleCloudDatalabelingV1beta1BoundingPolySchema),
  normalizedBoundingPoly: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time offset of this frame relative to the beginning of the video.',
    }),
  ),
}).annotate({ description: 'Video frame level annotation for object detection and tracking.' })

export type GoogleCloudDatalabelingV1beta1ObjectTrackingFrame = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'Label of the object tracked in this annotation.',
    }),
  ),
  objectTrackingFrames: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema).annotate({
      description: 'The list of frames where this object track appears.',
    }),
  ),
  timeSegment: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TimeSegmentSchema.annotate({
      description: 'The time segment of the video to which object tracking applies.',
    }),
  ),
}).annotate({ description: 'Video object tracking annotation.' })

export type GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationValueSchema = Schema.Struct({
  imageBoundingPolyAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema.annotate({
      description:
        'Annotation value for image bounding box, oriented bounding box and polygon cases.',
    }),
  ),
  imageClassificationAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema.annotate({
      description: 'Annotation value for image classification case.',
    }),
  ),
  imagePolylineAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema.annotate({
      description:
        'Annotation value for image polyline cases. Polyline here is different from BoundingPoly. It is formed by line segments connected to each other but not closed form(Bounding Poly). The line segments can cross each other.',
    }),
  ),
  imageSegmentationAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema.annotate({
      description: 'Annotation value for image segmentation.',
    }),
  ),
  textClassificationAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema.annotate({
      description: 'Annotation value for text classification case.',
    }),
  ),
  textEntityExtractionAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema.annotate({
      description: 'Annotation value for text entity extraction case.',
    }),
  ),
  videoClassificationAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema.annotate({
      description: 'Annotation value for video classification case.',
    }),
  ),
  videoEventAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema.annotate({
      description: 'Annotation value for video event case.',
    }),
  ),
  videoObjectTrackingAnnotation: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema.annotate({
      description: 'Annotation value for video object detection and tracking case.',
    }),
  ),
}).annotate({ description: 'Annotation value for an example.' })

export type GoogleCloudDatalabelingV1beta1AnnotationValue = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotationValueSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSchema = Schema.Struct({
  annotationMetadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema.annotate({
      description: 'Output only. Annotation metadata, including information like votes for labels.',
    }),
  ),
  annotationSentiment: Schema.optionalKey(
    Schema.Literals(['ANNOTATION_SENTIMENT_UNSPECIFIED', 'NEGATIVE', 'POSITIVE']).annotate({
      description: 'Output only. Sentiment for this annotation.',
    }),
  ),
  annotationSource: Schema.optionalKey(
    Schema.Literals(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR']).annotate({
      description: 'Output only. The source of the annotation.',
    }),
  ),
  annotationValue: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationValueSchema.annotate({
      description:
        'Output only. This is the actual annotation value, e.g classification, bounding box values are stored here.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Unique name of this annotation, format is: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset}/examples/{example_id}/annotations/{annotation_id}',
    }),
  ),
}).annotate({
  description:
    'Annotation for Example. Each example may have one or more annotations. For example in image classification problem, each image might have one or more labels. We call labels binded with this image an Annotation.',
})

export type GoogleCloudDatalabelingV1beta1Annotation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema = Schema.Struct({
  annotationSpecs: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema).annotate({
      description:
        'Required. The array of AnnotationSpecs that you define when you create the AnnotationSpecSet. These are the possible labels for the labeling task.',
    }),
  ),
  blockingResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The names of any related resources that are blocking changes to the annotation spec set.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided description of the annotation specification set. The description can be up to 10,000 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The display name for AnnotationSpecSet that you define when you create it. Maximum of 64 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The AnnotationSpecSet resource name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
    }),
  ),
}).annotate({
  description:
    'An AnnotationSpecSet is a collection of label definitions. For example, in image classification tasks, you define a set of possible labels for images as an AnnotationSpecSet. An AnnotationSpecSet is immutable upon creation.',
})

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSet = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema
>

export const GoogleCloudDatalabelingV1beta1AttemptSchema = Schema.Struct({
  attemptTime: Schema.optionalKey(Schema.String),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description: 'Details of errors that occurred.',
    }),
  ),
}).annotate({ description: 'Records a failed evaluation job run.' })

export type GoogleCloudDatalabelingV1beta1Attempt = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1AttemptSchema
>

export const GoogleCloudDatalabelingV1beta1BigQuerySourceSchema = Schema.Struct({
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. BigQuery URI to a table, up to 2,000 characters long. If you specify the URI of a table that does not exist, Data Labeling Service creates a table at the URI with the correct schema when you create your EvaluationJob. If you specify the URI of a table that already exists, it must have the [correct schema](/ml-engine/docs/continuous-evaluation/create-job#table-schema). Provide the table URI in the following format: "bq://{your_project_id}/ {your_dataset_name}/{your_table_name}" [Learn more](/ml-engine/docs/continuous-evaluation/create-job#table-schema).',
    }),
  ),
}).annotate({
  description:
    'The BigQuery location for input data. If used in an EvaluationJob, this is where the service saves the prediction input and output sampled from the model version.',
})

export type GoogleCloudDatalabelingV1beta1BigQuerySource = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1BigQuerySourceSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema = Schema.Struct({
  iouThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Minimum [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) required for 2 bounding boxes to be considered a match. This must be a number between 0 and 1.',
    }),
  ),
}).annotate({ description: 'Options regarding evaluation between bounding boxes.' })

export type GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema = Schema.Struct({
  isMultiLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the classification task is multi-label or not.',
    }),
  ),
}).annotate({ description: 'Metadata for classification annotations.' })

export type GoogleCloudDatalabelingV1beta1ClassificationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'The annotation spec of a predicted label.',
    }),
  ),
  itemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Number of items predicted to have this label. (The ground truth label for these items is the `Row.annotationSpec` of this entry's parent.)",
    }),
  ),
})

export type GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema
>

export const GoogleCloudDatalabelingV1beta1RowSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description: 'The annotation spec of the ground truth label for this row.',
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema).annotate({
      description:
        'A list of the confusion matrix entries. One entry for each possible predicted label.',
    }),
  ),
}).annotate({
  description:
    'A row in the confusion matrix. Each entry in this row has the same ground truth label.',
})

export type GoogleCloudDatalabelingV1beta1Row = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1RowSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema = Schema.Struct({
  row: Schema.optionalKey(Schema.Array(GoogleCloudDatalabelingV1beta1RowSchema)),
}).annotate({
  description:
    'Confusion matrix of the model running the classification. Only applicable when the metrics entry aggregates multiple labels. Not applicable when the entry is for a single label.',
})

export type GoogleCloudDatalabelingV1beta1ConfusionMatrix = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema
>

export const GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema = Schema.Struct({
  confidenceThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Threshold used for this entry. For classification tasks, this is a classification threshold: a predicted label is categorized as positive or negative (in the context of this point on the PR curve) based on whether the label's score meets this threshold. For image object detection (bounding box) tasks, this is the [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) threshold for the context of this point on the PR curve.",
    }),
  ),
  f1Score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Harmonic mean of recall and precision.' }),
  ),
  f1ScoreAt1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The harmonic mean of recall_at1 and precision_at1.' }),
  ),
  f1ScoreAt5: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The harmonic mean of recall_at5 and precision_at5.' }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Precision value.' }),
  ),
  precisionAt1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Precision value for entries with label that has highest score.' }),
  ),
  precisionAt5: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Precision value for entries with label that has highest 5 scores.',
    }),
  ),
  recall: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Recall value.' }),
  ),
  recallAt1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Recall value for entries with label that has highest score.' }),
  ),
  recallAt5: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Recall value for entries with label that has highest 5 scores.' }),
  ),
})

export type GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema
>

export const GoogleCloudDatalabelingV1beta1PrCurveSchema = Schema.Struct({
  annotationSpec: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.annotate({
      description:
        'The annotation spec of the label for which the precision-recall curve calculated. If this field is empty, that means the precision-recall curve is an aggregate curve for all labels.',
    }),
  ),
  areaUnderCurve: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Area under the precision-recall curve. Not to be confused with area under a receiver operating characteristic (ROC) curve.',
    }),
  ),
  confidenceMetricsEntries: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema).annotate({
      description:
        'Entries that make up the precision-recall graph. Each entry is a "point" on the graph drawn for a different `confidence_threshold`.',
    }),
  ),
  meanAveragePrecision: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Mean average prcision of this curve.' }),
  ),
})

export type GoogleCloudDatalabelingV1beta1PrCurve = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1PrCurveSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema = Schema.Struct({
  confusionMatrix: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema.annotate({
      description: 'Confusion matrix of predicted labels vs. ground truth labels.',
    }),
  ),
  prCurve: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1PrCurveSchema.annotate({
      description:
        'Precision-recall curve based on ground truth labels, predicted labels, and scores for the predicted labels.',
    }),
  ),
}).annotate({ description: 'Metrics calculated for a classification model.' })

export type GoogleCloudDatalabelingV1beta1ClassificationMetrics = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema.annotate({
      description:
        'Required. Annotation spec set to create. Annotation specs must be included. Only one annotation spec will be accepted for annotation specs with same display_name.',
    }),
  ),
}).annotate({ description: 'Request message for CreateAnnotationSpecSet.' })

export type GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1GcsSourceSchema = Schema.Struct({
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The input URI of source file. This must be a Cloud Storage path (`gs://...`).',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The format of the source file. Only "text/csv" is supported.',
    }),
  ),
}).annotate({ description: 'Source of the Cloud Storage file to be imported.' })

export type GoogleCloudDatalabelingV1beta1GcsSource = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1GcsSourceSchema
>

export const GoogleCloudDatalabelingV1beta1TextMetadataSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language of this text, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US.',
    }),
  ),
}).annotate({ description: 'Metadata for the text.' })

export type GoogleCloudDatalabelingV1beta1TextMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1TextMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1InputConfigSchema = Schema.Struct({
  annotationType: Schema.optionalKey(
    Schema.Literals([
      'ANNOTATION_TYPE_UNSPECIFIED',
      'IMAGE_CLASSIFICATION_ANNOTATION',
      'IMAGE_BOUNDING_BOX_ANNOTATION',
      'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION',
      'IMAGE_BOUNDING_POLY_ANNOTATION',
      'IMAGE_POLYLINE_ANNOTATION',
      'IMAGE_SEGMENTATION_ANNOTATION',
      'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION',
      'VIDEO_OBJECT_TRACKING_ANNOTATION',
      'VIDEO_OBJECT_DETECTION_ANNOTATION',
      'VIDEO_EVENT_ANNOTATION',
      'TEXT_CLASSIFICATION_ANNOTATION',
      'TEXT_ENTITY_EXTRACTION_ANNOTATION',
      'GENERAL_CLASSIFICATION_ANNOTATION',
    ]).annotate({
      description:
        'Optional. The type of annotation to be performed on this data. You must specify this field if you are using this InputConfig in an EvaluationJob.',
    }),
  ),
  bigquerySource: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1BigQuerySourceSchema.annotate({
      description:
        'Source located in BigQuery. You must specify this field if you are using this InputConfig in an EvaluationJob.',
    }),
  ),
  classificationMetadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema.annotate({
      description:
        'Optional. Metadata about annotations for the input. You must specify this field if you are using this InputConfig in an EvaluationJob for a model version that performs classification.',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA']).annotate({
      description: 'Required. Data type must be specifed when user tries to import data.',
    }),
  ),
  gcsSource: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1GcsSourceSchema.annotate({
      description: 'Source located in Cloud Storage.',
    }),
  ),
  textMetadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextMetadataSchema.annotate({
      description: 'Required for text import, as language code must be specified.',
    }),
  ),
}).annotate({ description: 'The configuration of input data, including data type, location, etc.' })

export type GoogleCloudDatalabelingV1beta1InputConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1InputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1DatasetSchema = Schema.Struct({
  blockingResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The names of any related resources that are blocking changes to the dataset.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Time the dataset is created.' }),
  ),
  dataItemCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The number of data items in the dataset.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided description of the annotation specification set. The description can be up to 10000 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The display name of the dataset. Maximum of 64 characters.',
    }),
  ),
  inputConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1InputConfigSchema).annotate({
      description:
        'Output only. This is populated with the original input configs where ImportData is called. It is available only after the clients import data to this dataset.',
    }),
  ),
  lastMigrateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last time that the Dataset is migrated to AI Platform V2. If any of the AnnotatedDataset is migrated, the last_migration_time in Dataset is also updated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Dataset resource name, format is: projects/{project_id}/datasets/{dataset_id}',
    }),
  ),
}).annotate({
  description:
    'Dataset is the resource to hold your data. You can request multiple labeling tasks for a dataset while each one will generate an AnnotatedDataset.',
})

export type GoogleCloudDatalabelingV1beta1Dataset = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1DatasetSchema
>

export const GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1DatasetSchema.annotate({
      description: 'Required. The dataset to be created.',
    }),
  ),
}).annotate({ description: 'Request message for CreateDataset.' })

export type GoogleCloudDatalabelingV1beta1CreateDatasetRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationConfigSchema = Schema.Struct({
  boundingBoxEvaluationOptions: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema.annotate({
      description:
        'Only specify this field if the related model performs image object detection (`IMAGE_BOUNDING_BOX_ANNOTATION`). Describes how to evaluate bounding boxes.',
    }),
  ),
}).annotate({
  description:
    'Configuration details used for calculating evaluation metrics and creating an Evaluation.',
})

export type GoogleCloudDatalabelingV1beta1EvaluationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1EvaluationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. An email address to send alerts to.' }),
  ),
  minAcceptableMeanAveragePrecision: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Required. A number between 0 and 1 that describes a minimum mean average precision threshold. When the evaluation job runs, if it calculates that your model version's predictions from the recent interval have meanAveragePrecision below this threshold, then it sends an alert to your specified email.",
    }),
  ),
}).annotate({
  description:
    'Provides details for how an evaluation job sends email alerts based on the results of a run.',
})

export type GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema = Schema.Struct({
  bigqueryImportKeys: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Required. Prediction keys that tell Data Labeling Service where to find the data for evaluation in your BigQuery table. When the service samples prediction input and output from your model version and saves it to BigQuery, the data gets stored as JSON strings in the BigQuery table. These keys tell Data Labeling Service how to parse the JSON. You can provide the following entries in this field: * `data_json_key`: the data key for prediction input. You must provide either this key or `reference_json_key`. * `reference_json_key`: the data reference key for prediction input. You must provide either this key or `data_json_key`. * `label_json_key`: the label key for prediction output. Required. * `label_score_json_key`: the score key for prediction output. Required. * `bounding_box_json_key`: the bounding box key for prediction output. Required if your model version perform image object detection. Learn [how to configure prediction keys](/ml-engine/docs/continuous-evaluation/create-job#prediction-keys).',
    }),
  ),
  boundingPolyConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.annotate({
      description:
        'Specify this field if your model version performs image object detection (bounding box detection). `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet.',
    }),
  ),
  evaluationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EvaluationConfigSchema.annotate({
      description:
        'Required. Details for calculating evaluation metrics and creating Evaulations. If your model version performs image object detection, you must specify the `boundingBoxEvaluationOptions` field within this configuration. Otherwise, provide an empty object for this configuration.',
    }),
  ),
  evaluationJobAlertConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema.annotate({
      description:
        'Optional. Configuration details for evaluation job alerts. Specify this field if you want to receive email alerts if the evaluation job finds that your predictions have low mean average precision during a run.',
    }),
  ),
  exampleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Required. The maximum number of predictions to sample and save to BigQuery during each evaluation interval. This limit overrides `example_sample_percentage`: even if the service has not sampled enough predictions to fulfill `example_sample_perecentage` during an interval, it stops sampling predictions when it meets this limit.',
    }),
  ),
  exampleSamplePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Fraction of predictions to sample and save to BigQuery during each evaluation interval. For example, 0.1 means 10% of predictions served by your model version get saved to BigQuery.',
    }),
  ),
  humanAnnotationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
      description:
        'Optional. Details for human annotation of your data. If you set labelMissingGroundTruth to `true` for this evaluation job, then you must specify this field. If you plan to provide your own ground truth labels, then omit this field. Note that you must create an Instruction resource before you can specify this field. Provide the name of the instruction resource in the `instruction` field within this configuration.',
    }),
  ),
  imageClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.annotate({
      description:
        'Specify this field if your model version performs image classification or general classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
    }),
  ),
  inputConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1InputConfigSchema.annotate({
      description:
        'Rquired. Details for the sampled prediction input. Within this configuration, there are requirements for several fields: * `dataType` must be one of `IMAGE`, `TEXT`, or `GENERAL_DATA`. * `annotationType` must be one of `IMAGE_CLASSIFICATION_ANNOTATION`, `TEXT_CLASSIFICATION_ANNOTATION`, `GENERAL_CLASSIFICATION_ANNOTATION`, or `IMAGE_BOUNDING_BOX_ANNOTATION` (image object detection). * If your machine learning model performs classification, you must specify `classificationMetadata.isMultiLabel`. * You must specify `bigquerySource` (not `gcsSource`).',
    }),
  ),
  textClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.annotate({
      description:
        'Specify this field if your model version performs text classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
    }),
  ),
}).annotate({
  description:
    'Configures specific details of how a continuous evaluation job works. Provide this configuration when you create an EvaluationJob.',
})

export type GoogleCloudDatalabelingV1beta1EvaluationJobConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobSchema = Schema.Struct({
  annotationSpecSet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the AnnotationSpecSet describing all the labels that your machine learning model outputs. You must create this resource before you create an evaluation job and provide its name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
    }),
  ),
  attempts: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1AttemptSchema).annotate({
      description:
        'Output only. Every time the evaluation job runs and an error occurs, the failed attempt is appended to this array.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when this evaluation job was created.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Description of the job. The description can be up to 25,000 characters long.',
    }),
  ),
  evaluationJobConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema.annotate({
      description: 'Required. Configuration details for the evaluation job.',
    }),
  ),
  labelMissingGroundTruth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Required. Whether you want Data Labeling Service to provide ground truth labels for prediction input. If you want the service to assign human labelers to annotate your data, set this to `true`. If you want to provide your own ground truth labels in the evaluation job's BigQuery table, set this to `false`.",
    }),
  ),
  modelVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The [AI Platform Prediction model version](/ml-engine/docs/prediction-overview) to be evaluated. Prediction input and output is sampled from this model version. When creating an evaluation job, specify the model version in the following format: "projects/{project_id}/models/{model_name}/versions/{version_name}" There can only be one evaluation job per model version.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. After you create a job, Data Labeling Service assigns a name to the job with the following format: "projects/{project_id}/evaluationJobs/ {evaluation_job_id}"',
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Describes the interval at which the job runs. This interval must be at least 1 day, and it is rounded to the nearest day. For example, if you specify a 50-hour interval, the job runs every 2 days. You can provide the schedule in [crontab format](/scheduler/docs/configuring/cron-job-schedules) or in an [English-like format](/appengine/docs/standard/python/config/cronref#schedule_format). Regardless of what you specify, the job will run at 10:00 AM UTC. Only the interval from this schedule is used, not the specific time of day.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'SCHEDULED', 'RUNNING', 'PAUSED', 'STOPPED']).annotate({
      description: 'Output only. Describes the current state of the job.',
    }),
  ),
}).annotate({
  description:
    'Defines an evaluation job that runs periodically to generate Evaluations. [Creating an evaluation job](/ml-engine/docs/continuous-evaluation/create-job) is the starting point for using continuous evaluation.',
})

export type GoogleCloudDatalabelingV1beta1EvaluationJob = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobSchema
>

export const GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema = Schema.Struct({
  job: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EvaluationJobSchema.annotate({
      description: 'Required. The evaluation job to create.',
    }),
  ),
}).annotate({ description: 'Request message for CreateEvaluationJob.' })

export type GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when create instruction request was created.',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1beta1CreateInstructionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1CsvInstructionSchema = Schema.Struct({
  gcsFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CSV file for the instruction. Only gcs path is allowed.',
    }),
  ),
}).annotate({
  description:
    'Deprecated: this instruction format is not supported any more. Instruction from a CSV file.',
})

export type GoogleCloudDatalabelingV1beta1CsvInstruction = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1CsvInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1PdfInstructionSchema = Schema.Struct({
  gcsFileUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PDF file for the instruction. Only gcs path is allowed.',
    }),
  ),
}).annotate({ description: 'Instruction from a PDF file.' })

export type GoogleCloudDatalabelingV1beta1PdfInstruction = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1PdfInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1InstructionSchema = Schema.Struct({
  blockingResources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The names of any related resources that are blocking changes to the instruction.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Creation time of instruction.' }),
  ),
  csvInstruction: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1CsvInstructionSchema.annotate({
      description:
        'Deprecated: this instruction format is not supported any more. Instruction from a CSV file, such as for classification task. The CSV file should have exact two columns, in the following format: * The first column is labeled data, such as an image reference, text. * The second column is comma separated labels associated with data.',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA']).annotate({
      description: 'Required. The data type of this instruction.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. User-provided description of the instruction. The description can be up to 10000 characters long.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The display name of the instruction. Maximum of 64 characters.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Instruction resource name, format: projects/{project_id}/instructions/{instruction_id}',
    }),
  ),
  pdfInstruction: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1PdfInstructionSchema.annotate({
      description: 'Instruction from a PDF document. The PDF should be in a Cloud Storage bucket.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Last update time of instruction.' }),
  ),
}).annotate({
  description:
    'Instruction of how to perform the labeling task for human operators. Currently only PDF instruction is supported.',
})

export type GoogleCloudDatalabelingV1beta1Instruction = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1InstructionSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema = Schema.Struct({
  instruction: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1InstructionSchema.annotate({
      description: 'Required. Instruction of how to perform the labeling task.',
    }),
  ),
}).annotate({ description: 'Request message for CreateInstruction.' })

export type GoogleCloudDatalabelingV1beta1CreateInstructionRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePayloadSchema = Schema.Struct({
  imageThumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'A byte string of a thumbnail image.' }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Image uri from the user bucket.' }),
  ),
  mimeType: Schema.optionalKey(Schema.String.annotate({ description: 'Image format.' })),
  signedUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signed uri of the image file in the service bucket.' }),
  ),
}).annotate({ description: 'Container of information about an image.' })

export type GoogleCloudDatalabelingV1beta1ImagePayload = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImagePayloadSchema
>

export const GoogleCloudDatalabelingV1beta1TextPayloadSchema = Schema.Struct({
  textContent: Schema.optionalKey(Schema.String.annotate({ description: 'Text content.' })),
}).annotate({ description: 'Container of information about a piece of text.' })

export type GoogleCloudDatalabelingV1beta1TextPayload = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1TextPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1VideoThumbnailSchema = Schema.Struct({
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'A byte string of the video frame.' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the video, corresponding to the video frame where the thumbnail has been extracted from.',
    }),
  ),
}).annotate({ description: 'Container of information of a video thumbnail.' })

export type GoogleCloudDatalabelingV1beta1VideoThumbnail = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1VideoThumbnailSchema
>

export const GoogleCloudDatalabelingV1beta1VideoPayloadSchema = Schema.Struct({
  frameRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'FPS of the video.' }),
  ),
  mimeType: Schema.optionalKey(Schema.String.annotate({ description: 'Video format.' })),
  signedUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signed uri of the video file in the service bucket.' }),
  ),
  videoThumbnails: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1VideoThumbnailSchema).annotate({
      description: 'The list of video thumbnails.',
    }),
  ),
  videoUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Video uri from the user bucket.' }),
  ),
}).annotate({ description: 'Container of information of a video.' })

export type GoogleCloudDatalabelingV1beta1VideoPayload = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1VideoPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1DataItemSchema = Schema.Struct({
  imagePayload: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImagePayloadSchema.annotate({
      description: 'The image payload, a container of the image bytes/uri.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the data item, in format of: projects/{project_id}/datasets/{dataset_id}/dataItems/{data_item_id}',
    }),
  ),
  textPayload: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextPayloadSchema.annotate({
      description: 'The text payload, a container of text content.',
    }),
  ),
  videoPayload: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1VideoPayloadSchema.annotate({
      description: 'The video payload, a container of the video uri.',
    }),
  ),
}).annotate({
  description: 'DataItem is a piece of data, without annotation. For example, an image.',
})

export type GoogleCloudDatalabelingV1beta1DataItem = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1DataItemSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema = Schema.Struct({
  prCurve: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1PrCurveSchema.annotate({
      description: 'Precision-recall curve.',
    }),
  ),
}).annotate({
  description: 'Metrics calculated for an image object detection (bounding box) model.',
})

export type GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema = Schema.Struct({
  classificationMetrics: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema,
  ),
  objectDetectionMetrics: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema,
  ),
})

export type GoogleCloudDatalabelingV1beta1EvaluationMetrics = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationSchema = Schema.Struct({
  annotationType: Schema.optionalKey(
    Schema.Literals([
      'ANNOTATION_TYPE_UNSPECIFIED',
      'IMAGE_CLASSIFICATION_ANNOTATION',
      'IMAGE_BOUNDING_BOX_ANNOTATION',
      'IMAGE_ORIENTED_BOUNDING_BOX_ANNOTATION',
      'IMAGE_BOUNDING_POLY_ANNOTATION',
      'IMAGE_POLYLINE_ANNOTATION',
      'IMAGE_SEGMENTATION_ANNOTATION',
      'VIDEO_SHOTS_CLASSIFICATION_ANNOTATION',
      'VIDEO_OBJECT_TRACKING_ANNOTATION',
      'VIDEO_OBJECT_DETECTION_ANNOTATION',
      'VIDEO_EVENT_ANNOTATION',
      'TEXT_CLASSIFICATION_ANNOTATION',
      'TEXT_ENTITY_EXTRACTION_ANNOTATION',
      'GENERAL_CLASSIFICATION_ANNOTATION',
    ]).annotate({
      description:
        'Output only. Type of task that the model version being evaluated performs, as defined in the evaluationJobConfig.inputConfig.annotationType field of the evaluation job that created this evaluation.',
    }),
  ),
  config: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EvaluationConfigSchema.annotate({
      description: 'Output only. Options used in the evaluation job that created this evaluation.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp for when this evaluation was created.',
    }),
  ),
  evaluatedItemCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The number of items in the ground truth dataset that were used for this evaluation. Only populated when the evaulation is for certain AnnotationTypes.',
    }),
  ),
  evaluationJobRunTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp for when the evaluation job that created this evaluation ran.',
    }),
  ),
  evaluationMetrics: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema.annotate({
      description: 'Output only. Metrics comparing predictions to ground truth labels.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of an evaluation. The name has the following format: "projects/{project_id}/datasets/{dataset_id}/evaluations/ {evaluation_id}\'',
    }),
  ),
}).annotate({
  description:
    "Describes an evaluation between a machine learning model's predictions and ground truth labels. Created when an EvaluationJob runs successfully.",
})

export type GoogleCloudDatalabelingV1beta1Evaluation = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1EvaluationSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1AnnotationSchema).annotate({
      description:
        'Output only. Annotations for the piece of data in Example. One piece of data can have multiple annotations.',
    }),
  ),
  imagePayload: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImagePayloadSchema.annotate({
      description: 'The image payload, a container of the image bytes/uri.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the example, in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}/examples/{example_id}',
    }),
  ),
  textPayload: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextPayloadSchema.annotate({
      description: 'The text payload, a container of the text content.',
    }),
  ),
  videoPayload: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1VideoPayloadSchema.annotate({
      description: 'The video payload, a container of the video uri.',
    }),
  ),
}).annotate({
  description:
    'An Example is a piece of data and its annotation. For example, an image with label "house".',
})

export type GoogleCloudDatalabelingV1beta1Example = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ExampleSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleComparisonSchema = Schema.Struct({
  groundTruthExample: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ExampleSchema.annotate({
      description: 'The ground truth output for the input.',
    }),
  ),
  modelCreatedExamples: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1ExampleSchema).annotate({
      description: 'Predictions by the model for the input.',
    }),
  ),
}).annotate({
  description:
    'Example comparisons comparing ground truth output and predictions for a specific input.',
})

export type GoogleCloudDatalabelingV1beta1ExampleComparison = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ExampleComparisonSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when export dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1beta1ExportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1GcsDestinationSchema = Schema.Struct({
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
    }),
  ),
  outputUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The output uri of destination file.' }),
  ),
}).annotate({
  description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
})

export type GoogleCloudDatalabelingV1beta1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema = Schema.Struct({
  outputFolderUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Cloud Storage directory to export data to.' }),
  ),
}).annotate({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1beta1GcsFolderDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1GcsDestinationSchema.annotate({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }),
  ),
  gcsFolderDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema.annotate({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }),
  ),
}).annotate({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1beta1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"',
    }),
  ),
  exportCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples exported successfully.',
    }),
  ),
  labelStats: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelStatsSchema.annotate({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1OutputConfigSchema.annotate({
      description: 'Output only. output_config in the ExportData request.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to export',
    }),
  ),
}).annotate({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1beta1ExportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataRequestSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Annotated dataset resource name. DataItem in Dataset and their annotations in specified annotated dataset will be exported. It's in format of projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}",
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. Filter is not supported at this moment.' }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1OutputConfigSchema.annotate({
      description: 'Required. Specify the output destination.',
    }),
  ),
  userEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user who started the export task and should be notified by email. If empty no notification will be sent.',
    }),
  ),
}).annotate({ description: 'Request message for ExportData API.' })

export type GoogleCloudDatalabelingV1beta1ExportDataRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ExportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata describing the feedback from the operator.' })

export type GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema = Schema.Struct(
  {},
).annotate({ description: 'Metadata describing the feedback from the labeling task requester.' })

export type GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackMessageSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String content of the feedback. Maximum of 10000 characters.',
    }),
  ),
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Create time.' })),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The image storing this feedback if the feedback is an image representing operator's comments.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the feedback message in a feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}/feedbackMessage/{feedback_message_id}'",
    }),
  ),
  operatorFeedbackMetadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
  ),
  requesterFeedbackMetadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
  ),
}).annotate({ description: 'A feedback message inside a feedback thread.' })

export type GoogleCloudDatalabelingV1beta1FeedbackMessage = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1FeedbackMessageSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the thread is created' }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the thread is last updated.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['FEEDBACK_THREAD_STATUS_UNSPECIFIED', 'NEW', 'REPLIED']),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'An image thumbnail of this thread.' }),
  ),
})

export type GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadSchema = Schema.Struct({
  feedbackThreadMetadata: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema.annotate({
      description: 'Metadata regarding the feedback thread.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}'",
    }),
  ),
}).annotate({
  description: 'A feedback thread of a certain labeling task on a certain annotated dataset.',
})

export type GoogleCloudDatalabelingV1beta1FeedbackThread = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when import dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1beta1ImportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ouptut only. The name of imported dataset.' }),
  ),
  importCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples imported successfully.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to import',
    }),
  ),
}).annotate({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1beta1ImportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataRequestSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1InputConfigSchema.annotate({
      description: 'Required. Specify the input source of the data.',
    }),
  ),
  userEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user who started the import task and should be notified by email. If empty no notification will be sent.',
    }),
  ),
}).annotate({ description: 'Request message for ImportData API.' })

export type GoogleCloudDatalabelingV1beta1ImportDataRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ImportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageRequestSchema = Schema.Struct({
  basicConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
      description: 'Required. Basic human annotation config.',
    }),
  ),
  boundingPolyConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.annotate({
      description:
        'Configuration for bounding box and bounding poly task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }),
  ),
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'CLASSIFICATION',
      'BOUNDING_BOX',
      'ORIENTED_BOUNDING_BOX',
      'BOUNDING_POLY',
      'POLYLINE',
      'SEGMENTATION',
    ]).annotate({ description: 'Required. The type of image labeling task.' }),
  ),
  imageClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.annotate({
      description:
        'Configuration for image classification task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }),
  ),
  polylineConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1PolylineConfigSchema.annotate({
      description:
        'Configuration for polyline task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }),
  ),
  segmentationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1SegmentationConfigSchema.annotate({
      description:
        'Configuration for segmentation task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }),
  ),
}).annotate({ description: 'Request message for starting an image labeling task.' })

export type GoogleCloudDatalabelingV1beta1LabelImageRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1LabelImageRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema = Schema.Struct({
  basicConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
      description: 'Basic human annotation config used in labeling request.',
    }),
  ),
}).annotate({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when labeling request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
    }),
  ),
  imageBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image bounding box operation.',
    }),
  ),
  imageBoundingPolyDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema.annotate({
      description: 'Details of label image bounding poly operation.',
    }),
  ),
  imageClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema.annotate({
      description: 'Details of label image classification operation.',
    }),
  ),
  imageOrientedBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image oriented bounding box operation.',
    }),
  ),
  imagePolylineDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema.annotate({
      description: 'Details of label image polyline operation.',
    }),
  ),
  imageSegmentationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema.annotate({
      description: 'Details of label image segmentation operation.',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Progress of label operation. Range: [0, 100].',
    }),
  ),
  textClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema.annotate({
      description: 'Details of label text classification operation.',
    }),
  ),
  textEntityExtractionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema.annotate({
      description: 'Details of label text entity extraction operation.',
    }),
  ),
  videoClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema.annotate({
      description: 'Details of label video classification operation.',
    }),
  ),
  videoEventDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema.annotate({
      description: 'Details of label video event operation.',
    }),
  ),
  videoObjectDetectionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema.annotate({
      description: 'Details of label video object detection operation.',
    }),
  ),
  videoObjectTrackingDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema.annotate({
      description: 'Details of label video object tracking operation.',
    }),
  ),
}).annotate({
  description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
})

export type GoogleCloudDatalabelingV1beta1LabelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextRequestSchema = Schema.Struct({
  basicConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
      description: 'Required. Basic human annotation config.',
    }),
  ),
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'TEXT_CLASSIFICATION',
      'TEXT_ENTITY_EXTRACTION',
    ]).annotate({ description: 'Required. The type of text labeling task.' }),
  ),
  textClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.annotate({
      description:
        'Configuration for text classification task. One of text_classification_config and text_entity_extraction_config is required.',
    }),
  ),
  textEntityExtractionConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema.annotate({
      description:
        'Configuration for entity extraction task. One of text_classification_config and text_entity_extraction_config is required.',
    }),
  ),
}).annotate({ description: 'Request message for LabelText.' })

export type GoogleCloudDatalabelingV1beta1LabelTextRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1LabelTextRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema = Schema.Struct({
  basicConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.annotate({
      description: 'Required. Basic human annotation config.',
    }),
  ),
  eventConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1EventConfigSchema.annotate({
      description:
        'Configuration for video event task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }),
  ),
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'CLASSIFICATION',
      'OBJECT_DETECTION',
      'OBJECT_TRACKING',
      'EVENT',
    ]).annotate({ description: 'Required. The type of video labeling task.' }),
  ),
  objectDetectionConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.annotate({
      description:
        'Configuration for video object detection task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }),
  ),
  objectTrackingConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.annotate({
      description:
        'Configuration for video object tracking task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }),
  ),
  videoClassificationConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.annotate({
      description:
        'Configuration for video classification task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }),
  ),
}).annotate({ description: 'Request message for LabelVideo.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema = Schema.Struct({
  annotatedDatasets: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema).annotate({
      description: 'The list of annotated datasets to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of listing annotated datasets for a dataset.' })

export type GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema = Schema.Struct({
  annotationSpecSets: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema).annotate({
      description: 'The list of annotation spec sets.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of listing annotation spec set under a project.' })

export type GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema = Schema.Struct({
  dataItems: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1DataItemSchema).annotate({
      description: 'The list of data items to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of listing data items in a dataset.' })

export type GoogleCloudDatalabelingV1beta1ListDataItemsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema = Schema.Struct({
  datasets: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1DatasetSchema).annotate({
      description: 'The list of datasets to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of listing datasets within a project.' })

export type GoogleCloudDatalabelingV1beta1ListDatasetsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema = Schema.Struct({
  evaluationJobs: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1EvaluationJobSchema).annotate({
      description: 'The list of evaluation jobs to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results for listing evaluation jobs.' })

export type GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema = Schema.Struct({
  examples: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1ExampleSchema).annotate({
      description: 'The list of examples to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of listing Examples in and annotated dataset.' })

export type GoogleCloudDatalabelingV1beta1ListExamplesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema = Schema.Struct({
  feedbackMessages: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1FeedbackMessageSchema).annotate({
      description: 'The list of feedback messages to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results for listing FeedbackMessages.' })

export type GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema = Schema.Struct({
  feedbackThreads: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1FeedbackThreadSchema).annotate({
      description: 'The list of feedback threads to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results for listing FeedbackThreads.' })

export type GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema = Schema.Struct({
  instructions: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1InstructionSchema).annotate({
      description: 'The list of Instructions to return.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of listing instructions under a project.' })

export type GoogleCloudDatalabelingV1beta1ListInstructionsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message for PauseEvaluationJob.' })

export type GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema = Schema.Struct(
  {},
).annotate({ description: 'Request message ResumeEvaluationJob.' })

export type GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema = Schema.Struct({
  evaluations: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1EvaluationSchema).annotate({
      description: 'The list of evaluations matching the search.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of searching evaluations.' })

export type GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema = Schema.Struct({
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Requested page size. Server may return fewer results than requested. Default value is 100.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. A token identifying a page of results for the server to return. Typically obtained by the nextPageToken of the response to a previous search rquest. If you don't specify this field, the API call requests the first page of the search.",
    }),
  ),
}).annotate({ description: 'Request message of SearchExampleComparisons.' })

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema = Schema.Struct({
  exampleComparisons: Schema.optionalKey(
    Schema.Array(GoogleCloudDatalabelingV1beta1ExampleComparisonSchema).annotate({
      description: 'A list of example comparisons matching the search criteria.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve next page of results.' }),
  ),
}).annotate({ description: 'Results of searching example comparisons.' })

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when create instruction request was created.',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when export dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema = Schema.Struct({
  exampleCount: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
    }),
  ),
}).annotate({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelStats = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema = Schema.Struct({
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
    }),
  ),
  outputUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The output uri of destination file.' }),
  ),
}).annotate({
  description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
})

export type GoogleCloudDatalabelingV1p1alpha1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema = Schema.Struct({
  outputFolderUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Cloud Storage directory to export data to.' }),
  ),
}).annotate({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1p1alpha1GcsFolderDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema.annotate({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }),
  ),
  gcsFolderDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema.annotate({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }),
  ),
}).annotate({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1p1alpha1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"',
    }),
  ),
  exportCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples exported successfully.',
    }),
  ),
  labelStats: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema.annotate({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema.annotate({
      description: 'Output only. output_config in the ExportData request.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to export',
    }),
  ),
}).annotate({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp when generate report request was created.',
      }),
    ),
    dataset: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the dataset for which the analysis report is generated. Format: "projects/*/datasets/*"',
      }),
    ),
  }).annotate({ description: 'Metadata of an GenerateAnalysisReport operation.' })

export type GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema = Schema.Struct({
  annotatedDatasetDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
    }),
  ),
  annotatedDatasetDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
    }),
  ),
  contributorEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Instruction resource name.' }),
  ),
  labelGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
    }),
  ),
  questionDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
    }),
  ),
  replicaCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
    }),
  ),
  userEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
    }),
  ),
}).annotate({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when import dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ouptut only. The name of imported dataset.' }),
  ),
  importCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples imported successfully.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to import',
    }),
  ),
}).annotate({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when labeling request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
    }),
  ),
  imageBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image bounding box operation.',
    }),
  ),
  imageBoundingPolyDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema.annotate({
      description: 'Details of label image bounding poly operation.',
    }),
  ),
  imageClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema.annotate({
      description: 'Details of label image classification operation.',
    }),
  ),
  imageOrientedBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image oriented bounding box operation.',
    }),
  ),
  imagePolylineDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema.annotate({
      description: 'Details of label image polyline operation.',
    }),
  ),
  imageSegmentationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema.annotate({
      description: 'Details of label image segmentation operation.',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Progress of label operation. Range: [0, 100].',
    }),
  ),
  textClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema.annotate({
      description: 'Details of label text classification operation.',
    }),
  ),
  textEntityExtractionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema.annotate({
      description: 'Details of label text entity extraction operation.',
    }),
  ),
  videoClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema.annotate({
      description: 'Details of label video classification operation.',
    }),
  ),
  videoEventDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema.annotate({
      description: 'Details of label video event operation.',
    }),
  ),
  videoObjectDetectionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema.annotate({
      description: 'Details of label video object detection operation.',
    }),
  ),
  videoObjectTrackingDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema.annotate({
      description: 'Details of label video object tracking operation.',
    }),
  ),
}).annotate({
  description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
})

export type GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when create instruction request was created.',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when export dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema = Schema.Struct({
  exampleCount: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
    }),
  ),
}).annotate({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelStats = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema = Schema.Struct({
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
    }),
  ),
  outputUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The output uri of destination file.' }),
  ),
}).annotate({
  description: 'Export destination of the data.Only gcs path is allowed in output_uri.',
})

export type GoogleCloudDatalabelingV1p2alpha1GcsDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema = Schema.Struct({
  outputFolderUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Cloud Storage directory to export data to.' }),
  ),
}).annotate({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1p2alpha1GcsFolderDestination = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema.annotate({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }),
  ),
  gcsFolderDestination: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema.annotate({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }),
  ),
}).annotate({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1p2alpha1OutputConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"',
    }),
  ),
  exportCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples exported successfully.',
    }),
  ),
  labelStats: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema.annotate({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }),
  ),
  outputConfig: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema.annotate({
      description: 'Output only. output_config in the ExportData request.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to export',
    }),
  ),
}).annotate({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema = Schema.Struct({
  annotatedDatasetDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
    }),
  ),
  annotatedDatasetDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
    }),
  ),
  contributorEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
    }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Instruction resource name.' }),
  ),
  labelGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
    }),
  ),
  questionDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
    }),
  ),
  replicaCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
    }),
  ),
  userEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
    }),
  ),
}).annotate({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfig = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when import dataset request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of imported dataset. "projects/*/datasets/*"',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
}).annotate({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema = Schema.Struct({
  dataset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ouptut only. The name of imported dataset.' }),
  ),
  importCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of examples imported successfully.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of examples requested to import',
    }),
  ),
}).annotate({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponse = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema =
  Schema.Struct({
    basicConfig: Schema.optionalKey(
      GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.annotate({
        description: 'Basic human annotation config used in labeling request.',
      }),
    ),
  }).annotate({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadata =
  Schema.Schema.Type<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema = Schema.Struct({
  annotatedDataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp when labeling request was created.',
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
    }),
  ),
  imageBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image bounding box operation.',
    }),
  ),
  imageBoundingPolyDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema.annotate({
      description: 'Details of label image bounding poly operation.',
    }),
  ),
  imageClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema.annotate({
      description: 'Details of label image classification operation.',
    }),
  ),
  imageOrientedBoundingBoxDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.annotate({
      description: 'Details of label image oriented bounding box operation.',
    }),
  ),
  imagePolylineDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema.annotate({
      description: 'Details of label image polyline operation.',
    }),
  ),
  imageSegmentationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema.annotate({
      description: 'Details of label image segmentation operation.',
    }),
  ),
  partialFailures: Schema.optionalKey(
    Schema.Array(GoogleRpcStatusSchema).annotate({
      description:
        "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Progress of label operation. Range: [0, 100].',
    }),
  ),
  textClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema.annotate({
      description: 'Details of label text classification operation.',
    }),
  ),
  textEntityExtractionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema.annotate({
      description: 'Details of label text entity extraction operation.',
    }),
  ),
  videoClassificationDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema.annotate({
      description: 'Details of label video classification operation.',
    }),
  ),
  videoEventDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema.annotate({
      description: 'Details of label video event operation.',
    }),
  ),
  videoObjectDetectionDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema.annotate({
      description: 'Details of label video object detection operation.',
    }),
  ),
  videoObjectTrackingDetails: Schema.optionalKey(
    GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema.annotate({
      description: 'Details of label video object tracking operation.',
    }),
  ),
}).annotate({
  description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
})

export type GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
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
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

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

export const getV1beta1NameHandler = defineHandler({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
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

export const patchV1beta1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1EvaluationJobSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1EvaluationJobSchema),
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const getV1beta1NameCancelHandler = defineHandler({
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

export const postV1beta1NameExportDataHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1ExportDataRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1NameImportDataHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1ImportDataRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1NamePauseHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1beta1NameResumeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const getV1beta1ParentAnnotatedDatasetsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema,
  ),
})

export const getV1beta1ParentAnnotationSpecSetsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema,
  ),
})

export const postV1beta1ParentAnnotationSpecSetsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema),
})

export const getV1beta1ParentDataItemsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema),
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema),
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1DatasetSchema),
})

export const getV1beta1ParentEvaluationJobsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema,
  ),
})

export const postV1beta1ParentEvaluationJobsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1EvaluationJobSchema),
})

export const getV1beta1ParentEvaluationsSearchHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema,
  ),
})

export const postV1beta1ParentExampleComparisonsSearchHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema,
  ),
})

export const getV1beta1ParentExamplesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema),
})

export const getV1beta1ParentFeedbackMessagesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema,
  ),
})

export const postV1beta1ParentFeedbackMessagesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1FeedbackMessageSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta1ParentFeedbackThreadsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema,
  ),
})

export const postV1beta1ParentImageLabelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1LabelImageRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1beta1ParentInstructionsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema),
})

export const postV1beta1ParentInstructionsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1ParentTextLabelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1LabelTextRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1beta1ParentVideoLabelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})
