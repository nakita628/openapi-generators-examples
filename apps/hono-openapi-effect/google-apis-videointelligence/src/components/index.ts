import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudVideointelligenceV1VideoSegmentSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
    }),
  ),
})
  .annotate({ description: 'Video segment.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_VideoSegment' })

export type GoogleCloudVideointelligenceV1VideoSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'LABEL_DETECTION',
      'SHOT_CHANGE_DETECTION',
      'EXPLICIT_CONTENT_DETECTION',
      'FACE_DETECTION',
      'SPEECH_TRANSCRIPTION',
      'TEXT_DETECTION',
      'OBJECT_TRACKING',
      'LOGO_RECOGNITION',
      'PERSON_DETECTION',
    ]).annotate({
      description:
        'Specifies which feature is being tracked if the request contains more than one feature.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1VideoSegmentSchema.annotate({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request was received.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of the most recent update.' }),
  ),
})
  .annotate({ description: 'Annotation progress for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1VideoAnnotationProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema = Schema.Struct({
  annotationProgress: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema).annotate({
      description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1AnnotateVideoProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema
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
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'GoogleRpc_Status' })

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudVideointelligenceV1ExplicitContentFrameSchema = Schema.Struct({
  pornographyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood of the pornography content..' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for explicit content.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1ExplicitContentFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1ExplicitContentFrameSchema).annotate({
      description: 'All video frames where explicit content was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1ExplicitContentAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Bottom Y coordinate.' }),
  ),
  left: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Left X coordinate.' }),
  ),
  right: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Right X coordinate.' }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Top Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1NormalizedBoundingBox = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1FaceFrameSchema = Schema.Struct({
  normalizedBoundingBoxes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema).annotate({
      description:
        'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_FaceFrame' })

export type GoogleCloudVideointelligenceV1FaceFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1FaceSegmentSchema = Schema.Struct({
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1VideoSegmentSchema.annotate({
      description: 'Video segment where a face was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for face detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_FaceSegment' })

export type GoogleCloudVideointelligenceV1FaceSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1FaceAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1FaceFrameSchema).annotate({
      description: 'All video frames where a face was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1FaceSegmentSchema).annotate({
      description: 'All video segments where a face was detected.',
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Thumbnail of a representative face view (in JPEG format).',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1DetectedAttributeSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detected attribute confidence. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
    }),
  ),
})
  .annotate({ description: 'A generic detected attribute represented by name in string format.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1DetectedAttribute = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1NormalizedVertexSchema = Schema.Struct({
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
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1DetectedLandmarkSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this landmark, for example, left_hand, right_shoulder.',
    }),
  ),
  point: Schema.optionalKey(
    GoogleCloudVideointelligenceV1NormalizedVertexSchema.annotate({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }),
  ),
})
  .annotate({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1DetectedLandmark = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1TimestampedObjectSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1DetectedAttributeSchema).annotate({
      description: 'Optional. The attributes of the object in the bounding box.',
    }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1DetectedLandmarkSchema).annotate({
      description: 'Optional. The detected landmarks.',
    }),
  ),
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema.annotate({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
    }),
  ),
})
  .annotate({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1TimestampedObject = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1TrackSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1DetectedAttributeSchema).annotate({
      description: 'Optional. Attributes in the track level.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. The confidence score of the tracked object.' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1VideoSegmentSchema.annotate({
      description: 'Video segment of a track.',
    }),
  ),
  timestampedObjects: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1TimestampedObjectSchema).annotate({
      description: 'The object with timestamp and attributes per frame in the track.',
    }),
  ),
})
  .annotate({ description: 'A track of an object instance.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_Track' })

export type GoogleCloudVideointelligenceV1Track = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1TrackSchema
>

export const GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema = Schema.Struct({
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The thumbnail of a person's face." }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1TrackSchema).annotate({
      description: 'The face tracks with attributes.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Face detection annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1FaceDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1EntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language code for `description` in BCP-47 format.' }),
  ),
})
  .annotate({ description: 'Detected entity from video analysis.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_Entity' })

export type GoogleCloudVideointelligenceV1Entity = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1EntitySchema
>

export const GoogleCloudVideointelligenceV1LabelFrameSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_LabelFrame' })

export type GoogleCloudVideointelligenceV1LabelFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1LabelSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1VideoSegmentSchema.annotate({
      description: 'Video segment where a label was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_LabelSegment' })

export type GoogleCloudVideointelligenceV1LabelSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1LabelAnnotationSchema = Schema.Struct({
  categoryEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1EntitySchema).annotate({
      description:
        'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1EntitySchema.annotate({ description: 'Detected entity.' }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LabelFrameSchema).annotate({
      description: 'All video frames where a label was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LabelSegmentSchema).annotate({
      description: 'All video segments where a label was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Label annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1LabelAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema = Schema.Struct({
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1EntitySchema.annotate({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1VideoSegmentSchema).annotate({
      description:
        'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1TrackSchema).annotate({
      description:
        'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    }),
  ),
})
  .annotate({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1LogoRecognitionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema = Schema.Struct({
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema.annotate({
      description: 'The normalized bounding box location of this object track for the frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the frame in microseconds.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1ObjectTrackingFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "Object category's labeling confidence of this track." }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1EntitySchema.annotate({
      description: 'Entity to specify the object category that this track is labeled as.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema).annotate({
      description:
        'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1VideoSegmentSchema.annotate({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Annotations corresponding to one tracked object.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1ObjectTrackingAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema = Schema.Struct({
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1TrackSchema).annotate({
      description: 'The detected tracks of a person.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Person detection annotation per video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1PersonDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1WordInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  speakerTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  word: Schema.optionalKey(
    Schema.String.annotate({ description: 'The word corresponding to this set of information.' }),
  ),
})
  .annotate({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_WordInfo' })

export type GoogleCloudVideointelligenceV1WordInfo = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
      readOnly: true,
    }),
  ),
  transcript: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Transcript text representing the words that the user spoke.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1WordInfoSchema).annotate({
      description:
        'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1SpeechRecognitionAlternative = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1SpeechTranscriptionSchema = Schema.Struct({
  alternatives: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema).annotate({
      description:
        'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1SpeechTranscription = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema = Schema.Struct({
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1NormalizedVertexSchema).annotate({
      description: 'Normalized vertices of the bounding polygon.',
    }),
  ),
})
  .annotate({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1NormalizedBoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1TextFrameSchema = Schema.Struct({
  rotatedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema.annotate({
      description: 'Bounding polygon of the detected text for this frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of this frame.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_TextFrame' })

export type GoogleCloudVideointelligenceV1TextFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1TextSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1TextFrameSchema).annotate({
      description: 'Information related to the frames where OCR detected text appears.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1VideoSegmentSchema.annotate({
      description: 'Video segment where a text snippet was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for text detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_TextSegment' })

export type GoogleCloudVideointelligenceV1TextSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1TextAnnotationSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1TextSegmentSchema).annotate({
      description: 'All video segments where OCR detected text appears.',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The detected text.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema = Schema.Struct({
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }),
  ),
  explicitAnnotation: Schema.optionalKey(
    GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema.annotate({
      description: 'Explicit content annotation.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1FaceAnnotationSchema).annotate({
      description: 'Deprecated. Please use `face_detection_annotations` instead.',
    }),
  ),
  faceDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema).annotate({
      description: 'Face detection annotations.',
    }),
  ),
  frameLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema).annotate({
      description:
        'Label annotations on frame level. There is exactly one element for each unique label.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  logoRecognitionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema).annotate({
      description: 'Annotations for list of logos detected, tracked and recognized in video.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema).annotate({
      description: 'Annotations for list of objects detected and tracked in video.',
    }),
  ),
  personDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema).annotate({
      description: 'Person detection annotations.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1VideoSegmentSchema.annotate({
      description: 'Video segment on which the annotation is run.',
    }),
  ),
  segmentLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    }),
  ),
  segmentPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  shotAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1VideoSegmentSchema).annotate({
      description: 'Shot annotations. Each shot is represented as a video segment.',
    }),
  ),
  shotLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on shot level. There is exactly one element for each unique label.',
    }),
  ),
  shotPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  speechTranscriptions: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1SpeechTranscriptionSchema).annotate({
      description: 'Speech transcription.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1TextAnnotationSchema).annotate({
      description:
        'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    }),
  ),
})
  .annotate({ description: 'Annotation results for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1VideoAnnotationResults = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema = Schema.Struct({
  annotationResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema).annotate({
      description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1AnnotateVideoResponse = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoSegmentSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
    }),
  ),
})
  .annotate({ description: 'Video segment.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_VideoSegment' })

export type GoogleCloudVideointelligenceV1beta2VideoSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'LABEL_DETECTION',
      'SHOT_CHANGE_DETECTION',
      'EXPLICIT_CONTENT_DETECTION',
      'FACE_DETECTION',
      'SPEECH_TRANSCRIPTION',
      'TEXT_DETECTION',
      'OBJECT_TRACKING',
      'LOGO_RECOGNITION',
      'PERSON_DETECTION',
    ]).annotate({
      description:
        'Specifies which feature is being tracked if the request contains more than one feature.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.annotate({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request was received.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of the most recent update.' }),
  ),
})
  .annotate({ description: 'Annotation progress for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema = Schema.Struct({
  annotationProgress: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema).annotate({
      description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema = Schema.Struct({
  pornographyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood of the pornography content..' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for explicit content.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1beta2ExplicitContentFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema).annotate({
      description: 'All video frames where explicit content was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Bottom Y coordinate.' }),
  ),
  left: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Left X coordinate.' }),
  ),
  right: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Right X coordinate.' }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Top Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingBox = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceFrameSchema = Schema.Struct({
  normalizedBoundingBoxes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema).annotate({
      description:
        'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_FaceFrame' })

export type GoogleCloudVideointelligenceV1beta2FaceFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceSegmentSchema = Schema.Struct({
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.annotate({
      description: 'Video segment where a face was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for face detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_FaceSegment' })

export type GoogleCloudVideointelligenceV1beta2FaceSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2FaceFrameSchema).annotate({
      description: 'All video frames where a face was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2FaceSegmentSchema).annotate({
      description: 'All video segments where a face was detected.',
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Thumbnail of a representative face view (in JPEG format).',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1beta2FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detected attribute confidence. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
    }),
  ),
})
  .annotate({ description: 'A generic detected attribute represented by name in string format.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1beta2DetectedAttribute = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema = Schema.Struct({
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
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1beta2NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this landmark, for example, left_hand, right_shoulder.',
    }),
  ),
  point: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema.annotate({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }),
  ),
})
  .annotate({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1beta2DetectedLandmark = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema).annotate({
      description: 'Optional. The attributes of the object in the bounding box.',
    }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema).annotate({
      description: 'Optional. The detected landmarks.',
    }),
  ),
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema.annotate({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
    }),
  ),
})
  .annotate({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_TimestampedObject' })

export type GoogleCloudVideointelligenceV1beta2TimestampedObject = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1beta2TrackSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema).annotate({
      description: 'Optional. Attributes in the track level.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. The confidence score of the tracked object.' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.annotate({
      description: 'Video segment of a track.',
    }),
  ),
  timestampedObjects: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema).annotate({
      description: 'The object with timestamp and attributes per frame in the track.',
    }),
  ),
})
  .annotate({ description: 'A track of an object instance.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_Track' })

export type GoogleCloudVideointelligenceV1beta2Track = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2TrackSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema = Schema.Struct({
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The thumbnail of a person's face." }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2TrackSchema).annotate({
      description: 'The face tracks with attributes.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Face detection annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2EntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language code for `description` in BCP-47 format.' }),
  ),
})
  .annotate({ description: 'Detected entity from video analysis.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_Entity' })

export type GoogleCloudVideointelligenceV1beta2Entity = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2EntitySchema
>

export const GoogleCloudVideointelligenceV1beta2LabelFrameSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_LabelFrame' })

export type GoogleCloudVideointelligenceV1beta2LabelFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.annotate({
      description: 'Video segment where a label was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_LabelSegment' })

export type GoogleCloudVideointelligenceV1beta2LabelSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema = Schema.Struct({
  categoryEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2EntitySchema).annotate({
      description:
        'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2EntitySchema.annotate({ description: 'Detected entity.' }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LabelFrameSchema).annotate({
      description: 'All video frames where a label was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LabelSegmentSchema).annotate({
      description: 'All video segments where a label was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Label annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1beta2LabelAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema = Schema.Struct({
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2EntitySchema.annotate({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema).annotate({
      description:
        'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2TrackSchema).annotate({
      description:
        'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    }),
  ),
})
  .annotate({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema = Schema.Struct({
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema.annotate({
      description: 'The normalized bounding box location of this object track for the frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the frame in microseconds.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "Object category's labeling confidence of this track." }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2EntitySchema.annotate({
      description: 'Entity to specify the object category that this track is labeled as.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema).annotate({
      description:
        'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.annotate({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Annotations corresponding to one tracked object.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema = Schema.Struct({
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2TrackSchema).annotate({
      description: 'The detected tracks of a person.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Person detection annotation per video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2WordInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  speakerTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  word: Schema.optionalKey(
    Schema.String.annotate({ description: 'The word corresponding to this set of information.' }),
  ),
})
  .annotate({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_WordInfo' })

export type GoogleCloudVideointelligenceV1beta2WordInfo = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2WordInfoSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
      readOnly: true,
    }),
  ),
  transcript: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Transcript text representing the words that the user spoke.',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2WordInfoSchema).annotate({
      description:
        'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternative = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema = Schema.Struct({
  alternatives: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema).annotate({
      description:
        'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1beta2SpeechTranscription = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema = Schema.Struct({
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema).annotate({
      description: 'Normalized vertices of the bounding polygon.',
    }),
  ),
})
  .annotate({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1beta2TextFrameSchema = Schema.Struct({
  rotatedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema.annotate({
      description: 'Bounding polygon of the detected text for this frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of this frame.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_TextFrame' })

export type GoogleCloudVideointelligenceV1beta2TextFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2TextFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2TextSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2TextFrameSchema).annotate({
      description: 'Information related to the frames where OCR detected text appears.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.annotate({
      description: 'Video segment where a text snippet was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for text detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_TextSegment' })

export type GoogleCloudVideointelligenceV1beta2TextSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2TextAnnotationSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2TextSegmentSchema).annotate({
      description: 'All video segments where OCR detected text appears.',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The detected text.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_TextAnnotation' })

export type GoogleCloudVideointelligenceV1beta2TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema = Schema.Struct({
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }),
  ),
  explicitAnnotation: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema.annotate({
      description: 'Explicit content annotation.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema).annotate({
      description: 'Deprecated. Please use `face_detection_annotations` instead.',
    }),
  ),
  faceDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema).annotate({
      description: 'Face detection annotations.',
    }),
  ),
  frameLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema).annotate({
      description:
        'Label annotations on frame level. There is exactly one element for each unique label.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  logoRecognitionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema).annotate({
      description: 'Annotations for list of logos detected, tracked and recognized in video.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema).annotate({
      description: 'Annotations for list of objects detected and tracked in video.',
    }),
  ),
  personDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema).annotate({
      description: 'Person detection annotations.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.annotate({
      description: 'Video segment on which the annotation is run.',
    }),
  ),
  segmentLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    }),
  ),
  segmentPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  shotAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema).annotate({
      description: 'Shot annotations. Each shot is represented as a video segment.',
    }),
  ),
  shotLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on shot level. There is exactly one element for each unique label.',
    }),
  ),
  shotPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  speechTranscriptions: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema).annotate({
      description: 'Speech transcription.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2TextAnnotationSchema).annotate({
      description:
        'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    }),
  ),
})
  .annotate({ description: 'Annotation results for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationResults = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema = Schema.Struct({
  annotationResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema).annotate({
      description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoResponse = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
    }),
  ),
})
  .annotate({ description: 'Video segment.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p1beta1VideoSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'LABEL_DETECTION',
      'SHOT_CHANGE_DETECTION',
      'EXPLICIT_CONTENT_DETECTION',
      'FACE_DETECTION',
      'SPEECH_TRANSCRIPTION',
      'TEXT_DETECTION',
      'OBJECT_TRACKING',
      'LOGO_RECOGNITION',
      'PERSON_DETECTION',
    ]).annotate({
      description:
        'Specifies which feature is being tracked if the request contains more than one feature.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.annotate({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request was received.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of the most recent update.' }),
  ),
})
  .annotate({ description: 'Annotation progress for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema = Schema.Struct({
  annotationProgress: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema).annotate({
      description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema = Schema.Struct({
  pornographyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood of the pornography content..' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for explicit content.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema).annotate({
      description: 'All video frames where explicit content was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Bottom Y coordinate.' }),
  ),
  left: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Left X coordinate.' }),
  ),
  right: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Right X coordinate.' }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Top Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBox = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema = Schema.Struct({
  normalizedBoundingBoxes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema).annotate({
      description:
        'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p1beta1FaceFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema = Schema.Struct({
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a face was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for face detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p1beta1FaceSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema).annotate({
      description: 'All video frames where a face was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema).annotate({
      description: 'All video segments where a face was detected.',
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Thumbnail of a representative face view (in JPEG format).',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detected attribute confidence. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
    }),
  ),
})
  .annotate({ description: 'A generic detected attribute represented by name in string format.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p1beta1DetectedAttribute = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema = Schema.Struct({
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
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this landmark, for example, left_hand, right_shoulder.',
    }),
  ),
  point: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema.annotate({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }),
  ),
})
  .annotate({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p1beta1DetectedLandmark = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema).annotate({
      description: 'Optional. The attributes of the object in the bounding box.',
    }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema).annotate({
      description: 'Optional. The detected landmarks.',
    }),
  ),
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema.annotate({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
    }),
  ),
})
  .annotate({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p1beta1TimestampedObject = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TrackSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema).annotate({
      description: 'Optional. Attributes in the track level.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. The confidence score of the tracked object.' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.annotate({
      description: 'Video segment of a track.',
    }),
  ),
  timestampedObjects: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema).annotate({
      description: 'The object with timestamp and attributes per frame in the track.',
    }),
  ),
})
  .annotate({ description: 'A track of an object instance.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_Track' })

export type GoogleCloudVideointelligenceV1p1beta1Track = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema = Schema.Struct({
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The thumbnail of a person's face." }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema).annotate({
      description: 'The face tracks with attributes.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Face detection annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1EntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language code for `description` in BCP-47 format.' }),
  ),
})
  .annotate({ description: 'Detected entity from video analysis.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_Entity' })

export type GoogleCloudVideointelligenceV1p1beta1Entity = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p1beta1LabelFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a label was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p1beta1LabelSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema = Schema.Struct({
  categoryEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1EntitySchema).annotate({
      description:
        'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1EntitySchema.annotate({ description: 'Detected entity.' }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema).annotate({
      description: 'All video frames where a label was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema).annotate({
      description: 'All video segments where a label was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Label annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1LabelAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema = Schema.Struct({
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1EntitySchema.annotate({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema).annotate({
      description:
        'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema).annotate({
      description:
        'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    }),
  ),
})
  .annotate({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema = Schema.Struct({
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema.annotate({
      description: 'The normalized bounding box location of this object track for the frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the frame in microseconds.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "Object category's labeling confidence of this track." }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1EntitySchema.annotate({
      description: 'Entity to specify the object category that this track is labeled as.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema).annotate({
      description:
        'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.annotate({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Annotations corresponding to one tracked object.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema = Schema.Struct({
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema).annotate({
      description: 'The detected tracks of a person.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Person detection annotation per video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1WordInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  speakerTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  word: Schema.optionalKey(
    Schema.String.annotate({ description: 'The word corresponding to this set of information.' }),
  ),
})
  .annotate({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p1beta1WordInfo = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Transcript text representing the words that the user spoke.',
      }),
    ),
    words: Schema.optionalKey(
      Schema.Array(GoogleCloudVideointelligenceV1p1beta1WordInfoSchema).annotate({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  })
    .annotate({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
    .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternative = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema = Schema.Struct({
  alternatives: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema).annotate({
      description:
        'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p1beta1SpeechTranscription = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema = Schema.Struct({
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema).annotate({
      description: 'Normalized vertices of the bounding polygon.',
    }),
  ),
})
  .annotate({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextFrameSchema = Schema.Struct({
  rotatedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema.annotate({
      description: 'Bounding polygon of the detected text for this frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of this frame.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p1beta1TextFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1TextFrameSchema).annotate({
      description: 'Information related to the frames where OCR detected text appears.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a text snippet was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for text detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p1beta1TextSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema).annotate({
      description: 'All video segments where OCR detected text appears.',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The detected text.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema = Schema.Struct({
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }),
  ),
  explicitAnnotation: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema.annotate({
      description: 'Explicit content annotation.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema).annotate({
      description: 'Deprecated. Please use `face_detection_annotations` instead.',
    }),
  ),
  faceDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema).annotate({
      description: 'Face detection annotations.',
    }),
  ),
  frameLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema).annotate({
      description:
        'Label annotations on frame level. There is exactly one element for each unique label.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  logoRecognitionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema).annotate({
      description: 'Annotations for list of logos detected, tracked and recognized in video.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema).annotate({
      description: 'Annotations for list of objects detected and tracked in video.',
    }),
  ),
  personDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema).annotate({
      description: 'Person detection annotations.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.annotate({
      description: 'Video segment on which the annotation is run.',
    }),
  ),
  segmentLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    }),
  ),
  segmentPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  shotAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema).annotate({
      description: 'Shot annotations. Each shot is represented as a video segment.',
    }),
  ),
  shotLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on shot level. There is exactly one element for each unique label.',
    }),
  ),
  shotPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  speechTranscriptions: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema).annotate({
      description: 'Speech transcription.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema).annotate({
      description:
        'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    }),
  ),
})
  .annotate({ description: 'Annotation results for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResults = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema = Schema.Struct({
  annotationResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema).annotate({
      description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponse = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
    }),
  ),
})
  .annotate({ description: 'Video segment.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p2beta1VideoSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'LABEL_DETECTION',
      'SHOT_CHANGE_DETECTION',
      'EXPLICIT_CONTENT_DETECTION',
      'FACE_DETECTION',
      'SPEECH_TRANSCRIPTION',
      'TEXT_DETECTION',
      'OBJECT_TRACKING',
      'LOGO_RECOGNITION',
      'PERSON_DETECTION',
    ]).annotate({
      description:
        'Specifies which feature is being tracked if the request contains more than one feature.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.annotate({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request was received.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of the most recent update.' }),
  ),
})
  .annotate({ description: 'Annotation progress for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema = Schema.Struct({
  annotationProgress: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema).annotate({
      description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema = Schema.Struct({
  pornographyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood of the pornography content..' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for explicit content.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema).annotate({
      description: 'All video frames where explicit content was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Bottom Y coordinate.' }),
  ),
  left: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Left X coordinate.' }),
  ),
  right: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Right X coordinate.' }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Top Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBox = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema = Schema.Struct({
  normalizedBoundingBoxes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema).annotate({
      description:
        'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p2beta1FaceFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema = Schema.Struct({
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a face was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for face detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p2beta1FaceSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema).annotate({
      description: 'All video frames where a face was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema).annotate({
      description: 'All video segments where a face was detected.',
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Thumbnail of a representative face view (in JPEG format).',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detected attribute confidence. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
    }),
  ),
})
  .annotate({ description: 'A generic detected attribute represented by name in string format.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p2beta1DetectedAttribute = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema = Schema.Struct({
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
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this landmark, for example, left_hand, right_shoulder.',
    }),
  ),
  point: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema.annotate({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }),
  ),
})
  .annotate({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p2beta1DetectedLandmark = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema).annotate({
      description: 'Optional. The attributes of the object in the bounding box.',
    }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema).annotate({
      description: 'Optional. The detected landmarks.',
    }),
  ),
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema.annotate({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
    }),
  ),
})
  .annotate({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p2beta1TimestampedObject = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TrackSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema).annotate({
      description: 'Optional. Attributes in the track level.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. The confidence score of the tracked object.' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.annotate({
      description: 'Video segment of a track.',
    }),
  ),
  timestampedObjects: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema).annotate({
      description: 'The object with timestamp and attributes per frame in the track.',
    }),
  ),
})
  .annotate({ description: 'A track of an object instance.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_Track' })

export type GoogleCloudVideointelligenceV1p2beta1Track = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema = Schema.Struct({
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The thumbnail of a person's face." }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema).annotate({
      description: 'The face tracks with attributes.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Face detection annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1EntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language code for `description` in BCP-47 format.' }),
  ),
})
  .annotate({ description: 'Detected entity from video analysis.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_Entity' })

export type GoogleCloudVideointelligenceV1p2beta1Entity = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p2beta1LabelFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a label was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p2beta1LabelSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema = Schema.Struct({
  categoryEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1EntitySchema).annotate({
      description:
        'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1EntitySchema.annotate({ description: 'Detected entity.' }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema).annotate({
      description: 'All video frames where a label was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema).annotate({
      description: 'All video segments where a label was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Label annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1LabelAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema = Schema.Struct({
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1EntitySchema.annotate({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema).annotate({
      description:
        'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema).annotate({
      description:
        'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    }),
  ),
})
  .annotate({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema = Schema.Struct({
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema.annotate({
      description: 'The normalized bounding box location of this object track for the frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the frame in microseconds.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "Object category's labeling confidence of this track." }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1EntitySchema.annotate({
      description: 'Entity to specify the object category that this track is labeled as.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema).annotate({
      description:
        'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.annotate({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Annotations corresponding to one tracked object.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema = Schema.Struct({
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema).annotate({
      description: 'The detected tracks of a person.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Person detection annotation per video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1WordInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  speakerTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  word: Schema.optionalKey(
    Schema.String.annotate({ description: 'The word corresponding to this set of information.' }),
  ),
})
  .annotate({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p2beta1WordInfo = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Transcript text representing the words that the user spoke.',
      }),
    ),
    words: Schema.optionalKey(
      Schema.Array(GoogleCloudVideointelligenceV1p2beta1WordInfoSchema).annotate({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  })
    .annotate({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
    .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternative = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema = Schema.Struct({
  alternatives: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema).annotate({
      description:
        'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p2beta1SpeechTranscription = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema = Schema.Struct({
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema).annotate({
      description: 'Normalized vertices of the bounding polygon.',
    }),
  ),
})
  .annotate({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextFrameSchema = Schema.Struct({
  rotatedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema.annotate({
      description: 'Bounding polygon of the detected text for this frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of this frame.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p2beta1TextFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1TextFrameSchema).annotate({
      description: 'Information related to the frames where OCR detected text appears.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a text snippet was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for text detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p2beta1TextSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema).annotate({
      description: 'All video segments where OCR detected text appears.',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The detected text.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema = Schema.Struct({
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }),
  ),
  explicitAnnotation: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema.annotate({
      description: 'Explicit content annotation.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema).annotate({
      description: 'Deprecated. Please use `face_detection_annotations` instead.',
    }),
  ),
  faceDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema).annotate({
      description: 'Face detection annotations.',
    }),
  ),
  frameLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema).annotate({
      description:
        'Label annotations on frame level. There is exactly one element for each unique label.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  logoRecognitionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema).annotate({
      description: 'Annotations for list of logos detected, tracked and recognized in video.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema).annotate({
      description: 'Annotations for list of objects detected and tracked in video.',
    }),
  ),
  personDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema).annotate({
      description: 'Person detection annotations.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.annotate({
      description: 'Video segment on which the annotation is run.',
    }),
  ),
  segmentLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    }),
  ),
  segmentPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  shotAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema).annotate({
      description: 'Shot annotations. Each shot is represented as a video segment.',
    }),
  ),
  shotLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on shot level. There is exactly one element for each unique label.',
    }),
  ),
  shotPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  speechTranscriptions: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema).annotate({
      description: 'Speech transcription.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema).annotate({
      description:
        'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    }),
  ),
})
  .annotate({ description: 'Annotation results for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResults = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema = Schema.Struct({
  annotationResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema).annotate({
      description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponse = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema = Schema.Struct({
  endTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
    }),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
    }),
  ),
})
  .annotate({ description: 'Video segment.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p3beta1VideoSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.Literals([
      'FEATURE_UNSPECIFIED',
      'LABEL_DETECTION',
      'SHOT_CHANGE_DETECTION',
      'EXPLICIT_CONTENT_DETECTION',
      'FACE_DETECTION',
      'SPEECH_TRANSCRIPTION',
      'TEXT_DETECTION',
      'OBJECT_TRACKING',
      'LOGO_RECOGNITION',
      'CELEBRITY_RECOGNITION',
      'PERSON_DETECTION',
    ]).annotate({
      description:
        'Specifies which feature is being tracked if the request contains more than one feature.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.annotate({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the request was received.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of the most recent update.' }),
  ),
})
  .annotate({ description: 'Annotation progress for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema = Schema.Struct({
  annotationProgress: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema).annotate({
      description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgress = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema =
  Schema.Struct({
    model: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Model to use for explicit content detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  })
    .annotate({ description: 'Config for EXPLICIT_CONTENT_DETECTION.' })
    .annotate({
      identifier: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentDetectionConfig',
    })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfig =
  Schema.Schema.Type<
    typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema
  >

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema = Schema.Struct({
  includeAttributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to enable face attributes detection, such as glasses, dark_glasses, mouth_open etc. Ignored if 'include_bounding_boxes' is set to false.",
    }),
  ),
  includeBoundingBoxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether bounding boxes are included in the face annotation output.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Model to use for face detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
    }),
  ),
})
  .annotate({ description: 'Config for FACE_DETECTION.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfig = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema = Schema.Struct({
  frameConfidenceThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The confidence threshold we perform filtering on the labels from frame-level detection. If not set, it is set to 0.4 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.',
    }),
  ),
  labelDetectionMode: Schema.optionalKey(
    Schema.Literals([
      'LABEL_DETECTION_MODE_UNSPECIFIED',
      'SHOT_MODE',
      'FRAME_MODE',
      'SHOT_AND_FRAME_MODE',
    ]).annotate({
      description:
        'What labels should be detected with LABEL_DETECTION, in addition to video-level labels or segment-level labels. If unspecified, defaults to `SHOT_MODE`.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Model to use for label detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
    }),
  ),
  stationaryCamera: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the video has been shot from a stationary (i.e., non-moving) camera. When set to true, might improve detection accuracy for moving objects. Should be used with `SHOT_AND_FRAME_MODE` enabled.',
    }),
  ),
  videoConfidenceThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "The confidence threshold we perform filtering on the labels from video-level and shot-level detections. If not set, it's set to 0.3 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.",
    }),
  ),
})
  .annotate({ description: 'Config for LABEL_DETECTION.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_LabelDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfig = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Model to use for object tracking. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
    }),
  ),
})
  .annotate({ description: 'Config for OBJECT_TRACKING.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfig = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema = Schema.Struct({
  includeAttributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to enable person attributes detection, such as cloth color (black, blue, etc), type (coat, dress, etc), pattern (plain, floral, etc), hair, etc. Ignored if 'include_bounding_boxes' is set to false.",
    }),
  ),
  includeBoundingBoxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether bounding boxes are included in the person detection annotation output.',
    }),
  ),
  includePoseLandmarks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to enable pose landmarks detection. Ignored if 'include_bounding_boxes' is set to false.",
    }),
  ),
})
  .annotate({ description: 'Config for PERSON_DETECTION.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfig = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Model to use for shot change detection. Supported values: "builtin/stable" (the default if unset), "builtin/latest", and "builtin/legacy".',
    }),
  ),
})
  .annotate({ description: 'Config for SHOT_CHANGE_DETECTION.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_ShotChangeDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfig = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema = Schema.Struct({
  phrases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A list of strings containing words and phrases "hints" so that the speech recognition is more likely to recognize them. This can be used to improve the accuracy for specific words and phrases, for example, if specific commands are typically spoken by the user. This can also be used to add additional words to the vocabulary of the recognizer. See [usage limits](https://cloud.google.com/speech/limits#content).',
    }),
  ),
})
  .annotate({
    description:
      'Provides "hints" to the speech recognizer to favor specific words and phrases in the results.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_SpeechContext' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechContext = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema = Schema.Struct({
  audioTracks: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Optional. For file formats, such as MXF or MKV, supporting multiple audio tracks, specify up to two tracks. Default: track 0.',
    }),
  ),
  diarizationSpeakerCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. If set, specifies the estimated number of speakers in the conversation. If not set, defaults to '2'. Ignored unless enable_speaker_diarization is set to true.",
    }),
  ),
  enableAutomaticPunctuation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If 'true', adds punctuation to recognition result hypotheses. This feature is only available in select languages. Setting this for requests in other languages has no effect at all. The default 'false' value does not add punctuation to result hypotheses. NOTE: \"This is currently offered as an experimental service, complimentary to all users. In the future this may be exclusively available as a premium feature.\"",
    }),
  ),
  enableSpeakerDiarization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. If 'true', enables speaker detection for each recognized word in the top alternative of the recognition result using a speaker_tag provided in the WordInfo. Note: When this is true, we send all the words from the beginning of the audio for the top alternative in every consecutive response. This is done in order to improve our speaker tags as our models learn to identify the speakers in the conversation over time.",
    }),
  ),
  enableWordConfidence: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If `true`, the top result includes a list of words and the confidence for those words. If `false`, no word-level confidence information is returned. The default is `false`.',
    }),
  ),
  filterProfanity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If set to `true`, the server will attempt to filter out profanities, replacing all but the initial character in each filtered word with asterisks, e.g. "f***". If set to `false` or omitted, profanities won\'t be filtered out.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. *Required* The language of the supplied audio as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US". See [Language Support](https://cloud.google.com/speech/docs/languages) for a list of the currently supported language codes.',
    }),
  ),
  maxAlternatives: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Maximum number of recognition hypotheses to be returned. Specifically, the maximum number of `SpeechRecognitionAlternative` messages within each `SpeechTranscription`. The server may return fewer than `max_alternatives`. Valid values are `0`-`30`. A value of `0` or `1` will return a maximum of one. If omitted, will return a maximum of one.',
    }),
  ),
  speechContexts: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema).annotate({
      description: 'Optional. A means to provide context to assist the speech recognition.',
    }),
  ),
})
  .annotate({ description: 'Config for SPEECH_TRANSCRIPTION.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscriptionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfig = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema = Schema.Struct({
  languageHints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Language hint can be specified if the language to be detected is known a priori. It can increase the accuracy of the detection. Language hint must be language code in BCP-47 format. Automatic language detection is performed if no hint is provided.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Model to use for text detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
    }),
  ),
})
  .annotate({ description: 'Config for TEXT_DETECTION.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_TextDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1TextDetectionConfig = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoContextSchema = Schema.Struct({
  explicitContentDetectionConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema.annotate({
      description: 'Config for EXPLICIT_CONTENT_DETECTION.',
    }),
  ),
  faceDetectionConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema.annotate({
      description: 'Config for FACE_DETECTION.',
    }),
  ),
  labelDetectionConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema.annotate({
      description: 'Config for LABEL_DETECTION.',
    }),
  ),
  objectTrackingConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema.annotate({
      description: 'Config for OBJECT_TRACKING.',
    }),
  ),
  personDetectionConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema.annotate({
      description: 'Config for PERSON_DETECTION.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema).annotate({
      description:
        'Video segments to annotate. The segments may overlap and are not required to be contiguous or span the whole video. If unspecified, each video is treated as a single segment.',
    }),
  ),
  shotChangeDetectionConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema.annotate({
      description: 'Config for SHOT_CHANGE_DETECTION.',
    }),
  ),
  speechTranscriptionConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema.annotate({
      description: 'Config for SPEECH_TRANSCRIPTION.',
    }),
  ),
  textDetectionConfig: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema.annotate({
      description: 'Config for TEXT_DETECTION.',
    }),
  ),
})
  .annotate({ description: 'Video context and/or feature-specific parameters.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_VideoContext' })

export type GoogleCloudVideointelligenceV1p3beta1VideoContext = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema = Schema.Struct({
  features: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'FEATURE_UNSPECIFIED',
        'LABEL_DETECTION',
        'SHOT_CHANGE_DETECTION',
        'EXPLICIT_CONTENT_DETECTION',
        'FACE_DETECTION',
        'SPEECH_TRANSCRIPTION',
        'TEXT_DETECTION',
        'OBJECT_TRACKING',
        'LOGO_RECOGNITION',
        'CELEBRITY_RECOGNITION',
        'PERSON_DETECTION',
      ]),
    ).annotate({ description: 'Required. Requested video annotation features.' }),
  ),
  inputContent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
    }),
  ),
  outputUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
    }),
  ),
  videoContext: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoContextSchema.annotate({
      description: 'Additional video context and/or feature-specific parameters.',
    }),
  ),
})
  .annotate({ description: 'Video annotation request.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoRequest' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequest = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebritySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Textual description of additional information about the celebrity, if applicable.',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'The celebrity name.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the celebrity. Have the format `video-intelligence/kg-mid` indicates a celebrity from preloaded gallery. kg-mid is the id in Google knowledge graph, which is unique for the celebrity.',
    }),
  ),
})
  .annotate({ description: 'Celebrity definition.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_Celebrity' })

export type GoogleCloudVideointelligenceV1p3beta1Celebrity = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema = Schema.Struct({
  celebrity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1CelebritySchema.annotate({
      description: 'The recognized celebrity.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Recognition confidence. Range [0, 1].' }),
  ),
})
  .annotate({ description: 'The recognized celebrity with confidence score.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_RecognizedCelebrity' })

export type GoogleCloudVideointelligenceV1p3beta1RecognizedCelebrity = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Detected attribute confidence. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
    }),
  ),
})
  .annotate({ description: 'A generic detected attribute represented by name in string format.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p3beta1DetectedAttribute = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema = Schema.Struct({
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
})
  .annotate({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedVertex = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this landmark, for example, left_hand, right_shoulder.',
    }),
  ),
  point: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema.annotate({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }),
  ),
})
  .annotate({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p3beta1DetectedLandmark = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema = Schema.Struct({
  bottom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Bottom Y coordinate.' }),
  ),
  left: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Left X coordinate.' }),
  ),
  right: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Right X coordinate.' }),
  ),
  top: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Top Y coordinate.' }),
  ),
})
  .annotate({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBox = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema).annotate({
      description: 'Optional. The attributes of the object in the bounding box.',
    }),
  ),
  landmarks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema).annotate({
      description: 'Optional. The detected landmarks.',
    }),
  ),
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema.annotate({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
    }),
  ),
})
  .annotate({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p3beta1TimestampedObject = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TrackSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema).annotate({
      description: 'Optional. Attributes in the track level.',
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. The confidence score of the tracked object.' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.annotate({
      description: 'Video segment of a track.',
    }),
  ),
  timestampedObjects: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema).annotate({
      description: 'The object with timestamp and attributes per frame in the track.',
    }),
  ),
})
  .annotate({ description: 'A track of an object instance.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_Track' })

export type GoogleCloudVideointelligenceV1p3beta1Track = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema = Schema.Struct({
  celebrities: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema).annotate({
      description: 'Top N match of the celebrities for the face in this track.',
    }),
  ),
  faceTrack: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1TrackSchema.annotate({
      description: "A track of a person's face.",
    }),
  ),
})
  .annotate({
    description:
      'The annotation result of a celebrity face track. RecognizedCelebrity field could be empty if the face track does not have any matched celebrities.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityTrack' })

export type GoogleCloudVideointelligenceV1p3beta1CelebrityTrack = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema =
  Schema.Struct({
    celebrityTracks: Schema.optionalKey(
      Schema.Array(GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema).annotate({
        description:
          'The tracks detected from the input video, including recognized celebrities and other detected faces in the video.',
      }),
    ),
    version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
  })
    .annotate({ description: 'Celebrity recognition annotation per video.' })
    .annotate({
      identifier: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityRecognitionAnnotation',
    })

export type GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotation =
  Schema.Schema.Type<
    typeof GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema
  >

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema = Schema.Struct({
  pornographyLikelihood: Schema.optionalKey(
    Schema.Literals([
      'LIKELIHOOD_UNSPECIFIED',
      'VERY_UNLIKELY',
      'UNLIKELY',
      'POSSIBLE',
      'LIKELY',
      'VERY_LIKELY',
    ]).annotate({ description: 'Likelihood of the pornography content..' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for explicit content.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema).annotate({
      description: 'All video frames where explicit content was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema = Schema.Struct({
  normalizedBoundingBoxes: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema).annotate({
      description:
        'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p3beta1FaceFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema = Schema.Struct({
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a face was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for face detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p3beta1FaceSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema = Schema.Struct({
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema).annotate({
      description: 'All video frames where a face was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema).annotate({
      description: 'All video segments where a face was detected.',
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Thumbnail of a representative face view (in JPEG format).',
    }),
  ),
})
  .annotate({ description: 'Deprecated. No effect.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1FaceAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema = Schema.Struct({
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The thumbnail of a person's face." }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema).annotate({
      description: 'The face tracks with attributes.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Face detection annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1EntitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language code for `description` in BCP-47 format.' }),
  ),
})
  .annotate({ description: 'Detected entity from video analysis.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_Entity' })

export type GoogleCloudVideointelligenceV1p3beta1Entity = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
    }),
  ),
})
  .annotate({ description: 'Video frame level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p3beta1LabelFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a label was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for label detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p3beta1LabelSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema = Schema.Struct({
  categoryEntities: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1EntitySchema).annotate({
      description:
        'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1EntitySchema.annotate({ description: 'Detected entity.' }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema).annotate({
      description: 'All video frames where a label was detected.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema).annotate({
      description: 'All video segments where a label was detected.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Label annotation.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1LabelAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema = Schema.Struct({
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1EntitySchema.annotate({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema).annotate({
      description:
        'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema).annotate({
      description:
        'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    }),
  ),
})
  .annotate({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema = Schema.Struct({
  normalizedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema.annotate({
      description: 'The normalized bounding box location of this object track for the frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the frame in microseconds.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: "Object category's labeling confidence of this track." }),
  ),
  entity: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1EntitySchema.annotate({
      description: 'Entity to specify the object category that this track is labeled as.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema).annotate({
      description:
        'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.annotate({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Annotations corresponding to one tracked object.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema = Schema.Struct({
  tracks: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema).annotate({
      description: 'The detected tracks of a person.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({ description: 'Person detection annotation per video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1WordInfoSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  speakerTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
    }),
  ),
  word: Schema.optionalKey(
    Schema.String.annotate({ description: 'The word corresponding to this set of information.' }),
  ),
})
  .annotate({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p3beta1WordInfo = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema =
  Schema.Struct({
    confidence: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Transcript text representing the words that the user spoke.',
      }),
    ),
    words: Schema.optionalKey(
      Schema.Array(GoogleCloudVideointelligenceV1p3beta1WordInfoSchema).annotate({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  })
    .annotate({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
    .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternative = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema = Schema.Struct({
  alternatives: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema).annotate({
      description:
        'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscription = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema = Schema.Struct({
  vertices: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema).annotate({
      description: 'Normalized vertices of the bounding polygon.',
    }),
  ),
})
  .annotate({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPoly = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextFrameSchema = Schema.Struct({
  rotatedBoundingBox: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema.annotate({
      description: 'Bounding polygon of the detected text for this frame.',
    }),
  ),
  timeOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of this frame.' }),
  ),
})
  .annotate({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p3beta1TextFrame = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema = Schema.Struct({
  confidence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    }),
  ),
  frames: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1TextFrameSchema).annotate({
      description: 'Information related to the frames where OCR detected text appears.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.annotate({
      description: 'Video segment where a text snippet was detected.',
    }),
  ),
})
  .annotate({ description: 'Video segment level annotation results for text detection.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p3beta1TextSegment = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema).annotate({
      description: 'All video segments where OCR detected text appears.',
    }),
  ),
  text: Schema.optionalKey(Schema.String.annotate({ description: 'The detected text.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Feature version.' })),
})
  .annotate({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1TextAnnotation = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema = Schema.Struct({
  celebrityRecognitionAnnotations: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema.annotate({
      description: 'Celebrity recognition annotations.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }),
  ),
  explicitAnnotation: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema.annotate({
      description: 'Explicit content annotation.',
    }),
  ),
  faceAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema).annotate({
      description: 'Deprecated. Please use `face_detection_annotations` instead.',
    }),
  ),
  faceDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema).annotate({
      description: 'Face detection annotations.',
    }),
  ),
  frameLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema).annotate({
      description:
        'Label annotations on frame level. There is exactly one element for each unique label.',
    }),
  ),
  inputUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
    }),
  ),
  logoRecognitionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema).annotate({
      description: 'Annotations for list of logos detected, tracked and recognized in video.',
    }),
  ),
  objectAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema).annotate({
      description: 'Annotations for list of objects detected and tracked in video.',
    }),
  ),
  personDetectionAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema).annotate({
      description: 'Person detection annotations.',
    }),
  ),
  segment: Schema.optionalKey(
    GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.annotate({
      description: 'Video segment on which the annotation is run.',
    }),
  ),
  segmentLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    }),
  ),
  segmentPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  shotAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema).annotate({
      description: 'Shot annotations. Each shot is represented as a video segment.',
    }),
  ),
  shotLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema).annotate({
      description:
        'Topical label annotations on shot level. There is exactly one element for each unique label.',
    }),
  ),
  shotPresenceLabelAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema).annotate({
      description:
        'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    }),
  ),
  speechTranscriptions: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema).annotate({
      description: 'Speech transcription.',
    }),
  ),
  textAnnotations: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema).annotate({
      description:
        'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    }),
  ),
})
  .annotate({ description: 'Annotation results for a single video.' })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResults = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema = Schema.Struct({
  annotationResults: Schema.optionalKey(
    Schema.Array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema).annotate({
      description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
    }),
  ),
})
  .annotate({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .annotate({ identifier: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponse = Schema.Schema.Type<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema =
  Schema.Struct({
    explicitAnnotation: Schema.optionalKey(
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema.annotate({
        description: 'Explicit content annotation results.',
      }),
    ),
    frameTimestamp: Schema.optionalKey(
      Schema.String.annotate({ description: 'Timestamp of the processed frame in microseconds.' }),
    ),
    labelAnnotations: Schema.optionalKey(
      Schema.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema).annotate({
        description: 'Label annotation results.',
      }),
    ),
    objectAnnotations: Schema.optionalKey(
      Schema.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema).annotate({
        description: 'Object tracking results.',
      }),
    ),
    shotAnnotations: Schema.optionalKey(
      Schema.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema).annotate({
        description: 'Shot annotation results. Each shot is represented as a video segment.',
      }),
    ),
  })
    .annotate({
      description:
        'Streaming annotation results corresponding to a portion of the video that is currently being processed. Only ONE type of annotation will be specified in the response.',
    })
    .annotate({
      identifier: 'GoogleCloudVideointelligenceV1p3beta1_StreamingVideoAnnotationResults',
    })

export type GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResults =
  Schema.Schema.Type<
    typeof GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema
  >

export const GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema =
  Schema.Struct({
    annotationResults: Schema.optionalKey(
      GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema.annotate({
        description: 'Streaming annotation results.',
      }),
    ),
    annotationResultsUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Google Cloud Storage URI that stores annotation results of one streaming session in JSON format. It is the annotation_result_storage_directory from the request followed by '/cloud_project_number-session_id'.",
      }),
    ),
    error: Schema.optionalKey(
      GoogleRpcStatusSchema.annotate({
        description:
          'If set, returns a google.rpc.Status message that specifies the error for the operation.',
      }),
    ),
  })
    .annotate({
      description:
        '`StreamingAnnotateVideoResponse` is the only message returned to the client by `StreamingAnnotateVideo`. A series of zero or more `StreamingAnnotateVideoResponse` messages are streamed back to the client.',
    })
    .annotate({
      identifier: 'GoogleCloudVideointelligenceV1p3beta1_StreamingAnnotateVideoResponse',
    })

export type GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponse =
  Schema.Schema.Type<
    typeof GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema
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
})
  .annotate({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .annotate({ identifier: 'GoogleLongrunning_Operation' })

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
