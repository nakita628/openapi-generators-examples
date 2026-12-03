import { Elysia } from 'elysia'
import {
  GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema,
  GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema,
  GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema,
  GoogleCloudVideointelligenceV1p3beta1VideoContextSchema,
  GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1p3beta1Model } from './model'

export const v1p3beta1 = new Elysia()
  .model({
    GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequest:
      GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema,
    GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfig:
      GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1SpeechContext:
      GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema,
    GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfig:
      GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1TextDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema,
    GoogleCloudVideointelligenceV1p3beta1VideoContext:
      GoogleCloudVideointelligenceV1p3beta1VideoContextSchema,
    GoogleCloudVideointelligenceV1p3beta1VideoSegment:
      GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .post('/v1p3beta1/videos:annotate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1p3beta1Model.videointelligenceVideosAnnotateQuery,
    body: 'GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['videos'],
      description:
        'Performs asynchronous video annotation. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `AnnotateVideoProgress` (progress). `Operation.response` contains `AnnotateVideoResponse` (results).',
      operationId: 'videointelligence.videos.annotate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
