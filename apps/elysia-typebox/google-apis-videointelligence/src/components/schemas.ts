import { t } from 'elysia'

export const GoogleCloudVideointelligenceV1VideoSegmentSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { description: 'Video segment.' },
)

export const GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema = t.Object(
  {
    feature: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
          default: undefined,
        },
      ),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    startTime: t.Optional(t.String({ description: 'Time when the request was received.' })),
    updateTime: t.Optional(t.String({ description: 'Time of the most recent update.' })),
  },
  { description: 'Annotation progress for a single video.' },
)

export const GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema = t.Object(
  {
    annotationProgress: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleCloudVideointelligenceV1ExplicitContentFrameSchema = t.Object(
  {
    pornographyLikelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        { description: 'Likelihood of the pornography content..', default: undefined },
      ),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for explicit content.' },
)

export const GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export const GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema = t.Object(
  {
    bottom: t.Optional(t.Number({ format: 'float', description: 'Bottom Y coordinate.' })),
    left: t.Optional(t.Number({ format: 'float', description: 'Left X coordinate.' })),
    right: t.Optional(t.Number({ format: 'float', description: 'Right X coordinate.' })),
    top: t.Optional(t.Number({ format: 'float', description: 'Top Y coordinate.' })),
  },
  {
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export const GoogleCloudVideointelligenceV1FaceFrameSchema = t.Object(
  {
    normalizedBoundingBoxes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1FaceSegmentSchema = t.Object(
  { segment: t.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema) },
  { description: 'Video segment level annotation results for face detection.' },
)

export const GoogleCloudVideointelligenceV1FaceAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        format: 'byte',
        description: 'Thumbnail of a representative face view (in JPEG format).',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1DetectedAttributeSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  { description: 'A generic detected attribute represented by name in string format.' },
)

export const GoogleCloudVideointelligenceV1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVideointelligenceV1DetectedLandmarkSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'The confidence score of the detected landmark. Range [0, 1].',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: t.Optional(GoogleCloudVideointelligenceV1NormalizedVertexSchema),
  },
  {
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export const GoogleCloudVideointelligenceV1TimestampedObjectSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: t.Optional(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export const GoogleCloudVideointelligenceV1TrackSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. The confidence score of the tracked object.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    timestampedObjects: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  { description: 'A track of an object instance.' },
)

export const GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema = t.Object(
  {
    thumbnail: t.Optional(
      t.String({ format: 'byte', description: "The thumbnail of a person's face." }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Face detection annotation.' },
)

export const GoogleCloudVideointelligenceV1EntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  { description: 'Detected entity from video analysis.' },
)

export const GoogleCloudVideointelligenceV1LabelFrameSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1LabelSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1LabelAnnotationSchema = t.Object(
  {
    categoryEntities: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Label annotation.' },
)

export const GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema = t.Object(
  {
    entity: t.Optional(GoogleCloudVideointelligenceV1EntitySchema),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  { description: 'Annotation corresponding to one detected, tracked and recognized logo class.' },
)

export const GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema = t.Object(
  {
    normalizedBoundingBox: t.Optional(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema),
    timeOffset: t.Optional(
      t.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export const GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: "Object category's labeling confidence of this track.",
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    trackId: t.Optional(
      t.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Annotations corresponding to one tracked object.' },
)

export const GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema = t.Object(
  {
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Person detection annotation per video.' },
)

export const GoogleCloudVideointelligenceV1WordInfoSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: t.Optional(
      t.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export const GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: t.Optional(
      t.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: t.ReadonlyOptional(
      t.Array(GoogleCloudVideointelligenceV1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Alternative hypotheses (a.k.a. n-best list).' },
)

export const GoogleCloudVideointelligenceV1SpeechTranscriptionSchema = t.Object(
  {
    alternatives: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A speech recognition result corresponding to a portion of the audio.' },
)

export const GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema = t.Object(
  {
    vertices: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export const GoogleCloudVideointelligenceV1TextFrameSchema = t.Object(
  {
    rotatedBoundingBox: t.Optional(GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema),
    timeOffset: t.Optional(t.String({ description: 'Timestamp of this frame.' })),
  },
  {
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export const GoogleCloudVideointelligenceV1TextSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for text detection.' },
)

export const GoogleCloudVideointelligenceV1TextAnnotationSchema = t.Object(
  {
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The detected text.' })),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export const GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema = t.Object(
  {
    error: t.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: t.Optional(GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1VideoSegmentSchema),
    segmentLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  { description: 'Annotation results for a single video.' },
)

export const GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema = t.Object(
  {
    annotationResults: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1beta2VideoSegmentSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { description: 'Video segment.' },
)

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema = t.Object(
  {
    feature: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
          default: undefined,
        },
      ),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    startTime: t.Optional(t.String({ description: 'Time when the request was received.' })),
    updateTime: t.Optional(t.String({ description: 'Time of the most recent update.' })),
  },
  { description: 'Annotation progress for a single video.' },
)

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema = t.Object(
  {
    annotationProgress: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema = t.Object(
  {
    pornographyLikelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        { description: 'Likelihood of the pornography content..', default: undefined },
      ),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for explicit content.' },
)

export const GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema = t.Object(
  {
    bottom: t.Optional(t.Number({ format: 'float', description: 'Bottom Y coordinate.' })),
    left: t.Optional(t.Number({ format: 'float', description: 'Left X coordinate.' })),
    right: t.Optional(t.Number({ format: 'float', description: 'Right X coordinate.' })),
    top: t.Optional(t.Number({ format: 'float', description: 'Top Y coordinate.' })),
  },
  {
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export const GoogleCloudVideointelligenceV1beta2FaceFrameSchema = t.Object(
  {
    normalizedBoundingBoxes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1beta2FaceSegmentSchema = t.Object(
  { segment: t.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema) },
  { description: 'Video segment level annotation results for face detection.' },
)

export const GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        format: 'byte',
        description: 'Thumbnail of a representative face view (in JPEG format).',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  { description: 'A generic detected attribute represented by name in string format.' },
)

export const GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'The confidence score of the detected landmark. Range [0, 1].',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: t.Optional(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema),
  },
  {
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export const GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export const GoogleCloudVideointelligenceV1beta2TrackSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. The confidence score of the tracked object.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    timestampedObjects: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  { description: 'A track of an object instance.' },
)

export const GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema = t.Object(
  {
    thumbnail: t.Optional(
      t.String({ format: 'byte', description: "The thumbnail of a person's face." }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Face detection annotation.' },
)

export const GoogleCloudVideointelligenceV1beta2EntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  { description: 'Detected entity from video analysis.' },
)

export const GoogleCloudVideointelligenceV1beta2LabelFrameSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1beta2LabelSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema = t.Object(
  {
    categoryEntities: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1beta2EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Label annotation.' },
)

export const GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema = t.Object(
  {
    entity: t.Optional(GoogleCloudVideointelligenceV1beta2EntitySchema),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  { description: 'Annotation corresponding to one detected, tracked and recognized logo class.' },
)

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema = t.Object(
  {
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: "Object category's labeling confidence of this track.",
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1beta2EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    trackId: t.Optional(
      t.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Annotations corresponding to one tracked object.' },
)

export const GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema = t.Object(
  {
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Person detection annotation per video.' },
)

export const GoogleCloudVideointelligenceV1beta2WordInfoSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: t.Optional(
      t.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export const GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: t.Optional(
      t.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: t.ReadonlyOptional(
      t.Array(GoogleCloudVideointelligenceV1beta2WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Alternative hypotheses (a.k.a. n-best list).' },
)

export const GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema = t.Object(
  {
    alternatives: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A speech recognition result corresponding to a portion of the audio.' },
)

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema = t.Object(
  {
    vertices: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export const GoogleCloudVideointelligenceV1beta2TextFrameSchema = t.Object(
  {
    rotatedBoundingBox: t.Optional(GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema),
    timeOffset: t.Optional(t.String({ description: 'Timestamp of this frame.' })),
  },
  {
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export const GoogleCloudVideointelligenceV1beta2TextSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for text detection.' },
)

export const GoogleCloudVideointelligenceV1beta2TextAnnotationSchema = t.Object(
  {
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The detected text.' })),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema = t.Object(
  {
    error: t.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: t.Optional(
      GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
    segmentLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  { description: 'Annotation results for a single video.' },
)

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema = t.Object(
  {
    annotationResults: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { description: 'Video segment.' },
)

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema = t.Object(
  {
    feature: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
          default: undefined,
        },
      ),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    startTime: t.Optional(t.String({ description: 'Time when the request was received.' })),
    updateTime: t.Optional(t.String({ description: 'Time of the most recent update.' })),
  },
  { description: 'Annotation progress for a single video.' },
)

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema = t.Object(
  {
    annotationProgress: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema = t.Object(
  {
    pornographyLikelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        { description: 'Likelihood of the pornography content..', default: undefined },
      ),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for explicit content.' },
)

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema = t.Object(
  {
    bottom: t.Optional(t.Number({ format: 'float', description: 'Bottom Y coordinate.' })),
    left: t.Optional(t.Number({ format: 'float', description: 'Left X coordinate.' })),
    right: t.Optional(t.Number({ format: 'float', description: 'Right X coordinate.' })),
    top: t.Optional(t.Number({ format: 'float', description: 'Top Y coordinate.' })),
  },
  {
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema = t.Object(
  {
    normalizedBoundingBoxes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema = t.Object(
  { segment: t.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema) },
  { description: 'Video segment level annotation results for face detection.' },
)

export const GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        format: 'byte',
        description: 'Thumbnail of a representative face view (in JPEG format).',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  { description: 'A generic detected attribute represented by name in string format.' },
)

export const GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'The confidence score of the detected landmark. Range [0, 1].',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: t.Optional(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema),
  },
  {
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1TrackSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. The confidence score of the tracked object.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    timestampedObjects: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  { description: 'A track of an object instance.' },
)

export const GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema = t.Object(
  {
    thumbnail: t.Optional(
      t.String({ format: 'byte', description: "The thumbnail of a person's face." }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Face detection annotation.' },
)

export const GoogleCloudVideointelligenceV1p1beta1EntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  { description: 'Detected entity from video analysis.' },
)

export const GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema = t.Object(
  {
    categoryEntities: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1p1beta1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Label annotation.' },
)

export const GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema = t.Object(
  {
    entity: t.Optional(GoogleCloudVideointelligenceV1p1beta1EntitySchema),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  { description: 'Annotation corresponding to one detected, tracked and recognized logo class.' },
)

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema = t.Object(
  {
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: "Object category's labeling confidence of this track.",
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1p1beta1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    trackId: t.Optional(
      t.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Annotations corresponding to one tracked object.' },
)

export const GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema = t.Object(
  {
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Person detection annotation per video.' },
)

export const GoogleCloudVideointelligenceV1p1beta1WordInfoSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: t.Optional(
      t.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: t.Optional(
      t.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: t.ReadonlyOptional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Alternative hypotheses (a.k.a. n-best list).' },
)

export const GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema = t.Object(
  {
    alternatives: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A speech recognition result corresponding to a portion of the audio.' },
)

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema = t.Object(
  {
    vertices: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export const GoogleCloudVideointelligenceV1p1beta1TextFrameSchema = t.Object(
  {
    rotatedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema,
    ),
    timeOffset: t.Optional(t.String({ description: 'Timestamp of this frame.' })),
  },
  {
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for text detection.' },
)

export const GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema = t.Object(
  {
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The detected text.' })),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema = t.Object(
  {
    error: t.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: t.Optional(
      GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
    segmentLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  { description: 'Annotation results for a single video.' },
)

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema = t.Object(
  {
    annotationResults: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { description: 'Video segment.' },
)

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema = t.Object(
  {
    feature: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
          default: undefined,
        },
      ),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    startTime: t.Optional(t.String({ description: 'Time when the request was received.' })),
    updateTime: t.Optional(t.String({ description: 'Time of the most recent update.' })),
  },
  { description: 'Annotation progress for a single video.' },
)

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema = t.Object(
  {
    annotationProgress: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema = t.Object(
  {
    pornographyLikelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        { description: 'Likelihood of the pornography content..', default: undefined },
      ),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for explicit content.' },
)

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema = t.Object(
  {
    bottom: t.Optional(t.Number({ format: 'float', description: 'Bottom Y coordinate.' })),
    left: t.Optional(t.Number({ format: 'float', description: 'Left X coordinate.' })),
    right: t.Optional(t.Number({ format: 'float', description: 'Right X coordinate.' })),
    top: t.Optional(t.Number({ format: 'float', description: 'Top Y coordinate.' })),
  },
  {
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema = t.Object(
  {
    normalizedBoundingBoxes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema = t.Object(
  { segment: t.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema) },
  { description: 'Video segment level annotation results for face detection.' },
)

export const GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        format: 'byte',
        description: 'Thumbnail of a representative face view (in JPEG format).',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  { description: 'A generic detected attribute represented by name in string format.' },
)

export const GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'The confidence score of the detected landmark. Range [0, 1].',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: t.Optional(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema),
  },
  {
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1TrackSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. The confidence score of the tracked object.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    timestampedObjects: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  { description: 'A track of an object instance.' },
)

export const GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema = t.Object(
  {
    thumbnail: t.Optional(
      t.String({ format: 'byte', description: "The thumbnail of a person's face." }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Face detection annotation.' },
)

export const GoogleCloudVideointelligenceV1p2beta1EntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  { description: 'Detected entity from video analysis.' },
)

export const GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema = t.Object(
  {
    categoryEntities: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1p2beta1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Label annotation.' },
)

export const GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema = t.Object(
  {
    entity: t.Optional(GoogleCloudVideointelligenceV1p2beta1EntitySchema),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  { description: 'Annotation corresponding to one detected, tracked and recognized logo class.' },
)

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema = t.Object(
  {
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: "Object category's labeling confidence of this track.",
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1p2beta1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    trackId: t.Optional(
      t.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Annotations corresponding to one tracked object.' },
)

export const GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema = t.Object(
  {
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Person detection annotation per video.' },
)

export const GoogleCloudVideointelligenceV1p2beta1WordInfoSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: t.Optional(
      t.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: t.Optional(
      t.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: t.ReadonlyOptional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Alternative hypotheses (a.k.a. n-best list).' },
)

export const GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema = t.Object(
  {
    alternatives: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A speech recognition result corresponding to a portion of the audio.' },
)

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema = t.Object(
  {
    vertices: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export const GoogleCloudVideointelligenceV1p2beta1TextFrameSchema = t.Object(
  {
    rotatedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema,
    ),
    timeOffset: t.Optional(t.String({ description: 'Timestamp of this frame.' })),
  },
  {
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for text detection.' },
)

export const GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema = t.Object(
  {
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The detected text.' })),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema = t.Object(
  {
    error: t.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: t.Optional(
      GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
    segmentLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  { description: 'Annotation results for a single video.' },
)

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema = t.Object(
  {
    annotationResults: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema = t.Object(
  {
    endTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
      }),
    ),
    startTimeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
      }),
    ),
  },
  { description: 'Video segment.' },
)

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema = t.Object(
  {
    feature: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Specifies which feature is being tracked if the request contains more than one feature.',
          default: undefined,
        },
      ),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    startTime: t.Optional(t.String({ description: 'Time when the request was received.' })),
    updateTime: t.Optional(t.String({ description: 'Time of the most recent update.' })),
  },
  { description: 'Annotation progress for a single video.' },
)

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema = t.Object(
  {
    annotationProgress: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema, {
        description: 'Progress metadata for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'Model to use for explicit content detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  },
  { description: 'Config for EXPLICIT_CONTENT_DETECTION.' },
)

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema = t.Object(
  {
    includeAttributes: t.Optional(
      t.Boolean({
        description:
          "Whether to enable face attributes detection, such as glasses, dark_glasses, mouth_open etc. Ignored if 'include_bounding_boxes' is set to false.",
      }),
    ),
    includeBoundingBoxes: t.Optional(
      t.Boolean({
        description: 'Whether bounding boxes are included in the face annotation output.',
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Model to use for face detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  },
  { description: 'Config for FACE_DETECTION.' },
)

export const GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema = t.Object(
  {
    frameConfidenceThreshold: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The confidence threshold we perform filtering on the labels from frame-level detection. If not set, it is set to 0.4 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.',
      }),
    ),
    labelDetectionMode: t.Optional(
      t.UnionEnum(
        ['LABEL_DETECTION_MODE_UNSPECIFIED', 'SHOT_MODE', 'FRAME_MODE', 'SHOT_AND_FRAME_MODE'],
        {
          description:
            'What labels should be detected with LABEL_DETECTION, in addition to video-level labels or segment-level labels. If unspecified, defaults to `SHOT_MODE`.',
          default: undefined,
        },
      ),
    ),
    model: t.Optional(
      t.String({
        description:
          'Model to use for label detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
    stationaryCamera: t.Optional(
      t.Boolean({
        description:
          'Whether the video has been shot from a stationary (i.e., non-moving) camera. When set to true, might improve detection accuracy for moving objects. Should be used with `SHOT_AND_FRAME_MODE` enabled.',
      }),
    ),
    videoConfidenceThreshold: t.Optional(
      t.Number({
        format: 'float',
        description:
          "The confidence threshold we perform filtering on the labels from video-level and shot-level detections. If not set, it's set to 0.3 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.",
      }),
    ),
  },
  { description: 'Config for LABEL_DETECTION.' },
)

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'Model to use for object tracking. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  },
  { description: 'Config for OBJECT_TRACKING.' },
)

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema = t.Object(
  {
    includeAttributes: t.Optional(
      t.Boolean({
        description:
          "Whether to enable person attributes detection, such as cloth color (black, blue, etc), type (coat, dress, etc), pattern (plain, floral, etc), hair, etc. Ignored if 'include_bounding_boxes' is set to false.",
      }),
    ),
    includeBoundingBoxes: t.Optional(
      t.Boolean({
        description:
          'Whether bounding boxes are included in the person detection annotation output.',
      }),
    ),
    includePoseLandmarks: t.Optional(
      t.Boolean({
        description:
          "Whether to enable pose landmarks detection. Ignored if 'include_bounding_boxes' is set to false.",
      }),
    ),
  },
  { description: 'Config for PERSON_DETECTION.' },
)

export const GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema = t.Object(
  {
    model: t.Optional(
      t.String({
        description:
          'Model to use for shot change detection. Supported values: "builtin/stable" (the default if unset), "builtin/latest", and "builtin/legacy".',
      }),
    ),
  },
  { description: 'Config for SHOT_CHANGE_DETECTION.' },
)

export const GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema = t.Object(
  {
    phrases: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of strings containing words and phrases "hints" so that the speech recognition is more likely to recognize them. This can be used to improve the accuracy for specific words and phrases, for example, if specific commands are typically spoken by the user. This can also be used to add additional words to the vocabulary of the recognizer. See [usage limits](https://cloud.google.com/speech/limits#content).',
      }),
    ),
  },
  {
    description:
      'Provides "hints" to the speech recognizer to favor specific words and phrases in the results.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema = t.Object(
  {
    audioTracks: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Optional. For file formats, such as MXF or MKV, supporting multiple audio tracks, specify up to two tracks. Default: track 0.',
      }),
    ),
    diarizationSpeakerCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Optional. If set, specifies the estimated number of speakers in the conversation. If not set, defaults to '2'. Ignored unless enable_speaker_diarization is set to true.",
      }),
    ),
    enableAutomaticPunctuation: t.Optional(
      t.Boolean({
        description:
          "Optional. If 'true', adds punctuation to recognition result hypotheses. This feature is only available in select languages. Setting this for requests in other languages has no effect at all. The default 'false' value does not add punctuation to result hypotheses. NOTE: \"This is currently offered as an experimental service, complimentary to all users. In the future this may be exclusively available as a premium feature.\"",
      }),
    ),
    enableSpeakerDiarization: t.Optional(
      t.Boolean({
        description:
          "Optional. If 'true', enables speaker detection for each recognized word in the top alternative of the recognition result using a speaker_tag provided in the WordInfo. Note: When this is true, we send all the words from the beginning of the audio for the top alternative in every consecutive response. This is done in order to improve our speaker tags as our models learn to identify the speakers in the conversation over time.",
      }),
    ),
    enableWordConfidence: t.Optional(
      t.Boolean({
        description:
          'Optional. If `true`, the top result includes a list of words and the confidence for those words. If `false`, no word-level confidence information is returned. The default is `false`.',
      }),
    ),
    filterProfanity: t.Optional(
      t.Boolean({
        description:
          'Optional. If set to `true`, the server will attempt to filter out profanities, replacing all but the initial character in each filtered word with asterisks, e.g. "f***". If set to `false` or omitted, profanities won\'t be filtered out.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Required. *Required* The language of the supplied audio as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US". See [Language Support](https://cloud.google.com/speech/docs/languages) for a list of the currently supported language codes.',
      }),
    ),
    maxAlternatives: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Maximum number of recognition hypotheses to be returned. Specifically, the maximum number of `SpeechRecognitionAlternative` messages within each `SpeechTranscription`. The server may return fewer than `max_alternatives`. Valid values are `0`-`30`. A value of `0` or `1` will return a maximum of one. If omitted, will return a maximum of one.',
      }),
    ),
    speechContexts: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema, {
        description: 'Optional. A means to provide context to assist the speech recognition.',
      }),
    ),
  },
  { description: 'Config for SPEECH_TRANSCRIPTION.' },
)

export const GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema = t.Object(
  {
    languageHints: t.Optional(
      t.Array(t.String(), {
        description:
          'Language hint can be specified if the language to be detected is known a priori. It can increase the accuracy of the detection. Language hint must be language code in BCP-47 format. Automatic language detection is performed if no hint is provided.',
      }),
    ),
    model: t.Optional(
      t.String({
        description:
          'Model to use for text detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
      }),
    ),
  },
  { description: 'Config for TEXT_DETECTION.' },
)

export const GoogleCloudVideointelligenceV1p3beta1VideoContextSchema = t.Object(
  {
    explicitContentDetectionConfig: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema,
    ),
    faceDetectionConfig: t.Optional(GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema),
    labelDetectionConfig: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema,
    ),
    objectTrackingConfig: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema,
    ),
    personDetectionConfig: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema,
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
        description:
          'Video segments to annotate. The segments may overlap and are not required to be contiguous or span the whole video. If unspecified, each video is treated as a single segment.',
      }),
    ),
    shotChangeDetectionConfig: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema,
    ),
    speechTranscriptionConfig: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema,
    ),
    textDetectionConfig: t.Optional(GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema),
  },
  { description: 'Video context and/or feature-specific parameters.' },
)

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema = t.Object(
  {
    features: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { description: 'Required. Requested video annotation features.' },
      ),
    ),
    inputContent: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
      }),
    ),
    inputUri: t.Optional(
      t.String({
        description:
          "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
      }),
    ),
    locationId: t.Optional(
      t.String({
        description:
          'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
      }),
    ),
    outputUri: t.Optional(
      t.String({
        description:
          'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
      }),
    ),
    videoContext: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoContextSchema),
  },
  { description: 'Video annotation request.' },
)

export const GoogleCloudVideointelligenceV1p3beta1CelebritySchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Textual description of additional information about the celebrity, if applicable.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'The celebrity name.' })),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the celebrity. Have the format `video-intelligence/kg-mid` indicates a celebrity from preloaded gallery. kg-mid is the id in Google knowledge graph, which is unique for the celebrity.',
      }),
    ),
  },
  { description: 'Celebrity definition.' },
)

export const GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema = t.Object(
  {
    celebrity: t.Optional(GoogleCloudVideointelligenceV1p3beta1CelebritySchema),
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Recognition confidence. Range [0, 1].' }),
    ),
  },
  { description: 'The recognized celebrity with confidence score.' },
)

export const GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({ format: 'float', description: 'Detected attribute confidence. Range [0, 1].' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
      }),
    ),
  },
  { description: 'A generic detected attribute represented by name in string format.' },
)

export const GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema = t.Object(
  {
    x: t.Optional(t.Number({ format: 'float', description: 'X coordinate.' })),
    y: t.Optional(t.Number({ format: 'float', description: 'Y coordinate.' })),
  },
  {
    description:
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'The confidence score of the detected landmark. Range [0, 1].',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The name of this landmark, for example, left_hand, right_shoulder.',
      }),
    ),
    point: t.Optional(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema),
  },
  {
    description:
      'A generic detected landmark represented by name in string format and a 2D location.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema = t.Object(
  {
    bottom: t.Optional(t.Number({ format: 'float', description: 'Bottom Y coordinate.' })),
    left: t.Optional(t.Number({ format: 'float', description: 'Left X coordinate.' })),
    right: t.Optional(t.Number({ format: 'float', description: 'Right X coordinate.' })),
    top: t.Optional(t.Number({ format: 'float', description: 'Top Y coordinate.' })),
  },
  {
    description:
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema, {
        description: 'Optional. The attributes of the object in the bounding box.',
      }),
    ),
    landmarks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema, {
        description: 'Optional. The detected landmarks.',
      }),
    ),
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
      }),
    ),
  },
  {
    description:
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1TrackSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema, {
        description: 'Optional. Attributes in the track level.',
      }),
    ),
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. The confidence score of the tracked object.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    timestampedObjects: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema, {
        description: 'The object with timestamp and attributes per frame in the track.',
      }),
    ),
  },
  { description: 'A track of an object instance.' },
)

export const GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema = t.Object(
  {
    celebrities: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema, {
        description: 'Top N match of the celebrities for the face in this track.',
      }),
    ),
    faceTrack: t.Optional(GoogleCloudVideointelligenceV1p3beta1TrackSchema),
  },
  {
    description:
      'The annotation result of a celebrity face track. RecognizedCelebrity field could be empty if the face track does not have any matched celebrities.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema = t.Object(
  {
    celebrityTracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema, {
        description:
          'The tracks detected from the input video, including recognized celebrities and other detected faces in the video.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Celebrity recognition annotation per video.' },
)

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema = t.Object(
  {
    pornographyLikelihood: t.Optional(
      t.UnionEnum(
        [
          'LIKELIHOOD_UNSPECIFIED',
          'VERY_UNLIKELY',
          'UNLIKELY',
          'POSSIBLE',
          'LIKELY',
          'VERY_LIKELY',
        ],
        { description: 'Likelihood of the pornography content..', default: undefined },
      ),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for explicit content.' },
)

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema, {
        description: 'All video frames where explicit content was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema = t.Object(
  {
    normalizedBoundingBoxes: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema, {
        description:
          'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema = t.Object(
  { segment: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema) },
  { description: 'Video segment level annotation results for face detection.' },
)

export const GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema = t.Object(
  {
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema, {
        description: 'All video frames where a face was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema, {
        description: 'All video segments where a face was detected.',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        format: 'byte',
        description: 'Thumbnail of a representative face view (in JPEG format).',
      }),
    ),
  },
  { description: 'Deprecated. No effect.' },
)

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema = t.Object(
  {
    thumbnail: t.Optional(
      t.String({ format: 'byte', description: "The thumbnail of a person's face." }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema, {
        description: 'The face tracks with attributes.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Face detection annotation.' },
)

export const GoogleCloudVideointelligenceV1p3beta1EntitySchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Textual description, e.g., `Fixed-gear bicycle`.' }),
    ),
    entityId: t.Optional(
      t.String({
        description:
          'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
      }),
    ),
    languageCode: t.Optional(
      t.String({ description: 'Language code for `description` in BCP-47 format.' }),
    ),
  },
  { description: 'Detected entity from video analysis.' },
)

export const GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    timeOffset: t.Optional(
      t.String({
        description:
          'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
      }),
    ),
  },
  { description: 'Video frame level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: 'Confidence that the label is accurate. Range: [0, 1].',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for label detection.' },
)

export const GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema = t.Object(
  {
    categoryEntities: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1EntitySchema, {
        description:
          'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1p3beta1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema, {
        description: 'All video frames where a label was detected.',
      }),
    ),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema, {
        description: 'All video segments where a label was detected.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Label annotation.' },
)

export const GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema = t.Object(
  {
    entity: t.Optional(GoogleCloudVideointelligenceV1p3beta1EntitySchema),
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
        description:
          'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
      }),
    ),
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema, {
        description:
          'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
      }),
    ),
  },
  { description: 'Annotation corresponding to one detected, tracked and recognized logo class.' },
)

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema = t.Object(
  {
    normalizedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema,
    ),
    timeOffset: t.Optional(
      t.String({ description: 'The timestamp of the frame in microseconds.' }),
    ),
  },
  {
    description:
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description: "Object category's labeling confidence of this track.",
      }),
    ),
    entity: t.Optional(GoogleCloudVideointelligenceV1p3beta1EntitySchema),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema, {
        description:
          'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    trackId: t.Optional(
      t.String({
        description:
          'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Annotations corresponding to one tracked object.' },
)

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema = t.Object(
  {
    tracks: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1TrackSchema, {
        description: 'The detected tracks of a person.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  { description: 'Person detection annotation per video.' },
)

export const GoogleCloudVideointelligenceV1p3beta1WordInfoSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    speakerTag: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
      }),
    ),
    word: t.Optional(
      t.String({ description: 'The word corresponding to this set of information.' }),
    ),
  },
  {
    description:
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema = t.Object(
  {
    confidence: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
        readOnly: true,
      }),
    ),
    transcript: t.Optional(
      t.String({ description: 'Transcript text representing the words that the user spoke.' }),
    ),
    words: t.ReadonlyOptional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1WordInfoSchema, {
        description:
          'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Alternative hypotheses (a.k.a. n-best list).' },
)

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema = t.Object(
  {
    alternatives: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema, {
        description:
          'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
      }),
    ),
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A speech recognition result corresponding to a portion of the audio.' },
)

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema = t.Object(
  {
    vertices: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema, {
        description: 'Normalized vertices of the bounding polygon.',
      }),
    ),
  },
  {
    description:
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
  },
)

export const GoogleCloudVideointelligenceV1p3beta1TextFrameSchema = t.Object(
  {
    rotatedBoundingBox: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema,
    ),
    timeOffset: t.Optional(t.String({ description: 'Timestamp of this frame.' })),
  },
  {
    description:
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema = t.Object(
  {
    confidence: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
      }),
    ),
    frames: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1TextFrameSchema, {
        description: 'Information related to the frames where OCR detected text appears.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
  },
  { description: 'Video segment level annotation results for text detection.' },
)

export const GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema = t.Object(
  {
    segments: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema, {
        description: 'All video segments where OCR detected text appears.',
      }),
    ),
    text: t.Optional(t.String({ description: 'The detected text.' })),
    version: t.Optional(t.String({ description: 'Feature version.' })),
  },
  {
    description:
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema = t.Object(
  {
    celebrityRecognitionAnnotations: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema,
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    explicitAnnotation: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema,
    ),
    faceAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema, {
        description: 'Deprecated. Please use `face_detection_annotations` instead.',
      }),
    ),
    faceDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema, {
        description: 'Face detection annotations.',
      }),
    ),
    frameLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Label annotations on frame level. There is exactly one element for each unique label.',
      }),
    ),
    inputUri: t.Optional(
      t.String({
        description: 'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
      }),
    ),
    logoRecognitionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema, {
        description: 'Annotations for list of logos detected, tracked and recognized in video.',
      }),
    ),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema, {
        description: 'Annotations for list of objects detected and tracked in video.',
      }),
    ),
    personDetectionAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema, {
        description: 'Person detection annotations.',
      }),
    ),
    segment: t.Optional(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
    segmentLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
      }),
    ),
    segmentPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    shotAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
        description: 'Shot annotations. Each shot is represented as a video segment.',
      }),
    ),
    shotLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Topical label annotations on shot level. There is exactly one element for each unique label.',
      }),
    ),
    shotPresenceLabelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description:
          'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
      }),
    ),
    speechTranscriptions: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema, {
        description: 'Speech transcription.',
      }),
    ),
    textAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema, {
        description:
          'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
      }),
    ),
  },
  { description: 'Annotation results for a single video.' },
)

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema = t.Object(
  {
    annotationResults: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema, {
        description: 'Annotation results for all videos specified in `AnnotateVideoRequest`.',
      }),
    ),
  },
  {
    description:
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema = t.Object(
  {
    explicitAnnotation: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema,
    ),
    frameTimestamp: t.Optional(
      t.String({ description: 'Timestamp of the processed frame in microseconds.' }),
    ),
    labelAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema, {
        description: 'Label annotation results.',
      }),
    ),
    objectAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema, {
        description: 'Object tracking results.',
      }),
    ),
    shotAnnotations: t.Optional(
      t.Array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema, {
        description: 'Shot annotation results. Each shot is represented as a video segment.',
      }),
    ),
  },
  {
    description:
      'Streaming annotation results corresponding to a portion of the video that is currently being processed. Only ONE type of annotation will be specified in the response.',
  },
)

export const GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema = t.Object(
  {
    annotationResults: t.Optional(
      GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema,
    ),
    annotationResultsUri: t.Optional(
      t.String({
        description:
          "Google Cloud Storage URI that stores annotation results of one streaming session in JSON format. It is the annotation_result_storage_directory from the request followed by '/cloud_project_number-session_id'.",
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
  },
  {
    description:
      '`StreamingAnnotateVideoResponse` is the only message returned to the client by `StreamingAnnotateVideo`. A series of zero or more `StreamingAnnotateVideoResponse` messages are streamed back to the client.',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)
