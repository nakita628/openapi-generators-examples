import { Elysia } from 'elysia'
import {
  ColorSchema,
  GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema,
  GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema,
  GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema,
  GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema,
  GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema,
  GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema,
  GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema,
  GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema,
  GoogleCloudVisionV1p1beta1BlockSchema,
  GoogleCloudVisionV1p1beta1BoundingPolySchema,
  GoogleCloudVisionV1p1beta1ColorInfoSchema,
  GoogleCloudVisionV1p1beta1CropHintSchema,
  GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema,
  GoogleCloudVisionV1p1beta1CropHintsParamsSchema,
  GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema,
  GoogleCloudVisionV1p1beta1EntityAnnotationSchema,
  GoogleCloudVisionV1p1beta1FaceAnnotationSchema,
  GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema,
  GoogleCloudVisionV1p1beta1FeatureSchema,
  GoogleCloudVisionV1p1beta1GcsDestinationSchema,
  GoogleCloudVisionV1p1beta1GcsSourceSchema,
  GoogleCloudVisionV1p1beta1ImageSchema,
  GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema,
  GoogleCloudVisionV1p1beta1ImageContextSchema,
  GoogleCloudVisionV1p1beta1ImagePropertiesSchema,
  GoogleCloudVisionV1p1beta1ImageSourceSchema,
  GoogleCloudVisionV1p1beta1InputConfigSchema,
  GoogleCloudVisionV1p1beta1LatLongRectSchema,
  GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema,
  GoogleCloudVisionV1p1beta1LocationInfoSchema,
  GoogleCloudVisionV1p1beta1NormalizedVertexSchema,
  GoogleCloudVisionV1p1beta1OutputConfigSchema,
  GoogleCloudVisionV1p1beta1PageSchema,
  GoogleCloudVisionV1p1beta1ParagraphSchema,
  GoogleCloudVisionV1p1beta1PositionSchema,
  GoogleCloudVisionV1p1beta1ProductSchema,
  GoogleCloudVisionV1p1beta1ProductKeyValueSchema,
  GoogleCloudVisionV1p1beta1ProductSearchParamsSchema,
  GoogleCloudVisionV1p1beta1ProductSearchResultsSchema,
  GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema,
  GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema,
  GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema,
  GoogleCloudVisionV1p1beta1PropertySchema,
  GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema,
  GoogleCloudVisionV1p1beta1SymbolSchema,
  GoogleCloudVisionV1p1beta1TextAnnotationSchema,
  GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema,
  GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema,
  GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema,
  GoogleCloudVisionV1p1beta1TextDetectionParamsSchema,
  GoogleCloudVisionV1p1beta1VertexSchema,
  GoogleCloudVisionV1p1beta1WebDetectionSchema,
  GoogleCloudVisionV1p1beta1WebDetectionParamsSchema,
  GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema,
  GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema,
  GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema,
  GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema,
  GoogleCloudVisionV1p1beta1WordSchema,
  LatLngSchema,
  OperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1p1beta1Model } from './model'

export const v1p1beta1 = new Elysia()
  .model({
    Color: ColorSchema,
    GoogleCloudVisionV1p1beta1AnnotateFileRequest:
      GoogleCloudVisionV1p1beta1AnnotateFileRequestSchema,
    GoogleCloudVisionV1p1beta1AnnotateFileResponse:
      GoogleCloudVisionV1p1beta1AnnotateFileResponseSchema,
    GoogleCloudVisionV1p1beta1AnnotateImageRequest:
      GoogleCloudVisionV1p1beta1AnnotateImageRequestSchema,
    GoogleCloudVisionV1p1beta1AnnotateImageResponse:
      GoogleCloudVisionV1p1beta1AnnotateImageResponseSchema,
    GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequest:
      GoogleCloudVisionV1p1beta1AsyncAnnotateFileRequestSchema,
    GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest:
      GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequestSchema,
    GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest:
      GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequestSchema,
    GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest:
      GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequestSchema,
    GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse:
      GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponseSchema,
    GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest:
      GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequestSchema,
    GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse:
      GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponseSchema,
    GoogleCloudVisionV1p1beta1Block: GoogleCloudVisionV1p1beta1BlockSchema,
    GoogleCloudVisionV1p1beta1BoundingPoly: GoogleCloudVisionV1p1beta1BoundingPolySchema,
    GoogleCloudVisionV1p1beta1ColorInfo: GoogleCloudVisionV1p1beta1ColorInfoSchema,
    GoogleCloudVisionV1p1beta1CropHint: GoogleCloudVisionV1p1beta1CropHintSchema,
    GoogleCloudVisionV1p1beta1CropHintsAnnotation:
      GoogleCloudVisionV1p1beta1CropHintsAnnotationSchema,
    GoogleCloudVisionV1p1beta1CropHintsParams: GoogleCloudVisionV1p1beta1CropHintsParamsSchema,
    GoogleCloudVisionV1p1beta1DominantColorsAnnotation:
      GoogleCloudVisionV1p1beta1DominantColorsAnnotationSchema,
    GoogleCloudVisionV1p1beta1EntityAnnotation: GoogleCloudVisionV1p1beta1EntityAnnotationSchema,
    GoogleCloudVisionV1p1beta1FaceAnnotation: GoogleCloudVisionV1p1beta1FaceAnnotationSchema,
    GoogleCloudVisionV1p1beta1FaceAnnotationLandmark:
      GoogleCloudVisionV1p1beta1FaceAnnotationLandmarkSchema,
    GoogleCloudVisionV1p1beta1Feature: GoogleCloudVisionV1p1beta1FeatureSchema,
    GoogleCloudVisionV1p1beta1GcsDestination: GoogleCloudVisionV1p1beta1GcsDestinationSchema,
    GoogleCloudVisionV1p1beta1GcsSource: GoogleCloudVisionV1p1beta1GcsSourceSchema,
    GoogleCloudVisionV1p1beta1Image: GoogleCloudVisionV1p1beta1ImageSchema,
    GoogleCloudVisionV1p1beta1ImageAnnotationContext:
      GoogleCloudVisionV1p1beta1ImageAnnotationContextSchema,
    GoogleCloudVisionV1p1beta1ImageContext: GoogleCloudVisionV1p1beta1ImageContextSchema,
    GoogleCloudVisionV1p1beta1ImageProperties: GoogleCloudVisionV1p1beta1ImagePropertiesSchema,
    GoogleCloudVisionV1p1beta1ImageSource: GoogleCloudVisionV1p1beta1ImageSourceSchema,
    GoogleCloudVisionV1p1beta1InputConfig: GoogleCloudVisionV1p1beta1InputConfigSchema,
    GoogleCloudVisionV1p1beta1LatLongRect: GoogleCloudVisionV1p1beta1LatLongRectSchema,
    GoogleCloudVisionV1p1beta1LocalizedObjectAnnotation:
      GoogleCloudVisionV1p1beta1LocalizedObjectAnnotationSchema,
    GoogleCloudVisionV1p1beta1LocationInfo: GoogleCloudVisionV1p1beta1LocationInfoSchema,
    GoogleCloudVisionV1p1beta1NormalizedVertex: GoogleCloudVisionV1p1beta1NormalizedVertexSchema,
    GoogleCloudVisionV1p1beta1OutputConfig: GoogleCloudVisionV1p1beta1OutputConfigSchema,
    GoogleCloudVisionV1p1beta1Page: GoogleCloudVisionV1p1beta1PageSchema,
    GoogleCloudVisionV1p1beta1Paragraph: GoogleCloudVisionV1p1beta1ParagraphSchema,
    GoogleCloudVisionV1p1beta1Position: GoogleCloudVisionV1p1beta1PositionSchema,
    GoogleCloudVisionV1p1beta1Product: GoogleCloudVisionV1p1beta1ProductSchema,
    GoogleCloudVisionV1p1beta1ProductKeyValue: GoogleCloudVisionV1p1beta1ProductKeyValueSchema,
    GoogleCloudVisionV1p1beta1ProductSearchParams:
      GoogleCloudVisionV1p1beta1ProductSearchParamsSchema,
    GoogleCloudVisionV1p1beta1ProductSearchResults:
      GoogleCloudVisionV1p1beta1ProductSearchResultsSchema,
    GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResult:
      GoogleCloudVisionV1p1beta1ProductSearchResultsGroupedResultSchema,
    GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotation:
      GoogleCloudVisionV1p1beta1ProductSearchResultsObjectAnnotationSchema,
    GoogleCloudVisionV1p1beta1ProductSearchResultsResult:
      GoogleCloudVisionV1p1beta1ProductSearchResultsResultSchema,
    GoogleCloudVisionV1p1beta1Property: GoogleCloudVisionV1p1beta1PropertySchema,
    GoogleCloudVisionV1p1beta1SafeSearchAnnotation:
      GoogleCloudVisionV1p1beta1SafeSearchAnnotationSchema,
    GoogleCloudVisionV1p1beta1Symbol: GoogleCloudVisionV1p1beta1SymbolSchema,
    GoogleCloudVisionV1p1beta1TextAnnotation: GoogleCloudVisionV1p1beta1TextAnnotationSchema,
    GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreak:
      GoogleCloudVisionV1p1beta1TextAnnotationDetectedBreakSchema,
    GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguage:
      GoogleCloudVisionV1p1beta1TextAnnotationDetectedLanguageSchema,
    GoogleCloudVisionV1p1beta1TextAnnotationTextProperty:
      GoogleCloudVisionV1p1beta1TextAnnotationTextPropertySchema,
    GoogleCloudVisionV1p1beta1TextDetectionParams:
      GoogleCloudVisionV1p1beta1TextDetectionParamsSchema,
    GoogleCloudVisionV1p1beta1Vertex: GoogleCloudVisionV1p1beta1VertexSchema,
    GoogleCloudVisionV1p1beta1WebDetection: GoogleCloudVisionV1p1beta1WebDetectionSchema,
    GoogleCloudVisionV1p1beta1WebDetectionParams:
      GoogleCloudVisionV1p1beta1WebDetectionParamsSchema,
    GoogleCloudVisionV1p1beta1WebDetectionWebEntity:
      GoogleCloudVisionV1p1beta1WebDetectionWebEntitySchema,
    GoogleCloudVisionV1p1beta1WebDetectionWebImage:
      GoogleCloudVisionV1p1beta1WebDetectionWebImageSchema,
    GoogleCloudVisionV1p1beta1WebDetectionWebLabel:
      GoogleCloudVisionV1p1beta1WebDetectionWebLabelSchema,
    GoogleCloudVisionV1p1beta1WebDetectionWebPage:
      GoogleCloudVisionV1p1beta1WebDetectionWebPageSchema,
    GoogleCloudVisionV1p1beta1Word: GoogleCloudVisionV1p1beta1WordSchema,
    LatLng: LatLngSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
  })
  .post('/v1p1beta1/files:annotate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1p1beta1Model.visionFilesAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest',
    response: { 200: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse' },
    detail: {
      tags: ['files'],
      description:
        'Service that performs image detection and annotation for a batch of files. Now only "application/pdf", "image/tiff" and "image/gif" are supported. This service will extract at most 5 (customers can specify which 5 in AnnotateFileRequest.pages) frames (gif) or pages (pdf or tiff) from each file provided and perform detection and annotation for each image extracted.',
      operationId: 'vision.files.annotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
  .post('/v1p1beta1/files:asyncBatchAnnotate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1p1beta1Model.visionFilesAsyncBatchAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['files'],
      description:
        'Run asynchronous image detection and annotation for a list of generic files, such as PDF files, which may contain multiple pages and multiple images per page. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateFilesResponse` (results).',
      operationId: 'vision.files.asyncBatchAnnotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
  .post('/v1p1beta1/images:annotate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1p1beta1Model.visionImagesAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest',
    response: { 200: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse' },
    detail: {
      tags: ['images'],
      description: 'Run image detection and annotation for a batch of images.',
      operationId: 'vision.images.annotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
  .post('/v1p1beta1/images:asyncBatchAnnotate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1p1beta1Model.visionImagesAsyncBatchAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['images'],
      description:
        'Run asynchronous image detection and annotation for a list of images. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateImagesResponse` (results). This service will write image annotation outputs to json files in customer GCS bucket, each json file containing BatchAnnotateImagesResponse proto.',
      operationId: 'vision.images.asyncBatchAnnotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
  .post('/v1p1beta1/:parent/files:annotate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1p1beta1Model.visionProjectsLocationsFilesAnnotateParams,
    query: V1p1beta1Model.visionProjectsLocationsFilesAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesRequest',
    response: { 200: 'GoogleCloudVisionV1p1beta1BatchAnnotateFilesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Service that performs image detection and annotation for a batch of files. Now only "application/pdf", "image/tiff" and "image/gif" are supported. This service will extract at most 5 (customers can specify which 5 in AnnotateFileRequest.pages) frames (gif) or pages (pdf or tiff) from each file provided and perform detection and annotation for each image extracted.',
      operationId: 'vision.projects.locations.files.annotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
  .post('/v1p1beta1/:parent/files:asyncBatchAnnotate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1p1beta1Model.visionProjectsLocationsFilesAsyncBatchAnnotateParams,
    query: V1p1beta1Model.visionProjectsLocationsFilesAsyncBatchAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateFilesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Run asynchronous image detection and annotation for a list of generic files, such as PDF files, which may contain multiple pages and multiple images per page. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateFilesResponse` (results).',
      operationId: 'vision.projects.locations.files.asyncBatchAnnotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
  .post('/v1p1beta1/:parent/images:annotate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1p1beta1Model.visionProjectsLocationsImagesAnnotateParams,
    query: V1p1beta1Model.visionProjectsLocationsImagesAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesRequest',
    response: { 200: 'GoogleCloudVisionV1p1beta1BatchAnnotateImagesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Run image detection and annotation for a batch of images.',
      operationId: 'vision.projects.locations.images.annotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
  .post('/v1p1beta1/:parent/images:asyncBatchAnnotate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1p1beta1Model.visionProjectsLocationsImagesAsyncBatchAnnotateParams,
    query: V1p1beta1Model.visionProjectsLocationsImagesAsyncBatchAnnotateQuery,
    body: 'GoogleCloudVisionV1p1beta1AsyncBatchAnnotateImagesRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Run asynchronous image detection and annotation for a list of images. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `OperationMetadata` (metadata). `Operation.response` contains `AsyncBatchAnnotateImagesResponse` (results). This service will write image annotation outputs to json files in customer GCS bucket, each json file containing BatchAnnotateImagesResponse proto.',
      operationId: 'vision.projects.locations.images.asyncBatchAnnotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-vision'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-vision'],
        },
      ],
    },
  })
