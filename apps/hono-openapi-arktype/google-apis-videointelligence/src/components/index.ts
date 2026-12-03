import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoogleCloudVideointelligenceV1VideoSegmentSchema = type({
  'endTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
  ),
  'startTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
  ),
})
  .describe('Video segment.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_VideoSegment' })

export type GoogleCloudVideointelligenceV1VideoSegment =
  typeof GoogleCloudVideointelligenceV1VideoSegmentSchema.infer

export const GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema = type({
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'LABEL_DETECTION' | 'SHOT_CHANGE_DETECTION' | 'EXPLICIT_CONTENT_DETECTION' | 'FACE_DETECTION' | 'SPEECH_TRANSCRIPTION' | 'TEXT_DETECTION' | 'OBJECT_TRACKING' | 'LOGO_RECOGNITION' | 'PERSON_DETECTION'",
  ).describe(
    'Specifies which feature is being tracked if the request contains more than one feature.',
  ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
  ),
  'segment?': GoogleCloudVideointelligenceV1VideoSegmentSchema.describe(
    'Specifies which segment is being tracked if the request contains more than one segment.',
  ),
  'startTime?': type('string').describe('Time when the request was received.'),
  'updateTime?': type('string').describe('Time of the most recent update.'),
})
  .describe('Annotation progress for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1VideoAnnotationProgress =
  typeof GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema.infer

export const GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema = type({
  'annotationProgress?': type(GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema)
    .array()
    .describe('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1AnnotateVideoProgress =
  typeof GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
})
  .describe(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  )
  .configure({ ref: 'GoogleRpc_Status' })

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudVideointelligenceV1ExplicitContentFrameSchema = type({
  'pornographyLikelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood of the pornography content..'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for explicit content.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1ExplicitContentFrame =
  typeof GoogleCloudVideointelligenceV1ExplicitContentFrameSchema.infer

export const GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1ExplicitContentFrameSchema)
    .array()
    .describe('All video frames where explicit content was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1ExplicitContentAnnotation =
  typeof GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema = type({
  'bottom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Bottom Y coordinate.'),
  'left?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Left X coordinate.'),
  'right?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Right X coordinate.'),
  'top?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Top Y coordinate.'),
})
  .describe(
    'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1NormalizedBoundingBox =
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema.infer

export const GoogleCloudVideointelligenceV1FaceFrameSchema = type({
  'normalizedBoundingBoxes?': type(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema)
    .array()
    .describe(
      'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_FaceFrame' })

export type GoogleCloudVideointelligenceV1FaceFrame =
  typeof GoogleCloudVideointelligenceV1FaceFrameSchema.infer

export const GoogleCloudVideointelligenceV1FaceSegmentSchema = type({
  'segment?': GoogleCloudVideointelligenceV1VideoSegmentSchema.describe(
    'Video segment where a face was detected.',
  ),
})
  .describe('Video segment level annotation results for face detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_FaceSegment' })

export type GoogleCloudVideointelligenceV1FaceSegment =
  typeof GoogleCloudVideointelligenceV1FaceSegmentSchema.infer

export const GoogleCloudVideointelligenceV1FaceAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1FaceFrameSchema)
    .array()
    .describe('All video frames where a face was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1FaceSegmentSchema)
    .array()
    .describe('All video segments where a face was detected.'),
  'thumbnail?': type('string').describe(
    'Thumbnail of a representative face view (in JPEG format).',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1FaceAnnotation =
  typeof GoogleCloudVideointelligenceV1FaceAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1DetectedAttributeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detected attribute confidence. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
  ),
  'value?': type('string').describe(
    'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
  ),
})
  .describe('A generic detected attribute represented by name in string format.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1DetectedAttribute =
  typeof GoogleCloudVideointelligenceV1DetectedAttributeSchema.infer

export const GoogleCloudVideointelligenceV1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1NormalizedVertex =
  typeof GoogleCloudVideointelligenceV1NormalizedVertexSchema.infer

export const GoogleCloudVideointelligenceV1DetectedLandmarkSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The confidence score of the detected landmark. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of this landmark, for example, left_hand, right_shoulder.',
  ),
  'point?': GoogleCloudVideointelligenceV1NormalizedVertexSchema.describe(
    'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
  ),
})
  .describe('A generic detected landmark represented by name in string format and a 2D location.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1DetectedLandmark =
  typeof GoogleCloudVideointelligenceV1DetectedLandmarkSchema.infer

export const GoogleCloudVideointelligenceV1TimestampedObjectSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1DetectedAttributeSchema)
    .array()
    .describe('Optional. The attributes of the object in the bounding box.'),
  'landmarks?': type(GoogleCloudVideointelligenceV1DetectedLandmarkSchema)
    .array()
    .describe('Optional. The detected landmarks.'),
  'normalizedBoundingBox?': GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema.describe(
    'Normalized Bounding box in a frame, where the object is located.',
  ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
  ),
})
  .describe(
    'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1TimestampedObject =
  typeof GoogleCloudVideointelligenceV1TimestampedObjectSchema.infer

export const GoogleCloudVideointelligenceV1TrackSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1DetectedAttributeSchema)
    .array()
    .describe('Optional. Attributes in the track level.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. The confidence score of the tracked object.'),
  'segment?': GoogleCloudVideointelligenceV1VideoSegmentSchema.describe(
    'Video segment of a track.',
  ),
  'timestampedObjects?': type(GoogleCloudVideointelligenceV1TimestampedObjectSchema)
    .array()
    .describe('The object with timestamp and attributes per frame in the track.'),
})
  .describe('A track of an object instance.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_Track' })

export type GoogleCloudVideointelligenceV1Track =
  typeof GoogleCloudVideointelligenceV1TrackSchema.infer

export const GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema = type({
  'thumbnail?': type('string').describe("The thumbnail of a person's face."),
  'tracks?': type(GoogleCloudVideointelligenceV1TrackSchema)
    .array()
    .describe('The face tracks with attributes.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Face detection annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1FaceDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1EntitySchema = type({
  'description?': type('string').describe('Textual description, e.g., `Fixed-gear bicycle`.'),
  'entityId?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'languageCode?': type('string').describe('Language code for `description` in BCP-47 format.'),
})
  .describe('Detected entity from video analysis.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_Entity' })

export type GoogleCloudVideointelligenceV1Entity =
  typeof GoogleCloudVideointelligenceV1EntitySchema.infer

export const GoogleCloudVideointelligenceV1LabelFrameSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_LabelFrame' })

export type GoogleCloudVideointelligenceV1LabelFrame =
  typeof GoogleCloudVideointelligenceV1LabelFrameSchema.infer

export const GoogleCloudVideointelligenceV1LabelSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'segment?': GoogleCloudVideointelligenceV1VideoSegmentSchema.describe(
    'Video segment where a label was detected.',
  ),
})
  .describe('Video segment level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_LabelSegment' })

export type GoogleCloudVideointelligenceV1LabelSegment =
  typeof GoogleCloudVideointelligenceV1LabelSegmentSchema.infer

export const GoogleCloudVideointelligenceV1LabelAnnotationSchema = type({
  'categoryEntities?': type(GoogleCloudVideointelligenceV1EntitySchema)
    .array()
    .describe(
      'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    ),
  'entity?': GoogleCloudVideointelligenceV1EntitySchema.describe('Detected entity.'),
  'frames?': type(GoogleCloudVideointelligenceV1LabelFrameSchema)
    .array()
    .describe('All video frames where a label was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1LabelSegmentSchema)
    .array()
    .describe('All video segments where a label was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Label annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1LabelAnnotation =
  typeof GoogleCloudVideointelligenceV1LabelAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema = type({
  'entity?': GoogleCloudVideointelligenceV1EntitySchema.describe(
    'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
  ),
  'segments?': type(GoogleCloudVideointelligenceV1VideoSegmentSchema)
    .array()
    .describe(
      'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    ),
  'tracks?': type(GoogleCloudVideointelligenceV1TrackSchema)
    .array()
    .describe(
      'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    ),
})
  .describe('Annotation corresponding to one detected, tracked and recognized logo class.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1LogoRecognitionAnnotation =
  typeof GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema = type({
  'normalizedBoundingBox?': GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema.describe(
    'The normalized bounding box location of this object track for the frame.',
  ),
  'timeOffset?': type('string').describe('The timestamp of the frame in microseconds.'),
})
  .describe(
    'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1ObjectTrackingFrame =
  typeof GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema.infer

export const GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("Object category's labeling confidence of this track."),
  'entity?': GoogleCloudVideointelligenceV1EntitySchema.describe(
    'Entity to specify the object category that this track is labeled as.',
  ),
  'frames?': type(GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema)
    .array()
    .describe(
      'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    ),
  'segment?': GoogleCloudVideointelligenceV1VideoSegmentSchema.describe(
    'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
  ),
  'trackId?': type('string').describe(
    'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
  ),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Annotations corresponding to one tracked object.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1ObjectTrackingAnnotation =
  typeof GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema = type({
  'tracks?': type(GoogleCloudVideointelligenceV1TrackSchema)
    .array()
    .describe('The detected tracks of a person.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Person detection annotation per video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1PersonDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1WordInfoSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'endTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'speakerTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
  ),
  'startTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'word?': type('string').describe('The word corresponding to this set of information.'),
})
  .describe(
    'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_WordInfo' })

export type GoogleCloudVideointelligenceV1WordInfo =
  typeof GoogleCloudVideointelligenceV1WordInfoSchema.infer

export const GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'transcript?': type('string').describe(
    'Transcript text representing the words that the user spoke.',
  ),
  'words?': type(GoogleCloudVideointelligenceV1WordInfoSchema)
    .array()
    .describe(
      'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
    ),
})
  .describe('Alternative hypotheses (a.k.a. n-best list).')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1SpeechRecognitionAlternative =
  typeof GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema.infer

export const GoogleCloudVideointelligenceV1SpeechTranscriptionSchema = type({
  'alternatives?': type(GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema)
    .array()
    .describe(
      'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    ),
  'languageCode?': type('string').describe(
    'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
  ),
})
  .describe('A speech recognition result corresponding to a portion of the audio.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1SpeechTranscription =
  typeof GoogleCloudVideointelligenceV1SpeechTranscriptionSchema.infer

export const GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema = type({
  'vertices?': type(GoogleCloudVideointelligenceV1NormalizedVertexSchema)
    .array()
    .describe('Normalized vertices of the bounding polygon.'),
})
  .describe(
    "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1NormalizedBoundingPoly =
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema.infer

export const GoogleCloudVideointelligenceV1TextFrameSchema = type({
  'rotatedBoundingBox?': GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema.describe(
    'Bounding polygon of the detected text for this frame.',
  ),
  'timeOffset?': type('string').describe('Timestamp of this frame.'),
})
  .describe(
    'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_TextFrame' })

export type GoogleCloudVideointelligenceV1TextFrame =
  typeof GoogleCloudVideointelligenceV1TextFrameSchema.infer

export const GoogleCloudVideointelligenceV1TextSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    ),
  'frames?': type(GoogleCloudVideointelligenceV1TextFrameSchema)
    .array()
    .describe('Information related to the frames where OCR detected text appears.'),
  'segment?': GoogleCloudVideointelligenceV1VideoSegmentSchema.describe(
    'Video segment where a text snippet was detected.',
  ),
})
  .describe('Video segment level annotation results for text detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_TextSegment' })

export type GoogleCloudVideointelligenceV1TextSegment =
  typeof GoogleCloudVideointelligenceV1TextSegmentSchema.infer

export const GoogleCloudVideointelligenceV1TextAnnotationSchema = type({
  'segments?': type(GoogleCloudVideointelligenceV1TextSegmentSchema)
    .array()
    .describe('All video segments where OCR detected text appears.'),
  'text?': type('string').describe('The detected text.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1TextAnnotation =
  typeof GoogleCloudVideointelligenceV1TextAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema = type({
  'error?': GoogleRpcStatusSchema.describe(
    'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
  ),
  'explicitAnnotation?': GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema.describe(
    'Explicit content annotation.',
  ),
  'faceAnnotations?': type(GoogleCloudVideointelligenceV1FaceAnnotationSchema)
    .array()
    .describe('Deprecated. Please use `face_detection_annotations` instead.'),
  'faceDetectionAnnotations?': type(GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema)
    .array()
    .describe('Face detection annotations.'),
  'frameLabelAnnotations?': type(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
    .array()
    .describe(
      'Label annotations on frame level. There is exactly one element for each unique label.',
    ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'logoRecognitionAnnotations?': type(GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema)
    .array()
    .describe('Annotations for list of logos detected, tracked and recognized in video.'),
  'objectAnnotations?': type(GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema)
    .array()
    .describe('Annotations for list of objects detected and tracked in video.'),
  'personDetectionAnnotations?': type(GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema)
    .array()
    .describe('Person detection annotations.'),
  'segment?': GoogleCloudVideointelligenceV1VideoSegmentSchema.describe(
    'Video segment on which the annotation is run.',
  ),
  'segmentLabelAnnotations?': type(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    ),
  'segmentPresenceLabelAnnotations?': type(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
    .array()
    .describe(
      'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'shotAnnotations?': type(GoogleCloudVideointelligenceV1VideoSegmentSchema)
    .array()
    .describe('Shot annotations. Each shot is represented as a video segment.'),
  'shotLabelAnnotations?': type(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on shot level. There is exactly one element for each unique label.',
    ),
  'shotPresenceLabelAnnotations?': type(GoogleCloudVideointelligenceV1LabelAnnotationSchema)
    .array()
    .describe(
      'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'speechTranscriptions?': type(GoogleCloudVideointelligenceV1SpeechTranscriptionSchema)
    .array()
    .describe('Speech transcription.'),
  'textAnnotations?': type(GoogleCloudVideointelligenceV1TextAnnotationSchema)
    .array()
    .describe(
      'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    ),
})
  .describe('Annotation results for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1VideoAnnotationResults =
  typeof GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema.infer

export const GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema = type({
  'annotationResults?': type(GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema)
    .array()
    .describe('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1AnnotateVideoResponse =
  typeof GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema.infer

export const GoogleCloudVideointelligenceV1beta2VideoSegmentSchema = type({
  'endTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
  ),
  'startTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
  ),
})
  .describe('Video segment.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoSegment' })

export type GoogleCloudVideointelligenceV1beta2VideoSegment =
  typeof GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.infer

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema = type({
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'LABEL_DETECTION' | 'SHOT_CHANGE_DETECTION' | 'EXPLICIT_CONTENT_DETECTION' | 'FACE_DETECTION' | 'SPEECH_TRANSCRIPTION' | 'TEXT_DETECTION' | 'OBJECT_TRACKING' | 'LOGO_RECOGNITION' | 'PERSON_DETECTION'",
  ).describe(
    'Specifies which feature is being tracked if the request contains more than one feature.',
  ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
  ),
  'segment?': GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.describe(
    'Specifies which segment is being tracked if the request contains more than one segment.',
  ),
  'startTime?': type('string').describe('Time when the request was received.'),
  'updateTime?': type('string').describe('Time of the most recent update.'),
})
  .describe('Annotation progress for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationProgress =
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema.infer

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema = type({
  'annotationProgress?': type(GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema)
    .array()
    .describe('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoProgress =
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema.infer

export const GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema = type({
  'pornographyLikelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood of the pornography content..'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for explicit content.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1beta2ExplicitContentFrame =
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema.infer

export const GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema)
    .array()
    .describe('All video frames where explicit content was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema = type({
  'bottom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Bottom Y coordinate.'),
  'left?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Left X coordinate.'),
  'right?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Right X coordinate.'),
  'top?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Top Y coordinate.'),
})
  .describe(
    'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingBox =
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema.infer

export const GoogleCloudVideointelligenceV1beta2FaceFrameSchema = type({
  'normalizedBoundingBoxes?': type(GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema)
    .array()
    .describe(
      'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceFrame' })

export type GoogleCloudVideointelligenceV1beta2FaceFrame =
  typeof GoogleCloudVideointelligenceV1beta2FaceFrameSchema.infer

export const GoogleCloudVideointelligenceV1beta2FaceSegmentSchema = type({
  'segment?': GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.describe(
    'Video segment where a face was detected.',
  ),
})
  .describe('Video segment level annotation results for face detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceSegment' })

export type GoogleCloudVideointelligenceV1beta2FaceSegment =
  typeof GoogleCloudVideointelligenceV1beta2FaceSegmentSchema.infer

export const GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1beta2FaceFrameSchema)
    .array()
    .describe('All video frames where a face was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1beta2FaceSegmentSchema)
    .array()
    .describe('All video segments where a face was detected.'),
  'thumbnail?': type('string').describe(
    'Thumbnail of a representative face view (in JPEG format).',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1beta2FaceAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detected attribute confidence. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
  ),
  'value?': type('string').describe(
    'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
  ),
})
  .describe('A generic detected attribute represented by name in string format.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1beta2DetectedAttribute =
  typeof GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema.infer

export const GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1beta2NormalizedVertex =
  typeof GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema.infer

export const GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The confidence score of the detected landmark. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of this landmark, for example, left_hand, right_shoulder.',
  ),
  'point?': GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema.describe(
    'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
  ),
})
  .describe('A generic detected landmark represented by name in string format and a 2D location.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1beta2DetectedLandmark =
  typeof GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema.infer

export const GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema)
    .array()
    .describe('Optional. The attributes of the object in the bounding box.'),
  'landmarks?': type(GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema)
    .array()
    .describe('Optional. The detected landmarks.'),
  'normalizedBoundingBox?': GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema.describe(
    'Normalized Bounding box in a frame, where the object is located.',
  ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
  ),
})
  .describe(
    'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_TimestampedObject' })

export type GoogleCloudVideointelligenceV1beta2TimestampedObject =
  typeof GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema.infer

export const GoogleCloudVideointelligenceV1beta2TrackSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema)
    .array()
    .describe('Optional. Attributes in the track level.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. The confidence score of the tracked object.'),
  'segment?': GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.describe(
    'Video segment of a track.',
  ),
  'timestampedObjects?': type(GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema)
    .array()
    .describe('The object with timestamp and attributes per frame in the track.'),
})
  .describe('A track of an object instance.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_Track' })

export type GoogleCloudVideointelligenceV1beta2Track =
  typeof GoogleCloudVideointelligenceV1beta2TrackSchema.infer

export const GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema = type({
  'thumbnail?': type('string').describe("The thumbnail of a person's face."),
  'tracks?': type(GoogleCloudVideointelligenceV1beta2TrackSchema)
    .array()
    .describe('The face tracks with attributes.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Face detection annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2EntitySchema = type({
  'description?': type('string').describe('Textual description, e.g., `Fixed-gear bicycle`.'),
  'entityId?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'languageCode?': type('string').describe('Language code for `description` in BCP-47 format.'),
})
  .describe('Detected entity from video analysis.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_Entity' })

export type GoogleCloudVideointelligenceV1beta2Entity =
  typeof GoogleCloudVideointelligenceV1beta2EntitySchema.infer

export const GoogleCloudVideointelligenceV1beta2LabelFrameSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelFrame' })

export type GoogleCloudVideointelligenceV1beta2LabelFrame =
  typeof GoogleCloudVideointelligenceV1beta2LabelFrameSchema.infer

export const GoogleCloudVideointelligenceV1beta2LabelSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'segment?': GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.describe(
    'Video segment where a label was detected.',
  ),
})
  .describe('Video segment level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelSegment' })

export type GoogleCloudVideointelligenceV1beta2LabelSegment =
  typeof GoogleCloudVideointelligenceV1beta2LabelSegmentSchema.infer

export const GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema = type({
  'categoryEntities?': type(GoogleCloudVideointelligenceV1beta2EntitySchema)
    .array()
    .describe(
      'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    ),
  'entity?': GoogleCloudVideointelligenceV1beta2EntitySchema.describe('Detected entity.'),
  'frames?': type(GoogleCloudVideointelligenceV1beta2LabelFrameSchema)
    .array()
    .describe('All video frames where a label was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1beta2LabelSegmentSchema)
    .array()
    .describe('All video segments where a label was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Label annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1beta2LabelAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema = type({
  'entity?': GoogleCloudVideointelligenceV1beta2EntitySchema.describe(
    'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
  ),
  'segments?': type(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema)
    .array()
    .describe(
      'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    ),
  'tracks?': type(GoogleCloudVideointelligenceV1beta2TrackSchema)
    .array()
    .describe(
      'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    ),
})
  .describe('Annotation corresponding to one detected, tracked and recognized logo class.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema = type({
  'normalizedBoundingBox?': GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema.describe(
    'The normalized bounding box location of this object track for the frame.',
  ),
  'timeOffset?': type('string').describe('The timestamp of the frame in microseconds.'),
})
  .describe(
    'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingFrame =
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema.infer

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("Object category's labeling confidence of this track."),
  'entity?': GoogleCloudVideointelligenceV1beta2EntitySchema.describe(
    'Entity to specify the object category that this track is labeled as.',
  ),
  'frames?': type(GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema)
    .array()
    .describe(
      'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    ),
  'segment?': GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.describe(
    'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
  ),
  'trackId?': type('string').describe(
    'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
  ),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Annotations corresponding to one tracked object.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema = type({
  'tracks?': type(GoogleCloudVideointelligenceV1beta2TrackSchema)
    .array()
    .describe('The detected tracks of a person.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Person detection annotation per video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2WordInfoSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'endTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'speakerTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
  ),
  'startTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'word?': type('string').describe('The word corresponding to this set of information.'),
})
  .describe(
    'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_WordInfo' })

export type GoogleCloudVideointelligenceV1beta2WordInfo =
  typeof GoogleCloudVideointelligenceV1beta2WordInfoSchema.infer

export const GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'transcript?': type('string').describe(
    'Transcript text representing the words that the user spoke.',
  ),
  'words?': type(GoogleCloudVideointelligenceV1beta2WordInfoSchema)
    .array()
    .describe(
      'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
    ),
})
  .describe('Alternative hypotheses (a.k.a. n-best list).')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternative =
  typeof GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema.infer

export const GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema = type({
  'alternatives?': type(GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema)
    .array()
    .describe(
      'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    ),
  'languageCode?': type('string').describe(
    'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
  ),
})
  .describe('A speech recognition result corresponding to a portion of the audio.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1beta2SpeechTranscription =
  typeof GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema.infer

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema = type({
  'vertices?': type(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema)
    .array()
    .describe('Normalized vertices of the bounding polygon.'),
})
  .describe(
    "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingPoly =
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema.infer

export const GoogleCloudVideointelligenceV1beta2TextFrameSchema = type({
  'rotatedBoundingBox?': GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema.describe(
    'Bounding polygon of the detected text for this frame.',
  ),
  'timeOffset?': type('string').describe('Timestamp of this frame.'),
})
  .describe(
    'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_TextFrame' })

export type GoogleCloudVideointelligenceV1beta2TextFrame =
  typeof GoogleCloudVideointelligenceV1beta2TextFrameSchema.infer

export const GoogleCloudVideointelligenceV1beta2TextSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    ),
  'frames?': type(GoogleCloudVideointelligenceV1beta2TextFrameSchema)
    .array()
    .describe('Information related to the frames where OCR detected text appears.'),
  'segment?': GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.describe(
    'Video segment where a text snippet was detected.',
  ),
})
  .describe('Video segment level annotation results for text detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_TextSegment' })

export type GoogleCloudVideointelligenceV1beta2TextSegment =
  typeof GoogleCloudVideointelligenceV1beta2TextSegmentSchema.infer

export const GoogleCloudVideointelligenceV1beta2TextAnnotationSchema = type({
  'segments?': type(GoogleCloudVideointelligenceV1beta2TextSegmentSchema)
    .array()
    .describe('All video segments where OCR detected text appears.'),
  'text?': type('string').describe('The detected text.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_TextAnnotation' })

export type GoogleCloudVideointelligenceV1beta2TextAnnotation =
  typeof GoogleCloudVideointelligenceV1beta2TextAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema = type({
  'error?': GoogleRpcStatusSchema.describe(
    'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
  ),
  'explicitAnnotation?':
    GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema.describe(
      'Explicit content annotation.',
    ),
  'faceAnnotations?': type(GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema)
    .array()
    .describe('Deprecated. Please use `face_detection_annotations` instead.'),
  'faceDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema,
  )
    .array()
    .describe('Face detection annotations.'),
  'frameLabelAnnotations?': type(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
    .array()
    .describe(
      'Label annotations on frame level. There is exactly one element for each unique label.',
    ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'logoRecognitionAnnotations?': type(
    GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema,
  )
    .array()
    .describe('Annotations for list of logos detected, tracked and recognized in video.'),
  'objectAnnotations?': type(GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema)
    .array()
    .describe('Annotations for list of objects detected and tracked in video.'),
  'personDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema,
  )
    .array()
    .describe('Person detection annotations.'),
  'segment?': GoogleCloudVideointelligenceV1beta2VideoSegmentSchema.describe(
    'Video segment on which the annotation is run.',
  ),
  'segmentLabelAnnotations?': type(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    ),
  'segmentPresenceLabelAnnotations?': type(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
    .array()
    .describe(
      'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'shotAnnotations?': type(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema)
    .array()
    .describe('Shot annotations. Each shot is represented as a video segment.'),
  'shotLabelAnnotations?': type(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on shot level. There is exactly one element for each unique label.',
    ),
  'shotPresenceLabelAnnotations?': type(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema)
    .array()
    .describe(
      'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'speechTranscriptions?': type(GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema)
    .array()
    .describe('Speech transcription.'),
  'textAnnotations?': type(GoogleCloudVideointelligenceV1beta2TextAnnotationSchema)
    .array()
    .describe(
      'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    ),
})
  .describe('Annotation results for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationResults =
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema.infer

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema = type({
  'annotationResults?': type(GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema)
    .array()
    .describe('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoResponse =
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema = type({
  'endTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
  ),
  'startTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
  ),
})
  .describe('Video segment.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p1beta1VideoSegment =
  typeof GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema = type({
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'LABEL_DETECTION' | 'SHOT_CHANGE_DETECTION' | 'EXPLICIT_CONTENT_DETECTION' | 'FACE_DETECTION' | 'SPEECH_TRANSCRIPTION' | 'TEXT_DETECTION' | 'OBJECT_TRACKING' | 'LOGO_RECOGNITION' | 'PERSON_DETECTION'",
  ).describe(
    'Specifies which feature is being tracked if the request contains more than one feature.',
  ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
  ),
  'segment?': GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.describe(
    'Specifies which segment is being tracked if the request contains more than one segment.',
  ),
  'startTime?': type('string').describe('Time when the request was received.'),
  'updateTime?': type('string').describe('Time of the most recent update.'),
})
  .describe('Annotation progress for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgress =
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema = type({
  'annotationProgress?': type(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema)
    .array()
    .describe('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgress =
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema = type({
  'pornographyLikelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood of the pornography content..'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for explicit content.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrame =
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema)
    .array()
    .describe('All video frames where explicit content was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema = type({
  'bottom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Bottom Y coordinate.'),
  'left?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Left X coordinate.'),
  'right?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Right X coordinate.'),
  'top?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Top Y coordinate.'),
})
  .describe(
    'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBox =
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema = type({
  'normalizedBoundingBoxes?': type(GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema)
    .array()
    .describe(
      'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p1beta1FaceFrame =
  typeof GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema = type({
  'segment?': GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.describe(
    'Video segment where a face was detected.',
  ),
})
  .describe('Video segment level annotation results for face detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p1beta1FaceSegment =
  typeof GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema)
    .array()
    .describe('All video frames where a face was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema)
    .array()
    .describe('All video segments where a face was detected.'),
  'thumbnail?': type('string').describe(
    'Thumbnail of a representative face view (in JPEG format).',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1FaceAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detected attribute confidence. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
  ),
  'value?': type('string').describe(
    'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
  ),
})
  .describe('A generic detected attribute represented by name in string format.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p1beta1DetectedAttribute =
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedVertex =
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The confidence score of the detected landmark. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of this landmark, for example, left_hand, right_shoulder.',
  ),
  'point?': GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema.describe(
    'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
  ),
})
  .describe('A generic detected landmark represented by name in string format and a 2D location.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p1beta1DetectedLandmark =
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema)
    .array()
    .describe('Optional. The attributes of the object in the bounding box.'),
  'landmarks?': type(GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema)
    .array()
    .describe('Optional. The detected landmarks.'),
  'normalizedBoundingBox?':
    GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema.describe(
      'Normalized Bounding box in a frame, where the object is located.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
  ),
})
  .describe(
    'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p1beta1TimestampedObject =
  typeof GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1TrackSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema)
    .array()
    .describe('Optional. Attributes in the track level.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. The confidence score of the tracked object.'),
  'segment?': GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.describe(
    'Video segment of a track.',
  ),
  'timestampedObjects?': type(GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema)
    .array()
    .describe('The object with timestamp and attributes per frame in the track.'),
})
  .describe('A track of an object instance.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_Track' })

export type GoogleCloudVideointelligenceV1p1beta1Track =
  typeof GoogleCloudVideointelligenceV1p1beta1TrackSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema = type({
  'thumbnail?': type('string').describe("The thumbnail of a person's face."),
  'tracks?': type(GoogleCloudVideointelligenceV1p1beta1TrackSchema)
    .array()
    .describe('The face tracks with attributes.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Face detection annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1EntitySchema = type({
  'description?': type('string').describe('Textual description, e.g., `Fixed-gear bicycle`.'),
  'entityId?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'languageCode?': type('string').describe('Language code for `description` in BCP-47 format.'),
})
  .describe('Detected entity from video analysis.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_Entity' })

export type GoogleCloudVideointelligenceV1p1beta1Entity =
  typeof GoogleCloudVideointelligenceV1p1beta1EntitySchema.infer

export const GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p1beta1LabelFrame =
  typeof GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'segment?': GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.describe(
    'Video segment where a label was detected.',
  ),
})
  .describe('Video segment level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p1beta1LabelSegment =
  typeof GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema = type({
  'categoryEntities?': type(GoogleCloudVideointelligenceV1p1beta1EntitySchema)
    .array()
    .describe(
      'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    ),
  'entity?': GoogleCloudVideointelligenceV1p1beta1EntitySchema.describe('Detected entity.'),
  'frames?': type(GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema)
    .array()
    .describe('All video frames where a label was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema)
    .array()
    .describe('All video segments where a label was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Label annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1LabelAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema = type({
  'entity?': GoogleCloudVideointelligenceV1p1beta1EntitySchema.describe(
    'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
  ),
  'segments?': type(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema)
    .array()
    .describe(
      'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    ),
  'tracks?': type(GoogleCloudVideointelligenceV1p1beta1TrackSchema)
    .array()
    .describe(
      'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    ),
})
  .describe('Annotation corresponding to one detected, tracked and recognized logo class.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema = type({
  'normalizedBoundingBox?':
    GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema.describe(
      'The normalized bounding box location of this object track for the frame.',
    ),
  'timeOffset?': type('string').describe('The timestamp of the frame in microseconds.'),
})
  .describe(
    'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrame =
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("Object category's labeling confidence of this track."),
  'entity?': GoogleCloudVideointelligenceV1p1beta1EntitySchema.describe(
    'Entity to specify the object category that this track is labeled as.',
  ),
  'frames?': type(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema)
    .array()
    .describe(
      'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    ),
  'segment?': GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.describe(
    'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
  ),
  'trackId?': type('string').describe(
    'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
  ),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Annotations corresponding to one tracked object.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema = type({
  'tracks?': type(GoogleCloudVideointelligenceV1p1beta1TrackSchema)
    .array()
    .describe('The detected tracks of a person.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Person detection annotation per video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1WordInfoSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'endTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'speakerTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
  ),
  'startTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'word?': type('string').describe('The word corresponding to this set of information.'),
})
  .describe(
    'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p1beta1WordInfo =
  typeof GoogleCloudVideointelligenceV1p1beta1WordInfoSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'transcript?': type('string').describe(
    'Transcript text representing the words that the user spoke.',
  ),
  'words?': type(GoogleCloudVideointelligenceV1p1beta1WordInfoSchema)
    .array()
    .describe(
      'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
    ),
})
  .describe('Alternative hypotheses (a.k.a. n-best list).')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternative =
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema = type({
  'alternatives?': type(GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema)
    .array()
    .describe(
      'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    ),
  'languageCode?': type('string').describe(
    'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
  ),
})
  .describe('A speech recognition result corresponding to a portion of the audio.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p1beta1SpeechTranscription =
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema = type({
  'vertices?': type(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema)
    .array()
    .describe('Normalized vertices of the bounding polygon.'),
})
  .describe(
    "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPoly =
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema.infer

export const GoogleCloudVideointelligenceV1p1beta1TextFrameSchema = type({
  'rotatedBoundingBox?': GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema.describe(
    'Bounding polygon of the detected text for this frame.',
  ),
  'timeOffset?': type('string').describe('Timestamp of this frame.'),
})
  .describe(
    'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p1beta1TextFrame =
  typeof GoogleCloudVideointelligenceV1p1beta1TextFrameSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    ),
  'frames?': type(GoogleCloudVideointelligenceV1p1beta1TextFrameSchema)
    .array()
    .describe('Information related to the frames where OCR detected text appears.'),
  'segment?': GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.describe(
    'Video segment where a text snippet was detected.',
  ),
})
  .describe('Video segment level annotation results for text detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p1beta1TextSegment =
  typeof GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema = type({
  'segments?': type(GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema)
    .array()
    .describe('All video segments where OCR detected text appears.'),
  'text?': type('string').describe('The detected text.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p1beta1TextAnnotation =
  typeof GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema = type({
  'error?': GoogleRpcStatusSchema.describe(
    'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
  ),
  'explicitAnnotation?':
    GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema.describe(
      'Explicit content annotation.',
    ),
  'faceAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema)
    .array()
    .describe('Deprecated. Please use `face_detection_annotations` instead.'),
  'faceDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema,
  )
    .array()
    .describe('Face detection annotations.'),
  'frameLabelAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Label annotations on frame level. There is exactly one element for each unique label.',
    ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'logoRecognitionAnnotations?': type(
    GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema,
  )
    .array()
    .describe('Annotations for list of logos detected, tracked and recognized in video.'),
  'objectAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema)
    .array()
    .describe('Annotations for list of objects detected and tracked in video.'),
  'personDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema,
  )
    .array()
    .describe('Person detection annotations.'),
  'segment?': GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema.describe(
    'Video segment on which the annotation is run.',
  ),
  'segmentLabelAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    ),
  'segmentPresenceLabelAnnotations?': type(
    GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema,
  )
    .array()
    .describe(
      'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'shotAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema)
    .array()
    .describe('Shot annotations. Each shot is represented as a video segment.'),
  'shotLabelAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on shot level. There is exactly one element for each unique label.',
    ),
  'shotPresenceLabelAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'speechTranscriptions?': type(GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema)
    .array()
    .describe('Speech transcription.'),
  'textAnnotations?': type(GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema)
    .array()
    .describe(
      'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    ),
})
  .describe('Annotation results for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResults =
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema.infer

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema = type({
  'annotationResults?': type(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema)
    .array()
    .describe('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponse =
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema = type({
  'endTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
  ),
  'startTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
  ),
})
  .describe('Video segment.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p2beta1VideoSegment =
  typeof GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema = type({
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'LABEL_DETECTION' | 'SHOT_CHANGE_DETECTION' | 'EXPLICIT_CONTENT_DETECTION' | 'FACE_DETECTION' | 'SPEECH_TRANSCRIPTION' | 'TEXT_DETECTION' | 'OBJECT_TRACKING' | 'LOGO_RECOGNITION' | 'PERSON_DETECTION'",
  ).describe(
    'Specifies which feature is being tracked if the request contains more than one feature.',
  ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
  ),
  'segment?': GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.describe(
    'Specifies which segment is being tracked if the request contains more than one segment.',
  ),
  'startTime?': type('string').describe('Time when the request was received.'),
  'updateTime?': type('string').describe('Time of the most recent update.'),
})
  .describe('Annotation progress for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgress =
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema = type({
  'annotationProgress?': type(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema)
    .array()
    .describe('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgress =
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema = type({
  'pornographyLikelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood of the pornography content..'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for explicit content.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrame =
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema)
    .array()
    .describe('All video frames where explicit content was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema = type({
  'bottom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Bottom Y coordinate.'),
  'left?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Left X coordinate.'),
  'right?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Right X coordinate.'),
  'top?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Top Y coordinate.'),
})
  .describe(
    'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBox =
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema = type({
  'normalizedBoundingBoxes?': type(GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema)
    .array()
    .describe(
      'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p2beta1FaceFrame =
  typeof GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema = type({
  'segment?': GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.describe(
    'Video segment where a face was detected.',
  ),
})
  .describe('Video segment level annotation results for face detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p2beta1FaceSegment =
  typeof GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema)
    .array()
    .describe('All video frames where a face was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema)
    .array()
    .describe('All video segments where a face was detected.'),
  'thumbnail?': type('string').describe(
    'Thumbnail of a representative face view (in JPEG format).',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1FaceAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detected attribute confidence. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
  ),
  'value?': type('string').describe(
    'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
  ),
})
  .describe('A generic detected attribute represented by name in string format.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p2beta1DetectedAttribute =
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedVertex =
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The confidence score of the detected landmark. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of this landmark, for example, left_hand, right_shoulder.',
  ),
  'point?': GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema.describe(
    'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
  ),
})
  .describe('A generic detected landmark represented by name in string format and a 2D location.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p2beta1DetectedLandmark =
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema)
    .array()
    .describe('Optional. The attributes of the object in the bounding box.'),
  'landmarks?': type(GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema)
    .array()
    .describe('Optional. The detected landmarks.'),
  'normalizedBoundingBox?':
    GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema.describe(
      'Normalized Bounding box in a frame, where the object is located.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
  ),
})
  .describe(
    'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p2beta1TimestampedObject =
  typeof GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1TrackSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema)
    .array()
    .describe('Optional. Attributes in the track level.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. The confidence score of the tracked object.'),
  'segment?': GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.describe(
    'Video segment of a track.',
  ),
  'timestampedObjects?': type(GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema)
    .array()
    .describe('The object with timestamp and attributes per frame in the track.'),
})
  .describe('A track of an object instance.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_Track' })

export type GoogleCloudVideointelligenceV1p2beta1Track =
  typeof GoogleCloudVideointelligenceV1p2beta1TrackSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema = type({
  'thumbnail?': type('string').describe("The thumbnail of a person's face."),
  'tracks?': type(GoogleCloudVideointelligenceV1p2beta1TrackSchema)
    .array()
    .describe('The face tracks with attributes.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Face detection annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1EntitySchema = type({
  'description?': type('string').describe('Textual description, e.g., `Fixed-gear bicycle`.'),
  'entityId?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'languageCode?': type('string').describe('Language code for `description` in BCP-47 format.'),
})
  .describe('Detected entity from video analysis.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_Entity' })

export type GoogleCloudVideointelligenceV1p2beta1Entity =
  typeof GoogleCloudVideointelligenceV1p2beta1EntitySchema.infer

export const GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p2beta1LabelFrame =
  typeof GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'segment?': GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.describe(
    'Video segment where a label was detected.',
  ),
})
  .describe('Video segment level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p2beta1LabelSegment =
  typeof GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema = type({
  'categoryEntities?': type(GoogleCloudVideointelligenceV1p2beta1EntitySchema)
    .array()
    .describe(
      'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    ),
  'entity?': GoogleCloudVideointelligenceV1p2beta1EntitySchema.describe('Detected entity.'),
  'frames?': type(GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema)
    .array()
    .describe('All video frames where a label was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema)
    .array()
    .describe('All video segments where a label was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Label annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1LabelAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema = type({
  'entity?': GoogleCloudVideointelligenceV1p2beta1EntitySchema.describe(
    'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
  ),
  'segments?': type(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema)
    .array()
    .describe(
      'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    ),
  'tracks?': type(GoogleCloudVideointelligenceV1p2beta1TrackSchema)
    .array()
    .describe(
      'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    ),
})
  .describe('Annotation corresponding to one detected, tracked and recognized logo class.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema = type({
  'normalizedBoundingBox?':
    GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema.describe(
      'The normalized bounding box location of this object track for the frame.',
    ),
  'timeOffset?': type('string').describe('The timestamp of the frame in microseconds.'),
})
  .describe(
    'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrame =
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("Object category's labeling confidence of this track."),
  'entity?': GoogleCloudVideointelligenceV1p2beta1EntitySchema.describe(
    'Entity to specify the object category that this track is labeled as.',
  ),
  'frames?': type(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema)
    .array()
    .describe(
      'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    ),
  'segment?': GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.describe(
    'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
  ),
  'trackId?': type('string').describe(
    'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
  ),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Annotations corresponding to one tracked object.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema = type({
  'tracks?': type(GoogleCloudVideointelligenceV1p2beta1TrackSchema)
    .array()
    .describe('The detected tracks of a person.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Person detection annotation per video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1WordInfoSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'endTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'speakerTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
  ),
  'startTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'word?': type('string').describe('The word corresponding to this set of information.'),
})
  .describe(
    'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p2beta1WordInfo =
  typeof GoogleCloudVideointelligenceV1p2beta1WordInfoSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'transcript?': type('string').describe(
    'Transcript text representing the words that the user spoke.',
  ),
  'words?': type(GoogleCloudVideointelligenceV1p2beta1WordInfoSchema)
    .array()
    .describe(
      'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
    ),
})
  .describe('Alternative hypotheses (a.k.a. n-best list).')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternative =
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema = type({
  'alternatives?': type(GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema)
    .array()
    .describe(
      'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    ),
  'languageCode?': type('string').describe(
    'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
  ),
})
  .describe('A speech recognition result corresponding to a portion of the audio.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p2beta1SpeechTranscription =
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema = type({
  'vertices?': type(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema)
    .array()
    .describe('Normalized vertices of the bounding polygon.'),
})
  .describe(
    "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPoly =
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema.infer

export const GoogleCloudVideointelligenceV1p2beta1TextFrameSchema = type({
  'rotatedBoundingBox?': GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema.describe(
    'Bounding polygon of the detected text for this frame.',
  ),
  'timeOffset?': type('string').describe('Timestamp of this frame.'),
})
  .describe(
    'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p2beta1TextFrame =
  typeof GoogleCloudVideointelligenceV1p2beta1TextFrameSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    ),
  'frames?': type(GoogleCloudVideointelligenceV1p2beta1TextFrameSchema)
    .array()
    .describe('Information related to the frames where OCR detected text appears.'),
  'segment?': GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.describe(
    'Video segment where a text snippet was detected.',
  ),
})
  .describe('Video segment level annotation results for text detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p2beta1TextSegment =
  typeof GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema = type({
  'segments?': type(GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema)
    .array()
    .describe('All video segments where OCR detected text appears.'),
  'text?': type('string').describe('The detected text.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p2beta1TextAnnotation =
  typeof GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema = type({
  'error?': GoogleRpcStatusSchema.describe(
    'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
  ),
  'explicitAnnotation?':
    GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema.describe(
      'Explicit content annotation.',
    ),
  'faceAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema)
    .array()
    .describe('Deprecated. Please use `face_detection_annotations` instead.'),
  'faceDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema,
  )
    .array()
    .describe('Face detection annotations.'),
  'frameLabelAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Label annotations on frame level. There is exactly one element for each unique label.',
    ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'logoRecognitionAnnotations?': type(
    GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema,
  )
    .array()
    .describe('Annotations for list of logos detected, tracked and recognized in video.'),
  'objectAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema)
    .array()
    .describe('Annotations for list of objects detected and tracked in video.'),
  'personDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema,
  )
    .array()
    .describe('Person detection annotations.'),
  'segment?': GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema.describe(
    'Video segment on which the annotation is run.',
  ),
  'segmentLabelAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    ),
  'segmentPresenceLabelAnnotations?': type(
    GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema,
  )
    .array()
    .describe(
      'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'shotAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema)
    .array()
    .describe('Shot annotations. Each shot is represented as a video segment.'),
  'shotLabelAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on shot level. There is exactly one element for each unique label.',
    ),
  'shotPresenceLabelAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'speechTranscriptions?': type(GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema)
    .array()
    .describe('Speech transcription.'),
  'textAnnotations?': type(GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema)
    .array()
    .describe(
      'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    ),
})
  .describe('Annotation results for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResults =
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema.infer

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema = type({
  'annotationResults?': type(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema)
    .array()
    .describe('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponse =
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema = type({
  'endTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
  ),
  'startTimeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
  ),
})
  .describe('Video segment.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoSegment' })

export type GoogleCloudVideointelligenceV1p3beta1VideoSegment =
  typeof GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema = type({
  'feature?': type(
    "'FEATURE_UNSPECIFIED' | 'LABEL_DETECTION' | 'SHOT_CHANGE_DETECTION' | 'EXPLICIT_CONTENT_DETECTION' | 'FACE_DETECTION' | 'SPEECH_TRANSCRIPTION' | 'TEXT_DETECTION' | 'OBJECT_TRACKING' | 'LOGO_RECOGNITION' | 'CELEBRITY_RECOGNITION' | 'PERSON_DETECTION'",
  ).describe(
    'Specifies which feature is being tracked if the request contains more than one feature.',
  ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
  ),
  'segment?': GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.describe(
    'Specifies which segment is being tracked if the request contains more than one segment.',
  ),
  'startTime?': type('string').describe('Time when the request was received.'),
  'updateTime?': type('string').describe('Time of the most recent update.'),
})
  .describe('Annotation progress for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationProgress' })

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgress =
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema = type({
  'annotationProgress?': type(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema)
    .array()
    .describe('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoProgress' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgress =
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema = type({
  'model?': type('string').describe(
    'Model to use for explicit content detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
  ),
})
  .describe('Config for EXPLICIT_CONTENT_DETECTION.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema = type({
  'includeAttributes?': type('boolean').describe(
    "Whether to enable face attributes detection, such as glasses, dark_glasses, mouth_open etc. Ignored if 'include_bounding_boxes' is set to false.",
  ),
  'includeBoundingBoxes?': type('boolean').describe(
    'Whether bounding boxes are included in the face annotation output.',
  ),
  'model?': type('string').describe(
    'Model to use for face detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
  ),
})
  .describe('Config for FACE_DETECTION.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema = type({
  'frameConfidenceThreshold?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The confidence threshold we perform filtering on the labels from frame-level detection. If not set, it is set to 0.4 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.',
    ),
  'labelDetectionMode?': type(
    "'LABEL_DETECTION_MODE_UNSPECIFIED' | 'SHOT_MODE' | 'FRAME_MODE' | 'SHOT_AND_FRAME_MODE'",
  ).describe(
    'What labels should be detected with LABEL_DETECTION, in addition to video-level labels or segment-level labels. If unspecified, defaults to `SHOT_MODE`.',
  ),
  'model?': type('string').describe(
    'Model to use for label detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
  ),
  'stationaryCamera?': type('boolean').describe(
    'Whether the video has been shot from a stationary (i.e., non-moving) camera. When set to true, might improve detection accuracy for moving objects. Should be used with `SHOT_AND_FRAME_MODE` enabled.',
  ),
  'videoConfidenceThreshold?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      "The confidence threshold we perform filtering on the labels from video-level and shot-level detections. If not set, it's set to 0.3 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.",
    ),
})
  .describe('Config for LABEL_DETECTION.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema = type({
  'model?': type('string').describe(
    'Model to use for object tracking. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
  ),
})
  .describe('Config for OBJECT_TRACKING.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema = type({
  'includeAttributes?': type('boolean').describe(
    "Whether to enable person attributes detection, such as cloth color (black, blue, etc), type (coat, dress, etc), pattern (plain, floral, etc), hair, etc. Ignored if 'include_bounding_boxes' is set to false.",
  ),
  'includeBoundingBoxes?': type('boolean').describe(
    'Whether bounding boxes are included in the person detection annotation output.',
  ),
  'includePoseLandmarks?': type('boolean').describe(
    "Whether to enable pose landmarks detection. Ignored if 'include_bounding_boxes' is set to false.",
  ),
})
  .describe('Config for PERSON_DETECTION.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema = type({
  'model?': type('string').describe(
    'Model to use for shot change detection. Supported values: "builtin/stable" (the default if unset), "builtin/latest", and "builtin/legacy".',
  ),
})
  .describe('Config for SHOT_CHANGE_DETECTION.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ShotChangeDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema = type({
  'phrases?': type('string[]').describe(
    'Optional. A list of strings containing words and phrases "hints" so that the speech recognition is more likely to recognize them. This can be used to improve the accuracy for specific words and phrases, for example, if specific commands are typically spoken by the user. This can also be used to add additional words to the vocabulary of the recognizer. See [usage limits](https://cloud.google.com/speech/limits#content).',
  ),
})
  .describe(
    'Provides "hints" to the speech recognizer to favor specific words and phrases in the results.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechContext' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechContext =
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema = type({
  'audioTracks?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Optional. For file formats, such as MXF or MKV, supporting multiple audio tracks, specify up to two tracks. Default: track 0.',
    ),
  'diarizationSpeakerCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Optional. If set, specifies the estimated number of speakers in the conversation. If not set, defaults to '2'. Ignored unless enable_speaker_diarization is set to true.",
  ),
  'enableAutomaticPunctuation?': type('boolean').describe(
    "Optional. If 'true', adds punctuation to recognition result hypotheses. This feature is only available in select languages. Setting this for requests in other languages has no effect at all. The default 'false' value does not add punctuation to result hypotheses. NOTE: \"This is currently offered as an experimental service, complimentary to all users. In the future this may be exclusively available as a premium feature.\"",
  ),
  'enableSpeakerDiarization?': type('boolean').describe(
    "Optional. If 'true', enables speaker detection for each recognized word in the top alternative of the recognition result using a speaker_tag provided in the WordInfo. Note: When this is true, we send all the words from the beginning of the audio for the top alternative in every consecutive response. This is done in order to improve our speaker tags as our models learn to identify the speakers in the conversation over time.",
  ),
  'enableWordConfidence?': type('boolean').describe(
    'Optional. If `true`, the top result includes a list of words and the confidence for those words. If `false`, no word-level confidence information is returned. The default is `false`.',
  ),
  'filterProfanity?': type('boolean').describe(
    'Optional. If set to `true`, the server will attempt to filter out profanities, replacing all but the initial character in each filtered word with asterisks, e.g. "f***". If set to `false` or omitted, profanities won\'t be filtered out.',
  ),
  'languageCode?': type('string').describe(
    'Required. *Required* The language of the supplied audio as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US". See [Language Support](https://cloud.google.com/speech/docs/languages) for a list of the currently supported language codes.',
  ),
  'maxAlternatives?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Maximum number of recognition hypotheses to be returned. Specifically, the maximum number of `SpeechRecognitionAlternative` messages within each `SpeechTranscription`. The server may return fewer than `max_alternatives`. Valid values are `0`-`30`. A value of `0` or `1` will return a maximum of one. If omitted, will return a maximum of one.',
  ),
  'speechContexts?': type(GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema)
    .array()
    .describe('Optional. A means to provide context to assist the speech recognition.'),
})
  .describe('Config for SPEECH_TRANSCRIPTION.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscriptionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema = type({
  'languageHints?': type('string[]').describe(
    'Language hint can be specified if the language to be detected is known a priori. It can increase the accuracy of the detection. Language hint must be language code in BCP-47 format. Automatic language detection is performed if no hint is provided.',
  ),
  'model?': type('string').describe(
    'Model to use for text detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
  ),
})
  .describe('Config for TEXT_DETECTION.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextDetectionConfig' })

export type GoogleCloudVideointelligenceV1p3beta1TextDetectionConfig =
  typeof GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1VideoContextSchema = type({
  'explicitContentDetectionConfig?':
    GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema.describe(
      'Config for EXPLICIT_CONTENT_DETECTION.',
    ),
  'faceDetectionConfig?': GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema.describe(
    'Config for FACE_DETECTION.',
  ),
  'labelDetectionConfig?': GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema.describe(
    'Config for LABEL_DETECTION.',
  ),
  'objectTrackingConfig?': GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema.describe(
    'Config for OBJECT_TRACKING.',
  ),
  'personDetectionConfig?':
    GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema.describe(
      'Config for PERSON_DETECTION.',
    ),
  'segments?': type(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
    .array()
    .describe(
      'Video segments to annotate. The segments may overlap and are not required to be contiguous or span the whole video. If unspecified, each video is treated as a single segment.',
    ),
  'shotChangeDetectionConfig?':
    GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema.describe(
      'Config for SHOT_CHANGE_DETECTION.',
    ),
  'speechTranscriptionConfig?':
    GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema.describe(
      'Config for SPEECH_TRANSCRIPTION.',
    ),
  'textDetectionConfig?': GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema.describe(
    'Config for TEXT_DETECTION.',
  ),
})
  .describe('Video context and/or feature-specific parameters.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoContext' })

export type GoogleCloudVideointelligenceV1p3beta1VideoContext =
  typeof GoogleCloudVideointelligenceV1p3beta1VideoContextSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema = type({
  'features?': type(
    "'FEATURE_UNSPECIFIED' | 'LABEL_DETECTION' | 'SHOT_CHANGE_DETECTION' | 'EXPLICIT_CONTENT_DETECTION' | 'FACE_DETECTION' | 'SPEECH_TRANSCRIPTION' | 'TEXT_DETECTION' | 'OBJECT_TRACKING' | 'LOGO_RECOGNITION' | 'CELEBRITY_RECOGNITION' | 'PERSON_DETECTION'",
  )
    .array()
    .describe('Required. Requested video annotation features.'),
  'inputContent?': type('string').describe(
    'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
  ),
  'inputUri?': type('string').describe(
    "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
  ),
  'locationId?': type('string').describe(
    'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
  ),
  'outputUri?': type('string').describe(
    'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
  ),
  'videoContext?': GoogleCloudVideointelligenceV1p3beta1VideoContextSchema.describe(
    'Additional video context and/or feature-specific parameters.',
  ),
})
  .describe('Video annotation request.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoRequest' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequest =
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1CelebritySchema = type({
  'description?': type('string').describe(
    'Textual description of additional information about the celebrity, if applicable.',
  ),
  'displayName?': type('string').describe('The celebrity name.'),
  'name?': type('string').describe(
    'The resource name of the celebrity. Have the format `video-intelligence/kg-mid` indicates a celebrity from preloaded gallery. kg-mid is the id in Google knowledge graph, which is unique for the celebrity.',
  ),
})
  .describe('Celebrity definition.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Celebrity' })

export type GoogleCloudVideointelligenceV1p3beta1Celebrity =
  typeof GoogleCloudVideointelligenceV1p3beta1CelebritySchema.infer

export const GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema = type({
  'celebrity?': GoogleCloudVideointelligenceV1p3beta1CelebritySchema.describe(
    'The recognized celebrity.',
  ),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Recognition confidence. Range [0, 1].'),
})
  .describe('The recognized celebrity with confidence score.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_RecognizedCelebrity' })

export type GoogleCloudVideointelligenceV1p3beta1RecognizedCelebrity =
  typeof GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema.infer

export const GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Detected attribute confidence. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
  ),
  'value?': type('string').describe(
    'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
  ),
})
  .describe('A generic detected attribute represented by name in string format.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedAttribute' })

export type GoogleCloudVideointelligenceV1p3beta1DetectedAttribute =
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema = type({
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('X coordinate.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Y coordinate.'),
})
  .describe(
    'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedVertex' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedVertex =
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The confidence score of the detected landmark. Range [0, 1].'),
  'name?': type('string').describe(
    'The name of this landmark, for example, left_hand, right_shoulder.',
  ),
  'point?': GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema.describe(
    'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
  ),
})
  .describe('A generic detected landmark represented by name in string format and a 2D location.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedLandmark' })

export type GoogleCloudVideointelligenceV1p3beta1DetectedLandmark =
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema = type({
  'bottom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Bottom Y coordinate.'),
  'left?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Left X coordinate.'),
  'right?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Right X coordinate.'),
  'top?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Top Y coordinate.'),
})
  .describe(
    'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingBox' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBox =
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema)
    .array()
    .describe('Optional. The attributes of the object in the bounding box.'),
  'landmarks?': type(GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema)
    .array()
    .describe('Optional. The detected landmarks.'),
  'normalizedBoundingBox?':
    GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema.describe(
      'Normalized Bounding box in a frame, where the object is located.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
  ),
})
  .describe(
    'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TimestampedObject' })

export type GoogleCloudVideointelligenceV1p3beta1TimestampedObject =
  typeof GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1TrackSchema = type({
  'attributes?': type(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema)
    .array()
    .describe('Optional. Attributes in the track level.'),
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Optional. The confidence score of the tracked object.'),
  'segment?': GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.describe(
    'Video segment of a track.',
  ),
  'timestampedObjects?': type(GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema)
    .array()
    .describe('The object with timestamp and attributes per frame in the track.'),
})
  .describe('A track of an object instance.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Track' })

export type GoogleCloudVideointelligenceV1p3beta1Track =
  typeof GoogleCloudVideointelligenceV1p3beta1TrackSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema = type({
  'celebrities?': type(GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema)
    .array()
    .describe('Top N match of the celebrities for the face in this track.'),
  'faceTrack?': GoogleCloudVideointelligenceV1p3beta1TrackSchema.describe(
    "A track of a person's face.",
  ),
})
  .describe(
    'The annotation result of a celebrity face track. RecognizedCelebrity field could be empty if the face track does not have any matched celebrities.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityTrack' })

export type GoogleCloudVideointelligenceV1p3beta1CelebrityTrack =
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema = type({
  'celebrityTracks?': type(GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema)
    .array()
    .describe(
      'The tracks detected from the input video, including recognized celebrities and other detected faces in the video.',
    ),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Celebrity recognition annotation per video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema = type({
  'pornographyLikelihood?': type(
    "'LIKELIHOOD_UNSPECIFIED' | 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY'",
  ).describe('Likelihood of the pornography content..'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for explicit content.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentFrame' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrame =
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema)
    .array()
    .describe('All video frames where explicit content was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema = type({
  'normalizedBoundingBoxes?': type(GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema)
    .array()
    .describe(
      'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
    ),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceFrame' })

export type GoogleCloudVideointelligenceV1p3beta1FaceFrame =
  typeof GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema = type({
  'segment?': GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.describe(
    'Video segment where a face was detected.',
  ),
})
  .describe('Video segment level annotation results for face detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceSegment' })

export type GoogleCloudVideointelligenceV1p3beta1FaceSegment =
  typeof GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema = type({
  'frames?': type(GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema)
    .array()
    .describe('All video frames where a face was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema)
    .array()
    .describe('All video segments where a face was detected.'),
  'thumbnail?': type('string').describe(
    'Thumbnail of a representative face view (in JPEG format).',
  ),
})
  .describe('Deprecated. No effect.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1FaceAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema = type({
  'thumbnail?': type('string').describe("The thumbnail of a person's face."),
  'tracks?': type(GoogleCloudVideointelligenceV1p3beta1TrackSchema)
    .array()
    .describe('The face tracks with attributes.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Face detection annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1EntitySchema = type({
  'description?': type('string').describe('Textual description, e.g., `Fixed-gear bicycle`.'),
  'entityId?': type('string').describe(
    'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
  ),
  'languageCode?': type('string').describe('Language code for `description` in BCP-47 format.'),
})
  .describe('Detected entity from video analysis.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Entity' })

export type GoogleCloudVideointelligenceV1p3beta1Entity =
  typeof GoogleCloudVideointelligenceV1p3beta1EntitySchema.infer

export const GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'timeOffset?': type('string').describe(
    'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
  ),
})
  .describe('Video frame level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelFrame' })

export type GoogleCloudVideointelligenceV1p3beta1LabelFrame =
  typeof GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Confidence that the label is accurate. Range: [0, 1].'),
  'segment?': GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.describe(
    'Video segment where a label was detected.',
  ),
})
  .describe('Video segment level annotation results for label detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelSegment' })

export type GoogleCloudVideointelligenceV1p3beta1LabelSegment =
  typeof GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema = type({
  'categoryEntities?': type(GoogleCloudVideointelligenceV1p3beta1EntitySchema)
    .array()
    .describe(
      'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
    ),
  'entity?': GoogleCloudVideointelligenceV1p3beta1EntitySchema.describe('Detected entity.'),
  'frames?': type(GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema)
    .array()
    .describe('All video frames where a label was detected.'),
  'segments?': type(GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema)
    .array()
    .describe('All video segments where a label was detected.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Label annotation.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1LabelAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema = type({
  'entity?': GoogleCloudVideointelligenceV1p3beta1EntitySchema.describe(
    'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
  ),
  'segments?': type(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
    .array()
    .describe(
      'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
    ),
  'tracks?': type(GoogleCloudVideointelligenceV1p3beta1TrackSchema)
    .array()
    .describe(
      'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
    ),
})
  .describe('Annotation corresponding to one detected, tracked and recognized logo class.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LogoRecognitionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema = type({
  'normalizedBoundingBox?':
    GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema.describe(
      'The normalized bounding box location of this object track for the frame.',
    ),
  'timeOffset?': type('string').describe('The timestamp of the frame in microseconds.'),
})
  .describe(
    'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingFrame' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrame =
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("Object category's labeling confidence of this track."),
  'entity?': GoogleCloudVideointelligenceV1p3beta1EntitySchema.describe(
    'Entity to specify the object category that this track is labeled as.',
  ),
  'frames?': type(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema)
    .array()
    .describe(
      'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
    ),
  'segment?': GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.describe(
    'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
  ),
  'trackId?': type('string').describe(
    'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
  ),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Annotations corresponding to one tracked object.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema = type({
  'tracks?': type(GoogleCloudVideointelligenceV1p3beta1TrackSchema)
    .array()
    .describe('The detected tracks of a person.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe('Person detection annotation per video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1WordInfoSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'endTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'speakerTag?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
  ),
  'startTime?': type('string').describe(
    'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
  ),
  'word?': type('string').describe('The word corresponding to this set of information.'),
})
  .describe(
    'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_WordInfo' })

export type GoogleCloudVideointelligenceV1p3beta1WordInfo =
  typeof GoogleCloudVideointelligenceV1p3beta1WordInfoSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
    ),
  'transcript?': type('string').describe(
    'Transcript text representing the words that the user spoke.',
  ),
  'words?': type(GoogleCloudVideointelligenceV1p3beta1WordInfoSchema)
    .array()
    .describe(
      'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
    ),
})
  .describe('Alternative hypotheses (a.k.a. n-best list).')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechRecognitionAlternative' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternative =
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema = type({
  'alternatives?': type(GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema)
    .array()
    .describe(
      'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
    ),
  'languageCode?': type('string').describe(
    'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
  ),
})
  .describe('A speech recognition result corresponding to a portion of the audio.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscription' })

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscription =
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema = type({
  'vertices?': type(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema)
    .array()
    .describe('Normalized vertices of the bounding polygon.'),
})
  .describe(
    "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingPoly' })

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPoly =
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema.infer

export const GoogleCloudVideointelligenceV1p3beta1TextFrameSchema = type({
  'rotatedBoundingBox?': GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema.describe(
    'Bounding polygon of the detected text for this frame.',
  ),
  'timeOffset?': type('string').describe('Timestamp of this frame.'),
})
  .describe(
    'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextFrame' })

export type GoogleCloudVideointelligenceV1p3beta1TextFrame =
  typeof GoogleCloudVideointelligenceV1p3beta1TextFrameSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema = type({
  'confidence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
    ),
  'frames?': type(GoogleCloudVideointelligenceV1p3beta1TextFrameSchema)
    .array()
    .describe('Information related to the frames where OCR detected text appears.'),
  'segment?': GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.describe(
    'Video segment where a text snippet was detected.',
  ),
})
  .describe('Video segment level annotation results for text detection.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextSegment' })

export type GoogleCloudVideointelligenceV1p3beta1TextSegment =
  typeof GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema = type({
  'segments?': type(GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema)
    .array()
    .describe('All video segments where OCR detected text appears.'),
  'text?': type('string').describe('The detected text.'),
  'version?': type('string').describe('Feature version.'),
})
  .describe(
    'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextAnnotation' })

export type GoogleCloudVideointelligenceV1p3beta1TextAnnotation =
  typeof GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema = type({
  'celebrityRecognitionAnnotations?':
    GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema.describe(
      'Celebrity recognition annotations.',
    ),
  'error?': GoogleRpcStatusSchema.describe(
    'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
  ),
  'explicitAnnotation?':
    GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema.describe(
      'Explicit content annotation.',
    ),
  'faceAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema)
    .array()
    .describe('Deprecated. Please use `face_detection_annotations` instead.'),
  'faceDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema,
  )
    .array()
    .describe('Face detection annotations.'),
  'frameLabelAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Label annotations on frame level. There is exactly one element for each unique label.',
    ),
  'inputUri?': type('string').describe(
    'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
  ),
  'logoRecognitionAnnotations?': type(
    GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema,
  )
    .array()
    .describe('Annotations for list of logos detected, tracked and recognized in video.'),
  'objectAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema)
    .array()
    .describe('Annotations for list of objects detected and tracked in video.'),
  'personDetectionAnnotations?': type(
    GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema,
  )
    .array()
    .describe('Person detection annotations.'),
  'segment?': GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema.describe(
    'Video segment on which the annotation is run.',
  ),
  'segmentLabelAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
    ),
  'segmentPresenceLabelAnnotations?': type(
    GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema,
  )
    .array()
    .describe(
      'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'shotAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
    .array()
    .describe('Shot annotations. Each shot is represented as a video segment.'),
  'shotLabelAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Topical label annotations on shot level. There is exactly one element for each unique label.',
    ),
  'shotPresenceLabelAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
    .array()
    .describe(
      'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
    ),
  'speechTranscriptions?': type(GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema)
    .array()
    .describe('Speech transcription.'),
  'textAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema)
    .array()
    .describe(
      'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
    ),
})
  .describe('Annotation results for a single video.')
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResults =
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema = type({
  'annotationResults?': type(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema)
    .array()
    .describe('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
})
  .describe(
    'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponse =
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema = type({
  'explicitAnnotation?':
    GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema.describe(
      'Explicit content annotation results.',
    ),
  'frameTimestamp?': type('string').describe('Timestamp of the processed frame in microseconds.'),
  'labelAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema)
    .array()
    .describe('Label annotation results.'),
  'objectAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema)
    .array()
    .describe('Object tracking results.'),
  'shotAnnotations?': type(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema)
    .array()
    .describe('Shot annotation results. Each shot is represented as a video segment.'),
})
  .describe(
    'Streaming annotation results corresponding to a portion of the video that is currently being processed. Only ONE type of annotation will be specified in the response.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingVideoAnnotationResults' })

export type GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResults =
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema.infer

export const GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema = type({
  'annotationResults?':
    GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema.describe(
      'Streaming annotation results.',
    ),
  'annotationResultsUri?': type('string').describe(
    "Google Cloud Storage URI that stores annotation results of one streaming session in JSON format. It is the annotation_result_storage_directory from the request followed by '/cloud_project_number-session_id'.",
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'If set, returns a google.rpc.Status message that specifies the error for the operation.',
  ),
})
  .describe(
    '`StreamingAnnotateVideoResponse` is the only message returned to the client by `StreamingAnnotateVideo`. A series of zero or more `StreamingAnnotateVideoResponse` messages are streamed back to the client.',
  )
  .configure({ ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingAnnotateVideoResponse' })

export type GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponse =
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
})
  .describe(
    'This resource represents a long-running operation that is the result of a network API call.',
  )
  .configure({ ref: 'GoogleLongrunning_Operation' })

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
