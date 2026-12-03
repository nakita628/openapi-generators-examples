import { Elysia } from 'elysia'
import {
  GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema,
  GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema,
  GoogleCloudDatalabelingV1beta1AnnotationSchema,
  GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema,
  GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
  GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema,
  GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema,
  GoogleCloudDatalabelingV1beta1AnnotationValueSchema,
  GoogleCloudDatalabelingV1beta1AttemptSchema,
  GoogleCloudDatalabelingV1beta1BigQuerySourceSchema,
  GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema,
  GoogleCloudDatalabelingV1beta1BoundingPolySchema,
  GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema,
  GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema,
  GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema,
  GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema,
  GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema,
  GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema,
  GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema,
  GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema,
  GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema,
  GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema,
  GoogleCloudDatalabelingV1beta1CsvInstructionSchema,
  GoogleCloudDatalabelingV1beta1DataItemSchema,
  GoogleCloudDatalabelingV1beta1DatasetSchema,
  GoogleCloudDatalabelingV1beta1EvaluationSchema,
  GoogleCloudDatalabelingV1beta1EvaluationConfigSchema,
  GoogleCloudDatalabelingV1beta1EvaluationJobSchema,
  GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema,
  GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema,
  GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema,
  GoogleCloudDatalabelingV1beta1EventConfigSchema,
  GoogleCloudDatalabelingV1beta1ExampleSchema,
  GoogleCloudDatalabelingV1beta1ExampleComparisonSchema,
  GoogleCloudDatalabelingV1beta1FeedbackMessageSchema,
  GoogleCloudDatalabelingV1beta1FeedbackThreadSchema,
  GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema,
  GoogleCloudDatalabelingV1beta1GcsSourceSchema,
  GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
  GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema,
  GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema,
  GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
  GoogleCloudDatalabelingV1beta1ImagePayloadSchema,
  GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema,
  GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema,
  GoogleCloudDatalabelingV1beta1InputConfigSchema,
  GoogleCloudDatalabelingV1beta1InstructionSchema,
  GoogleCloudDatalabelingV1beta1LabelImageRequestSchema,
  GoogleCloudDatalabelingV1beta1LabelStatsSchema,
  GoogleCloudDatalabelingV1beta1LabelTextRequestSchema,
  GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema,
  GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema,
  GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema,
  GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema,
  GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema,
  GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
  GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema,
  GoogleCloudDatalabelingV1beta1NormalizedVertexSchema,
  GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema,
  GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema,
  GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema,
  GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema,
  GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
  GoogleCloudDatalabelingV1beta1OperatorMetadataSchema,
  GoogleCloudDatalabelingV1beta1PdfInstructionSchema,
  GoogleCloudDatalabelingV1beta1PolylineSchema,
  GoogleCloudDatalabelingV1beta1PolylineConfigSchema,
  GoogleCloudDatalabelingV1beta1PrCurveSchema,
  GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
  GoogleCloudDatalabelingV1beta1RowSchema,
  GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema,
  GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema,
  GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema,
  GoogleCloudDatalabelingV1beta1SegmentationConfigSchema,
  GoogleCloudDatalabelingV1beta1SentimentConfigSchema,
  GoogleCloudDatalabelingV1beta1SequentialSegmentSchema,
  GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema,
  GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
  GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema,
  GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
  GoogleCloudDatalabelingV1beta1TextMetadataSchema,
  GoogleCloudDatalabelingV1beta1TextPayloadSchema,
  GoogleCloudDatalabelingV1beta1TimeSegmentSchema,
  GoogleCloudDatalabelingV1beta1VertexSchema,
  GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema,
  GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
  GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema,
  GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema,
  GoogleCloudDatalabelingV1beta1VideoPayloadSchema,
  GoogleCloudDatalabelingV1beta1VideoThumbnailSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleCloudDatalabelingV1beta1AnnotatedDataset:
      GoogleCloudDatalabelingV1beta1AnnotatedDatasetSchema,
    GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadata:
      GoogleCloudDatalabelingV1beta1AnnotatedDatasetMetadataSchema,
    GoogleCloudDatalabelingV1beta1Annotation: GoogleCloudDatalabelingV1beta1AnnotationSchema,
    GoogleCloudDatalabelingV1beta1AnnotationMetadata:
      GoogleCloudDatalabelingV1beta1AnnotationMetadataSchema,
    GoogleCloudDatalabelingV1beta1AnnotationSpec:
      GoogleCloudDatalabelingV1beta1AnnotationSpecSchema,
    GoogleCloudDatalabelingV1beta1AnnotationSpecSet:
      GoogleCloudDatalabelingV1beta1AnnotationSpecSetSchema,
    GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfig:
      GoogleCloudDatalabelingV1beta1AnnotationSpecSetConfigSchema,
    GoogleCloudDatalabelingV1beta1AnnotationValue:
      GoogleCloudDatalabelingV1beta1AnnotationValueSchema,
    GoogleCloudDatalabelingV1beta1Attempt: GoogleCloudDatalabelingV1beta1AttemptSchema,
    GoogleCloudDatalabelingV1beta1BigQuerySource:
      GoogleCloudDatalabelingV1beta1BigQuerySourceSchema,
    GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptions:
      GoogleCloudDatalabelingV1beta1BoundingBoxEvaluationOptionsSchema,
    GoogleCloudDatalabelingV1beta1BoundingPoly: GoogleCloudDatalabelingV1beta1BoundingPolySchema,
    GoogleCloudDatalabelingV1beta1BoundingPolyConfig:
      GoogleCloudDatalabelingV1beta1BoundingPolyConfigSchema,
    GoogleCloudDatalabelingV1beta1ClassificationMetadata:
      GoogleCloudDatalabelingV1beta1ClassificationMetadataSchema,
    GoogleCloudDatalabelingV1beta1ClassificationMetrics:
      GoogleCloudDatalabelingV1beta1ClassificationMetricsSchema,
    GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntry:
      GoogleCloudDatalabelingV1beta1ConfidenceMetricsEntrySchema,
    GoogleCloudDatalabelingV1beta1ConfusionMatrix:
      GoogleCloudDatalabelingV1beta1ConfusionMatrixSchema,
    GoogleCloudDatalabelingV1beta1ConfusionMatrixEntry:
      GoogleCloudDatalabelingV1beta1ConfusionMatrixEntrySchema,
    GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest:
      GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequestSchema,
    GoogleCloudDatalabelingV1beta1CreateDatasetRequest:
      GoogleCloudDatalabelingV1beta1CreateDatasetRequestSchema,
    GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest:
      GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequestSchema,
    GoogleCloudDatalabelingV1beta1CreateInstructionRequest:
      GoogleCloudDatalabelingV1beta1CreateInstructionRequestSchema,
    GoogleCloudDatalabelingV1beta1CsvInstruction:
      GoogleCloudDatalabelingV1beta1CsvInstructionSchema,
    GoogleCloudDatalabelingV1beta1DataItem: GoogleCloudDatalabelingV1beta1DataItemSchema,
    GoogleCloudDatalabelingV1beta1Dataset: GoogleCloudDatalabelingV1beta1DatasetSchema,
    GoogleCloudDatalabelingV1beta1Evaluation: GoogleCloudDatalabelingV1beta1EvaluationSchema,
    GoogleCloudDatalabelingV1beta1EvaluationConfig:
      GoogleCloudDatalabelingV1beta1EvaluationConfigSchema,
    GoogleCloudDatalabelingV1beta1EvaluationJob: GoogleCloudDatalabelingV1beta1EvaluationJobSchema,
    GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfig:
      GoogleCloudDatalabelingV1beta1EvaluationJobAlertConfigSchema,
    GoogleCloudDatalabelingV1beta1EvaluationJobConfig:
      GoogleCloudDatalabelingV1beta1EvaluationJobConfigSchema,
    GoogleCloudDatalabelingV1beta1EvaluationMetrics:
      GoogleCloudDatalabelingV1beta1EvaluationMetricsSchema,
    GoogleCloudDatalabelingV1beta1EventConfig: GoogleCloudDatalabelingV1beta1EventConfigSchema,
    GoogleCloudDatalabelingV1beta1Example: GoogleCloudDatalabelingV1beta1ExampleSchema,
    GoogleCloudDatalabelingV1beta1ExampleComparison:
      GoogleCloudDatalabelingV1beta1ExampleComparisonSchema,
    GoogleCloudDatalabelingV1beta1FeedbackMessage:
      GoogleCloudDatalabelingV1beta1FeedbackMessageSchema,
    GoogleCloudDatalabelingV1beta1FeedbackThread:
      GoogleCloudDatalabelingV1beta1FeedbackThreadSchema,
    GoogleCloudDatalabelingV1beta1FeedbackThreadMetadata:
      GoogleCloudDatalabelingV1beta1FeedbackThreadMetadataSchema,
    GoogleCloudDatalabelingV1beta1GcsSource: GoogleCloudDatalabelingV1beta1GcsSourceSchema,
    GoogleCloudDatalabelingV1beta1HumanAnnotationConfig:
      GoogleCloudDatalabelingV1beta1HumanAnnotationConfigSchema,
    GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotation:
      GoogleCloudDatalabelingV1beta1ImageBoundingPolyAnnotationSchema,
    GoogleCloudDatalabelingV1beta1ImageClassificationAnnotation:
      GoogleCloudDatalabelingV1beta1ImageClassificationAnnotationSchema,
    GoogleCloudDatalabelingV1beta1ImageClassificationConfig:
      GoogleCloudDatalabelingV1beta1ImageClassificationConfigSchema,
    GoogleCloudDatalabelingV1beta1ImagePayload: GoogleCloudDatalabelingV1beta1ImagePayloadSchema,
    GoogleCloudDatalabelingV1beta1ImagePolylineAnnotation:
      GoogleCloudDatalabelingV1beta1ImagePolylineAnnotationSchema,
    GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotation:
      GoogleCloudDatalabelingV1beta1ImageSegmentationAnnotationSchema,
    GoogleCloudDatalabelingV1beta1InputConfig: GoogleCloudDatalabelingV1beta1InputConfigSchema,
    GoogleCloudDatalabelingV1beta1Instruction: GoogleCloudDatalabelingV1beta1InstructionSchema,
    GoogleCloudDatalabelingV1beta1LabelImageRequest:
      GoogleCloudDatalabelingV1beta1LabelImageRequestSchema,
    GoogleCloudDatalabelingV1beta1LabelStats: GoogleCloudDatalabelingV1beta1LabelStatsSchema,
    GoogleCloudDatalabelingV1beta1LabelTextRequest:
      GoogleCloudDatalabelingV1beta1LabelTextRequestSchema,
    GoogleCloudDatalabelingV1beta1LabelVideoRequest:
      GoogleCloudDatalabelingV1beta1LabelVideoRequestSchema,
    GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse:
      GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponseSchema,
    GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse:
      GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponseSchema,
    GoogleCloudDatalabelingV1beta1ListDataItemsResponse:
      GoogleCloudDatalabelingV1beta1ListDataItemsResponseSchema,
    GoogleCloudDatalabelingV1beta1ListDatasetsResponse:
      GoogleCloudDatalabelingV1beta1ListDatasetsResponseSchema,
    GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse:
      GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponseSchema,
    GoogleCloudDatalabelingV1beta1ListExamplesResponse:
      GoogleCloudDatalabelingV1beta1ListExamplesResponseSchema,
    GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse:
      GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponseSchema,
    GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse:
      GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponseSchema,
    GoogleCloudDatalabelingV1beta1ListInstructionsResponse:
      GoogleCloudDatalabelingV1beta1ListInstructionsResponseSchema,
    GoogleCloudDatalabelingV1beta1NormalizedBoundingPoly:
      GoogleCloudDatalabelingV1beta1NormalizedBoundingPolySchema,
    GoogleCloudDatalabelingV1beta1NormalizedPolyline:
      GoogleCloudDatalabelingV1beta1NormalizedPolylineSchema,
    GoogleCloudDatalabelingV1beta1NormalizedVertex:
      GoogleCloudDatalabelingV1beta1NormalizedVertexSchema,
    GoogleCloudDatalabelingV1beta1ObjectDetectionConfig:
      GoogleCloudDatalabelingV1beta1ObjectDetectionConfigSchema,
    GoogleCloudDatalabelingV1beta1ObjectDetectionMetrics:
      GoogleCloudDatalabelingV1beta1ObjectDetectionMetricsSchema,
    GoogleCloudDatalabelingV1beta1ObjectTrackingConfig:
      GoogleCloudDatalabelingV1beta1ObjectTrackingConfigSchema,
    GoogleCloudDatalabelingV1beta1ObjectTrackingFrame:
      GoogleCloudDatalabelingV1beta1ObjectTrackingFrameSchema,
    GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadata:
      GoogleCloudDatalabelingV1beta1OperatorFeedbackMetadataSchema,
    GoogleCloudDatalabelingV1beta1OperatorMetadata:
      GoogleCloudDatalabelingV1beta1OperatorMetadataSchema,
    GoogleCloudDatalabelingV1beta1PdfInstruction:
      GoogleCloudDatalabelingV1beta1PdfInstructionSchema,
    GoogleCloudDatalabelingV1beta1Polyline: GoogleCloudDatalabelingV1beta1PolylineSchema,
    GoogleCloudDatalabelingV1beta1PolylineConfig:
      GoogleCloudDatalabelingV1beta1PolylineConfigSchema,
    GoogleCloudDatalabelingV1beta1PrCurve: GoogleCloudDatalabelingV1beta1PrCurveSchema,
    GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadata:
      GoogleCloudDatalabelingV1beta1RequesterFeedbackMetadataSchema,
    GoogleCloudDatalabelingV1beta1Row: GoogleCloudDatalabelingV1beta1RowSchema,
    GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse:
      GoogleCloudDatalabelingV1beta1SearchEvaluationsResponseSchema,
    GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest:
      GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequestSchema,
    GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse:
      GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponseSchema,
    GoogleCloudDatalabelingV1beta1SegmentationConfig:
      GoogleCloudDatalabelingV1beta1SegmentationConfigSchema,
    GoogleCloudDatalabelingV1beta1SentimentConfig:
      GoogleCloudDatalabelingV1beta1SentimentConfigSchema,
    GoogleCloudDatalabelingV1beta1SequentialSegment:
      GoogleCloudDatalabelingV1beta1SequentialSegmentSchema,
    GoogleCloudDatalabelingV1beta1TextClassificationAnnotation:
      GoogleCloudDatalabelingV1beta1TextClassificationAnnotationSchema,
    GoogleCloudDatalabelingV1beta1TextClassificationConfig:
      GoogleCloudDatalabelingV1beta1TextClassificationConfigSchema,
    GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotation:
      GoogleCloudDatalabelingV1beta1TextEntityExtractionAnnotationSchema,
    GoogleCloudDatalabelingV1beta1TextEntityExtractionConfig:
      GoogleCloudDatalabelingV1beta1TextEntityExtractionConfigSchema,
    GoogleCloudDatalabelingV1beta1TextMetadata: GoogleCloudDatalabelingV1beta1TextMetadataSchema,
    GoogleCloudDatalabelingV1beta1TextPayload: GoogleCloudDatalabelingV1beta1TextPayloadSchema,
    GoogleCloudDatalabelingV1beta1TimeSegment: GoogleCloudDatalabelingV1beta1TimeSegmentSchema,
    GoogleCloudDatalabelingV1beta1Vertex: GoogleCloudDatalabelingV1beta1VertexSchema,
    GoogleCloudDatalabelingV1beta1VideoClassificationAnnotation:
      GoogleCloudDatalabelingV1beta1VideoClassificationAnnotationSchema,
    GoogleCloudDatalabelingV1beta1VideoClassificationConfig:
      GoogleCloudDatalabelingV1beta1VideoClassificationConfigSchema,
    GoogleCloudDatalabelingV1beta1VideoEventAnnotation:
      GoogleCloudDatalabelingV1beta1VideoEventAnnotationSchema,
    GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotation:
      GoogleCloudDatalabelingV1beta1VideoObjectTrackingAnnotationSchema,
    GoogleCloudDatalabelingV1beta1VideoPayload: GoogleCloudDatalabelingV1beta1VideoPayloadSchema,
    GoogleCloudDatalabelingV1beta1VideoThumbnail:
      GoogleCloudDatalabelingV1beta1VideoThumbnailSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsOperationsGetParams,
    query: V1beta1Model.datalabelingProjectsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'datalabeling.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsOperationsDeleteParams,
    query: V1beta1Model.datalabelingProjectsOperationsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'datalabeling.projects.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsEvaluationJobsPatchParams,
    query: V1beta1Model.datalabelingProjectsEvaluationJobsPatchQuery,
    body: 'GoogleCloudDatalabelingV1beta1EvaluationJob',
    response: { 200: 'GoogleCloudDatalabelingV1beta1EvaluationJob' },
    detail: {
      tags: ['projects'],
      description:
        "Updates an evaluation job. You can only update certain fields of the job's EvaluationJobConfig: `humanAnnotationConfig.instruction`, `exampleCount`, and `exampleSamplePercentage`. If you want to change any other aspect of the evaluation job, you must delete the job and create a new one.",
      operationId: 'datalabeling.projects.evaluationJobs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsOperationsListParams,
    query: V1beta1Model.datalabelingProjectsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists operations that match the specified filter in the request. If the server doesn\'t support this method, it returns `UNIMPLEMENTED`. NOTE: the `name` binding allows API services to override the binding to use different resource name schemes, such as `users/*/operations`. To override the binding, API services can add a binding such as `"/v1/{name=users/*}/operations"` to their service configuration. For backwards compatibility, the default name includes the operations collection id, however overriding users must ensure the name binding is the parent resource, without the operations collection id.',
      operationId: 'datalabeling.projects.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/annotatedDatasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsListParams,
    query: V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListAnnotatedDatasetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists annotated datasets for a dataset. Pagination is supported.',
      operationId: 'datalabeling.projects.datasets.annotatedDatasets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/annotationSpecSets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsAnnotationSpecSetsListParams,
    query: V1beta1Model.datalabelingProjectsAnnotationSpecSetsListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListAnnotationSpecSetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists annotation spec sets for a project. Pagination is supported.',
      operationId: 'datalabeling.projects.annotationSpecSets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/annotationSpecSets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsAnnotationSpecSetsCreateParams,
    query: V1beta1Model.datalabelingProjectsAnnotationSpecSetsCreateQuery,
    body: 'GoogleCloudDatalabelingV1beta1CreateAnnotationSpecSetRequest',
    response: { 200: 'GoogleCloudDatalabelingV1beta1AnnotationSpecSet' },
    detail: {
      tags: ['projects'],
      description: 'Creates an annotation spec set by providing a set of labels.',
      operationId: 'datalabeling.projects.annotationSpecSets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/dataItems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsDataItemsListParams,
    query: V1beta1Model.datalabelingProjectsDatasetsDataItemsListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListDataItemsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists data items in a dataset. This API can be called after data are imported into dataset. Pagination is supported.',
      operationId: 'datalabeling.projects.datasets.dataItems.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/datasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsListParams,
    query: V1beta1Model.datalabelingProjectsDatasetsListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListDatasetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists datasets under a project. Pagination is supported.',
      operationId: 'datalabeling.projects.datasets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/datasets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsCreateParams,
    query: V1beta1Model.datalabelingProjectsDatasetsCreateQuery,
    body: 'GoogleCloudDatalabelingV1beta1CreateDatasetRequest',
    response: { 200: 'GoogleCloudDatalabelingV1beta1Dataset' },
    detail: {
      tags: ['projects'],
      description: 'Creates dataset. If success return a Dataset resource.',
      operationId: 'datalabeling.projects.datasets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/evaluationJobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsEvaluationJobsListParams,
    query: V1beta1Model.datalabelingProjectsEvaluationJobsListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListEvaluationJobsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all evaluation jobs within a project with possible filters. Pagination is supported.',
      operationId: 'datalabeling.projects.evaluationJobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/evaluationJobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsEvaluationJobsCreateParams,
    query: V1beta1Model.datalabelingProjectsEvaluationJobsCreateQuery,
    body: 'GoogleCloudDatalabelingV1beta1CreateEvaluationJobRequest',
    response: { 200: 'GoogleCloudDatalabelingV1beta1EvaluationJob' },
    detail: {
      tags: ['projects'],
      description: 'Creates an evaluation job.',
      operationId: 'datalabeling.projects.evaluationJobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/evaluations:search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsEvaluationsSearchParams,
    query: V1beta1Model.datalabelingProjectsEvaluationsSearchQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1SearchEvaluationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Searches evaluations within a project.',
      operationId: 'datalabeling.projects.evaluations.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/exampleComparisons:search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsEvaluationsExampleComparisonsSearchParams,
    query: V1beta1Model.datalabelingProjectsDatasetsEvaluationsExampleComparisonsSearchQuery,
    body: 'GoogleCloudDatalabelingV1beta1SearchExampleComparisonsRequest',
    response: { 200: 'GoogleCloudDatalabelingV1beta1SearchExampleComparisonsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Searches example comparisons from an evaluation. The return format is a list of example comparisons that show ground truth and prediction(s) for a single input. Search by providing an evaluation ID.',
      operationId: 'datalabeling.projects.datasets.evaluations.exampleComparisons.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/examples', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsExamplesListParams,
    query: V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsExamplesListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListExamplesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists examples in an annotated dataset. Pagination is supported.',
      operationId: 'datalabeling.projects.datasets.annotatedDatasets.examples.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/feedbackMessages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsFeedbackThreadsFeedbackMessagesListParams,
    query:
      V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsFeedbackThreadsFeedbackMessagesListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListFeedbackMessagesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List FeedbackMessages with pagination.',
      operationId:
        'datalabeling.projects.datasets.annotatedDatasets.feedbackThreads.feedbackMessages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/feedbackMessages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsFeedbackThreadsFeedbackMessagesCreateParams,
    query:
      V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsFeedbackThreadsFeedbackMessagesCreateQuery,
    body: 'GoogleCloudDatalabelingV1beta1FeedbackMessage',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Create a FeedbackMessage object.',
      operationId:
        'datalabeling.projects.datasets.annotatedDatasets.feedbackThreads.feedbackMessages.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/feedbackThreads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsFeedbackThreadsListParams,
    query: V1beta1Model.datalabelingProjectsDatasetsAnnotatedDatasetsFeedbackThreadsListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListFeedbackThreadsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List FeedbackThreads with pagination.',
      operationId: 'datalabeling.projects.datasets.annotatedDatasets.feedbackThreads.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/image:label', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsImageLabelParams,
    query: V1beta1Model.datalabelingProjectsDatasetsImageLabelQuery,
    body: 'GoogleCloudDatalabelingV1beta1LabelImageRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Starts a labeling task for image. The type of image labeling task is configured by feature in the request.',
      operationId: 'datalabeling.projects.datasets.image.label',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/instructions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsInstructionsListParams,
    query: V1beta1Model.datalabelingProjectsInstructionsListQuery,
    response: { 200: 'GoogleCloudDatalabelingV1beta1ListInstructionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists instructions for a project. Pagination is supported.',
      operationId: 'datalabeling.projects.instructions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/instructions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsInstructionsCreateParams,
    query: V1beta1Model.datalabelingProjectsInstructionsCreateQuery,
    body: 'GoogleCloudDatalabelingV1beta1CreateInstructionRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates an instruction for how data should be labeled.',
      operationId: 'datalabeling.projects.instructions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/text:label', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsTextLabelParams,
    query: V1beta1Model.datalabelingProjectsDatasetsTextLabelQuery,
    body: 'GoogleCloudDatalabelingV1beta1LabelTextRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Starts a labeling task for text. The type of text labeling task is configured by feature in the request.',
      operationId: 'datalabeling.projects.datasets.text.label',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/video:label', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.datalabelingProjectsDatasetsVideoLabelParams,
    query: V1beta1Model.datalabelingProjectsDatasetsVideoLabelQuery,
    body: 'GoogleCloudDatalabelingV1beta1LabelVideoRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Starts a labeling task for video. The type of video labeling task is configured by feature in the request.',
      operationId: 'datalabeling.projects.datasets.video.label',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
