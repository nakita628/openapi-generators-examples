import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudVideointelligenceV1VideoSegmentSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1_VideoSegment', description: 'Video segment.' },
)

export type GoogleCloudVideointelligenceV1VideoSegment = Static<
  typeof GoogleCloudVideointelligenceV1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('LABEL_DETECTION'),
          Type.Literal('SHOT_CHANGE_DETECTION'),
          Type.Literal('EXPLICIT_CONTENT_DETECTION'),
          Type.Literal('FACE_DETECTION'),
          Type.Literal('SPEECH_TRANSCRIPTION'),
          Type.Literal('TEXT_DETECTION'),
          Type.Literal('OBJECT_TRACKING'),
          Type.Literal('LOGO_RECOGNITION'),
          Type.Literal('PERSON_DETECTION'),
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
        },
      ),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    startTime: Type.Optional(Type.String({ description: 'Time when the request was received.' })),
    updateTime: Type.Optional(Type.String({ description: 'Time of the most recent update.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationProgress',
    description: 'Annotation progress for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1VideoAnnotationProgress = Static<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema = Type.Object(
  {
    annotationProgress: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoProgress',
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1AnnotateVideoProgress = Static<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpc_Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudVideointelligenceV1ExplicitContentFrameSchema = Type.Object(
  {
    pornographyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood of the pornography content..' },
      ),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_ExplicitContentFrame',
    description: 'Video frame level annotation results for explicit content.',
  },
)

export type GoogleCloudVideointelligenceV1ExplicitContentFrame = Static<
  typeof GoogleCloudVideointelligenceV1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_ExplicitContentAnnotation',
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export type GoogleCloudVideointelligenceV1ExplicitContentAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema = Type.Object(
  {
    bottom: Type.Optional(Type.Number({ description: 'Bottom Y coordinate.' })),
    left: Type.Optional(Type.Number({ description: 'Left X coordinate.' })),
    right: Type.Optional(Type.Number({ description: 'Right X coordinate.' })),
    top: Type.Optional(Type.Number({ description: 'Top Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingBox',
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export type GoogleCloudVideointelligenceV1NormalizedBoundingBox = Static<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1FaceFrameSchema = Type.Object(
  {
    normalizedBoundingBoxes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1_FaceFrame', description: 'Deprecated. No effect.' },
)

export type GoogleCloudVideointelligenceV1FaceFrame = Static<
  typeof GoogleCloudVideointelligenceV1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1FaceSegmentSchema = Type.Object(
  { segment: Type.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema) },
  {
    ref: 'GoogleCloudVideointelligenceV1_FaceSegment',
    description: 'Video segment level annotation results for face detection.',
  },
)

export type GoogleCloudVideointelligenceV1FaceSegment = Static<
  typeof GoogleCloudVideointelligenceV1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1FaceAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({ description: 'Thumbnail of a representative face view (in JPEG format).' }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1_FaceAnnotation', description: 'Deprecated. No effect.' },
)

export type GoogleCloudVideointelligenceV1FaceAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1DetectedAttributeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_DetectedAttribute',
    description: 'A generic detected attribute represented by name in string format.',
  },
)

export type GoogleCloudVideointelligenceV1DetectedAttribute = Static<
  typeof GoogleCloudVideointelligenceV1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVideointelligenceV1NormalizedVertex = Static<
  typeof GoogleCloudVideointelligenceV1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1DetectedLandmarkSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: Type.Optional(GoogleCloudVideointelligenceV1NormalizedVertexSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_DetectedLandmark',
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export type GoogleCloudVideointelligenceV1DetectedLandmark = Static<
  typeof GoogleCloudVideointelligenceV1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1TimestampedObjectSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: Type.Optional(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_TimestampedObject',
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export type GoogleCloudVideointelligenceV1TimestampedObject = Static<
  typeof GoogleCloudVideointelligenceV1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1TrackSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Optional. The confidence score of the tracked object.' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    timestampedObjects: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1_Track', description: 'A track of an object instance.' },
)

export type GoogleCloudVideointelligenceV1Track = Static<
  typeof GoogleCloudVideointelligenceV1TrackSchema
>

export const GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema = Type.Object(
  {
    thumbnail: Type.Optional(Type.String({ description: "The thumbnail of a person's face." })),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_FaceDetectionAnnotation',
    description: 'Face detection annotation.',
  },
)

export type GoogleCloudVideointelligenceV1FaceDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1EntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_Entity',
    description: 'Detected entity from video analysis.',
  },
)

export type GoogleCloudVideointelligenceV1Entity = Static<
  typeof GoogleCloudVideointelligenceV1EntitySchema
>

export const GoogleCloudVideointelligenceV1LabelFrameSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_LabelFrame',
    description: 'Video frame level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1LabelFrame = Static<
  typeof GoogleCloudVideointelligenceV1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1LabelSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_LabelSegment',
    description: 'Video segment level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1LabelSegment = Static<
  typeof GoogleCloudVideointelligenceV1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1LabelAnnotationSchema = Type.Object(
  {
    categoryEntities: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  { ref: 'GoogleCloudVideointelligenceV1_LabelAnnotation', description: 'Label annotation.' },
)

export type GoogleCloudVideointelligenceV1LabelAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema = Type.Object(
  {
    entity: Type.Optional(GoogleCloudVideointelligenceV1EntitySchema),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_LogoRecognitionAnnotation',
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  },
)

export type GoogleCloudVideointelligenceV1LogoRecognitionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema = Type.Object(
  {
    normalizedBoundingBox: Type.Optional(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema),
    timeOffset: Type.Optional(
      Type.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingFrame',
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export type GoogleCloudVideointelligenceV1ObjectTrackingFrame = Static<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: "Object category's labeling confidence of this track." }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    trackId: Type.Optional(
      Type.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingAnnotation',
    description: 'Annotations corresponding to one tracked object.',
  },
)

export type GoogleCloudVideointelligenceV1ObjectTrackingAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema = Type.Object(
  {
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_PersonDetectionAnnotation',
    description: 'Person detection annotation per video.',
  },
)

export type GoogleCloudVideointelligenceV1PersonDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1WordInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: Type.Optional(
      Type.Integer({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: Type.Optional(
      Type.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_WordInfo',
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export type GoogleCloudVideointelligenceV1WordInfo = Static<
  typeof GoogleCloudVideointelligenceV1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Type.Optional(
      Type.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_SpeechRecognitionAlternative',
    description: 'Alternative hypotheses (a.k.a. n-best list).',
  },
)

export type GoogleCloudVideointelligenceV1SpeechRecognitionAlternative = Static<
  typeof GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1SpeechTranscriptionSchema = Type.Object(
  {
    alternatives: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_SpeechTranscription',
    description: 'A speech recognition result corresponding to a portion of the audio.',
  },
)

export type GoogleCloudVideointelligenceV1SpeechTranscription = Static<
  typeof GoogleCloudVideointelligenceV1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema = Type.Object(
  {
    vertices: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingPoly',
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export type GoogleCloudVideointelligenceV1NormalizedBoundingPoly = Static<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1TextFrameSchema = Type.Object(
  {
    rotatedBoundingBox: Type.Optional(GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema),
    timeOffset: Type.Optional(Type.String({ description: 'Timestamp of this frame.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_TextFrame',
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export type GoogleCloudVideointelligenceV1TextFrame = Static<
  typeof GoogleCloudVideointelligenceV1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1TextSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_TextSegment',
    description: 'Video segment level annotation results for text detection.',
  },
)

export type GoogleCloudVideointelligenceV1TextSegment = Static<
  typeof GoogleCloudVideointelligenceV1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1TextAnnotationSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The detected text.' })),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_TextAnnotation',
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export type GoogleCloudVideointelligenceV1TextAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema = Type.Object(
  {
    error: Type.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: Type.Optional(
      GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    segmentLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationResults',
    description: 'Annotation results for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1VideoAnnotationResults = Static<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema = Type.Object(
  {
    annotationResults: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoResponse',
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1AnnotateVideoResponse = Static<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoSegmentSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1beta2_VideoSegment', description: 'Video segment.' },
)

export type GoogleCloudVideointelligenceV1beta2VideoSegment = Static<
  typeof GoogleCloudVideointelligenceV1beta2VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('LABEL_DETECTION'),
          Type.Literal('SHOT_CHANGE_DETECTION'),
          Type.Literal('EXPLICIT_CONTENT_DETECTION'),
          Type.Literal('FACE_DETECTION'),
          Type.Literal('SPEECH_TRANSCRIPTION'),
          Type.Literal('TEXT_DETECTION'),
          Type.Literal('OBJECT_TRACKING'),
          Type.Literal('LOGO_RECOGNITION'),
          Type.Literal('PERSON_DETECTION'),
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
        },
      ),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    startTime: Type.Optional(Type.String({ description: 'Time when the request was received.' })),
    updateTime: Type.Optional(Type.String({ description: 'Time of the most recent update.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationProgress',
    description: 'Annotation progress for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationProgress = Static<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema = Type.Object(
  {
    annotationProgress: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoProgress',
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoProgress = Static<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema = Type.Object(
  {
    pornographyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood of the pornography content..' },
      ),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentFrame',
    description: 'Video frame level annotation results for explicit content.',
  },
)

export type GoogleCloudVideointelligenceV1beta2ExplicitContentFrame = Static<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentAnnotation',
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export type GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema = Type.Object(
  {
    bottom: Type.Optional(Type.Number({ description: 'Bottom Y coordinate.' })),
    left: Type.Optional(Type.Number({ description: 'Left X coordinate.' })),
    right: Type.Optional(Type.Number({ description: 'Right X coordinate.' })),
    top: Type.Optional(Type.Number({ description: 'Top Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingBox',
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingBox = Static<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceFrameSchema = Type.Object(
  {
    normalizedBoundingBoxes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1beta2_FaceFrame', description: 'Deprecated. No effect.' },
)

export type GoogleCloudVideointelligenceV1beta2FaceFrame = Static<
  typeof GoogleCloudVideointelligenceV1beta2FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceSegmentSchema = Type.Object(
  { segment: Type.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema) },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_FaceSegment',
    description: 'Video segment level annotation results for face detection.',
  },
)

export type GoogleCloudVideointelligenceV1beta2FaceSegment = Static<
  typeof GoogleCloudVideointelligenceV1beta2FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({ description: 'Thumbnail of a representative face view (in JPEG format).' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_FaceAnnotation',
    description: 'Deprecated. No effect.',
  },
)

export type GoogleCloudVideointelligenceV1beta2FaceAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_DetectedAttribute',
    description: 'A generic detected attribute represented by name in string format.',
  },
)

export type GoogleCloudVideointelligenceV1beta2DetectedAttribute = Static<
  typeof GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVideointelligenceV1beta2NormalizedVertex = Static<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: Type.Optional(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_DetectedLandmark',
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export type GoogleCloudVideointelligenceV1beta2DetectedLandmark = Static<
  typeof GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_TimestampedObject',
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export type GoogleCloudVideointelligenceV1beta2TimestampedObject = Static<
  typeof GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1beta2TrackSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Optional. The confidence score of the tracked object.' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    timestampedObjects: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_Track',
    description: 'A track of an object instance.',
  },
)

export type GoogleCloudVideointelligenceV1beta2Track = Static<
  typeof GoogleCloudVideointelligenceV1beta2TrackSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema = Type.Object(
  {
    thumbnail: Type.Optional(Type.String({ description: "The thumbnail of a person's face." })),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_FaceDetectionAnnotation',
    description: 'Face detection annotation.',
  },
)

export type GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2EntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_Entity',
    description: 'Detected entity from video analysis.',
  },
)

export type GoogleCloudVideointelligenceV1beta2Entity = Static<
  typeof GoogleCloudVideointelligenceV1beta2EntitySchema
>

export const GoogleCloudVideointelligenceV1beta2LabelFrameSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_LabelFrame',
    description: 'Video frame level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1beta2LabelFrame = Static<
  typeof GoogleCloudVideointelligenceV1beta2LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_LabelSegment',
    description: 'Video segment level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1beta2LabelSegment = Static<
  typeof GoogleCloudVideointelligenceV1beta2LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema = Type.Object(
  {
    categoryEntities: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1beta2EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  { ref: 'GoogleCloudVideointelligenceV1beta2_LabelAnnotation', description: 'Label annotation.' },
)

export type GoogleCloudVideointelligenceV1beta2LabelAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema = Type.Object(
  {
    entity: Type.Optional(GoogleCloudVideointelligenceV1beta2EntitySchema),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_LogoRecognitionAnnotation',
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  },
)

export type GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema = Type.Object(
  {
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingFrame',
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingFrame = Static<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: "Object category's labeling confidence of this track." }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1beta2EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    trackId: Type.Optional(
      Type.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingAnnotation',
    description: 'Annotations corresponding to one tracked object.',
  },
)

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema = Type.Object(
  {
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_PersonDetectionAnnotation',
    description: 'Person detection annotation per video.',
  },
)

export type GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2WordInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: Type.Optional(
      Type.Integer({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: Type.Optional(
      Type.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_WordInfo',
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export type GoogleCloudVideointelligenceV1beta2WordInfo = Static<
  typeof GoogleCloudVideointelligenceV1beta2WordInfoSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Type.Optional(
      Type.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_SpeechRecognitionAlternative',
    description: 'Alternative hypotheses (a.k.a. n-best list).',
  },
)

export type GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternative = Static<
  typeof GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema = Type.Object(
  {
    alternatives: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_SpeechTranscription',
    description: 'A speech recognition result corresponding to a portion of the audio.',
  },
)

export type GoogleCloudVideointelligenceV1beta2SpeechTranscription = Static<
  typeof GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema = Type.Object(
  {
    vertices: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingPoly',
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingPoly = Static<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1beta2TextFrameSchema = Type.Object(
  {
    rotatedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema,
    ),
    timeOffset: Type.Optional(Type.String({ description: 'Timestamp of this frame.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_TextFrame',
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export type GoogleCloudVideointelligenceV1beta2TextFrame = Static<
  typeof GoogleCloudVideointelligenceV1beta2TextFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2TextSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_TextSegment',
    description: 'Video segment level annotation results for text detection.',
  },
)

export type GoogleCloudVideointelligenceV1beta2TextSegment = Static<
  typeof GoogleCloudVideointelligenceV1beta2TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2TextAnnotationSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The detected text.' })),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_TextAnnotation',
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export type GoogleCloudVideointelligenceV1beta2TextAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1beta2TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema = Type.Object(
  {
    error: Type.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: Type.Optional(
      GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    segmentLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationResults',
    description: 'Annotation results for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationResults = Static<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema = Type.Object(
  {
    annotationResults: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoResponse',
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoResponse = Static<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoSegment', description: 'Video segment.' },
)

export type GoogleCloudVideointelligenceV1p1beta1VideoSegment = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('LABEL_DETECTION'),
          Type.Literal('SHOT_CHANGE_DETECTION'),
          Type.Literal('EXPLICIT_CONTENT_DETECTION'),
          Type.Literal('FACE_DETECTION'),
          Type.Literal('SPEECH_TRANSCRIPTION'),
          Type.Literal('TEXT_DETECTION'),
          Type.Literal('OBJECT_TRACKING'),
          Type.Literal('LOGO_RECOGNITION'),
          Type.Literal('PERSON_DETECTION'),
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
        },
      ),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    startTime: Type.Optional(Type.String({ description: 'Time when the request was received.' })),
    updateTime: Type.Optional(Type.String({ description: 'Time of the most recent update.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationProgress',
    description: 'Annotation progress for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgress = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema = Type.Object(
  {
    annotationProgress: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoProgress',
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgress = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema = Type.Object(
  {
    pornographyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood of the pornography content..' },
      ),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentFrame',
    description: 'Video frame level annotation results for explicit content.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrame = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentAnnotation',
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema = Type.Object(
  {
    bottom: Type.Optional(Type.Number({ description: 'Bottom Y coordinate.' })),
    left: Type.Optional(Type.Number({ description: 'Left X coordinate.' })),
    right: Type.Optional(Type.Number({ description: 'Right X coordinate.' })),
    top: Type.Optional(Type.Number({ description: 'Top Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingBox',
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBox = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema = Type.Object(
  {
    normalizedBoundingBoxes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceFrame', description: 'Deprecated. No effect.' },
)

export type GoogleCloudVideointelligenceV1p1beta1FaceFrame = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema = Type.Object(
  { segment: Type.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema) },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceSegment',
    description: 'Video segment level annotation results for face detection.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1FaceSegment = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({ description: 'Thumbnail of a representative face view (in JPEG format).' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceAnnotation',
    description: 'Deprecated. No effect.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1FaceAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedAttribute',
    description: 'A generic detected attribute represented by name in string format.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1DetectedAttribute = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1NormalizedVertex = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: Type.Optional(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedLandmark',
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1DetectedLandmark = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_TimestampedObject',
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1TimestampedObject = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TrackSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Optional. The confidence score of the tracked object.' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    timestampedObjects: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_Track',
    description: 'A track of an object instance.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1Track = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema = Type.Object(
  {
    thumbnail: Type.Optional(Type.String({ description: "The thumbnail of a person's face." })),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceDetectionAnnotation',
    description: 'Face detection annotation.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1EntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_Entity',
    description: 'Detected entity from video analysis.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1Entity = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelFrame',
    description: 'Video frame level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1LabelFrame = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelSegment',
    description: 'Video segment level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1LabelSegment = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema = Type.Object(
  {
    categoryEntities: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1p1beta1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelAnnotation',
    description: 'Label annotation.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1LabelAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema = Type.Object(
  {
    entity: Type.Optional(GoogleCloudVideointelligenceV1p1beta1EntitySchema),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_LogoRecognitionAnnotation',
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema = Type.Object(
  {
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingFrame',
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrame = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: "Object category's labeling confidence of this track." }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1p1beta1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    trackId: Type.Optional(
      Type.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingAnnotation',
    description: 'Annotations corresponding to one tracked object.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema = Type.Object(
  {
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_PersonDetectionAnnotation',
    description: 'Person detection annotation per video.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1WordInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: Type.Optional(
      Type.Integer({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: Type.Optional(
      Type.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_WordInfo',
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1WordInfo = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Type.Optional(
      Type.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechRecognitionAlternative',
    description: 'Alternative hypotheses (a.k.a. n-best list).',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternative = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema = Type.Object(
  {
    alternatives: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechTranscription',
    description: 'A speech recognition result corresponding to a portion of the audio.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1SpeechTranscription = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema = Type.Object(
  {
    vertices: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingPoly',
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPoly = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextFrameSchema = Type.Object(
  {
    rotatedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema,
    ),
    timeOffset: Type.Optional(Type.String({ description: 'Timestamp of this frame.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_TextFrame',
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1TextFrame = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_TextSegment',
    description: 'Video segment level annotation results for text detection.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1TextSegment = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The detected text.' })),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_TextAnnotation',
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1TextAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema = Type.Object(
  {
    error: Type.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: Type.Optional(
      GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    segmentLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationResults',
    description: 'Annotation results for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResults = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema = Type.Object(
  {
    annotationResults: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoResponse',
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponse = Static<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoSegment', description: 'Video segment.' },
)

export type GoogleCloudVideointelligenceV1p2beta1VideoSegment = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('LABEL_DETECTION'),
          Type.Literal('SHOT_CHANGE_DETECTION'),
          Type.Literal('EXPLICIT_CONTENT_DETECTION'),
          Type.Literal('FACE_DETECTION'),
          Type.Literal('SPEECH_TRANSCRIPTION'),
          Type.Literal('TEXT_DETECTION'),
          Type.Literal('OBJECT_TRACKING'),
          Type.Literal('LOGO_RECOGNITION'),
          Type.Literal('PERSON_DETECTION'),
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
        },
      ),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    startTime: Type.Optional(Type.String({ description: 'Time when the request was received.' })),
    updateTime: Type.Optional(Type.String({ description: 'Time of the most recent update.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationProgress',
    description: 'Annotation progress for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgress = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema = Type.Object(
  {
    annotationProgress: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoProgress',
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgress = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema = Type.Object(
  {
    pornographyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood of the pornography content..' },
      ),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentFrame',
    description: 'Video frame level annotation results for explicit content.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrame = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentAnnotation',
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema = Type.Object(
  {
    bottom: Type.Optional(Type.Number({ description: 'Bottom Y coordinate.' })),
    left: Type.Optional(Type.Number({ description: 'Left X coordinate.' })),
    right: Type.Optional(Type.Number({ description: 'Right X coordinate.' })),
    top: Type.Optional(Type.Number({ description: 'Top Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingBox',
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBox = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema = Type.Object(
  {
    normalizedBoundingBoxes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceFrame', description: 'Deprecated. No effect.' },
)

export type GoogleCloudVideointelligenceV1p2beta1FaceFrame = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema = Type.Object(
  { segment: Type.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema) },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceSegment',
    description: 'Video segment level annotation results for face detection.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1FaceSegment = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({ description: 'Thumbnail of a representative face view (in JPEG format).' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceAnnotation',
    description: 'Deprecated. No effect.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1FaceAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedAttribute',
    description: 'A generic detected attribute represented by name in string format.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1DetectedAttribute = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1NormalizedVertex = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: Type.Optional(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedLandmark',
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1DetectedLandmark = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_TimestampedObject',
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1TimestampedObject = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TrackSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Optional. The confidence score of the tracked object.' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    timestampedObjects: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_Track',
    description: 'A track of an object instance.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1Track = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema = Type.Object(
  {
    thumbnail: Type.Optional(Type.String({ description: "The thumbnail of a person's face." })),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceDetectionAnnotation',
    description: 'Face detection annotation.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1EntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_Entity',
    description: 'Detected entity from video analysis.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1Entity = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelFrame',
    description: 'Video frame level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1LabelFrame = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelSegment',
    description: 'Video segment level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1LabelSegment = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema = Type.Object(
  {
    categoryEntities: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1p2beta1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelAnnotation',
    description: 'Label annotation.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1LabelAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema = Type.Object(
  {
    entity: Type.Optional(GoogleCloudVideointelligenceV1p2beta1EntitySchema),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_LogoRecognitionAnnotation',
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema = Type.Object(
  {
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingFrame',
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrame = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: "Object category's labeling confidence of this track." }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1p2beta1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    trackId: Type.Optional(
      Type.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingAnnotation',
    description: 'Annotations corresponding to one tracked object.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema = Type.Object(
  {
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_PersonDetectionAnnotation',
    description: 'Person detection annotation per video.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1WordInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: Type.Optional(
      Type.Integer({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: Type.Optional(
      Type.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_WordInfo',
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1WordInfo = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Type.Optional(
      Type.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechRecognitionAlternative',
    description: 'Alternative hypotheses (a.k.a. n-best list).',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternative = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema = Type.Object(
  {
    alternatives: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechTranscription',
    description: 'A speech recognition result corresponding to a portion of the audio.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1SpeechTranscription = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema = Type.Object(
  {
    vertices: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingPoly',
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPoly = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextFrameSchema = Type.Object(
  {
    rotatedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema,
    ),
    timeOffset: Type.Optional(Type.String({ description: 'Timestamp of this frame.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_TextFrame',
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1TextFrame = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_TextSegment',
    description: 'Video segment level annotation results for text detection.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1TextSegment = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The detected text.' })),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_TextAnnotation',
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1TextAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema = Type.Object(
  {
    error: Type.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: Type.Optional(
      GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    segmentLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationResults',
    description: 'Annotation results for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResults = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema = Type.Object(
  {
    annotationResults: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoResponse',
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponse = Static<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema = Type.Object(
  {
    endTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoSegment', description: 'Video segment.' },
)

export type GoogleCloudVideointelligenceV1p3beta1VideoSegment = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('LABEL_DETECTION'),
          Type.Literal('SHOT_CHANGE_DETECTION'),
          Type.Literal('EXPLICIT_CONTENT_DETECTION'),
          Type.Literal('FACE_DETECTION'),
          Type.Literal('SPEECH_TRANSCRIPTION'),
          Type.Literal('TEXT_DETECTION'),
          Type.Literal('OBJECT_TRACKING'),
          Type.Literal('LOGO_RECOGNITION'),
          Type.Literal('CELEBRITY_RECOGNITION'),
          Type.Literal('PERSON_DETECTION'),
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
        },
      ),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    startTime: Type.Optional(Type.String({ description: 'Time when the request was received.' })),
    updateTime: Type.Optional(Type.String({ description: 'Time of the most recent update.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationProgress',
    description: 'Annotation progress for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgress = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema = Type.Object(
  {
    annotationProgress: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoProgress',
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgress = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema =
  Type.Object(
    {
      model: Type.Optional(
        Type.String({
          description:
            'Model to use for explicit content detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
        }),
      ),
    },
    {
      ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentDetectionConfig',
      description: 'Config for EXPLICIT_CONTENT_DETECTION.',
    },
  )

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema = Type.Object(
  {
    includeAttributes: Type.Optional(
      Type.Boolean({
        description:
          "Whether to enable face attributes detection, such as glasses, dark_glasses, mouth_open etc. Ignored if 'include_bounding_boxes' is set to false.",
      }),
    ),
    includeBoundingBoxes: Type.Optional(
      Type.Boolean({
        description: 'Whether bounding boxes are included in the face annotation output.',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Model to use for face detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionConfig',
    description: 'Config for FACE_DETECTION.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema = Type.Object(
  {
    frameConfidenceThreshold: Type.Optional(
      Type.Number({
        description:
          'The confidence threshold we perform filtering on the labels from frame-level detection. If not set, it is set to 0.4 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.',
      }),
    ),
    labelDetectionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('LABEL_DETECTION_MODE_UNSPECIFIED'),
          Type.Literal('SHOT_MODE'),
          Type.Literal('FRAME_MODE'),
          Type.Literal('SHOT_AND_FRAME_MODE'),
        ],
        {
          description:
            'What labels should be detected with LABEL_DETECTION, in addition to video-level labels or segment-level labels. If unspecified, defaults to `SHOT_MODE`.',
        },
      ),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Model to use for label detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
    stationaryCamera: Type.Optional(
      Type.Boolean({
        description:
          'Whether the video has been shot from a stationary (i.e., non-moving) camera. When set to true, might improve detection accuracy for moving objects. Should be used with `SHOT_AND_FRAME_MODE` enabled.',
      }),
    ),
    videoConfidenceThreshold: Type.Optional(
      Type.Number({
        description:
          "The confidence threshold we perform filtering on the labels from video-level and shot-level detections. If not set, it's set to 0.3 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelDetectionConfig',
    description: 'Config for LABEL_DETECTION.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'Model to use for object tracking. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingConfig',
    description: 'Config for OBJECT_TRACKING.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema = Type.Object(
  {
    includeAttributes: Type.Optional(
      Type.Boolean({
        description:
          "Whether to enable person attributes detection, such as cloth color (black, blue, etc), type (coat, dress, etc), pattern (plain, floral, etc), hair, etc. Ignored if 'include_bounding_boxes' is set to false.",
      }),
    ),
    includeBoundingBoxes: Type.Optional(
      Type.Boolean({
        description:
          'Whether bounding boxes are included in the person detection annotation output.',
      }),
    ),
    includePoseLandmarks: Type.Optional(
      Type.Boolean({
        description:
          "Whether to enable pose landmarks detection. Ignored if 'include_bounding_boxes' is set to false.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionConfig',
    description: 'Config for PERSON_DETECTION.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description:
          'Model to use for shot change detection. Supported values: "builtin/stable" (the default if unset), "builtin/latest", and "builtin/legacy".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_ShotChangeDetectionConfig',
    description: 'Config for SHOT_CHANGE_DETECTION.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema = Type.Object(
  {
    phrases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of strings containing words and phrases "hints" so that the speech recognition is more likely to recognize them. This can be used to improve the accuracy for specific words and phrases, for example, if specific commands are typically spoken by the user. This can also be used to add additional words to the vocabulary of the recognizer. See [usage limits](https://cloud.google.com/speech/limits#content).',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechContext',
    description:
      'Provides "hints" to the speech recognizer to favor specific words and phrases in the results.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechContext = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema = Type.Object(
  {
    audioTracks: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Optional. For file formats, such as MXF or MKV, supporting multiple audio tracks, specify up to two tracks. Default: track 0.',
      }),
    ),
    diarizationSpeakerCount: Type.Optional(
      Type.Integer({
        description:
          "Optional. If set, specifies the estimated number of speakers in the conversation. If not set, defaults to '2'. Ignored unless enable_speaker_diarization is set to true.",
      }),
    ),
    enableAutomaticPunctuation: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If 'true', adds punctuation to recognition result hypotheses. This feature is only available in select languages. Setting this for requests in other languages has no effect at all. The default 'false' value does not add punctuation to result hypotheses. NOTE: \"This is currently offered as an experimental service, complimentary to all users. In the future this may be exclusively available as a premium feature.\"",
      }),
    ),
    enableSpeakerDiarization: Type.Optional(
      Type.Boolean({
        description:
          "Optional. If 'true', enables speaker detection for each recognized word in the top alternative of the recognition result using a speaker_tag provided in the WordInfo. Note: When this is true, we send all the words from the beginning of the audio for the top alternative in every consecutive response. This is done in order to improve our speaker tags as our models learn to identify the speakers in the conversation over time.",
      }),
    ),
    enableWordConfidence: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If `true`, the top result includes a list of words and the confidence for those words. If `false`, no word-level confidence information is returned. The default is `false`.',
      }),
    ),
    filterProfanity: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If set to `true`, the server will attempt to filter out profanities, replacing all but the initial character in each filtered word with asterisks, e.g. "f***". If set to `false` or omitted, profanities won\'t be filtered out.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Required. *Required* The language of the supplied audio as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US". See [Language Support](https://cloud.google.com/speech/docs/languages) for a list of the currently supported language codes.',
      }),
    ),
    maxAlternatives: Type.Optional(
      Type.Integer({
        description:
          'Optional. Maximum number of recognition hypotheses to be returned. Specifically, the maximum number of `SpeechRecognitionAlternative` messages within each `SpeechTranscription`. The server may return fewer than `max_alternatives`. Valid values are `0`-`30`. A value of `0` or `1` will return a maximum of one. If omitted, will return a maximum of one.',
      }),
    ),
    speechContexts: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema, {
        description: 'Optional. A means to provide context to assist the speech recognition.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscriptionConfig',
    description: 'Config for SPEECH_TRANSCRIPTION.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema = Type.Object(
  {
    languageHints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Language hint can be specified if the language to be detected is known a priori. It can increase the accuracy of the detection. Language hint must be language code in BCP-47 format. Automatic language detection is performed if no hint is provided.',
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Model to use for text detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_TextDetectionConfig',
    description: 'Config for TEXT_DETECTION.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1TextDetectionConfig = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoContextSchema = Type.Object(
  {
    explicitContentDetectionConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema,
    ),
    faceDetectionConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema,
    ),
    labelDetectionConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema,
    ),
    objectTrackingConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema,
    ),
    personDetectionConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema,
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
        description:
          'Video segments to annotate. The segments may overlap and are not required to be contiguous or span the whole video. If unspecified, each video is treated as a single segment.',
      }),
    ),
    shotChangeDetectionConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema,
    ),
    speechTranscriptionConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema,
    ),
    textDetectionConfig: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema,
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoContext',
    description: 'Video context and/or feature-specific parameters.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1VideoContext = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema = Type.Object(
  {
    features: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('LABEL_DETECTION'),
          Type.Literal('SHOT_CHANGE_DETECTION'),
          Type.Literal('EXPLICIT_CONTENT_DETECTION'),
          Type.Literal('FACE_DETECTION'),
          Type.Literal('SPEECH_TRANSCRIPTION'),
          Type.Literal('TEXT_DETECTION'),
          Type.Literal('OBJECT_TRACKING'),
          Type.Literal('LOGO_RECOGNITION'),
          Type.Literal('CELEBRITY_RECOGNITION'),
          Type.Literal('PERSON_DETECTION'),
        ]),
        { description: 'Required. Requested video annotation features.' },
      ),
    ),
    inputContent: Type.Optional(
      Type.String({
        description:
          'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
      }),
    ),
    inputUri: Type.Optional(
      Type.String({
        description:
          "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
      }),
    ),
    outputUri: Type.Optional(
      Type.String({
        description:
          'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
      }),
    ),
    videoContext: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoContextSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoRequest',
    description: 'Video annotation request.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequest = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebritySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Textual description of additional information about the celebrity, if applicable.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The celebrity name.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the celebrity. Have the format `video-intelligence/kg-mid` indicates a celebrity from preloaded gallery. kg-mid is the id in Google knowledge graph, which is unique for the celebrity.',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1p3beta1_Celebrity', description: 'Celebrity definition.' },
)

export type GoogleCloudVideointelligenceV1p3beta1Celebrity = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema = Type.Object(
  {
    celebrity: Type.Optional(GoogleCloudVideointelligenceV1p3beta1CelebritySchema),
    confidence: Type.Optional(
      Type.Number({ description: 'Recognition confidence. Range [0, 1].' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_RecognizedCelebrity',
    description: 'The recognized celebrity with confidence score.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1RecognizedCelebrity = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedAttribute',
    description: 'A generic detected attribute represented by name in string format.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1DetectedAttribute = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema = Type.Object(
  {
    x: Type.Optional(Type.Number({ description: 'X coordinate.' })),
    y: Type.Optional(Type.Number({ description: 'Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedVertex',
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1NormalizedVertex = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'The confidence score of the detected landmark. Range [0, 1].' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: Type.Optional(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedLandmark',
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1DetectedLandmark = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema = Type.Object(
  {
    bottom: Type.Optional(Type.Number({ description: 'Bottom Y coordinate.' })),
    left: Type.Optional(Type.Number({ description: 'Left X coordinate.' })),
    right: Type.Optional(Type.Number({ description: 'Right X coordinate.' })),
    top: Type.Optional(Type.Number({ description: 'Top Y coordinate.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingBox',
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBox = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_TimestampedObject',
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1TimestampedObject = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TrackSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: Type.Optional(
      Type.Number({ description: 'Optional. The confidence score of the tracked object.' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    timestampedObjects: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_Track',
    description: 'A track of an object instance.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1Track = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema = Type.Object(
  {
    celebrities: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema, {
        description: 'Top N match of the celebrities for the face in this track.',
      }),
    ),
    faceTrack: Type.Optional(GoogleCloudVideointelligenceV1p3beta1TrackSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityTrack',
    description:
      'The annotation result of a celebrity face track. RecognizedCelebrity field could be empty if the face track does not have any matched celebrities.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1CelebrityTrack = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema =
  Type.Object(
    {
      celebrityTracks: Type.Optional(
        Type.Array(GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema, {
          description:
            'The tracks detected from the input video, including recognized celebrities and other detected faces in the video.',
        }),
      ),
      version: Type.Optional(Type.String({ description: 'Feature version.' })),
    },
    {
      ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityRecognitionAnnotation',
      description: 'Celebrity recognition annotation per video.',
    },
  )

export type GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema = Type.Object(
  {
    pornographyLikelihood: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIKELIHOOD_UNSPECIFIED'),
          Type.Literal('VERY_UNLIKELY'),
          Type.Literal('UNLIKELY'),
          Type.Literal('POSSIBLE'),
          Type.Literal('LIKELY'),
          Type.Literal('VERY_LIKELY'),
        ],
        { description: 'Likelihood of the pornography content..' },
      ),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentFrame',
    description: 'Video frame level annotation results for explicit content.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrame = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentAnnotation',
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema = Type.Object(
  {
    normalizedBoundingBoxes: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceFrame', description: 'Deprecated. No effect.' },
)

export type GoogleCloudVideointelligenceV1p3beta1FaceFrame = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema = Type.Object(
  { segment: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema) },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceSegment',
    description: 'Video segment level annotation results for face detection.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1FaceSegment = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema = Type.Object(
  {
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({ description: 'Thumbnail of a representative face view (in JPEG format).' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceAnnotation',
    description: 'Deprecated. No effect.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1FaceAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema = Type.Object(
  {
    thumbnail: Type.Optional(Type.String({ description: "The thumbnail of a person's face." })),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionAnnotation',
    description: 'Face detection annotation.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1EntitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: Type.Optional(
      Type.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_Entity',
    description: 'Detected entity from video analysis.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1Entity = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelFrame',
    description: 'Video frame level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1LabelFrame = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: 'Confidence that the label is accurate. Range: [0, 1].' }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelSegment',
    description: 'Video segment level annotation results for label detection.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1LabelSegment = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema = Type.Object(
  {
    categoryEntities: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1p3beta1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelAnnotation',
    description: 'Label annotation.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1LabelAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema = Type.Object(
  {
    entity: Type.Optional(GoogleCloudVideointelligenceV1p3beta1EntitySchema),
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_LogoRecognitionAnnotation',
    description: 'Annotation corresponding to one detected, tracked and recognized logo class.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema = Type.Object(
  {
    normalizedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: Type.Optional(
      Type.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingFrame',
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrame = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({ description: "Object category's labeling confidence of this track." }),
    ),
    entity: Type.Optional(GoogleCloudVideointelligenceV1p3beta1EntitySchema),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    trackId: Type.Optional(
      Type.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingAnnotation',
    description: 'Annotations corresponding to one tracked object.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema = Type.Object(
  {
    tracks: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionAnnotation',
    description: 'Person detection annotation per video.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1WordInfoSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: Type.Optional(
      Type.Integer({
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: Type.Optional(
      Type.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_WordInfo',
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1WordInfo = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: Type.Optional(
      Type.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechRecognitionAlternative',
    description: 'Alternative hypotheses (a.k.a. n-best list).',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternative = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema = Type.Object(
  {
    alternatives: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscription',
    description: 'A speech recognition result corresponding to a portion of the audio.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscription = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema = Type.Object(
  {
    vertices: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingPoly',
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPoly = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextFrameSchema = Type.Object(
  {
    rotatedBoundingBox: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema,
    ),
    timeOffset: Type.Optional(Type.String({ description: 'Timestamp of this frame.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_TextFrame',
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1TextFrame = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_TextSegment',
    description: 'Video segment level annotation results for text detection.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1TextSegment = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: Type.Optional(Type.String({ description: 'The detected text.' })),
    version: Type.Optional(Type.String({ description: 'Feature version.' })),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_TextAnnotation',
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1TextAnnotation = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema = Type.Object(
  {
    celebrityRecognitionAnnotations: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema,
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: Type.Optional(
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: Type.Optional(
      Type.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: Type.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    segmentLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationResults',
    description: 'Annotation results for a single video.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResults = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema = Type.Object(
  {
    annotationResults: Type.Optional(
      Type.Array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoResponse',
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponse = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema =
  Type.Object(
    {
      explicitAnnotation: Type.Optional(
        GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema,
      ),
      frameTimestamp: Type.Optional(
        Type.String({ description: 'Timestamp of the processed frame in microseconds.' }),
      ),
      labelAnnotations: Type.Optional(
        Type.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
          description: 'Label annotation results.',
        }),
      ),
      objectAnnotations: Type.Optional(
        Type.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema, {
          description: 'Object tracking results.',
        }),
      ),
      shotAnnotations: Type.Optional(
        Type.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
          description: 'Shot annotation results. Each shot is represented as a video segment.',
        }),
      ),
    },
    {
      ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingVideoAnnotationResults',
      description:
        'Streaming annotation results corresponding to a portion of the video that is currently being processed. Only ONE type of annotation will be specified in the response.',
    },
  )

export type GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResults = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema =
  Type.Object(
    {
      annotationResults: Type.Optional(
        GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema,
      ),
      annotationResultsUri: Type.Optional(
        Type.String({
          description:
            "Google Cloud Storage URI that stores annotation results of one streaming session in JSON format. It is the annotation_result_storage_directory from the request followed by '/cloud_project_number-session_id'.",
        }),
      ),
      error: Type.Optional(GoogleRpcStatusSchema),
    },
    {
      ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingAnnotateVideoResponse',
      description:
        '`StreamingAnnotateVideoResponse` is the only message returned to the client by `StreamingAnnotateVideo`. A series of zero or more `StreamingAnnotateVideoResponse` messages are streamed back to the client.',
    },
  )

export type GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponse = Static<
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunning_Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
