import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when create instruction request was created.' })
      .exactOptional(),
    instruction: z
      .string()
      .meta({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1alpha1CreateInstructionMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when export dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelStatsSchema = z
  .object({
    exampleCount: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1alpha1LabelStats = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsDestinationSchema = z
  .object({
    mimeType: z
      .string()
      .meta({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      })
      .exactOptional(),
    outputUri: z
      .string()
      .meta({ description: 'Required. The output uri of destination file.' })
      .exactOptional(),
  })
  .meta({ description: 'Export destination of the data.Only gcs path is allowed in output_uri.' })

export type GoogleCloudDatalabelingV1alpha1GcsDestination = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema = z
  .object({
    outputFolderUri: z
      .string()
      .meta({ description: 'Required. Cloud Storage directory to export data to.' })
      .exactOptional(),
  })
  .meta({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1alpha1GcsFolderDestination = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1alpha1OutputConfigSchema = z
  .object({
    gcsDestination: GoogleCloudDatalabelingV1alpha1GcsDestinationSchema.meta({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }).exactOptional(),
    gcsFolderDestination: GoogleCloudDatalabelingV1alpha1GcsFolderDestinationSchema.meta({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1alpha1OutputConfig = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    exportCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples exported successfully.' })
      .exactOptional(),
    labelStats: GoogleCloudDatalabelingV1alpha1LabelStatsSchema.meta({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }).exactOptional(),
    outputConfig: GoogleCloudDatalabelingV1alpha1OutputConfigSchema.meta({
      description: 'Output only. output_config in the ExportData request.',
    }).exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to export' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1alpha1ExportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema = z
  .object({
    annotatedDatasetDescription: z
      .string()
      .meta({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      })
      .exactOptional(),
    annotatedDatasetDisplayName: z
      .string()
      .meta({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      })
      .exactOptional(),
    contributorEmails: z
      .array(z.string())
      .meta({
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      })
      .exactOptional(),
    instruction: z
      .string()
      .meta({ description: 'Required. Instruction resource name.' })
      .exactOptional(),
    labelGroup: z
      .string()
      .meta({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      })
      .exactOptional(),
    questionDuration: z
      .string()
      .meta({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      })
      .exactOptional(),
    replicaCount: z
      .int32()
      .meta({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      })
      .exactOptional(),
    userEmailAddress: z
      .string()
      .meta({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1alpha1HumanAnnotationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when import dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Output only. The name of imported dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema = z
  .object({
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of imported dataset.' })
      .exactOptional(),
    importCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples imported successfully.' })
      .exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to import' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1alpha1ImportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when labeling request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      })
      .exactOptional(),
    imageBoundingBoxDetails:
      GoogleCloudDatalabelingV1alpha1LabelImageBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image bounding box operation.',
      }).exactOptional(),
    imageBoundingPolyDetails:
      GoogleCloudDatalabelingV1alpha1LabelImageBoundingPolyOperationMetadataSchema.meta({
        description: 'Details of label image bounding poly operation.',
      }).exactOptional(),
    imageClassificationDetails:
      GoogleCloudDatalabelingV1alpha1LabelImageClassificationOperationMetadataSchema.meta({
        description: 'Details of label image classification operation.',
      }).exactOptional(),
    imageOrientedBoundingBoxDetails:
      GoogleCloudDatalabelingV1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image oriented bounding box operation.',
      }).exactOptional(),
    imagePolylineDetails:
      GoogleCloudDatalabelingV1alpha1LabelImagePolylineOperationMetadataSchema.meta({
        description: 'Details of label image polyline operation.',
      }).exactOptional(),
    imageSegmentationDetails:
      GoogleCloudDatalabelingV1alpha1LabelImageSegmentationOperationMetadataSchema.meta({
        description: 'Details of label image segmentation operation.',
      }).exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({ description: 'Output only. Progress of label operation. Range: [0, 100].' })
      .exactOptional(),
    textClassificationDetails:
      GoogleCloudDatalabelingV1alpha1LabelTextClassificationOperationMetadataSchema.meta({
        description: 'Details of label text classification operation.',
      }).exactOptional(),
    textEntityExtractionDetails:
      GoogleCloudDatalabelingV1alpha1LabelTextEntityExtractionOperationMetadataSchema.meta({
        description: 'Details of label text entity extraction operation.',
      }).exactOptional(),
    videoClassificationDetails:
      GoogleCloudDatalabelingV1alpha1LabelVideoClassificationOperationMetadataSchema.meta({
        description: 'Details of label video classification operation.',
      }).exactOptional(),
    videoEventDetails: GoogleCloudDatalabelingV1alpha1LabelVideoEventOperationMetadataSchema.meta({
      description: 'Details of label video event operation.',
    }).exactOptional(),
    videoObjectDetectionDetails:
      GoogleCloudDatalabelingV1alpha1LabelVideoObjectDetectionOperationMetadataSchema.meta({
        description: 'Details of label video object detection operation.',
      }).exactOptional(),
    videoObjectTrackingDetails:
      GoogleCloudDatalabelingV1alpha1LabelVideoObjectTrackingOperationMetadataSchema.meta({
        description: 'Details of label video object tracking operation.',
      }).exactOptional(),
  })
  .meta({
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  })

export type GoogleCloudDatalabelingV1alpha1LabelOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelStatsSchema = z
  .object({
    exampleCount: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1beta1LabelStats = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema = z
  .object({
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
    instructionMessage: z
      .string()
      .meta({ description: 'Optional. Instruction message showed on contributors UI.' })
      .exactOptional(),
  })
  .meta({ description: 'Config for image bounding poly (and bounding box) human labeling task.' })

export type GoogleCloudDatalabelingV1beta1BoundingPolyConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EventConfigSchema = z
  .object({
    annotationSpecSets: z
      .array(z.string())
      .meta({
        description:
          'Required. The list of annotation spec set resource name. Similar to video classification, we support selecting event from multiple AnnotationSpecSet at the same time.',
      })
      .exactOptional(),
    clipLength: z
      .int32()
      .meta({
        description:
          'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 60s.',
      })
      .exactOptional(),
    overlapLength: z
      .int32()
      .meta({
        description:
          'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 1s.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for video event human labeling task.' })

export type GoogleCloudDatalabelingV1beta1EventConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1EventConfigSchema
>

export const GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema = z
  .object({
    annotatedDatasetDescription: z
      .string()
      .meta({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      })
      .exactOptional(),
    annotatedDatasetDisplayName: z
      .string()
      .meta({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      })
      .exactOptional(),
    contributorEmails: z
      .array(z.string())
      .meta({
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      })
      .exactOptional(),
    instruction: z
      .string()
      .meta({ description: 'Required. Instruction resource name.' })
      .exactOptional(),
    labelGroup: z
      .string()
      .meta({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      })
      .exactOptional(),
    questionDuration: z
      .string()
      .meta({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      })
      .exactOptional(),
    replicaCount: z
      .int32()
      .meta({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      })
      .exactOptional(),
    userEmailAddress: z
      .string()
      .meta({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1beta1HumanAnnotationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema = z
  .object({
    allowMultiLabel: z
      .boolean()
      .meta({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one image.',
      })
      .exactOptional(),
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
    answerAggregationType: z
      .enum([
        'STRING_AGGREGATION_TYPE_UNSPECIFIED',
        'MAJORITY_VOTE',
        'UNANIMOUS_VOTE',
        'NO_AGGREGATION',
      ])
      .meta({ description: 'Optional. The type of how to aggregate answers.' })
      .exactOptional(),
  })
  .meta({ description: 'Config for image classification human labeling task.' })

export type GoogleCloudDatalabelingV1beta1ImageClassificationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema = z
  .object({
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
    extractionFrameRate: z
      .number()
      .meta({
        description: 'Required. Number of frames per second to be extracted from the video.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Config for video object detection human labeling task. Object detection will be conducted on the images extracted from the video, and those objects will be labeled with bounding boxes. User need to specify the number of images to be extracted per second as the extraction frame rate.',
  })

export type GoogleCloudDatalabelingV1beta1ObjectDetectionConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema = z
  .object({
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
    clipLength: z
      .int32()
      .meta({
        description:
          'Videos will be cut to smaller clips to make it easier for labelers to work on. Users can configure is field in seconds, if not set, default value is 20s.',
      })
      .exactOptional(),
    overlapLength: z
      .int32()
      .meta({
        description:
          'The overlap length between different video clips. Users can configure is field in seconds, if not set, default value is 0.3s.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for video object tracking human labeling task.' })

export type GoogleCloudDatalabelingV1beta1ObjectTrackingConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineConfigSchema = z
  .object({
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
    instructionMessage: z
      .string()
      .meta({ description: 'Optional. Instruction message showed on contributors UI.' })
      .exactOptional(),
  })
  .meta({ description: 'Config for image polyline human labeling task.' })

export type GoogleCloudDatalabelingV1beta1PolylineConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1PolylineConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SegmentationConfigSchema = z
  .object({
    annotationSpecSet: z
      .string()
      .meta({
        description:
          'Required. Annotation spec set resource name. format: projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}',
      })
      .exactOptional(),
    instructionMessage: z
      .string()
      .meta({ description: 'Instruction message showed on labelers UI.' })
      .exactOptional(),
  })
  .meta({ description: 'Config for image segmentation' })

export type GoogleCloudDatalabelingV1beta1SegmentationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1SegmentationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1SentimentConfigSchema = z
  .object({
    enableLabelSentimentSelection: z
      .boolean()
      .meta({
        description:
          'If set to true, contributors will have the option to select sentiment of the label they selected, to mark it as negative or positive label. Default is false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for setting up sentiments.' })

export type GoogleCloudDatalabelingV1beta1SentimentConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1SentimentConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema = z
  .object({
    allowMultiLabel: z
      .boolean()
      .meta({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels for one text segment.',
      })
      .exactOptional(),
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
    sentimentConfig: GoogleCloudDatalabelingV1beta1SentimentConfigSchema.meta({
      description:
        'Optional. Configs for sentiment selection. We deprecate sentiment analysis in data labeling side as it is incompatible with uCAIP.',
    }).exactOptional(),
  })
  .meta({ description: 'Config for text classification human labeling task.' })

export type GoogleCloudDatalabelingV1beta1TextClassificationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema = z
  .object({
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
  })
  .meta({ description: 'Config for text entity extraction human labeling task.' })

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema = z
  .object({
    allowMultiLabel: z
      .boolean()
      .meta({
        description:
          'Optional. If allow_multi_label is true, contributors are able to choose multiple labels from one annotation spec set.',
      })
      .exactOptional(),
    annotationSpecSet: z
      .string()
      .meta({ description: 'Required. Annotation spec set resource name.' })
      .exactOptional(),
  })
  .meta({ description: 'Annotation spec set with the setting of allowing multi labels or not.' })

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema = z
  .object({
    annotationSpecSetConfigs: z
      .array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema)
      .meta({
        description:
          'Required. The list of annotation spec set configs. Since watching a video clip takes much longer time than an image, we support label with multiple AnnotationSpecSet at the same time. Labels in each AnnotationSpecSet will be shown in a group to contributors. Contributors can select one or more (depending on whether to allow multi label) from each group.',
      })
      .exactOptional(),
    applyShotDetection: z
      .boolean()
      .meta({ description: 'Optional. Option to apply shot detection on the video.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Config for video classification human labeling task. Currently two types of video classification are supported: 1. Assign labels on the entire video. 2. Split the video into multiple video clips based on camera shot, and assign labels on each video clip.',
  })

export type GoogleCloudDatalabelingV1beta1VideoClassificationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema = z
  .object({
    boundingPolyConfig: GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.meta({
      description: 'Configuration for image bounding box and bounding poly task.',
    }).exactOptional(),
    eventConfig: GoogleCloudDatalabelingV1beta1EventConfigSchema.meta({
      description: 'Configuration for video event labeling task.',
    }).exactOptional(),
    humanAnnotationConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description:
        'HumanAnnotationConfig used when requesting the human labeling task for this AnnotatedDataset.',
    }).exactOptional(),
    imageClassificationConfig: GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.meta({
      description: 'Configuration for image classification task.',
    }).exactOptional(),
    objectDetectionConfig: GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.meta({
      description: 'Configuration for video object detection task.',
    }).exactOptional(),
    objectTrackingConfig: GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.meta({
      description: 'Configuration for video object tracking task.',
    }).exactOptional(),
    polylineConfig: GoogleCloudDatalabelingV1beta1PolylineConfigSchema.meta({
      description: 'Configuration for image polyline task.',
    }).exactOptional(),
    segmentationConfig: GoogleCloudDatalabelingV1beta1SegmentationConfigSchema.meta({
      description: 'Configuration for image segmentation task.',
    }).exactOptional(),
    textClassificationConfig: GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.meta({
      description: 'Configuration for text classification task.',
    }).exactOptional(),
    textEntityExtractionConfig: GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema.meta(
      { description: 'Configuration for text entity extraction task.' },
    ).exactOptional(),
    videoClassificationConfig: GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.meta({
      description: 'Configuration for video classification task.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata on AnnotatedDataset.' })

export type GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema = z
  .object({
    annotationSource: z
      .enum(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR'])
      .meta({ description: 'Output only. Source of the annotation.' })
      .exactOptional(),
    annotationType: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Type of the annotation. It is specified when starting labeling task.',
      })
      .exactOptional(),
    blockingResources: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of any related resources that are blocking changes to the annotated dataset.',
      })
      .exactOptional(),
    completedExampleCount: z
      .string()
      .meta({
        description:
          'Output only. Number of examples that have annotation in the annotated dataset.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time the AnnotatedDataset was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Output only. The description of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 10000 characters.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The display name of the AnnotatedDataset. It is specified in HumanAnnotationConfig when user starts a labeling task. Maximum of 64 characters.',
      })
      .exactOptional(),
    exampleCount: z
      .string()
      .meta({ description: 'Output only. Number of examples in the annotated dataset.' })
      .exactOptional(),
    labelStats: GoogleCloudDatalabelingV1beta1LabelStatsSchema.meta({
      description: 'Output only. Per label statistics.',
    }).exactOptional(),
    metadata: GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema.meta({
      description: 'Output only. Additional information about AnnotatedDataset.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. AnnotatedDataset resource name in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'AnnotatedDataset is a set holding annotations for data in a Dataset. Each labeling task will generate an AnnotatedDataset under the Dataset that the task is requested for.',
  })

export type GoogleCloudDatalabelingV1beta1AnnotatedDataset = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorMetadataSchema = z
  .object({
    comments: z
      .array(z.string())
      .meta({ description: 'Comments from contributors.' })
      .exactOptional(),
    labelVotes: z
      .int32()
      .meta({ description: 'The total number of contributors that choose this label.' })
      .exactOptional(),
    score: z
      .float32()
      .meta({
        description:
          'Confidence score corresponding to a label. For examle, if 3 contributors have answered the question and 2 of them agree on the final label, the confidence score will be 0.67 (2/3).',
      })
      .exactOptional(),
    totalVotes: z
      .int32()
      .meta({ description: 'The total number of contributors that answer this question.' })
      .exactOptional(),
  })
  .meta({ description: 'General information useful for labels coming from contributors.' })

export type GoogleCloudDatalabelingV1beta1OperatorMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1OperatorMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema = z
  .object({
    operatorMetadata: GoogleCloudDatalabelingV1beta1OperatorMetadataSchema.meta({
      description: 'Metadata related to human labeling.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional information associated with the annotation.' })

export type GoogleCloudDatalabelingV1beta1AnnotationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. User-provided description of the annotation specification. The description can be up to 10,000 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The display name of the AnnotationSpec. Maximum of 64 characters.',
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({
        description:
          'Output only. This is the integer index of the AnnotationSpec. The index for the whole AnnotationSpecSet is sequential starting from 0. For example, an AnnotationSpecSet with classes `dog` and `cat`, might contain one AnnotationSpec with `{ display_name: "dog", index: 0 }` and one AnnotationSpec with `{ display_name: "cat", index: 1 }`. This is especially useful for model training as it encodes the string labels into numeric values.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Container of information related to one possible annotation that can be used in a labeling task. For example, an image classification task where images are labeled as `dog` or `cat` must reference an AnnotationSpec for `dog` and an AnnotationSpec for `cat`.',
  })

export type GoogleCloudDatalabelingV1beta1AnnotationSpec = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSchema
>

export const GoogleCloudDatalabelingV1beta1VertexSchema = z
  .object({
    x: z.int32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.int32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the vertex coordinates are in the same scale as the original image.',
  })

export type GoogleCloudDatalabelingV1beta1Vertex = z.infer<
  typeof GoogleCloudDatalabelingV1beta1VertexSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingPolySchema = z
  .object({
    vertices: z
      .array(GoogleCloudDatalabelingV1beta1VertexSchema)
      .meta({ description: 'The bounding polygon vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A bounding polygon in the image.' })

export type GoogleCloudDatalabelingV1beta1BoundingPoly = z.infer<
  typeof GoogleCloudDatalabelingV1beta1BoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })

export type GoogleCloudDatalabelingV1beta1NormalizedVertex = z.infer<
  typeof GoogleCloudDatalabelingV1beta1NormalizedVertexSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema)
      .meta({ description: 'The bounding polygon normalized vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'Normalized bounding polygon.' })

export type GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly = z.infer<
  typeof GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of object in this bounding polygon.',
    }).exactOptional(),
    boundingPoly: GoogleCloudDatalabelingV1beta1BoundingPolySchema.exactOptional(),
    normalizedBoundingPoly:
      GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema.exactOptional(),
  })
  .meta({
    description:
      'Image bounding poly annotation. It represents a polygon including bounding box in the image.',
  })

export type GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of image.',
    }).exactOptional(),
  })
  .meta({ description: 'Image classification annotation definition.' })

export type GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema = z
  .object({
    normalizedVertices: z
      .array(GoogleCloudDatalabelingV1beta1NormalizedVertexSchema)
      .meta({ description: 'The normalized polyline vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'Normalized polyline.' })

export type GoogleCloudDatalabelingV1beta1NormalizedPolyline = z.infer<
  typeof GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema
>

export const GoogleCloudDatalabelingV1beta1PolylineSchema = z
  .object({
    vertices: z
      .array(GoogleCloudDatalabelingV1beta1VertexSchema)
      .meta({ description: 'The polyline vertices.' })
      .exactOptional(),
  })
  .meta({ description: 'A line with multiple line segments.' })

export type GoogleCloudDatalabelingV1beta1Polyline = z.infer<
  typeof GoogleCloudDatalabelingV1beta1PolylineSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of this polyline.',
    }).exactOptional(),
    normalizedPolyline: GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema.exactOptional(),
    polyline: GoogleCloudDatalabelingV1beta1PolylineSchema.exactOptional(),
  })
  .meta({ description: 'A polyline for the image annotation.' })

export type GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema = z
  .object({
    annotationColors: z
      .record(z.string(), GoogleCloudDatalabelingV1beta1AnnotationSpecSchema)
      .meta({
        description:
          'The mapping between rgb color and annotation spec. The key is the rgb color represented in format of rgb(0, 0, 0). The value is the AnnotationSpec.',
      })
      .exactOptional(),
    imageBytes: z
      .string()
      .meta({ description: "A byte string of a full image's color map." })
      .exactOptional(),
    mimeType: z.string().meta({ description: 'Image format.' }).exactOptional(),
  })
  .meta({ description: 'Image segmentation annotation.' })

export type GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of the text.',
    }).exactOptional(),
  })
  .meta({ description: 'Text classification annotation.' })

export type GoogleCloudDatalabelingV1beta1TextClassificationAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1SequentialSegmentSchema = z
  .object({
    end: z.int32().meta({ description: 'End position (exclusive).' }).exactOptional(),
    start: z.int32().meta({ description: 'Start position (inclusive).' }).exactOptional(),
  })
  .meta({ description: 'Start and end position in a sequence (e.g. text segment).' })

export type GoogleCloudDatalabelingV1beta1SequentialSegment = z.infer<
  typeof GoogleCloudDatalabelingV1beta1SequentialSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of the text entities.',
    }).exactOptional(),
    sequentialSegment: GoogleCloudDatalabelingV1beta1SequentialSegmentSchema.meta({
      description: 'Position of the entity.',
    }).exactOptional(),
  })
  .meta({ description: 'Text entity extraction annotation.' })

export type GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1TimeSegmentSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'End of the time segment (exclusive), represented as the duration since the example start.',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Start of the time segment (inclusive), represented as the duration since the example start.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A time period inside of an example that has a time dimension (e.g. video).',
  })

export type GoogleCloudDatalabelingV1beta1TimeSegment = z.infer<
  typeof GoogleCloudDatalabelingV1beta1TimeSegmentSchema
>

export const GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of the segment specified by time_segment.',
    }).exactOptional(),
    timeSegment: GoogleCloudDatalabelingV1beta1TimeSegmentSchema.meta({
      description: 'The time segment of the video to which the annotation applies.',
    }).exactOptional(),
  })
  .meta({ description: 'Video classification annotation.' })

export type GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of the event in this annotation.',
    }).exactOptional(),
    timeSegment: GoogleCloudDatalabelingV1beta1TimeSegmentSchema.meta({
      description: 'The time segment of the video to which the annotation applies.',
    }).exactOptional(),
  })
  .meta({ description: 'Video event annotation.' })

export type GoogleCloudDatalabelingV1beta1VideoEventAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema = z
  .object({
    boundingPoly: GoogleCloudDatalabelingV1beta1BoundingPolySchema.exactOptional(),
    normalizedBoundingPoly:
      GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema.exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description: 'The time offset of this frame relative to the beginning of the video.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation for object detection and tracking.' })

export type GoogleCloudDatalabelingV1beta1ObjectTrackingFrame = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'Label of the object tracked in this annotation.',
    }).exactOptional(),
    objectTrackingFrames: z
      .array(GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema)
      .meta({ description: 'The list of frames where this object track appears.' })
      .exactOptional(),
    timeSegment: GoogleCloudDatalabelingV1beta1TimeSegmentSchema.meta({
      description: 'The time segment of the video to which object tracking applies.',
    }).exactOptional(),
  })
  .meta({ description: 'Video object tracking annotation.' })

export type GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationValueSchema = z
  .object({
    imageBoundingPolyAnnotation:
      GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema.meta({
        description:
          'Annotation value for image bounding box, oriented bounding box and polygon cases.',
      }).exactOptional(),
    imageClassificationAnnotation:
      GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema.meta({
        description: 'Annotation value for image classification case.',
      }).exactOptional(),
    imagePolylineAnnotation: GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema.meta({
      description:
        'Annotation value for image polyline cases. Polyline here is different from BoundingPoly. It is formed by line segments connected to each other but not closed form(Bounding Poly). The line segments can cross each other.',
    }).exactOptional(),
    imageSegmentationAnnotation:
      GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema.meta({
        description: 'Annotation value for image segmentation.',
      }).exactOptional(),
    textClassificationAnnotation:
      GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema.meta({
        description: 'Annotation value for text classification case.',
      }).exactOptional(),
    textEntityExtractionAnnotation:
      GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema.meta({
        description: 'Annotation value for text entity extraction case.',
      }).exactOptional(),
    videoClassificationAnnotation:
      GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema.meta({
        description: 'Annotation value for video classification case.',
      }).exactOptional(),
    videoEventAnnotation: GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema.meta({
      description: 'Annotation value for video event case.',
    }).exactOptional(),
    videoObjectTrackingAnnotation:
      GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema.meta({
        description: 'Annotation value for video object detection and tracking case.',
      }).exactOptional(),
  })
  .meta({ description: 'Annotation value for an example.' })

export type GoogleCloudDatalabelingV1beta1AnnotationValue = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotationValueSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSchema = z
  .object({
    annotationMetadata: GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema.meta({
      description: 'Output only. Annotation metadata, including information like votes for labels.',
    }).exactOptional(),
    annotationSentiment: z
      .enum(['ANNOTATION_SENTIMENT_UNSPECIFIED', 'NEGATIVE', 'POSITIVE'])
      .meta({ description: 'Output only. Sentiment for this annotation.' })
      .exactOptional(),
    annotationSource: z
      .enum(['ANNOTATION_SOURCE_UNSPECIFIED', 'OPERATOR'])
      .meta({ description: 'Output only. The source of the annotation.' })
      .exactOptional(),
    annotationValue: GoogleCloudDatalabelingV1beta1AnnotationValueSchema.meta({
      description:
        'Output only. This is the actual annotation value, e.g classification, bounding box values are stored here.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Unique name of this annotation, format is: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset}/examples/{example_id}/annotations/{annotation_id}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Annotation for Example. Each example may have one or more annotations. For example in image classification problem, each image might have one or more labels. We call labels binded with this image an Annotation.',
  })

export type GoogleCloudDatalabelingV1beta1Annotation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSchema
>

export const GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema = z
  .object({
    annotationSpecs: z
      .array(GoogleCloudDatalabelingV1beta1AnnotationSpecSchema)
      .meta({
        description:
          'Required. The array of AnnotationSpecs that you define when you create the AnnotationSpecSet. These are the possible labels for the labeling task.',
      })
      .exactOptional(),
    blockingResources: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of any related resources that are blocking changes to the annotation spec set.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. User-provided description of the annotation specification set. The description can be up to 10,000 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The display name for AnnotationSpecSet that you define when you create it. Maximum of 64 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The AnnotationSpecSet resource name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An AnnotationSpecSet is a collection of label definitions. For example, in image classification tasks, you define a set of possible labels for images as an AnnotationSpecSet. An AnnotationSpecSet is immutable upon creation.',
  })

export type GoogleCloudDatalabelingV1beta1AnnotationSpecSet = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema
>

export const GoogleCloudDatalabelingV1beta1AttemptSchema = z
  .object({
    attemptTime: z.string().exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({ description: 'Details of errors that occurred.' })
      .exactOptional(),
  })
  .meta({ description: 'Records a failed evaluation job run.' })

export type GoogleCloudDatalabelingV1beta1Attempt = z.infer<
  typeof GoogleCloudDatalabelingV1beta1AttemptSchema
>

export const GoogleCloudDatalabelingV1beta1BigQuerySourceSchema = z
  .object({
    inputUri: z
      .string()
      .meta({
        description:
          'Required. BigQuery URI to a table, up to 2,000 characters long. If you specify the URI of a table that does not exist, Data Labeling Service creates a table at the URI with the correct schema when you create your EvaluationJob. If you specify the URI of a table that already exists, it must have the [correct schema](/ml-engine/docs/continuous-evaluation/create-job#table-schema). Provide the table URI in the following format: "bq://{your_project_id}/ {your_dataset_name}/{your_table_name}" [Learn more](/ml-engine/docs/continuous-evaluation/create-job#table-schema).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The BigQuery location for input data. If used in an EvaluationJob, this is where the service saves the prediction input and output sampled from the model version.',
  })

export type GoogleCloudDatalabelingV1beta1BigQuerySource = z.infer<
  typeof GoogleCloudDatalabelingV1beta1BigQuerySourceSchema
>

export const GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema = z
  .object({
    iouThreshold: z
      .float32()
      .meta({
        description:
          'Minimum [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) required for 2 bounding boxes to be considered a match. This must be a number between 0 and 1.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options regarding evaluation between bounding boxes.' })

export type GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions = z.infer<
  typeof GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema = z
  .object({
    isMultiLabel: z
      .boolean()
      .meta({ description: 'Whether the classification task is multi-label or not.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for classification annotations.' })

export type GoogleCloudDatalabelingV1beta1ClassificationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema = z.object({
  annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
    description: 'The annotation spec of a predicted label.',
  }).exactOptional(),
  itemCount: z
    .int32()
    .meta({
      description:
        "Number of items predicted to have this label. (The ground truth label for these items is the `Row.annotationSpec` of this entry's parent.)",
    })
    .exactOptional(),
})

export type GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema
>

export const GoogleCloudDatalabelingV1beta1RowSchema = z
  .object({
    annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
      description: 'The annotation spec of the ground truth label for this row.',
    }).exactOptional(),
    entries: z
      .array(GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema)
      .meta({
        description:
          'A list of the confusion matrix entries. One entry for each possible predicted label.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A row in the confusion matrix. Each entry in this row has the same ground truth label.',
  })

export type GoogleCloudDatalabelingV1beta1Row = z.infer<
  typeof GoogleCloudDatalabelingV1beta1RowSchema
>

export const GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema = z
  .object({ row: z.array(GoogleCloudDatalabelingV1beta1RowSchema).exactOptional() })
  .meta({
    description:
      'Confusion matrix of the model running the classification. Only applicable when the metrics entry aggregates multiple labels. Not applicable when the entry is for a single label.',
  })

export type GoogleCloudDatalabelingV1beta1ConfusionMatrix = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema
>

export const GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema = z.object({
  confidenceThreshold: z
    .float32()
    .meta({
      description:
        "Threshold used for this entry. For classification tasks, this is a classification threshold: a predicted label is categorized as positive or negative (in the context of this point on the PR curve) based on whether the label's score meets this threshold. For image object detection (bounding box) tasks, this is the [intersection-over-union (IOU)](/vision/automl/object-detection/docs/evaluate#intersection-over-union) threshold for the context of this point on the PR curve.",
    })
    .exactOptional(),
  f1Score: z
    .float32()
    .meta({ description: 'Harmonic mean of recall and precision.' })
    .exactOptional(),
  f1ScoreAt1: z
    .float32()
    .meta({ description: 'The harmonic mean of recall_at1 and precision_at1.' })
    .exactOptional(),
  f1ScoreAt5: z
    .float32()
    .meta({ description: 'The harmonic mean of recall_at5 and precision_at5.' })
    .exactOptional(),
  precision: z.float32().meta({ description: 'Precision value.' }).exactOptional(),
  precisionAt1: z
    .float32()
    .meta({ description: 'Precision value for entries with label that has highest score.' })
    .exactOptional(),
  precisionAt5: z
    .float32()
    .meta({ description: 'Precision value for entries with label that has highest 5 scores.' })
    .exactOptional(),
  recall: z.float32().meta({ description: 'Recall value.' }).exactOptional(),
  recallAt1: z
    .float32()
    .meta({ description: 'Recall value for entries with label that has highest score.' })
    .exactOptional(),
  recallAt5: z
    .float32()
    .meta({ description: 'Recall value for entries with label that has highest 5 scores.' })
    .exactOptional(),
})

export type GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema
>

export const GoogleCloudDatalabelingV1beta1PrCurveSchema = z.object({
  annotationSpec: GoogleCloudDatalabelingV1beta1AnnotationSpecSchema.meta({
    description:
      'The annotation spec of the label for which the precision-recall curve calculated. If this field is empty, that means the precision-recall curve is an aggregate curve for all labels.',
  }).exactOptional(),
  areaUnderCurve: z
    .float32()
    .meta({
      description:
        'Area under the precision-recall curve. Not to be confused with area under a receiver operating characteristic (ROC) curve.',
    })
    .exactOptional(),
  confidenceMetricsEntries: z
    .array(GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema)
    .meta({
      description:
        'Entries that make up the precision-recall graph. Each entry is a "point" on the graph drawn for a different `confidence_threshold`.',
    })
    .exactOptional(),
  meanAveragePrecision: z
    .float32()
    .meta({ description: 'Mean average prcision of this curve.' })
    .exactOptional(),
})

export type GoogleCloudDatalabelingV1beta1PrCurve = z.infer<
  typeof GoogleCloudDatalabelingV1beta1PrCurveSchema
>

export const GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema = z
  .object({
    confusionMatrix: GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema.meta({
      description: 'Confusion matrix of predicted labels vs. ground truth labels.',
    }).exactOptional(),
    prCurve: GoogleCloudDatalabelingV1beta1PrCurveSchema.meta({
      description:
        'Precision-recall curve based on ground truth labels, predicted labels, and scores for the predicted labels.',
    }).exactOptional(),
  })
  .meta({ description: 'Metrics calculated for a classification model.' })

export type GoogleCloudDatalabelingV1beta1ClassificationMetrics = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema = z
  .object({
    annotationSpecSet: GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema.meta({
      description:
        'Required. Annotation spec set to create. Annotation specs must be included. Only one annotation spec will be accepted for annotation specs with same display_name.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for CreateAnnotationSpecSet.' })

export type GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1GcsSourceSchema = z
  .object({
    inputUri: z
      .string()
      .meta({
        description:
          'Required. The input URI of source file. This must be a Cloud Storage path (`gs://...`).',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({
        description: 'Required. The format of the source file. Only "text/csv" is supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Source of the Cloud Storage file to be imported.' })

export type GoogleCloudDatalabelingV1beta1GcsSource = z.infer<
  typeof GoogleCloudDatalabelingV1beta1GcsSourceSchema
>

export const GoogleCloudDatalabelingV1beta1TextMetadataSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The language of this text, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for the text.' })

export type GoogleCloudDatalabelingV1beta1TextMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1TextMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1InputConfigSchema = z
  .object({
    annotationType: z
      .enum([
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
      ])
      .meta({
        description:
          'Optional. The type of annotation to be performed on this data. You must specify this field if you are using this InputConfig in an EvaluationJob.',
      })
      .exactOptional(),
    bigquerySource: GoogleCloudDatalabelingV1beta1BigQuerySourceSchema.meta({
      description:
        'Source located in BigQuery. You must specify this field if you are using this InputConfig in an EvaluationJob.',
    }).exactOptional(),
    classificationMetadata: GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema.meta({
      description:
        'Optional. Metadata about annotations for the input. You must specify this field if you are using this InputConfig in an EvaluationJob for a model version that performs classification.',
    }).exactOptional(),
    dataType: z
      .enum(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA'])
      .meta({ description: 'Required. Data type must be specifed when user tries to import data.' })
      .exactOptional(),
    gcsSource: GoogleCloudDatalabelingV1beta1GcsSourceSchema.meta({
      description: 'Source located in Cloud Storage.',
    }).exactOptional(),
    textMetadata: GoogleCloudDatalabelingV1beta1TextMetadataSchema.meta({
      description: 'Required for text import, as language code must be specified.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration of input data, including data type, location, etc.' })

export type GoogleCloudDatalabelingV1beta1InputConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1InputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1DatasetSchema = z
  .object({
    blockingResources: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of any related resources that are blocking changes to the dataset.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time the dataset is created.' })
      .exactOptional(),
    dataItemCount: z
      .string()
      .meta({ description: 'Output only. The number of data items in the dataset.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. User-provided description of the annotation specification set. The description can be up to 10000 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The display name of the dataset. Maximum of 64 characters.' })
      .exactOptional(),
    inputConfigs: z
      .array(GoogleCloudDatalabelingV1beta1InputConfigSchema)
      .meta({
        description:
          'Output only. This is populated with the original input configs where ImportData is called. It is available only after the clients import data to this dataset.',
      })
      .exactOptional(),
    lastMigrateTime: z
      .string()
      .meta({
        description:
          'Last time that the Dataset is migrated to AI Platform V2. If any of the AnnotatedDataset is migrated, the last_migration_time in Dataset is also updated.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Dataset resource name, format is: projects/{project_id}/datasets/{dataset_id}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Dataset is the resource to hold your data. You can request multiple labeling tasks for a dataset while each one will generate an AnnotatedDataset.',
  })

export type GoogleCloudDatalabelingV1beta1Dataset = z.infer<
  typeof GoogleCloudDatalabelingV1beta1DatasetSchema
>

export const GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema = z
  .object({
    dataset: GoogleCloudDatalabelingV1beta1DatasetSchema.meta({
      description: 'Required. The dataset to be created.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for CreateDataset.' })

export type GoogleCloudDatalabelingV1beta1CreateDatasetRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationConfigSchema = z
  .object({
    boundingBoxEvaluationOptions:
      GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema.meta({
        description:
          'Only specify this field if the related model performs image object detection (`IMAGE_BOUNDING_BOX_ANNOTATION`). Describes how to evaluate bounding boxes.',
      }).exactOptional(),
  })
  .meta({
    description:
      'Configuration details used for calculating evaluation metrics and creating an Evaluation.',
  })

export type GoogleCloudDatalabelingV1beta1EvaluationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1EvaluationConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'Required. An email address to send alerts to.' })
      .exactOptional(),
    minAcceptableMeanAveragePrecision: z
      .number()
      .meta({
        description:
          "Required. A number between 0 and 1 that describes a minimum mean average precision threshold. When the evaluation job runs, if it calculates that your model version's predictions from the recent interval have meanAveragePrecision below this threshold, then it sends an alert to your specified email.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides details for how an evaluation job sends email alerts based on the results of a run.',
  })

export type GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema = z
  .object({
    bigqueryImportKeys: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Required. Prediction keys that tell Data Labeling Service where to find the data for evaluation in your BigQuery table. When the service samples prediction input and output from your model version and saves it to BigQuery, the data gets stored as JSON strings in the BigQuery table. These keys tell Data Labeling Service how to parse the JSON. You can provide the following entries in this field: * `data_json_key`: the data key for prediction input. You must provide either this key or `reference_json_key`. * `reference_json_key`: the data reference key for prediction input. You must provide either this key or `data_json_key`. * `label_json_key`: the label key for prediction output. Required. * `label_score_json_key`: the score key for prediction output. Required. * `bounding_box_json_key`: the bounding box key for prediction output. Required if your model version perform image object detection. Learn [how to configure prediction keys](/ml-engine/docs/continuous-evaluation/create-job#prediction-keys).',
      })
      .exactOptional(),
    boundingPolyConfig: GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.meta({
      description:
        'Specify this field if your model version performs image object detection (bounding box detection). `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet.',
    }).exactOptional(),
    evaluationConfig: GoogleCloudDatalabelingV1beta1EvaluationConfigSchema.meta({
      description:
        'Required. Details for calculating evaluation metrics and creating Evaulations. If your model version performs image object detection, you must specify the `boundingBoxEvaluationOptions` field within this configuration. Otherwise, provide an empty object for this configuration.',
    }).exactOptional(),
    evaluationJobAlertConfig: GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema.meta({
      description:
        'Optional. Configuration details for evaluation job alerts. Specify this field if you want to receive email alerts if the evaluation job finds that your predictions have low mean average precision during a run.',
    }).exactOptional(),
    exampleCount: z
      .int32()
      .meta({
        description:
          'Required. The maximum number of predictions to sample and save to BigQuery during each evaluation interval. This limit overrides `example_sample_percentage`: even if the service has not sampled enough predictions to fulfill `example_sample_perecentage` during an interval, it stops sampling predictions when it meets this limit.',
      })
      .exactOptional(),
    exampleSamplePercentage: z
      .number()
      .meta({
        description:
          'Required. Fraction of predictions to sample and save to BigQuery during each evaluation interval. For example, 0.1 means 10% of predictions served by your model version get saved to BigQuery.',
      })
      .exactOptional(),
    humanAnnotationConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description:
        'Optional. Details for human annotation of your data. If you set labelMissingGroundTruth to `true` for this evaluation job, then you must specify this field. If you plan to provide your own ground truth labels, then omit this field. Note that you must create an Instruction resource before you can specify this field. Provide the name of the instruction resource in the `instruction` field within this configuration.',
    }).exactOptional(),
    imageClassificationConfig: GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.meta({
      description:
        'Specify this field if your model version performs image classification or general classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
    }).exactOptional(),
    inputConfig: GoogleCloudDatalabelingV1beta1InputConfigSchema.meta({
      description:
        'Rquired. Details for the sampled prediction input. Within this configuration, there are requirements for several fields: * `dataType` must be one of `IMAGE`, `TEXT`, or `GENERAL_DATA`. * `annotationType` must be one of `IMAGE_CLASSIFICATION_ANNOTATION`, `TEXT_CLASSIFICATION_ANNOTATION`, `GENERAL_CLASSIFICATION_ANNOTATION`, or `IMAGE_BOUNDING_BOX_ANNOTATION` (image object detection). * If your machine learning model performs classification, you must specify `classificationMetadata.isMultiLabel`. * You must specify `bigquerySource` (not `gcsSource`).',
    }).exactOptional(),
    textClassificationConfig: GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.meta({
      description:
        'Specify this field if your model version performs text classification. `annotationSpecSet` in this configuration must match EvaluationJob.annotationSpecSet. `allowMultiLabel` in this configuration must match `classificationMetadata.isMultiLabel` in input_config.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Configures specific details of how a continuous evaluation job works. Provide this configuration when you create an EvaluationJob.',
  })

export type GoogleCloudDatalabelingV1beta1EvaluationJobConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationJobSchema = z
  .object({
    annotationSpecSet: z
      .string()
      .meta({
        description:
          'Required. Name of the AnnotationSpecSet describing all the labels that your machine learning model outputs. You must create this resource before you create an evaluation job and provide its name in the following format: "projects/{project_id}/annotationSpecSets/{annotation_spec_set_id}"',
      })
      .exactOptional(),
    attempts: z
      .array(GoogleCloudDatalabelingV1beta1AttemptSchema)
      .meta({
        description:
          'Output only. Every time the evaluation job runs and an error occurs, the failed attempt is appended to this array.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp of when this evaluation job was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Required. Description of the job. The description can be up to 25,000 characters long.',
      })
      .exactOptional(),
    evaluationJobConfig: GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema.meta({
      description: 'Required. Configuration details for the evaluation job.',
    }).exactOptional(),
    labelMissingGroundTruth: z
      .boolean()
      .meta({
        description:
          "Required. Whether you want Data Labeling Service to provide ground truth labels for prediction input. If you want the service to assign human labelers to annotate your data, set this to `true`. If you want to provide your own ground truth labels in the evaluation job's BigQuery table, set this to `false`.",
      })
      .exactOptional(),
    modelVersion: z
      .string()
      .meta({
        description:
          'Required. The [AI Platform Prediction model version](/ml-engine/docs/prediction-overview) to be evaluated. Prediction input and output is sampled from this model version. When creating an evaluation job, specify the model version in the following format: "projects/{project_id}/models/{model_name}/versions/{version_name}" There can only be one evaluation job per model version.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. After you create a job, Data Labeling Service assigns a name to the job with the following format: "projects/{project_id}/evaluationJobs/ {evaluation_job_id}"',
      })
      .exactOptional(),
    schedule: z
      .string()
      .meta({
        description:
          'Required. Describes the interval at which the job runs. This interval must be at least 1 day, and it is rounded to the nearest day. For example, if you specify a 50-hour interval, the job runs every 2 days. You can provide the schedule in [crontab format](/scheduler/docs/configuring/cron-job-schedules) or in an [English-like format](/appengine/docs/standard/python/config/cronref#schedule_format). Regardless of what you specify, the job will run at 10:00 AM UTC. Only the interval from this schedule is used, not the specific time of day.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'SCHEDULED', 'RUNNING', 'PAUSED', 'STOPPED'])
      .meta({ description: 'Output only. Describes the current state of the job.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines an evaluation job that runs periodically to generate Evaluations. [Creating an evaluation job](/ml-engine/docs/continuous-evaluation/create-job) is the starting point for using continuous evaluation.',
  })

export type GoogleCloudDatalabelingV1beta1EvaluationJob = z.infer<
  typeof GoogleCloudDatalabelingV1beta1EvaluationJobSchema
>

export const GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema = z
  .object({
    job: GoogleCloudDatalabelingV1beta1EvaluationJobSchema.meta({
      description: 'Required. The evaluation job to create.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for CreateEvaluationJob.' })

export type GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when create instruction request was created.' })
      .exactOptional(),
    instruction: z
      .string()
      .meta({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1beta1CreateInstructionMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1CsvInstructionSchema = z
  .object({
    gcsFileUri: z
      .string()
      .meta({ description: 'CSV file for the instruction. Only gcs path is allowed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Deprecated: this instruction format is not supported any more. Instruction from a CSV file.',
  })

export type GoogleCloudDatalabelingV1beta1CsvInstruction = z.infer<
  typeof GoogleCloudDatalabelingV1beta1CsvInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1PdfInstructionSchema = z
  .object({
    gcsFileUri: z
      .string()
      .meta({ description: 'PDF file for the instruction. Only gcs path is allowed.' })
      .exactOptional(),
  })
  .meta({ description: 'Instruction from a PDF file.' })

export type GoogleCloudDatalabelingV1beta1PdfInstruction = z.infer<
  typeof GoogleCloudDatalabelingV1beta1PdfInstructionSchema
>

export const GoogleCloudDatalabelingV1beta1InstructionSchema = z
  .object({
    blockingResources: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of any related resources that are blocking changes to the instruction.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Creation time of instruction.' })
      .exactOptional(),
    csvInstruction: GoogleCloudDatalabelingV1beta1CsvInstructionSchema.meta({
      description:
        'Deprecated: this instruction format is not supported any more. Instruction from a CSV file, such as for classification task. The CSV file should have exact two columns, in the following format: * The first column is labeled data, such as an image reference, text. * The second column is comma separated labels associated with data.',
    }).exactOptional(),
    dataType: z
      .enum(['DATA_TYPE_UNSPECIFIED', 'IMAGE', 'VIDEO', 'TEXT', 'GENERAL_DATA'])
      .meta({ description: 'Required. The data type of this instruction.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. User-provided description of the instruction. The description can be up to 10000 characters long.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Required. The display name of the instruction. Maximum of 64 characters.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Instruction resource name, format: projects/{project_id}/instructions/{instruction_id}',
      })
      .exactOptional(),
    pdfInstruction: GoogleCloudDatalabelingV1beta1PdfInstructionSchema.meta({
      description: 'Instruction from a PDF document. The PDF should be in a Cloud Storage bucket.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Last update time of instruction.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Instruction of how to perform the labeling task for human operators. Currently only PDF instruction is supported.',
  })

export type GoogleCloudDatalabelingV1beta1Instruction = z.infer<
  typeof GoogleCloudDatalabelingV1beta1InstructionSchema
>

export const GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema = z
  .object({
    instruction: GoogleCloudDatalabelingV1beta1InstructionSchema.meta({
      description: 'Required. Instruction of how to perform the labeling task.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for CreateInstruction.' })

export type GoogleCloudDatalabelingV1beta1CreateInstructionRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ImagePayloadSchema = z
  .object({
    imageThumbnail: z
      .string()
      .meta({ description: 'A byte string of a thumbnail image.' })
      .exactOptional(),
    imageUri: z.string().meta({ description: 'Image uri from the user bucket.' }).exactOptional(),
    mimeType: z.string().meta({ description: 'Image format.' }).exactOptional(),
    signedUri: z
      .string()
      .meta({ description: 'Signed uri of the image file in the service bucket.' })
      .exactOptional(),
  })
  .meta({ description: 'Container of information about an image.' })

export type GoogleCloudDatalabelingV1beta1ImagePayload = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImagePayloadSchema
>

export const GoogleCloudDatalabelingV1beta1TextPayloadSchema = z
  .object({ textContent: z.string().meta({ description: 'Text content.' }).exactOptional() })
  .meta({ description: 'Container of information about a piece of text.' })

export type GoogleCloudDatalabelingV1beta1TextPayload = z.infer<
  typeof GoogleCloudDatalabelingV1beta1TextPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1VideoThumbnailSchema = z
  .object({
    thumbnail: z
      .string()
      .meta({ description: 'A byte string of the video frame.' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the video, corresponding to the video frame where the thumbnail has been extracted from.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container of information of a video thumbnail.' })

export type GoogleCloudDatalabelingV1beta1VideoThumbnail = z.infer<
  typeof GoogleCloudDatalabelingV1beta1VideoThumbnailSchema
>

export const GoogleCloudDatalabelingV1beta1VideoPayloadSchema = z
  .object({
    frameRate: z.float32().meta({ description: 'FPS of the video.' }).exactOptional(),
    mimeType: z.string().meta({ description: 'Video format.' }).exactOptional(),
    signedUri: z
      .string()
      .meta({ description: 'Signed uri of the video file in the service bucket.' })
      .exactOptional(),
    videoThumbnails: z
      .array(GoogleCloudDatalabelingV1beta1VideoThumbnailSchema)
      .meta({ description: 'The list of video thumbnails.' })
      .exactOptional(),
    videoUri: z.string().meta({ description: 'Video uri from the user bucket.' }).exactOptional(),
  })
  .meta({ description: 'Container of information of a video.' })

export type GoogleCloudDatalabelingV1beta1VideoPayload = z.infer<
  typeof GoogleCloudDatalabelingV1beta1VideoPayloadSchema
>

export const GoogleCloudDatalabelingV1beta1DataItemSchema = z
  .object({
    imagePayload: GoogleCloudDatalabelingV1beta1ImagePayloadSchema.meta({
      description: 'The image payload, a container of the image bytes/uri.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Name of the data item, in format of: projects/{project_id}/datasets/{dataset_id}/dataItems/{data_item_id}',
      })
      .exactOptional(),
    textPayload: GoogleCloudDatalabelingV1beta1TextPayloadSchema.meta({
      description: 'The text payload, a container of text content.',
    }).exactOptional(),
    videoPayload: GoogleCloudDatalabelingV1beta1VideoPayloadSchema.meta({
      description: 'The video payload, a container of the video uri.',
    }).exactOptional(),
  })
  .meta({ description: 'DataItem is a piece of data, without annotation. For example, an image.' })

export type GoogleCloudDatalabelingV1beta1DataItem = z.infer<
  typeof GoogleCloudDatalabelingV1beta1DataItemSchema
>

export const GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema = z
  .object({
    prCurve: GoogleCloudDatalabelingV1beta1PrCurveSchema.meta({
      description: 'Precision-recall curve.',
    }).exactOptional(),
  })
  .meta({ description: 'Metrics calculated for an image object detection (bounding box) model.' })

export type GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema = z.object({
  classificationMetrics: GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema.exactOptional(),
  objectDetectionMetrics:
    GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema.exactOptional(),
})

export type GoogleCloudDatalabelingV1beta1EvaluationMetrics = z.infer<
  typeof GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema
>

export const GoogleCloudDatalabelingV1beta1EvaluationSchema = z
  .object({
    annotationType: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Type of task that the model version being evaluated performs, as defined in the evaluationJobConfig.inputConfig.annotationType field of the evaluation job that created this evaluation.',
      })
      .exactOptional(),
    config: GoogleCloudDatalabelingV1beta1EvaluationConfigSchema.meta({
      description: 'Output only. Options used in the evaluation job that created this evaluation.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp for when this evaluation was created.' })
      .exactOptional(),
    evaluatedItemCount: z
      .string()
      .meta({
        description:
          'Output only. The number of items in the ground truth dataset that were used for this evaluation. Only populated when the evaulation is for certain AnnotationTypes.',
      })
      .exactOptional(),
    evaluationJobRunTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp for when the evaluation job that created this evaluation ran.',
      })
      .exactOptional(),
    evaluationMetrics: GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema.meta({
      description: 'Output only. Metrics comparing predictions to ground truth labels.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of an evaluation. The name has the following format: "projects/{project_id}/datasets/{dataset_id}/evaluations/ {evaluation_id}\'',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Describes an evaluation between a machine learning model's predictions and ground truth labels. Created when an EvaluationJob runs successfully.",
  })

export type GoogleCloudDatalabelingV1beta1Evaluation = z.infer<
  typeof GoogleCloudDatalabelingV1beta1EvaluationSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleSchema = z
  .object({
    annotations: z
      .array(GoogleCloudDatalabelingV1beta1AnnotationSchema)
      .meta({
        description:
          'Output only. Annotations for the piece of data in Example. One piece of data can have multiple annotations.',
      })
      .exactOptional(),
    imagePayload: GoogleCloudDatalabelingV1beta1ImagePayloadSchema.meta({
      description: 'The image payload, a container of the image bytes/uri.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Name of the example, in format of: projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}/examples/{example_id}',
      })
      .exactOptional(),
    textPayload: GoogleCloudDatalabelingV1beta1TextPayloadSchema.meta({
      description: 'The text payload, a container of the text content.',
    }).exactOptional(),
    videoPayload: GoogleCloudDatalabelingV1beta1VideoPayloadSchema.meta({
      description: 'The video payload, a container of the video uri.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An Example is a piece of data and its annotation. For example, an image with label "house".',
  })

export type GoogleCloudDatalabelingV1beta1Example = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ExampleSchema
>

export const GoogleCloudDatalabelingV1beta1ExampleComparisonSchema = z
  .object({
    groundTruthExample: GoogleCloudDatalabelingV1beta1ExampleSchema.meta({
      description: 'The ground truth output for the input.',
    }).exactOptional(),
    modelCreatedExamples: z
      .array(GoogleCloudDatalabelingV1beta1ExampleSchema)
      .meta({ description: 'Predictions by the model for the input.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Example comparisons comparing ground truth output and predictions for a specific input.',
  })

export type GoogleCloudDatalabelingV1beta1ExampleComparison = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ExampleComparisonSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when export dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1beta1ExportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1GcsDestinationSchema = z
  .object({
    mimeType: z
      .string()
      .meta({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      })
      .exactOptional(),
    outputUri: z
      .string()
      .meta({ description: 'Required. The output uri of destination file.' })
      .exactOptional(),
  })
  .meta({ description: 'Export destination of the data.Only gcs path is allowed in output_uri.' })

export type GoogleCloudDatalabelingV1beta1GcsDestination = z.infer<
  typeof GoogleCloudDatalabelingV1beta1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema = z
  .object({
    outputFolderUri: z
      .string()
      .meta({ description: 'Required. Cloud Storage directory to export data to.' })
      .exactOptional(),
  })
  .meta({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1beta1GcsFolderDestination = z.infer<
  typeof GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1beta1OutputConfigSchema = z
  .object({
    gcsDestination: GoogleCloudDatalabelingV1beta1GcsDestinationSchema.meta({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }).exactOptional(),
    gcsFolderDestination: GoogleCloudDatalabelingV1beta1GcsFolderDestinationSchema.meta({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1beta1OutputConfig = z.infer<
  typeof GoogleCloudDatalabelingV1beta1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    exportCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples exported successfully.' })
      .exactOptional(),
    labelStats: GoogleCloudDatalabelingV1beta1LabelStatsSchema.meta({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }).exactOptional(),
    outputConfig: GoogleCloudDatalabelingV1beta1OutputConfigSchema.meta({
      description: 'Output only. output_config in the ExportData request.',
    }).exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to export' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1beta1ExportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ExportDataRequestSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          "Required. Annotated dataset resource name. DataItem in Dataset and their annotations in specified annotated dataset will be exported. It's in format of projects/{project_id}/datasets/{dataset_id}/annotatedDatasets/ {annotated_dataset_id}",
      })
      .exactOptional(),
    filter: z
      .string()
      .meta({ description: 'Optional. Filter is not supported at this moment.' })
      .exactOptional(),
    outputConfig: GoogleCloudDatalabelingV1beta1OutputConfigSchema.meta({
      description: 'Required. Specify the output destination.',
    }).exactOptional(),
    userEmailAddress: z
      .string()
      .meta({
        description:
          'Email of the user who started the export task and should be notified by email. If empty no notification will be sent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ExportData API.' })

export type GoogleCloudDatalabelingV1beta1ExportDataRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ExportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata describing the feedback from the operator.' })

export type GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema = z
  .object({})
  .meta({ description: 'Metadata describing the feedback from the labeling task requester.' })

export type GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackMessageSchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'String content of the feedback. Maximum of 10000 characters.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Create time.' }).exactOptional(),
    image: z
      .string()
      .meta({
        description:
          "The image storing this feedback if the feedback is an image representing operator's comments.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Name of the feedback message in a feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}/feedbackMessage/{feedback_message_id}'",
      })
      .exactOptional(),
    operatorFeedbackMetadata:
      GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema.exactOptional(),
    requesterFeedbackMetadata:
      GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema.exactOptional(),
  })
  .meta({ description: 'A feedback message inside a feedback thread.' })

export type GoogleCloudDatalabelingV1beta1FeedbackMessage = z.infer<
  typeof GoogleCloudDatalabelingV1beta1FeedbackMessageSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema = z.object({
  createTime: z.string().meta({ description: 'When the thread is created' }).exactOptional(),
  lastUpdateTime: z
    .string()
    .meta({ description: 'When the thread is last updated.' })
    .exactOptional(),
  status: z.enum(['FEEDBACK_THREAD_STATUS_UNSPECIFIED', 'NEW', 'REPLIED']).exactOptional(),
  thumbnail: z.string().meta({ description: 'An image thumbnail of this thread.' }).exactOptional(),
})

export type GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1FeedbackThreadSchema = z
  .object({
    feedbackThreadMetadata: GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema.meta({
      description: 'Metadata regarding the feedback thread.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Name of the feedback thread. Format: 'project/{project_id}/datasets/{dataset_id}/annotatedDatasets/{annotated_dataset_id}/feedbackThreads/{feedback_thread_id}'",
      })
      .exactOptional(),
  })
  .meta({
    description: 'A feedback thread of a certain labeling task on a certain annotated dataset.',
  })

export type GoogleCloudDatalabelingV1beta1FeedbackThread = z.infer<
  typeof GoogleCloudDatalabelingV1beta1FeedbackThreadSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when import dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Output only. The name of imported dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1beta1ImportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema = z
  .object({
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of imported dataset.' })
      .exactOptional(),
    importCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples imported successfully.' })
      .exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to import' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1beta1ImportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ImportDataRequestSchema = z
  .object({
    inputConfig: GoogleCloudDatalabelingV1beta1InputConfigSchema.meta({
      description: 'Required. Specify the input source of the data.',
    }).exactOptional(),
    userEmailAddress: z
      .string()
      .meta({
        description:
          'Email of the user who started the import task and should be notified by email. If empty no notification will be sent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for ImportData API.' })

export type GoogleCloudDatalabelingV1beta1ImportDataRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ImportDataRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageRequestSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Required. Basic human annotation config.',
    }).exactOptional(),
    boundingPolyConfig: GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema.meta({
      description:
        'Configuration for bounding box and bounding poly task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }).exactOptional(),
    feature: z
      .enum([
        'FEATURE_UNSPECIFIED',
        'CLASSIFICATION',
        'BOUNDING_BOX',
        'ORIENTED_BOUNDING_BOX',
        'BOUNDING_POLY',
        'POLYLINE',
        'SEGMENTATION',
      ])
      .meta({ description: 'Required. The type of image labeling task.' })
      .exactOptional(),
    imageClassificationConfig: GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema.meta({
      description:
        'Configuration for image classification task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }).exactOptional(),
    polylineConfig: GoogleCloudDatalabelingV1beta1PolylineConfigSchema.meta({
      description:
        'Configuration for polyline task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }).exactOptional(),
    segmentationConfig: GoogleCloudDatalabelingV1beta1SegmentationConfigSchema.meta({
      description:
        'Configuration for segmentation task. One of image_classification_config, bounding_poly_config, polyline_config and segmentation_config are required.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for starting an image labeling task.' })

export type GoogleCloudDatalabelingV1beta1LabelImageRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelImageRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when labeling request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      })
      .exactOptional(),
    imageBoundingBoxDetails:
      GoogleCloudDatalabelingV1beta1LabelImageBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image bounding box operation.',
      }).exactOptional(),
    imageBoundingPolyDetails:
      GoogleCloudDatalabelingV1beta1LabelImageBoundingPolyOperationMetadataSchema.meta({
        description: 'Details of label image bounding poly operation.',
      }).exactOptional(),
    imageClassificationDetails:
      GoogleCloudDatalabelingV1beta1LabelImageClassificationOperationMetadataSchema.meta({
        description: 'Details of label image classification operation.',
      }).exactOptional(),
    imageOrientedBoundingBoxDetails:
      GoogleCloudDatalabelingV1beta1LabelImageOrientedBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image oriented bounding box operation.',
      }).exactOptional(),
    imagePolylineDetails:
      GoogleCloudDatalabelingV1beta1LabelImagePolylineOperationMetadataSchema.meta({
        description: 'Details of label image polyline operation.',
      }).exactOptional(),
    imageSegmentationDetails:
      GoogleCloudDatalabelingV1beta1LabelImageSegmentationOperationMetadataSchema.meta({
        description: 'Details of label image segmentation operation.',
      }).exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({ description: 'Output only. Progress of label operation. Range: [0, 100].' })
      .exactOptional(),
    textClassificationDetails:
      GoogleCloudDatalabelingV1beta1LabelTextClassificationOperationMetadataSchema.meta({
        description: 'Details of label text classification operation.',
      }).exactOptional(),
    textEntityExtractionDetails:
      GoogleCloudDatalabelingV1beta1LabelTextEntityExtractionOperationMetadataSchema.meta({
        description: 'Details of label text entity extraction operation.',
      }).exactOptional(),
    videoClassificationDetails:
      GoogleCloudDatalabelingV1beta1LabelVideoClassificationOperationMetadataSchema.meta({
        description: 'Details of label video classification operation.',
      }).exactOptional(),
    videoEventDetails: GoogleCloudDatalabelingV1beta1LabelVideoEventOperationMetadataSchema.meta({
      description: 'Details of label video event operation.',
    }).exactOptional(),
    videoObjectDetectionDetails:
      GoogleCloudDatalabelingV1beta1LabelVideoObjectDetectionOperationMetadataSchema.meta({
        description: 'Details of label video object detection operation.',
      }).exactOptional(),
    videoObjectTrackingDetails:
      GoogleCloudDatalabelingV1beta1LabelVideoObjectTrackingOperationMetadataSchema.meta({
        description: 'Details of label video object tracking operation.',
      }).exactOptional(),
  })
  .meta({
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  })

export type GoogleCloudDatalabelingV1beta1LabelOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1beta1LabelTextRequestSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Required. Basic human annotation config.',
    }).exactOptional(),
    feature: z
      .enum(['FEATURE_UNSPECIFIED', 'TEXT_CLASSIFICATION', 'TEXT_ENTITY_EXTRACTION'])
      .meta({ description: 'Required. The type of text labeling task.' })
      .exactOptional(),
    textClassificationConfig: GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema.meta({
      description:
        'Configuration for text classification task. One of text_classification_config and text_entity_extraction_config is required.',
    }).exactOptional(),
    textEntityExtractionConfig: GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema.meta(
      {
        description:
          'Configuration for entity extraction task. One of text_classification_config and text_entity_extraction_config is required.',
      },
    ).exactOptional(),
  })
  .meta({ description: 'Request message for LabelText.' })

export type GoogleCloudDatalabelingV1beta1LabelTextRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelTextRequestSchema
>

export const GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema.meta({
      description: 'Required. Basic human annotation config.',
    }).exactOptional(),
    eventConfig: GoogleCloudDatalabelingV1beta1EventConfigSchema.meta({
      description:
        'Configuration for video event task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }).exactOptional(),
    feature: z
      .enum([
        'FEATURE_UNSPECIFIED',
        'CLASSIFICATION',
        'OBJECT_DETECTION',
        'OBJECT_TRACKING',
        'EVENT',
      ])
      .meta({ description: 'Required. The type of video labeling task.' })
      .exactOptional(),
    objectDetectionConfig: GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema.meta({
      description:
        'Configuration for video object detection task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }).exactOptional(),
    objectTrackingConfig: GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema.meta({
      description:
        'Configuration for video object tracking task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }).exactOptional(),
    videoClassificationConfig: GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema.meta({
      description:
        'Configuration for video classification task. One of video_classification_config, object_detection_config, object_tracking_config and event_config is required.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for LabelVideo.' })

export type GoogleCloudDatalabelingV1beta1LabelVideoRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema = z
  .object({
    annotatedDatasets: z
      .array(GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema)
      .meta({ description: 'The list of annotated datasets to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of listing annotated datasets for a dataset.' })

export type GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema = z
  .object({
    annotationSpecSets: z
      .array(GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema)
      .meta({ description: 'The list of annotation spec sets.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of listing annotation spec set under a project.' })

export type GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema = z
  .object({
    dataItems: z
      .array(GoogleCloudDatalabelingV1beta1DataItemSchema)
      .meta({ description: 'The list of data items to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of listing data items in a dataset.' })

export type GoogleCloudDatalabelingV1beta1ListDataItemsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema = z
  .object({
    datasets: z
      .array(GoogleCloudDatalabelingV1beta1DatasetSchema)
      .meta({ description: 'The list of datasets to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of listing datasets within a project.' })

export type GoogleCloudDatalabelingV1beta1ListDatasetsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema = z
  .object({
    evaluationJobs: z
      .array(GoogleCloudDatalabelingV1beta1EvaluationJobSchema)
      .meta({ description: 'The list of evaluation jobs to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for listing evaluation jobs.' })

export type GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema = z
  .object({
    examples: z
      .array(GoogleCloudDatalabelingV1beta1ExampleSchema)
      .meta({ description: 'The list of examples to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of listing Examples in and annotated dataset.' })

export type GoogleCloudDatalabelingV1beta1ListExamplesResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema = z
  .object({
    feedbackMessages: z
      .array(GoogleCloudDatalabelingV1beta1FeedbackMessageSchema)
      .meta({ description: 'The list of feedback messages to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for listing FeedbackMessages.' })

export type GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema = z
  .object({
    feedbackThreads: z
      .array(GoogleCloudDatalabelingV1beta1FeedbackThreadSchema)
      .meta({ description: 'The list of feedback threads to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results for listing FeedbackThreads.' })

export type GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema = z
  .object({
    instructions: z
      .array(GoogleCloudDatalabelingV1beta1InstructionSchema)
      .meta({ description: 'The list of Instructions to return.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of listing instructions under a project.' })

export type GoogleCloudDatalabelingV1beta1ListInstructionsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema = z
  .object({})
  .meta({ description: 'Request message for PauseEvaluationJob.' })

export type GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema = z
  .object({})
  .meta({ description: 'Request message ResumeEvaluationJob.' })

export type GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema = z
  .object({
    evaluations: z
      .array(GoogleCloudDatalabelingV1beta1EvaluationSchema)
      .meta({ description: 'The list of evaluations matching the search.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of searching evaluations.' })

export type GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema = z
  .object({
    pageSize: z
      .int32()
      .meta({
        description:
          'Optional. Requested page size. Server may return fewer results than requested. Default value is 100.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          "Optional. A token identifying a page of results for the server to return. Typically obtained by the nextPageToken of the response to a previous search rquest. If you don't specify this field, the API call requests the first page of the search.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message of SearchExampleComparisons.' })

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest = z.infer<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema
>

export const GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema = z
  .object({
    exampleComparisons: z
      .array(GoogleCloudDatalabelingV1beta1ExampleComparisonSchema)
      .meta({ description: 'A list of example comparisons matching the search criteria.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Results of searching example comparisons.' })

export type GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse = z.infer<
  typeof GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when create instruction request was created.' })
      .exactOptional(),
    instruction: z
      .string()
      .meta({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when export dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema = z
  .object({
    exampleCount: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelStats = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema = z
  .object({
    mimeType: z
      .string()
      .meta({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      })
      .exactOptional(),
    outputUri: z
      .string()
      .meta({ description: 'Required. The output uri of destination file.' })
      .exactOptional(),
  })
  .meta({ description: 'Export destination of the data.Only gcs path is allowed in output_uri.' })

export type GoogleCloudDatalabelingV1p1alpha1GcsDestination = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema = z
  .object({
    outputFolderUri: z
      .string()
      .meta({ description: 'Required. Cloud Storage directory to export data to.' })
      .exactOptional(),
  })
  .meta({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1p1alpha1GcsFolderDestination = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema = z
  .object({
    gcsDestination: GoogleCloudDatalabelingV1p1alpha1GcsDestinationSchema.meta({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }).exactOptional(),
    gcsFolderDestination: GoogleCloudDatalabelingV1p1alpha1GcsFolderDestinationSchema.meta({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1p1alpha1OutputConfig = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    exportCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples exported successfully.' })
      .exactOptional(),
    labelStats: GoogleCloudDatalabelingV1p1alpha1LabelStatsSchema.meta({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }).exactOptional(),
    outputConfig: GoogleCloudDatalabelingV1p1alpha1OutputConfigSchema.meta({
      description: 'Output only. output_config in the ExportData request.',
    }).exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to export' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when generate report request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description:
          'The name of the dataset for which the analysis report is generated. Format: "projects/*/datasets/*"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an GenerateAnalysisReport operation.' })

export type GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1GenerateAnalysisReportOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema = z
  .object({
    annotatedDatasetDescription: z
      .string()
      .meta({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      })
      .exactOptional(),
    annotatedDatasetDisplayName: z
      .string()
      .meta({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      })
      .exactOptional(),
    contributorEmails: z
      .array(z.string())
      .meta({
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      })
      .exactOptional(),
    instruction: z
      .string()
      .meta({ description: 'Required. Instruction resource name.' })
      .exactOptional(),
    labelGroup: z
      .string()
      .meta({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      })
      .exactOptional(),
    questionDuration: z
      .string()
      .meta({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      })
      .exactOptional(),
    replicaCount: z
      .int32()
      .meta({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      })
      .exactOptional(),
    userEmailAddress: z
      .string()
      .meta({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when import dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Output only. The name of imported dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema = z
  .object({
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of imported dataset.' })
      .exactOptional(),
    importCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples imported successfully.' })
      .exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to import' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  z
    .object({
      basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
        description: 'Basic human annotation config.',
      }).exactOptional(),
    })
    .meta({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  z.infer<
    typeof GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p1alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when labeling request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      })
      .exactOptional(),
    imageBoundingBoxDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image bounding box operation.',
      }).exactOptional(),
    imageBoundingPolyDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelImageBoundingPolyOperationMetadataSchema.meta({
        description: 'Details of label image bounding poly operation.',
      }).exactOptional(),
    imageClassificationDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelImageClassificationOperationMetadataSchema.meta({
        description: 'Details of label image classification operation.',
      }).exactOptional(),
    imageOrientedBoundingBoxDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image oriented bounding box operation.',
      }).exactOptional(),
    imagePolylineDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelImagePolylineOperationMetadataSchema.meta({
        description: 'Details of label image polyline operation.',
      }).exactOptional(),
    imageSegmentationDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelImageSegmentationOperationMetadataSchema.meta({
        description: 'Details of label image segmentation operation.',
      }).exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({ description: 'Output only. Progress of label operation. Range: [0, 100].' })
      .exactOptional(),
    textClassificationDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelTextClassificationOperationMetadataSchema.meta({
        description: 'Details of label text classification operation.',
      }).exactOptional(),
    textEntityExtractionDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelTextEntityExtractionOperationMetadataSchema.meta({
        description: 'Details of label text entity extraction operation.',
      }).exactOptional(),
    videoClassificationDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelVideoClassificationOperationMetadataSchema.meta({
        description: 'Details of label video classification operation.',
      }).exactOptional(),
    videoEventDetails: GoogleCloudDatalabelingV1p1alpha1LabelVideoEventOperationMetadataSchema.meta(
      { description: 'Details of label video event operation.' },
    ).exactOptional(),
    videoObjectDetectionDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectDetectionOperationMetadataSchema.meta({
        description: 'Details of label video object detection operation.',
      }).exactOptional(),
    videoObjectTrackingDetails:
      GoogleCloudDatalabelingV1p1alpha1LabelVideoObjectTrackingOperationMetadataSchema.meta({
        description: 'Details of label video object tracking operation.',
      }).exactOptional(),
  })
  .meta({
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  })

export type GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p1alpha1LabelOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when create instruction request was created.' })
      .exactOptional(),
    instruction: z
      .string()
      .meta({
        description:
          'The name of the created Instruction. projects/{project_id}/instructions/{instruction_id}',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of a CreateInstruction operation.' })

export type GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1CreateInstructionMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when export dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be exported. "projects/*/datasets/*"',
      })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ExportData operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema = z
  .object({
    exampleCount: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of each annotation spec's example count. Key is the annotation spec name and value is the number of examples for that annotation spec. If the annotated dataset does not have annotation spec, the map will return a pair where the key is empty string and value is the total number of annotations.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Statistics about annotation specs.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelStats = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema = z
  .object({
    mimeType: z
      .string()
      .meta({
        description:
          'Required. The format of the gcs destination. Only "text/csv" and "application/json" are supported.',
      })
      .exactOptional(),
    outputUri: z
      .string()
      .meta({ description: 'Required. The output uri of destination file.' })
      .exactOptional(),
  })
  .meta({ description: 'Export destination of the data.Only gcs path is allowed in output_uri.' })

export type GoogleCloudDatalabelingV1p2alpha1GcsDestination = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema = z
  .object({
    outputFolderUri: z
      .string()
      .meta({ description: 'Required. Cloud Storage directory to export data to.' })
      .exactOptional(),
  })
  .meta({ description: 'Export folder destination of the data.' })

export type GoogleCloudDatalabelingV1p2alpha1GcsFolderDestination = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema
>

export const GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema = z
  .object({
    gcsDestination: GoogleCloudDatalabelingV1p2alpha1GcsDestinationSchema.meta({
      description:
        'Output to a file in Cloud Storage. Should be used for labeling output other than image segmentation.',
    }).exactOptional(),
    gcsFolderDestination: GoogleCloudDatalabelingV1p2alpha1GcsFolderDestinationSchema.meta({
      description:
        'Output to a folder in Cloud Storage. Should be used for image segmentation or document de-identification labeling outputs.',
    }).exactOptional(),
  })
  .meta({ description: 'The configuration of output data.' })

export type GoogleCloudDatalabelingV1p2alpha1OutputConfig = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    exportCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples exported successfully.' })
      .exactOptional(),
    labelStats: GoogleCloudDatalabelingV1p2alpha1LabelStatsSchema.meta({
      description: 'Output only. Statistic infos of labels in the exported dataset.',
    }).exactOptional(),
    outputConfig: GoogleCloudDatalabelingV1p2alpha1OutputConfigSchema.meta({
      description: 'Output only. output_config in the ExportData request.',
    }).exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to export' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ExportDataset longrunning operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1ExportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema = z
  .object({
    annotatedDatasetDescription: z
      .string()
      .meta({
        description:
          'Optional. A human-readable description for AnnotatedDataset. The description can be up to 10000 characters long.',
      })
      .exactOptional(),
    annotatedDatasetDisplayName: z
      .string()
      .meta({
        description:
          'Required. A human-readable name for AnnotatedDataset defined by users. Maximum of 64 characters .',
      })
      .exactOptional(),
    contributorEmails: z
      .array(z.string())
      .meta({
        description:
          'Optional. If you want your own labeling contributors to manage and work on this labeling request, you can set these contributors here. We will give them access to the question types in crowdcompute. Note that these emails must be registered in crowdcompute worker UI: https://crowd-compute.appspot.com/',
      })
      .exactOptional(),
    instruction: z
      .string()
      .meta({ description: 'Required. Instruction resource name.' })
      .exactOptional(),
    labelGroup: z
      .string()
      .meta({
        description:
          'Optional. A human-readable label used to logically group labeling tasks. This string must match the regular expression `[a-zA-Z\\\\d_-]{0,128}`.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The Language of this question, as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). Default value is en-US. Only need to set this when task is language related. For example, French text classification.',
      })
      .exactOptional(),
    questionDuration: z
      .string()
      .meta({
        description:
          'Optional. Maximum duration for contributors to answer a question. Maximum is 3600 seconds. Default is 3600 seconds.',
      })
      .exactOptional(),
    replicaCount: z
      .int32()
      .meta({
        description:
          'Optional. Replication of questions. Each question will be sent to up to this number of contributors to label. Aggregated answers will be returned. Default is set to 1. For image related labeling, valid values are 1, 3, 5.',
      })
      .exactOptional(),
    userEmailAddress: z
      .string()
      .meta({
        description:
          'Email of the user who started the labeling task and should be notified by email. If empty no notification will be sent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for how human labeling task should be done.' })

export type GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfig = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when import dataset request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({ description: 'Output only. The name of imported dataset. "projects/*/datasets/*"' })
      .exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata of an ImportData operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema = z
  .object({
    dataset: z
      .string()
      .meta({ description: 'Ouptut only. The name of imported dataset.' })
      .exactOptional(),
    importCount: z
      .int32()
      .meta({ description: 'Output only. Number of examples imported successfully.' })
      .exactOptional(),
    totalCount: z
      .int32()
      .meta({ description: 'Output only. Total number of examples requested to import' })
      .exactOptional(),
  })
  .meta({ description: 'Response used for ImportData longrunning operation.' })

export type GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponse = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1ImportDataOperationResponseSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImageBoundingPoly operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata of a LabelImageClassification operation.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema =
  z
    .object({
      basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
        description: 'Basic human annotation config.',
      }).exactOptional(),
    })
    .meta({ description: 'Details of a LabelImageOrientedBoundingBox operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadata =
  z.infer<
    typeof GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema
  >

export const GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of LabelImagePolyline operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelImageSegmentation operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelTextEntityExtraction operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoClassification operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoEvent operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectDetection operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema = z
  .object({
    basicConfig: GoogleCloudDatalabelingV1p2alpha1HumanAnnotationConfigSchema.meta({
      description: 'Basic human annotation config used in labeling request.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a LabelVideoObjectTracking operation metadata.' })

export type GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema
>

export const GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema = z
  .object({
    annotatedDataset: z
      .string()
      .meta({
        description:
          'Output only. The name of annotated dataset in format "projects/*/datasets/*/annotatedDatasets/*".',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Timestamp when labeling request was created.' })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description: 'Output only. The name of dataset to be labeled. "projects/*/datasets/*"',
      })
      .exactOptional(),
    imageBoundingBoxDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image bounding box operation.',
      }).exactOptional(),
    imageBoundingPolyDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelImageBoundingPolyOperationMetadataSchema.meta({
        description: 'Details of label image bounding poly operation.',
      }).exactOptional(),
    imageClassificationDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelImageClassificationOperationMetadataSchema.meta({
        description: 'Details of label image classification operation.',
      }).exactOptional(),
    imageOrientedBoundingBoxDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelImageOrientedBoundingBoxOperationMetadataSchema.meta({
        description: 'Details of label image oriented bounding box operation.',
      }).exactOptional(),
    imagePolylineDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelImagePolylineOperationMetadataSchema.meta({
        description: 'Details of label image polyline operation.',
      }).exactOptional(),
    imageSegmentationDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelImageSegmentationOperationMetadataSchema.meta({
        description: 'Details of label image segmentation operation.',
      }).exactOptional(),
    partialFailures: z
      .array(GoogleRpcStatusSchema)
      .meta({
        description:
          "Output only. Partial failures encountered. E.g. single files that couldn't be read. Status details field will contain standard GCP error details.",
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({ description: 'Output only. Progress of label operation. Range: [0, 100].' })
      .exactOptional(),
    textClassificationDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelTextClassificationOperationMetadataSchema.meta({
        description: 'Details of label text classification operation.',
      }).exactOptional(),
    textEntityExtractionDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelTextEntityExtractionOperationMetadataSchema.meta({
        description: 'Details of label text entity extraction operation.',
      }).exactOptional(),
    videoClassificationDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelVideoClassificationOperationMetadataSchema.meta({
        description: 'Details of label video classification operation.',
      }).exactOptional(),
    videoEventDetails: GoogleCloudDatalabelingV1p2alpha1LabelVideoEventOperationMetadataSchema.meta(
      { description: 'Details of label video event operation.' },
    ).exactOptional(),
    videoObjectDetectionDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectDetectionOperationMetadataSchema.meta({
        description: 'Details of label video object detection operation.',
      }).exactOptional(),
    videoObjectTrackingDetails:
      GoogleCloudDatalabelingV1p2alpha1LabelVideoObjectTrackingOperationMetadataSchema.meta({
        description: 'Details of label video object tracking operation.',
      }).exactOptional(),
  })
  .meta({
    description: 'Metadata of a labeling operation, such as LabelImage or LabelVideo. Next tag: 23',
  })

export type GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadata = z.infer<
  typeof GoogleCloudDatalabelingV1p2alpha1LabelOperationMetadataSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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

export const getV1beta1NameHandler = defineHandler({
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
  }),
  response: GoogleLongrunningOperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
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

export const patchV1beta1NameHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1EvaluationJobSchema,
  response: GoogleCloudDatalabelingV1beta1EvaluationJobSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const getV1beta1NameCancelHandler = defineHandler({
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

export const postV1beta1NameExportDataHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1ExportDataRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1NameImportDataHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1ImportDataRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1NamePauseHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1PauseEvaluationJobRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1beta1NameResumeHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1ResumeEvaluationJobRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const getV1beta1ParentAnnotatedDatasetsHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema,
})

export const getV1beta1ParentAnnotationSpecSetsHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema,
})

export const postV1beta1ParentAnnotationSpecSetsHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema,
  response: GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema,
})

export const getV1beta1ParentDataItemsHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema,
})

export const getV1beta1ParentDatasetsHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema,
})

export const postV1beta1ParentDatasetsHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema,
  response: GoogleCloudDatalabelingV1beta1DatasetSchema,
})

export const getV1beta1ParentEvaluationJobsHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema,
})

export const postV1beta1ParentEvaluationJobsHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema,
  response: GoogleCloudDatalabelingV1beta1EvaluationJobSchema,
})

export const getV1beta1ParentEvaluationsSearchHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema,
})

export const postV1beta1ParentExampleComparisonsSearchHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema,
  response: GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema,
})

export const getV1beta1ParentExamplesHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema,
})

export const getV1beta1ParentFeedbackMessagesHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema,
})

export const postV1beta1ParentFeedbackMessagesHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1FeedbackMessageSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1beta1ParentFeedbackThreadsHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema,
})

export const postV1beta1ParentImageLabelHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1LabelImageRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1beta1ParentInstructionsHandler = defineHandler({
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
  response: GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema,
})

export const postV1beta1ParentInstructionsHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1ParentTextLabelHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1LabelTextRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1beta1ParentVideoLabelHandler = defineHandler({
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
  json: GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema,
  response: GoogleLongrunningOperationSchema,
})
