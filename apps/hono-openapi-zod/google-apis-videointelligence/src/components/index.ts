import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoogleCloudVideointelligenceV1VideoSegmentSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video segment.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_VideoSegment' })

export type GoogleCloudVideointelligenceV1VideoSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema = z
  .object({
    feature: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies which feature is being tracked if the request contains more than one feature.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1VideoSegmentSchema.meta({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the request was received.' })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Time of the most recent update.' }).exactOptional(),
  })
  .meta({ description: 'Annotation progress for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1VideoAnnotationProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema = z
  .object({
    annotationProgress: z
      .array(GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema)
      .meta({
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1AnnotateVideoProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema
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
  .meta({ ref: 'GoogleRpc_Status' })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudVideointelligenceV1ExplicitContentFrameSchema = z
  .object({
    pornographyLikelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({ description: 'Likelihood of the pornography content..' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for explicit content.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1ExplicitContentFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1ExplicitContentFrameSchema)
      .meta({ description: 'All video frames where explicit content was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1ExplicitContentAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema = z
  .object({
    bottom: z.float32().meta({ description: 'Bottom Y coordinate.' }).exactOptional(),
    left: z.float32().meta({ description: 'Left X coordinate.' }).exactOptional(),
    right: z.float32().meta({ description: 'Right X coordinate.' }).exactOptional(),
    top: z.float32().meta({ description: 'Top Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1NormalizedBoundingBox = z.infer<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1FaceFrameSchema = z
  .object({
    normalizedBoundingBoxes: z
      .array(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema)
      .meta({
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_FaceFrame' })

export type GoogleCloudVideointelligenceV1FaceFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1FaceSegmentSchema = z
  .object({
    segment: GoogleCloudVideointelligenceV1VideoSegmentSchema.meta({
      description: 'Video segment where a face was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for face detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_FaceSegment' })

export type GoogleCloudVideointelligenceV1FaceSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1FaceAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1FaceFrameSchema)
      .meta({ description: 'All video frames where a face was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1FaceSegmentSchema)
      .meta({ description: 'All video segments where a face was detected.' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'Thumbnail of a representative face view (in JPEG format).' })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1FaceAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1DetectedAttributeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Detected attribute confidence. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic detected attribute represented by name in string format.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1DetectedAttribute = z.infer<
  typeof GoogleCloudVideointelligenceV1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1NormalizedVertex = z.infer<
  typeof GoogleCloudVideointelligenceV1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1DetectedLandmarkSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'The confidence score of the detected landmark. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this landmark, for example, left_hand, right_shoulder.' })
      .exactOptional(),
    point: GoogleCloudVideointelligenceV1NormalizedVertexSchema.meta({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1DetectedLandmark = z.infer<
  typeof GoogleCloudVideointelligenceV1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1TimestampedObjectSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1DetectedAttributeSchema)
      .meta({ description: 'Optional. The attributes of the object in the bounding box.' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVideointelligenceV1DetectedLandmarkSchema)
      .meta({ description: 'Optional. The detected landmarks.' })
      .exactOptional(),
    normalizedBoundingBox: GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema.meta({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1TimestampedObject = z.infer<
  typeof GoogleCloudVideointelligenceV1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1TrackSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1DetectedAttributeSchema)
      .meta({ description: 'Optional. Attributes in the track level.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Optional. The confidence score of the tracked object.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1VideoSegmentSchema.meta({
      description: 'Video segment of a track.',
    }).exactOptional(),
    timestampedObjects: z
      .array(GoogleCloudVideointelligenceV1TimestampedObjectSchema)
      .meta({ description: 'The object with timestamp and attributes per frame in the track.' })
      .exactOptional(),
  })
  .meta({ description: 'A track of an object instance.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_Track' })

export type GoogleCloudVideointelligenceV1Track = z.infer<
  typeof GoogleCloudVideointelligenceV1TrackSchema
>

export const GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema = z
  .object({
    thumbnail: z
      .string()
      .meta({ description: "The thumbnail of a person's face." })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1TrackSchema)
      .meta({ description: 'The face tracks with attributes.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Face detection annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1FaceDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1EntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language code for `description` in BCP-47 format.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected entity from video analysis.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_Entity' })

export type GoogleCloudVideointelligenceV1Entity = z.infer<
  typeof GoogleCloudVideointelligenceV1EntitySchema
>

export const GoogleCloudVideointelligenceV1LabelFrameSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_LabelFrame' })

export type GoogleCloudVideointelligenceV1LabelFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1LabelSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1VideoSegmentSchema.meta({
      description: 'Video segment where a label was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_LabelSegment' })

export type GoogleCloudVideointelligenceV1LabelSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1LabelAnnotationSchema = z
  .object({
    categoryEntities: z
      .array(GoogleCloudVideointelligenceV1EntitySchema)
      .meta({
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1EntitySchema.meta({
      description: 'Detected entity.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1LabelFrameSchema)
      .meta({ description: 'All video frames where a label was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1LabelSegmentSchema)
      .meta({ description: 'All video segments where a label was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Label annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1LabelAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema = z
  .object({
    entity: GoogleCloudVideointelligenceV1EntitySchema.meta({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }).exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1VideoSegmentSchema)
      .meta({
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1TrackSchema)
      .meta({
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1LogoRecognitionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema = z
  .object({
    normalizedBoundingBox: GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema.meta({
      description: 'The normalized bounding box location of this object track for the frame.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({ description: 'The timestamp of the frame in microseconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1ObjectTrackingFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: "Object category's labeling confidence of this track." })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1EntitySchema.meta({
      description: 'Entity to specify the object category that this track is labeled as.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema)
      .meta({
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1VideoSegmentSchema.meta({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }).exactOptional(),
    trackId: z
      .string()
      .meta({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Annotations corresponding to one tracked object.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1ObjectTrackingAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema = z
  .object({
    tracks: z
      .array(GoogleCloudVideointelligenceV1TrackSchema)
      .meta({ description: 'The detected tracks of a person.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Person detection annotation per video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1PersonDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1WordInfoSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    speakerTag: z
      .int32()
      .meta({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'The word corresponding to this set of information.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_WordInfo' })

export type GoogleCloudVideointelligenceV1WordInfo = z.infer<
  typeof GoogleCloudVideointelligenceV1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({ description: 'Transcript text representing the words that the user spoke.' })
      .exactOptional(),
    words: z
      .array(GoogleCloudVideointelligenceV1WordInfoSchema)
      .meta({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1SpeechRecognitionAlternative = z.infer<
  typeof GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1SpeechTranscriptionSchema = z
  .object({
    alternatives: z
      .array(GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema)
      .meta({
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1SpeechTranscription = z.infer<
  typeof GoogleCloudVideointelligenceV1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema = z
  .object({
    vertices: z
      .array(GoogleCloudVideointelligenceV1NormalizedVertexSchema)
      .meta({ description: 'Normalized vertices of the bounding polygon.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1NormalizedBoundingPoly = z.infer<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1TextFrameSchema = z
  .object({
    rotatedBoundingBox: GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema.meta({
      description: 'Bounding polygon of the detected text for this frame.',
    }).exactOptional(),
    timeOffset: z.string().meta({ description: 'Timestamp of this frame.' }).exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_TextFrame' })

export type GoogleCloudVideointelligenceV1TextFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1TextSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      })
      .exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1TextFrameSchema)
      .meta({ description: 'Information related to the frames where OCR detected text appears.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1VideoSegmentSchema.meta({
      description: 'Video segment where a text snippet was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for text detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_TextSegment' })

export type GoogleCloudVideointelligenceV1TextSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1TextAnnotationSchema = z
  .object({
    segments: z
      .array(GoogleCloudVideointelligenceV1TextSegmentSchema)
      .meta({ description: 'All video segments where OCR detected text appears.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The detected text.' }).exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1TextAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema = z
  .object({
    error: GoogleRpcStatusSchema.meta({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }).exactOptional(),
    explicitAnnotation: GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema.meta({
      description: 'Explicit content annotation.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVideointelligenceV1FaceAnnotationSchema)
      .meta({ description: 'Deprecated. Please use `face_detection_annotations` instead.' })
      .exactOptional(),
    faceDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema)
      .meta({ description: 'Face detection annotations.' })
      .exactOptional(),
    frameLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
      .meta({
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    logoRecognitionAnnotations: z
      .array(GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema)
      .meta({
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      })
      .exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema)
      .meta({ description: 'Annotations for list of objects detected and tracked in video.' })
      .exactOptional(),
    personDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema)
      .meta({ description: 'Person detection annotations.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1VideoSegmentSchema.meta({
      description: 'Video segment on which the annotation is run.',
    }).exactOptional(),
    segmentLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    segmentPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    shotAnnotations: z
      .array(GoogleCloudVideointelligenceV1VideoSegmentSchema)
      .meta({ description: 'Shot annotations. Each shot is represented as a video segment.' })
      .exactOptional(),
    shotLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    shotPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    speechTranscriptions: z
      .array(GoogleCloudVideointelligenceV1SpeechTranscriptionSchema)
      .meta({ description: 'Speech transcription.' })
      .exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVideointelligenceV1TextAnnotationSchema)
      .meta({
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation results for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1VideoAnnotationResults = z.infer<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema = z
  .object({
    annotationResults: z
      .array(GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema)
      .meta({
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1AnnotateVideoResponse = z.infer<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoSegmentSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video segment.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoSegment' })

export type GoogleCloudVideointelligenceV1beta2VideoSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema = z
  .object({
    feature: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies which feature is being tracked if the request contains more than one feature.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.meta({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the request was received.' })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Time of the most recent update.' }).exactOptional(),
  })
  .meta({ description: 'Annotation progress for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema = z
  .object({
    annotationProgress: z
      .array(GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema)
      .meta({
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema = z
  .object({
    pornographyLikelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({ description: 'Likelihood of the pornography content..' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for explicit content.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1beta2ExplicitContentFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema)
      .meta({ description: 'All video frames where explicit content was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema = z
  .object({
    bottom: z.float32().meta({ description: 'Bottom Y coordinate.' }).exactOptional(),
    left: z.float32().meta({ description: 'Left X coordinate.' }).exactOptional(),
    right: z.float32().meta({ description: 'Right X coordinate.' }).exactOptional(),
    top: z.float32().meta({ description: 'Top Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingBox = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceFrameSchema = z
  .object({
    normalizedBoundingBoxes: z
      .array(GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema)
      .meta({
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceFrame' })

export type GoogleCloudVideointelligenceV1beta2FaceFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceSegmentSchema = z
  .object({
    segment: GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.meta({
      description: 'Video segment where a face was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for face detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceSegment' })

export type GoogleCloudVideointelligenceV1beta2FaceSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1beta2FaceFrameSchema)
      .meta({ description: 'All video frames where a face was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1beta2FaceSegmentSchema)
      .meta({ description: 'All video segments where a face was detected.' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'Thumbnail of a representative face view (in JPEG format).' })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1beta2FaceAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Detected attribute confidence. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic detected attribute represented by name in string format.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1beta2DetectedAttribute = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1beta2NormalizedVertex = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'The confidence score of the detected landmark. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this landmark, for example, left_hand, right_shoulder.' })
      .exactOptional(),
    point: GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema.meta({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1beta2DetectedLandmark = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema)
      .meta({ description: 'Optional. The attributes of the object in the bounding box.' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema)
      .meta({ description: 'Optional. The detected landmarks.' })
      .exactOptional(),
    normalizedBoundingBox: GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema.meta({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_TimestampedObject' })

export type GoogleCloudVideointelligenceV1beta2TimestampedObject = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1beta2TrackSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema)
      .meta({ description: 'Optional. Attributes in the track level.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Optional. The confidence score of the tracked object.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.meta({
      description: 'Video segment of a track.',
    }).exactOptional(),
    timestampedObjects: z
      .array(GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema)
      .meta({ description: 'The object with timestamp and attributes per frame in the track.' })
      .exactOptional(),
  })
  .meta({ description: 'A track of an object instance.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_Track' })

export type GoogleCloudVideointelligenceV1beta2Track = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2TrackSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema = z
  .object({
    thumbnail: z
      .string()
      .meta({ description: "The thumbnail of a person's face." })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1beta2TrackSchema)
      .meta({ description: 'The face tracks with attributes.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Face detection annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2EntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language code for `description` in BCP-47 format.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected entity from video analysis.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_Entity' })

export type GoogleCloudVideointelligenceV1beta2Entity = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2EntitySchema
>

export const GoogleCloudVideointelligenceV1beta2LabelFrameSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelFrame' })

export type GoogleCloudVideointelligenceV1beta2LabelFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.meta({
      description: 'Video segment where a label was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelSegment' })

export type GoogleCloudVideointelligenceV1beta2LabelSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema = z
  .object({
    categoryEntities: z
      .array(GoogleCloudVideointelligenceV1beta2EntitySchema)
      .meta({
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1beta2EntitySchema.meta({
      description: 'Detected entity.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1beta2LabelFrameSchema)
      .meta({ description: 'All video frames where a label was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1beta2LabelSegmentSchema)
      .meta({ description: 'All video segments where a label was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Label annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1beta2LabelAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema = z
  .object({
    entity: GoogleCloudVideointelligenceV1beta2EntitySchema.meta({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }).exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema)
      .meta({
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1beta2TrackSchema)
      .meta({
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema = z
  .object({
    normalizedBoundingBox: GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema.meta({
      description: 'The normalized bounding box location of this object track for the frame.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({ description: 'The timestamp of the frame in microseconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: "Object category's labeling confidence of this track." })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1beta2EntitySchema.meta({
      description: 'Entity to specify the object category that this track is labeled as.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema)
      .meta({
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.meta({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }).exactOptional(),
    trackId: z
      .string()
      .meta({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Annotations corresponding to one tracked object.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema = z
  .object({
    tracks: z
      .array(GoogleCloudVideointelligenceV1beta2TrackSchema)
      .meta({ description: 'The detected tracks of a person.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Person detection annotation per video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2WordInfoSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    speakerTag: z
      .int32()
      .meta({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'The word corresponding to this set of information.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_WordInfo' })

export type GoogleCloudVideointelligenceV1beta2WordInfo = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2WordInfoSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({ description: 'Transcript text representing the words that the user spoke.' })
      .exactOptional(),
    words: z
      .array(GoogleCloudVideointelligenceV1beta2WordInfoSchema)
      .meta({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternative = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema = z
  .object({
    alternatives: z
      .array(GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema)
      .meta({
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1beta2SpeechTranscription = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema = z
  .object({
    vertices: z
      .array(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema)
      .meta({ description: 'Normalized vertices of the bounding polygon.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingPoly = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1beta2TextFrameSchema = z
  .object({
    rotatedBoundingBox: GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema.meta({
      description: 'Bounding polygon of the detected text for this frame.',
    }).exactOptional(),
    timeOffset: z.string().meta({ description: 'Timestamp of this frame.' }).exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_TextFrame' })

export type GoogleCloudVideointelligenceV1beta2TextFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2TextFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2TextSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      })
      .exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1beta2TextFrameSchema)
      .meta({ description: 'Information related to the frames where OCR detected text appears.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.meta({
      description: 'Video segment where a text snippet was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for text detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_TextSegment' })

export type GoogleCloudVideointelligenceV1beta2TextSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2TextAnnotationSchema = z
  .object({
    segments: z
      .array(GoogleCloudVideointelligenceV1beta2TextSegmentSchema)
      .meta({ description: 'All video segments where OCR detected text appears.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The detected text.' }).exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_TextAnnotation' })

export type GoogleCloudVideointelligenceV1beta2TextAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema = z
  .object({
    error: GoogleRpcStatusSchema.meta({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }).exactOptional(),
    explicitAnnotation: GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema.meta({
      description: 'Explicit content annotation.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema)
      .meta({ description: 'Deprecated. Please use `face_detection_annotations` instead.' })
      .exactOptional(),
    faceDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema)
      .meta({ description: 'Face detection annotations.' })
      .exactOptional(),
    frameLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
      .meta({
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    logoRecognitionAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema)
      .meta({
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      })
      .exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema)
      .meta({ description: 'Annotations for list of objects detected and tracked in video.' })
      .exactOptional(),
    personDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema)
      .meta({ description: 'Person detection annotations.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.meta({
      description: 'Video segment on which the annotation is run.',
    }).exactOptional(),
    segmentLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    segmentPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    shotAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema)
      .meta({ description: 'Shot annotations. Each shot is represented as a video segment.' })
      .exactOptional(),
    shotLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    shotPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    speechTranscriptions: z
      .array(GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema)
      .meta({ description: 'Speech transcription.' })
      .exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVideointelligenceV1beta2TextAnnotationSchema)
      .meta({
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation results for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationResults = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema = z
  .object({
    annotationResults: z
      .array(GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema)
      .meta({
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoResponse = z.infer<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video segment.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p1beta1VideoSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema = z
  .object({
    feature: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies which feature is being tracked if the request contains more than one feature.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.meta({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the request was received.' })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Time of the most recent update.' }).exactOptional(),
  })
  .meta({ description: 'Annotation progress for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema = z
  .object({
    annotationProgress: z
      .array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema)
      .meta({
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema = z
  .object({
    pornographyLikelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({ description: 'Likelihood of the pornography content..' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for explicit content.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema)
      .meta({ description: 'All video frames where explicit content was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema = z
  .object({
    bottom: z.float32().meta({ description: 'Bottom Y coordinate.' }).exactOptional(),
    left: z.float32().meta({ description: 'Left X coordinate.' }).exactOptional(),
    right: z.float32().meta({ description: 'Right X coordinate.' }).exactOptional(),
    top: z.float32().meta({ description: 'Top Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBox = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema = z
  .object({
    normalizedBoundingBoxes: z
      .array(GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema)
      .meta({
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p1beta1FaceFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema = z
  .object({
    segment: GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.meta({
      description: 'Video segment where a face was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for face detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p1beta1FaceSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema)
      .meta({ description: 'All video frames where a face was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema)
      .meta({ description: 'All video segments where a face was detected.' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'Thumbnail of a representative face view (in JPEG format).' })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1FaceAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Detected attribute confidence. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic detected attribute represented by name in string format.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p1beta1DetectedAttribute = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedVertex = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'The confidence score of the detected landmark. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this landmark, for example, left_hand, right_shoulder.' })
      .exactOptional(),
    point: GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema.meta({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p1beta1DetectedLandmark = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema)
      .meta({ description: 'Optional. The attributes of the object in the bounding box.' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema)
      .meta({ description: 'Optional. The detected landmarks.' })
      .exactOptional(),
    normalizedBoundingBox: GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema.meta({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p1beta1TimestampedObject = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TrackSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema)
      .meta({ description: 'Optional. Attributes in the track level.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Optional. The confidence score of the tracked object.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.meta({
      description: 'Video segment of a track.',
    }).exactOptional(),
    timestampedObjects: z
      .array(GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema)
      .meta({ description: 'The object with timestamp and attributes per frame in the track.' })
      .exactOptional(),
  })
  .meta({ description: 'A track of an object instance.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_Track' })

export type GoogleCloudVideointelligenceV1p1beta1Track = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema = z
  .object({
    thumbnail: z
      .string()
      .meta({ description: "The thumbnail of a person's face." })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1p1beta1TrackSchema)
      .meta({ description: 'The face tracks with attributes.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Face detection annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1EntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language code for `description` in BCP-47 format.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected entity from video analysis.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_Entity' })

export type GoogleCloudVideointelligenceV1p1beta1Entity = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p1beta1LabelFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.meta({
      description: 'Video segment where a label was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p1beta1LabelSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema = z
  .object({
    categoryEntities: z
      .array(GoogleCloudVideointelligenceV1p1beta1EntitySchema)
      .meta({
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1p1beta1EntitySchema.meta({
      description: 'Detected entity.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema)
      .meta({ description: 'All video frames where a label was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema)
      .meta({ description: 'All video segments where a label was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Label annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1LabelAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema = z
  .object({
    entity: GoogleCloudVideointelligenceV1p1beta1EntitySchema.meta({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }).exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema)
      .meta({
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1p1beta1TrackSchema)
      .meta({
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema = z
  .object({
    normalizedBoundingBox: GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema.meta({
      description: 'The normalized bounding box location of this object track for the frame.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({ description: 'The timestamp of the frame in microseconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: "Object category's labeling confidence of this track." })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1p1beta1EntitySchema.meta({
      description: 'Entity to specify the object category that this track is labeled as.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema)
      .meta({
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.meta({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }).exactOptional(),
    trackId: z
      .string()
      .meta({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Annotations corresponding to one tracked object.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema = z
  .object({
    tracks: z
      .array(GoogleCloudVideointelligenceV1p1beta1TrackSchema)
      .meta({ description: 'The detected tracks of a person.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Person detection annotation per video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1WordInfoSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    speakerTag: z
      .int32()
      .meta({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'The word corresponding to this set of information.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p1beta1WordInfo = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({ description: 'Transcript text representing the words that the user spoke.' })
      .exactOptional(),
    words: z
      .array(GoogleCloudVideointelligenceV1p1beta1WordInfoSchema)
      .meta({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternative = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema = z
  .object({
    alternatives: z
      .array(GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema)
      .meta({
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p1beta1SpeechTranscription = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema = z
  .object({
    vertices: z
      .array(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema)
      .meta({ description: 'Normalized vertices of the bounding polygon.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPoly = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextFrameSchema = z
  .object({
    rotatedBoundingBox: GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema.meta({
      description: 'Bounding polygon of the detected text for this frame.',
    }).exactOptional(),
    timeOffset: z.string().meta({ description: 'Timestamp of this frame.' }).exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p1beta1TextFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      })
      .exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p1beta1TextFrameSchema)
      .meta({ description: 'Information related to the frames where OCR detected text appears.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.meta({
      description: 'Video segment where a text snippet was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for text detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p1beta1TextSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema = z
  .object({
    segments: z
      .array(GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema)
      .meta({ description: 'All video segments where OCR detected text appears.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The detected text.' }).exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1TextAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema = z
  .object({
    error: GoogleRpcStatusSchema.meta({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }).exactOptional(),
    explicitAnnotation: GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema.meta({
      description: 'Explicit content annotation.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema)
      .meta({ description: 'Deprecated. Please use `face_detection_annotations` instead.' })
      .exactOptional(),
    faceDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema)
      .meta({ description: 'Face detection annotations.' })
      .exactOptional(),
    frameLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
      .meta({
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    logoRecognitionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema)
      .meta({
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      })
      .exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema)
      .meta({ description: 'Annotations for list of objects detected and tracked in video.' })
      .exactOptional(),
    personDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema)
      .meta({ description: 'Person detection annotations.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.meta({
      description: 'Video segment on which the annotation is run.',
    }).exactOptional(),
    segmentLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    segmentPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    shotAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema)
      .meta({ description: 'Shot annotations. Each shot is represented as a video segment.' })
      .exactOptional(),
    shotLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    shotPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    speechTranscriptions: z
      .array(GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema)
      .meta({ description: 'Speech transcription.' })
      .exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema)
      .meta({
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation results for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResults = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema = z
  .object({
    annotationResults: z
      .array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema)
      .meta({
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponse = z.infer<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video segment.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p2beta1VideoSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema = z
  .object({
    feature: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies which feature is being tracked if the request contains more than one feature.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.meta({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the request was received.' })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Time of the most recent update.' }).exactOptional(),
  })
  .meta({ description: 'Annotation progress for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema = z
  .object({
    annotationProgress: z
      .array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema)
      .meta({
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema = z
  .object({
    pornographyLikelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({ description: 'Likelihood of the pornography content..' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for explicit content.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema)
      .meta({ description: 'All video frames where explicit content was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema = z
  .object({
    bottom: z.float32().meta({ description: 'Bottom Y coordinate.' }).exactOptional(),
    left: z.float32().meta({ description: 'Left X coordinate.' }).exactOptional(),
    right: z.float32().meta({ description: 'Right X coordinate.' }).exactOptional(),
    top: z.float32().meta({ description: 'Top Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBox = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema = z
  .object({
    normalizedBoundingBoxes: z
      .array(GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema)
      .meta({
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p2beta1FaceFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema = z
  .object({
    segment: GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.meta({
      description: 'Video segment where a face was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for face detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p2beta1FaceSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema)
      .meta({ description: 'All video frames where a face was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema)
      .meta({ description: 'All video segments where a face was detected.' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'Thumbnail of a representative face view (in JPEG format).' })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1FaceAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Detected attribute confidence. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic detected attribute represented by name in string format.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p2beta1DetectedAttribute = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedVertex = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'The confidence score of the detected landmark. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this landmark, for example, left_hand, right_shoulder.' })
      .exactOptional(),
    point: GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema.meta({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p2beta1DetectedLandmark = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema)
      .meta({ description: 'Optional. The attributes of the object in the bounding box.' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema)
      .meta({ description: 'Optional. The detected landmarks.' })
      .exactOptional(),
    normalizedBoundingBox: GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema.meta({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p2beta1TimestampedObject = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TrackSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema)
      .meta({ description: 'Optional. Attributes in the track level.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Optional. The confidence score of the tracked object.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.meta({
      description: 'Video segment of a track.',
    }).exactOptional(),
    timestampedObjects: z
      .array(GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema)
      .meta({ description: 'The object with timestamp and attributes per frame in the track.' })
      .exactOptional(),
  })
  .meta({ description: 'A track of an object instance.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_Track' })

export type GoogleCloudVideointelligenceV1p2beta1Track = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema = z
  .object({
    thumbnail: z
      .string()
      .meta({ description: "The thumbnail of a person's face." })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1p2beta1TrackSchema)
      .meta({ description: 'The face tracks with attributes.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Face detection annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1EntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language code for `description` in BCP-47 format.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected entity from video analysis.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_Entity' })

export type GoogleCloudVideointelligenceV1p2beta1Entity = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p2beta1LabelFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.meta({
      description: 'Video segment where a label was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p2beta1LabelSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema = z
  .object({
    categoryEntities: z
      .array(GoogleCloudVideointelligenceV1p2beta1EntitySchema)
      .meta({
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1p2beta1EntitySchema.meta({
      description: 'Detected entity.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema)
      .meta({ description: 'All video frames where a label was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema)
      .meta({ description: 'All video segments where a label was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Label annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1LabelAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema = z
  .object({
    entity: GoogleCloudVideointelligenceV1p2beta1EntitySchema.meta({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }).exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema)
      .meta({
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1p2beta1TrackSchema)
      .meta({
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema = z
  .object({
    normalizedBoundingBox: GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema.meta({
      description: 'The normalized bounding box location of this object track for the frame.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({ description: 'The timestamp of the frame in microseconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: "Object category's labeling confidence of this track." })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1p2beta1EntitySchema.meta({
      description: 'Entity to specify the object category that this track is labeled as.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema)
      .meta({
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.meta({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }).exactOptional(),
    trackId: z
      .string()
      .meta({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Annotations corresponding to one tracked object.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema = z
  .object({
    tracks: z
      .array(GoogleCloudVideointelligenceV1p2beta1TrackSchema)
      .meta({ description: 'The detected tracks of a person.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Person detection annotation per video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1WordInfoSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    speakerTag: z
      .int32()
      .meta({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'The word corresponding to this set of information.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p2beta1WordInfo = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({ description: 'Transcript text representing the words that the user spoke.' })
      .exactOptional(),
    words: z
      .array(GoogleCloudVideointelligenceV1p2beta1WordInfoSchema)
      .meta({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternative = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema = z
  .object({
    alternatives: z
      .array(GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema)
      .meta({
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p2beta1SpeechTranscription = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema = z
  .object({
    vertices: z
      .array(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema)
      .meta({ description: 'Normalized vertices of the bounding polygon.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPoly = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextFrameSchema = z
  .object({
    rotatedBoundingBox: GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema.meta({
      description: 'Bounding polygon of the detected text for this frame.',
    }).exactOptional(),
    timeOffset: z.string().meta({ description: 'Timestamp of this frame.' }).exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p2beta1TextFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      })
      .exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p2beta1TextFrameSchema)
      .meta({ description: 'Information related to the frames where OCR detected text appears.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.meta({
      description: 'Video segment where a text snippet was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for text detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p2beta1TextSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema = z
  .object({
    segments: z
      .array(GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema)
      .meta({ description: 'All video segments where OCR detected text appears.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The detected text.' }).exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1TextAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema = z
  .object({
    error: GoogleRpcStatusSchema.meta({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }).exactOptional(),
    explicitAnnotation: GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema.meta({
      description: 'Explicit content annotation.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema)
      .meta({ description: 'Deprecated. Please use `face_detection_annotations` instead.' })
      .exactOptional(),
    faceDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema)
      .meta({ description: 'Face detection annotations.' })
      .exactOptional(),
    frameLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
      .meta({
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    logoRecognitionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema)
      .meta({
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      })
      .exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema)
      .meta({ description: 'Annotations for list of objects detected and tracked in video.' })
      .exactOptional(),
    personDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema)
      .meta({ description: 'Person detection annotations.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.meta({
      description: 'Video segment on which the annotation is run.',
    }).exactOptional(),
    segmentLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    segmentPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    shotAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema)
      .meta({ description: 'Shot annotations. Each shot is represented as a video segment.' })
      .exactOptional(),
    shotLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    shotPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    speechTranscriptions: z
      .array(GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema)
      .meta({ description: 'Speech transcription.' })
      .exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema)
      .meta({
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation results for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResults = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema = z
  .object({
    annotationResults: z
      .array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema)
      .meta({
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponse = z.infer<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema = z
  .object({
    endTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      })
      .exactOptional(),
    startTimeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video segment.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p3beta1VideoSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema = z
  .object({
    feature: z
      .enum([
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
      ])
      .meta({
        description:
          'Specifies which feature is being tracked if the request contains more than one feature.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.meta({
      description:
        'Specifies which segment is being tracked if the request contains more than one segment.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time when the request was received.' })
      .exactOptional(),
    updateTime: z.string().meta({ description: 'Time of the most recent update.' }).exactOptional(),
  })
  .meta({ description: 'Annotation progress for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema = z
  .object({
    annotationProgress: z
      .array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema)
      .meta({
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgress = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'Model to use for explicit content detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for EXPLICIT_CONTENT_DETECTION.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema = z
  .object({
    includeAttributes: z
      .boolean()
      .meta({
        description:
          "Whether to enable face attributes detection, such as glasses, dark_glasses, mouth_open etc. Ignored if 'include_bounding_boxes' is set to false.",
      })
      .exactOptional(),
    includeBoundingBoxes: z
      .boolean()
      .meta({ description: 'Whether bounding boxes are included in the face annotation output.' })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Model to use for face detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for FACE_DETECTION.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema = z
  .object({
    frameConfidenceThreshold: z
      .float32()
      .meta({
        description:
          'The confidence threshold we perform filtering on the labels from frame-level detection. If not set, it is set to 0.4 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.',
      })
      .exactOptional(),
    labelDetectionMode: z
      .enum(['LABEL_DETECTION_MODE_UNSPECIFIED', 'SHOT_MODE', 'FRAME_MODE', 'SHOT_AND_FRAME_MODE'])
      .meta({
        description:
          'What labels should be detected with LABEL_DETECTION, in addition to video-level labels or segment-level labels. If unspecified, defaults to `SHOT_MODE`.',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Model to use for label detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      })
      .exactOptional(),
    stationaryCamera: z
      .boolean()
      .meta({
        description:
          'Whether the video has been shot from a stationary (i.e., non-moving) camera. When set to true, might improve detection accuracy for moving objects. Should be used with `SHOT_AND_FRAME_MODE` enabled.',
      })
      .exactOptional(),
    videoConfidenceThreshold: z
      .float32()
      .meta({
        description:
          "The confidence threshold we perform filtering on the labels from video-level and shot-level detections. If not set, it's set to 0.3 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for LABEL_DETECTION.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'Model to use for object tracking. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for OBJECT_TRACKING.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema = z
  .object({
    includeAttributes: z
      .boolean()
      .meta({
        description:
          "Whether to enable person attributes detection, such as cloth color (black, blue, etc), type (coat, dress, etc), pattern (plain, floral, etc), hair, etc. Ignored if 'include_bounding_boxes' is set to false.",
      })
      .exactOptional(),
    includeBoundingBoxes: z
      .boolean()
      .meta({
        description:
          'Whether bounding boxes are included in the person detection annotation output.',
      })
      .exactOptional(),
    includePoseLandmarks: z
      .boolean()
      .meta({
        description:
          "Whether to enable pose landmarks detection. Ignored if 'include_bounding_boxes' is set to false.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for PERSON_DETECTION.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema = z
  .object({
    model: z
      .string()
      .meta({
        description:
          'Model to use for shot change detection. Supported values: "builtin/stable" (the default if unset), "builtin/latest", and "builtin/legacy".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for SHOT_CHANGE_DETECTION.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ShotChangeDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema = z
  .object({
    phrases: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of strings containing words and phrases "hints" so that the speech recognition is more likely to recognize them. This can be used to improve the accuracy for specific words and phrases, for example, if specific commands are typically spoken by the user. This can also be used to add additional words to the vocabulary of the recognizer. See [usage limits](https://cloud.google.com/speech/limits#content).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides "hints" to the speech recognizer to favor specific words and phrases in the results.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechContext' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechContext = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema = z
  .object({
    audioTracks: z
      .array(z.int32())
      .meta({
        description:
          'Optional. For file formats, such as MXF or MKV, supporting multiple audio tracks, specify up to two tracks. Default: track 0.',
      })
      .exactOptional(),
    diarizationSpeakerCount: z
      .int32()
      .meta({
        description:
          "Optional. If set, specifies the estimated number of speakers in the conversation. If not set, defaults to '2'. Ignored unless enable_speaker_diarization is set to true.",
      })
      .exactOptional(),
    enableAutomaticPunctuation: z
      .boolean()
      .meta({
        description:
          "Optional. If 'true', adds punctuation to recognition result hypotheses. This feature is only available in select languages. Setting this for requests in other languages has no effect at all. The default 'false' value does not add punctuation to result hypotheses. NOTE: \"This is currently offered as an experimental service, complimentary to all users. In the future this may be exclusively available as a premium feature.\"",
      })
      .exactOptional(),
    enableSpeakerDiarization: z
      .boolean()
      .meta({
        description:
          "Optional. If 'true', enables speaker detection for each recognized word in the top alternative of the recognition result using a speaker_tag provided in the WordInfo. Note: When this is true, we send all the words from the beginning of the audio for the top alternative in every consecutive response. This is done in order to improve our speaker tags as our models learn to identify the speakers in the conversation over time.",
      })
      .exactOptional(),
    enableWordConfidence: z
      .boolean()
      .meta({
        description:
          'Optional. If `true`, the top result includes a list of words and the confidence for those words. If `false`, no word-level confidence information is returned. The default is `false`.',
      })
      .exactOptional(),
    filterProfanity: z
      .boolean()
      .meta({
        description:
          'Optional. If set to `true`, the server will attempt to filter out profanities, replacing all but the initial character in each filtered word with asterisks, e.g. "f***". If set to `false` or omitted, profanities won\'t be filtered out.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Required. *Required* The language of the supplied audio as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US". See [Language Support](https://cloud.google.com/speech/docs/languages) for a list of the currently supported language codes.',
      })
      .exactOptional(),
    maxAlternatives: z
      .int32()
      .meta({
        description:
          'Optional. Maximum number of recognition hypotheses to be returned. Specifically, the maximum number of `SpeechRecognitionAlternative` messages within each `SpeechTranscription`. The server may return fewer than `max_alternatives`. Valid values are `0`-`30`. A value of `0` or `1` will return a maximum of one. If omitted, will return a maximum of one.',
      })
      .exactOptional(),
    speechContexts: z
      .array(GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema)
      .meta({
        description: 'Optional. A means to provide context to assist the speech recognition.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for SPEECH_TRANSCRIPTION.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscriptionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema = z
  .object({
    languageHints: z
      .array(z.string())
      .meta({
        description:
          'Language hint can be specified if the language to be detected is known a priori. It can increase the accuracy of the detection. Language hint must be language code in BCP-47 format. Automatic language detection is performed if no hint is provided.',
      })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Model to use for text detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Config for TEXT_DETECTION.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1TextDetectionConfig = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoContextSchema = z
  .object({
    explicitContentDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema.meta({
        description: 'Config for EXPLICIT_CONTENT_DETECTION.',
      }).exactOptional(),
    faceDetectionConfig: GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema.meta({
      description: 'Config for FACE_DETECTION.',
    }).exactOptional(),
    labelDetectionConfig: GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema.meta({
      description: 'Config for LABEL_DETECTION.',
    }).exactOptional(),
    objectTrackingConfig: GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema.meta({
      description: 'Config for OBJECT_TRACKING.',
    }).exactOptional(),
    personDetectionConfig: GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema.meta({
      description: 'Config for PERSON_DETECTION.',
    }).exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
      .meta({
        description:
          'Video segments to annotate. The segments may overlap and are not required to be contiguous or span the whole video. If unspecified, each video is treated as a single segment.',
      })
      .exactOptional(),
    shotChangeDetectionConfig:
      GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema.meta({
        description: 'Config for SHOT_CHANGE_DETECTION.',
      }).exactOptional(),
    speechTranscriptionConfig:
      GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema.meta({
        description: 'Config for SPEECH_TRANSCRIPTION.',
      }).exactOptional(),
    textDetectionConfig: GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema.meta({
      description: 'Config for TEXT_DETECTION.',
    }).exactOptional(),
  })
  .meta({ description: 'Video context and/or feature-specific parameters.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoContext' })

export type GoogleCloudVideointelligenceV1p3beta1VideoContext = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema = z
  .object({
    features: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Required. Requested video annotation features.' })
      .exactOptional(),
    inputContent: z
      .string()
      .meta({
        description:
          'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description:
          "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
      })
      .exactOptional(),
    outputUri: z
      .string()
      .meta({
        description:
          'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
      })
      .exactOptional(),
    videoContext: GoogleCloudVideointelligenceV1p3beta1VideoContextSchema.meta({
      description: 'Additional video context and/or feature-specific parameters.',
    }).exactOptional(),
  })
  .meta({ description: 'Video annotation request.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoRequest' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequest = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebritySchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Textual description of additional information about the celebrity, if applicable.',
      })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The celebrity name.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the celebrity. Have the format `video-intelligence/kg-mid` indicates a celebrity from preloaded gallery. kg-mid is the id in Google knowledge graph, which is unique for the celebrity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Celebrity definition.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Celebrity' })

export type GoogleCloudVideointelligenceV1p3beta1Celebrity = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema = z
  .object({
    celebrity: GoogleCloudVideointelligenceV1p3beta1CelebritySchema.meta({
      description: 'The recognized celebrity.',
    }).exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Recognition confidence. Range [0, 1].' })
      .exactOptional(),
  })
  .meta({ description: 'The recognized celebrity with confidence score.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_RecognizedCelebrity' })

export type GoogleCloudVideointelligenceV1p3beta1RecognizedCelebrity = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Detected attribute confidence. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic detected attribute represented by name in string format.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p3beta1DetectedAttribute = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema = z
  .object({
    x: z.float32().meta({ description: 'X coordinate.' }).exactOptional(),
    y: z.float32().meta({ description: 'Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedVertex = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'The confidence score of the detected landmark. Range [0, 1].' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this landmark, for example, left_hand, right_shoulder.' })
      .exactOptional(),
    point: GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema.meta({
      description:
        'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p3beta1DetectedLandmark = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema = z
  .object({
    bottom: z.float32().meta({ description: 'Bottom Y coordinate.' }).exactOptional(),
    left: z.float32().meta({ description: 'Left X coordinate.' }).exactOptional(),
    right: z.float32().meta({ description: 'Right X coordinate.' }).exactOptional(),
    top: z.float32().meta({ description: 'Top Y coordinate.' }).exactOptional(),
  })
  .meta({
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBox = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema)
      .meta({ description: 'Optional. The attributes of the object in the bounding box.' })
      .exactOptional(),
    landmarks: z
      .array(GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema)
      .meta({ description: 'Optional. The detected landmarks.' })
      .exactOptional(),
    normalizedBoundingBox: GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema.meta({
      description: 'Normalized Bounding box in a frame, where the object is located.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p3beta1TimestampedObject = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TrackSchema = z
  .object({
    attributes: z
      .array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema)
      .meta({ description: 'Optional. Attributes in the track level.' })
      .exactOptional(),
    confidence: z
      .float32()
      .meta({ description: 'Optional. The confidence score of the tracked object.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.meta({
      description: 'Video segment of a track.',
    }).exactOptional(),
    timestampedObjects: z
      .array(GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema)
      .meta({ description: 'The object with timestamp and attributes per frame in the track.' })
      .exactOptional(),
  })
  .meta({ description: 'A track of an object instance.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Track' })

export type GoogleCloudVideointelligenceV1p3beta1Track = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema = z
  .object({
    celebrities: z
      .array(GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema)
      .meta({ description: 'Top N match of the celebrities for the face in this track.' })
      .exactOptional(),
    faceTrack: GoogleCloudVideointelligenceV1p3beta1TrackSchema.meta({
      description: "A track of a person's face.",
    }).exactOptional(),
  })
  .meta({
    description:
      'The annotation result of a celebrity face track. RecognizedCelebrity field could be empty if the face track does not have any matched celebrities.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityTrack' })

export type GoogleCloudVideointelligenceV1p3beta1CelebrityTrack = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema = z
  .object({
    celebrityTracks: z
      .array(GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema)
      .meta({
        description:
          'The tracks detected from the input video, including recognized celebrities and other detected faces in the video.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Celebrity recognition annotation per video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema = z
  .object({
    pornographyLikelihood: z
      .enum([
        'LIKELIHOOD_UNSPECIFIED',
        'VERY_UNLIKELY',
        'UNLIKELY',
        'POSSIBLE',
        'LIKELY',
        'VERY_LIKELY',
      ])
      .meta({ description: 'Likelihood of the pornography content..' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for explicit content.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema)
      .meta({ description: 'All video frames where explicit content was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema = z
  .object({
    normalizedBoundingBoxes: z
      .array(GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema)
      .meta({
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p3beta1FaceFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema = z
  .object({
    segment: GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.meta({
      description: 'Video segment where a face was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for face detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p3beta1FaceSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema = z
  .object({
    frames: z
      .array(GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema)
      .meta({ description: 'All video frames where a face was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema)
      .meta({ description: 'All video segments where a face was detected.' })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({ description: 'Thumbnail of a representative face view (in JPEG format).' })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. No effect.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1FaceAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema = z
  .object({
    thumbnail: z
      .string()
      .meta({ description: "The thumbnail of a person's face." })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1p3beta1TrackSchema)
      .meta({ description: 'The face tracks with attributes.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Face detection annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1EntitySchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language code for `description` in BCP-47 format.' })
      .exactOptional(),
  })
  .meta({ description: 'Detected entity from video analysis.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Entity' })

export type GoogleCloudVideointelligenceV1p3beta1Entity = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Video frame level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p3beta1LabelFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: 'Confidence that the label is accurate. Range: [0, 1].' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.meta({
      description: 'Video segment where a label was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for label detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p3beta1LabelSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema = z
  .object({
    categoryEntities: z
      .array(GoogleCloudVideointelligenceV1p3beta1EntitySchema)
      .meta({
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1p3beta1EntitySchema.meta({
      description: 'Detected entity.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema)
      .meta({ description: 'All video frames where a label was detected.' })
      .exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema)
      .meta({ description: 'All video segments where a label was detected.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Label annotation.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1LabelAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema = z
  .object({
    entity: GoogleCloudVideointelligenceV1p3beta1EntitySchema.meta({
      description:
        'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
    }).exactOptional(),
    segments: z
      .array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
      .meta({
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      })
      .exactOptional(),
    tracks: z
      .array(GoogleCloudVideointelligenceV1p3beta1TrackSchema)
      .meta({
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema = z
  .object({
    normalizedBoundingBox: GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema.meta({
      description: 'The normalized bounding box location of this object track for the frame.',
    }).exactOptional(),
    timeOffset: z
      .string()
      .meta({ description: 'The timestamp of the frame in microseconds.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema = z
  .object({
    confidence: z
      .float32()
      .meta({ description: "Object category's labeling confidence of this track." })
      .exactOptional(),
    entity: GoogleCloudVideointelligenceV1p3beta1EntitySchema.meta({
      description: 'Entity to specify the object category that this track is labeled as.',
    }).exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema)
      .meta({
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.meta({
      description:
        'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
    }).exactOptional(),
    trackId: z
      .string()
      .meta({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Annotations corresponding to one tracked object.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema = z
  .object({
    tracks: z
      .array(GoogleCloudVideointelligenceV1p3beta1TrackSchema)
      .meta({ description: 'The detected tracks of a person.' })
      .exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({ description: 'Person detection annotation per video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1WordInfoSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    speakerTag: z
      .int32()
      .meta({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'The word corresponding to this set of information.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p3beta1WordInfo = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      })
      .exactOptional(),
    transcript: z
      .string()
      .meta({ description: 'Transcript text representing the words that the user spoke.' })
      .exactOptional(),
    words: z
      .array(GoogleCloudVideointelligenceV1p3beta1WordInfoSchema)
      .meta({
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Alternative hypotheses (a.k.a. n-best list).' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternative = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema = z
  .object({
    alternatives: z
      .array(GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema)
      .meta({
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A speech recognition result corresponding to a portion of the audio.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscription = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema = z
  .object({
    vertices: z
      .array(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema)
      .meta({ description: 'Normalized vertices of the bounding polygon.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPoly = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextFrameSchema = z
  .object({
    rotatedBoundingBox: GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema.meta({
      description: 'Bounding polygon of the detected text for this frame.',
    }).exactOptional(),
    timeOffset: z.string().meta({ description: 'Timestamp of this frame.' }).exactOptional(),
  })
  .meta({
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p3beta1TextFrame = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema = z
  .object({
    confidence: z
      .float32()
      .meta({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      })
      .exactOptional(),
    frames: z
      .array(GoogleCloudVideointelligenceV1p3beta1TextFrameSchema)
      .meta({ description: 'Information related to the frames where OCR detected text appears.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.meta({
      description: 'Video segment where a text snippet was detected.',
    }).exactOptional(),
  })
  .meta({ description: 'Video segment level annotation results for text detection.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p3beta1TextSegment = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema = z
  .object({
    segments: z
      .array(GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema)
      .meta({ description: 'All video segments where OCR detected text appears.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The detected text.' }).exactOptional(),
    version: z.string().meta({ description: 'Feature version.' }).exactOptional(),
  })
  .meta({
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1TextAnnotation = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema = z
  .object({
    celebrityRecognitionAnnotations:
      GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema.meta({
        description: 'Celebrity recognition annotations.',
      }).exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description:
        'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
    }).exactOptional(),
    explicitAnnotation: GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema.meta({
      description: 'Explicit content annotation.',
    }).exactOptional(),
    faceAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema)
      .meta({ description: 'Deprecated. Please use `face_detection_annotations` instead.' })
      .exactOptional(),
    faceDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema)
      .meta({ description: 'Face detection annotations.' })
      .exactOptional(),
    frameLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
      .meta({
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    inputUri: z
      .string()
      .meta({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      })
      .exactOptional(),
    logoRecognitionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema)
      .meta({
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      })
      .exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema)
      .meta({ description: 'Annotations for list of objects detected and tracked in video.' })
      .exactOptional(),
    personDetectionAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema)
      .meta({ description: 'Person detection annotations.' })
      .exactOptional(),
    segment: GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.meta({
      description: 'Video segment on which the annotation is run.',
    }).exactOptional(),
    segmentLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    segmentPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    shotAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
      .meta({ description: 'Shot annotations. Each shot is represented as a video segment.' })
      .exactOptional(),
    shotLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
      .meta({
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      })
      .exactOptional(),
    shotPresenceLabelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
      .meta({
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      })
      .exactOptional(),
    speechTranscriptions: z
      .array(GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema)
      .meta({ description: 'Speech transcription.' })
      .exactOptional(),
    textAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema)
      .meta({
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Annotation results for a single video.' })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResults = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema = z
  .object({
    annotationResults: z
      .array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema)
      .meta({
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponse = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema = z
  .object({
    explicitAnnotation: GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema.meta({
      description: 'Explicit content annotation results.',
    }).exactOptional(),
    frameTimestamp: z
      .string()
      .meta({ description: 'Timestamp of the processed frame in microseconds.' })
      .exactOptional(),
    labelAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
      .meta({ description: 'Label annotation results.' })
      .exactOptional(),
    objectAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema)
      .meta({ description: 'Object tracking results.' })
      .exactOptional(),
    shotAnnotations: z
      .array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
      .meta({
        description: 'Shot annotation results. Each shot is represented as a video segment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Streaming annotation results corresponding to a portion of the video that is currently being processed. Only ONE type of annotation will be specified in the response.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingVideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResults = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema = z
  .object({
    annotationResults:
      GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema.meta({
        description: 'Streaming annotation results.',
      }).exactOptional(),
    annotationResultsUri: z
      .string()
      .meta({
        description:
          "Google Cloud Storage URI that stores annotation results of one streaming session in JSON format. It is the annotation_result_storage_directory from the request followed by '/cloud_project_number-session_id'.",
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description:
        'If set, returns a google.rpc.Status message that specifies the error for the operation.',
    }).exactOptional(),
  })
  .meta({
    description:
      '`StreamingAnnotateVideoResponse` is the only message returned to the client by `StreamingAnnotateVideo`. A series of zero or more `StreamingAnnotateVideoResponse` messages are streamed back to the client.',
  })
  .meta({ ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingAnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponse = z.infer<
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema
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
  .meta({ ref: 'GoogleLongrunning_Operation' })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
