import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleCloudVideointelligenceV1VideoSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
          ),
        ),
        startTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
          ),
        ),
      }),
    ),
    v.description('Video segment.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_VideoSegment' }),
)

export type GoogleCloudVideointelligenceV1VideoSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feature: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Specifies which feature is being tracked if the request contains more than one feature.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1VideoSegmentSchema,
          v.description(
            'Specifies which segment is being tracked if the request contains more than one segment.',
          ),
        ),
        startTime: v.pipe(v.string(), v.description('Time when the request was received.')),
        updateTime: v.pipe(v.string(), v.description('Time of the most recent update.')),
      }),
    ),
    v.description('Annotation progress for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationProgress' }),
)

export type GoogleCloudVideointelligenceV1VideoAnnotationProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationProgress: v.pipe(
          v.array(GoogleCloudVideointelligenceV1VideoAnnotationProgressSchema),
          v.description('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoProgress' }),
)

export type GoogleCloudVideointelligenceV1AnnotateVideoProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoProgressSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'GoogleRpc_Status' }),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleCloudVideointelligenceV1ExplicitContentFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pornographyLikelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description('Likelihood of the pornography content..'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for explicit content.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_ExplicitContentFrame' }),
)

export type GoogleCloudVideointelligenceV1ExplicitContentFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1ExplicitContentFrameSchema),
          v.description('All video frames where explicit content was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_ExplicitContentAnnotation' }),
)

export type GoogleCloudVideointelligenceV1ExplicitContentAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Bottom Y coordinate.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Left X coordinate.'),
        ),
        right: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Right X coordinate.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Top Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingBox' }),
)

export type GoogleCloudVideointelligenceV1NormalizedBoundingBox = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1FaceFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBoxes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema),
          v.description(
            'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
          ),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_FaceFrame' }),
)

export type GoogleCloudVideointelligenceV1FaceFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1FaceSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segment: v.pipe(
          GoogleCloudVideointelligenceV1VideoSegmentSchema,
          v.description('Video segment where a face was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_FaceSegment' }),
)

export type GoogleCloudVideointelligenceV1FaceSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1FaceFrameSchema),
          v.description('All video frames where a face was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1FaceSegmentSchema),
          v.description('All video segments where a face was detected.'),
        ),
        thumbnail: v.pipe(
          v.string(),
          v.description('Thumbnail of a representative face view (in JPEG format).'),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_FaceAnnotation' }),
)

export type GoogleCloudVideointelligenceV1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1DetectedAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detected attribute confidence. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
          ),
        ),
      }),
    ),
    v.description('A generic detected attribute represented by name in string format.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_DetectedAttribute' }),
)

export type GoogleCloudVideointelligenceV1DetectedAttribute = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_NormalizedVertex' }),
)

export type GoogleCloudVideointelligenceV1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1DetectedLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The confidence score of the detected landmark. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of this landmark, for example, left_hand, right_shoulder.'),
        ),
        point: v.pipe(
          GoogleCloudVideointelligenceV1NormalizedVertexSchema,
          v.description(
            'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
          ),
        ),
      }),
    ),
    v.description(
      'A generic detected landmark represented by name in string format and a 2D location.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_DetectedLandmark' }),
)

export type GoogleCloudVideointelligenceV1DetectedLandmark = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1TimestampedObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1DetectedAttributeSchema),
          v.description('Optional. The attributes of the object in the bounding box.'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1DetectedLandmarkSchema),
          v.description('Optional. The detected landmarks.'),
        ),
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema,
          v.description('Normalized Bounding box in a frame, where the object is located.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
          ),
        ),
      }),
    ),
    v.description(
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_TimestampedObject' }),
)

export type GoogleCloudVideointelligenceV1TimestampedObject = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1TrackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1DetectedAttributeSchema),
          v.description('Optional. Attributes in the track level.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Optional. The confidence score of the tracked object.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1VideoSegmentSchema,
          v.description('Video segment of a track.'),
        ),
        timestampedObjects: v.pipe(
          v.array(GoogleCloudVideointelligenceV1TimestampedObjectSchema),
          v.description('The object with timestamp and attributes per frame in the track.'),
        ),
      }),
    ),
    v.description('A track of an object instance.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_Track' }),
)

export type GoogleCloudVideointelligenceV1Track = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1TrackSchema
>

export const GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        thumbnail: v.pipe(v.string(), v.description("The thumbnail of a person's face.")),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1TrackSchema),
          v.description('The face tracks with attributes.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Face detection annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_FaceDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1FaceDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1EntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Textual description, e.g., `Fixed-gear bicycle`.'),
        ),
        entityId: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('Language code for `description` in BCP-47 format.'),
        ),
      }),
    ),
    v.description('Detected entity from video analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_Entity' }),
)

export type GoogleCloudVideointelligenceV1Entity = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1EntitySchema
>

export const GoogleCloudVideointelligenceV1LabelFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_LabelFrame' }),
)

export type GoogleCloudVideointelligenceV1LabelFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1LabelSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1VideoSegmentSchema,
          v.description('Video segment where a label was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_LabelSegment' }),
)

export type GoogleCloudVideointelligenceV1LabelSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1LabelAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoryEntities: v.pipe(
          v.array(GoogleCloudVideointelligenceV1EntitySchema),
          v.description(
            'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
          ),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1EntitySchema,
          v.description('Detected entity.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LabelFrameSchema),
          v.description('All video frames where a label was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LabelSegmentSchema),
          v.description('All video segments where a label was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Label annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_LabelAnnotation' }),
)

export type GoogleCloudVideointelligenceV1LabelAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entity: v.pipe(
          GoogleCloudVideointelligenceV1EntitySchema,
          v.description(
            'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
          ),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1VideoSegmentSchema),
          v.description(
            'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
          ),
        ),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1TrackSchema),
          v.description(
            'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
          ),
        ),
      }),
    ),
    v.description('Annotation corresponding to one detected, tracked and recognized logo class.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_LogoRecognitionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1LogoRecognitionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1NormalizedBoundingBoxSchema,
          v.description('The normalized bounding box location of this object track for the frame.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description('The timestamp of the frame in microseconds.'),
        ),
      }),
    ),
    v.description(
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingFrame' }),
)

export type GoogleCloudVideointelligenceV1ObjectTrackingFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description("Object category's labeling confidence of this track."),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1EntitySchema,
          v.description('Entity to specify the object category that this track is labeled as.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1ObjectTrackingFrameSchema),
          v.description(
            'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1VideoSegmentSchema,
          v.description(
            'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
          ),
        ),
        trackId: v.pipe(
          v.string(),
          v.description(
            'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Annotations corresponding to one tracked object.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_ObjectTrackingAnnotation' }),
)

export type GoogleCloudVideointelligenceV1ObjectTrackingAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1TrackSchema),
          v.description('The detected tracks of a person.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Person detection annotation per video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_PersonDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1PersonDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1WordInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        speakerTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
          ),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        word: v.pipe(
          v.string(),
          v.description('The word corresponding to this set of information.'),
        ),
      }),
    ),
    v.description(
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_WordInfo' }),
)

export type GoogleCloudVideointelligenceV1WordInfo = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        transcript: v.pipe(
          v.string(),
          v.description('Transcript text representing the words that the user spoke.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVideointelligenceV1WordInfoSchema),
          v.description(
            'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Alternative hypotheses (a.k.a. n-best list).'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_SpeechRecognitionAlternative' }),
)

export type GoogleCloudVideointelligenceV1SpeechRecognitionAlternative = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1SpeechTranscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alternatives: v.pipe(
          v.array(GoogleCloudVideointelligenceV1SpeechRecognitionAlternativeSchema),
          v.description(
            'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A speech recognition result corresponding to a portion of the audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_SpeechTranscription' }),
)

export type GoogleCloudVideointelligenceV1SpeechTranscription = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vertices: v.pipe(
          v.array(GoogleCloudVideointelligenceV1NormalizedVertexSchema),
          v.description('Normalized vertices of the bounding polygon.'),
        ),
      }),
    ),
    v.description(
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_NormalizedBoundingPoly' }),
)

export type GoogleCloudVideointelligenceV1NormalizedBoundingPoly = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1TextFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rotatedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1NormalizedBoundingPolySchema,
          v.description('Bounding polygon of the detected text for this frame.'),
        ),
        timeOffset: v.pipe(v.string(), v.description('Timestamp of this frame.')),
      }),
    ),
    v.description(
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_TextFrame' }),
)

export type GoogleCloudVideointelligenceV1TextFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1TextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
          ),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1TextFrameSchema),
          v.description('Information related to the frames where OCR detected text appears.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1VideoSegmentSchema,
          v.description('Video segment where a text snippet was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for text detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_TextSegment' }),
)

export type GoogleCloudVideointelligenceV1TextSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1TextSegmentSchema),
          v.description('All video segments where OCR detected text appears.'),
        ),
        text: v.pipe(v.string(), v.description('The detected text.')),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_TextAnnotation' }),
)

export type GoogleCloudVideointelligenceV1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
          ),
        ),
        explicitAnnotation: v.pipe(
          GoogleCloudVideointelligenceV1ExplicitContentAnnotationSchema,
          v.description('Explicit content annotation.'),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1FaceAnnotationSchema),
          v.description('Deprecated. Please use `face_detection_annotations` instead.'),
        ),
        faceDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1FaceDetectionAnnotationSchema),
          v.description('Face detection annotations.'),
        ),
        frameLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LabelAnnotationSchema),
          v.description(
            'Label annotations on frame level. There is exactly one element for each unique label.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        logoRecognitionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LogoRecognitionAnnotationSchema),
          v.description('Annotations for list of logos detected, tracked and recognized in video.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1ObjectTrackingAnnotationSchema),
          v.description('Annotations for list of objects detected and tracked in video.'),
        ),
        personDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1PersonDetectionAnnotationSchema),
          v.description('Person detection annotations.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1VideoSegmentSchema,
          v.description('Video segment on which the annotation is run.'),
        ),
        segmentLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
          ),
        ),
        segmentPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        shotAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1VideoSegmentSchema),
          v.description('Shot annotations. Each shot is represented as a video segment.'),
        ),
        shotLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on shot level. There is exactly one element for each unique label.',
          ),
        ),
        shotPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        speechTranscriptions: v.pipe(
          v.array(GoogleCloudVideointelligenceV1SpeechTranscriptionSchema),
          v.description('Speech transcription.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1TextAnnotationSchema),
          v.description(
            'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
          ),
        ),
      }),
    ),
    v.description('Annotation results for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_VideoAnnotationResults' }),
)

export type GoogleCloudVideointelligenceV1VideoAnnotationResults = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationResults: v.pipe(
          v.array(GoogleCloudVideointelligenceV1VideoAnnotationResultsSchema),
          v.description('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1_AnnotateVideoResponse' }),
)

export type GoogleCloudVideointelligenceV1AnnotateVideoResponse = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
          ),
        ),
        startTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
          ),
        ),
      }),
    ),
    v.description('Video segment.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoSegment' }),
)

export type GoogleCloudVideointelligenceV1beta2VideoSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feature: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Specifies which feature is being tracked if the request contains more than one feature.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1beta2VideoSegmentSchema,
          v.description(
            'Specifies which segment is being tracked if the request contains more than one segment.',
          ),
        ),
        startTime: v.pipe(v.string(), v.description('Time when the request was received.')),
        updateTime: v.pipe(v.string(), v.description('Time of the most recent update.')),
      }),
    ),
    v.description('Annotation progress for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationProgress' }),
)

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationProgress: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2VideoAnnotationProgressSchema),
          v.description('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoProgress' }),
)

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pornographyLikelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description('Likelihood of the pornography content..'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for explicit content.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentFrame' }),
)

export type GoogleCloudVideointelligenceV1beta2ExplicitContentFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2ExplicitContentFrameSchema),
          v.description('All video frames where explicit content was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_ExplicitContentAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Bottom Y coordinate.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Left X coordinate.'),
        ),
        right: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Right X coordinate.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Top Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingBox' }),
)

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingBox = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBoxes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema),
          v.description(
            'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
          ),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceFrame' }),
)

export type GoogleCloudVideointelligenceV1beta2FaceFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segment: v.pipe(
          GoogleCloudVideointelligenceV1beta2VideoSegmentSchema,
          v.description('Video segment where a face was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceSegment' }),
)

export type GoogleCloudVideointelligenceV1beta2FaceSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2FaceFrameSchema),
          v.description('All video frames where a face was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2FaceSegmentSchema),
          v.description('All video segments where a face was detected.'),
        ),
        thumbnail: v.pipe(
          v.string(),
          v.description('Thumbnail of a representative face view (in JPEG format).'),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detected attribute confidence. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
          ),
        ),
      }),
    ),
    v.description('A generic detected attribute represented by name in string format.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_DetectedAttribute' }),
)

export type GoogleCloudVideointelligenceV1beta2DetectedAttribute = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedVertex' }),
)

export type GoogleCloudVideointelligenceV1beta2NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The confidence score of the detected landmark. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of this landmark, for example, left_hand, right_shoulder.'),
        ),
        point: v.pipe(
          GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema,
          v.description(
            'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
          ),
        ),
      }),
    ),
    v.description(
      'A generic detected landmark represented by name in string format and a 2D location.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_DetectedLandmark' }),
)

export type GoogleCloudVideointelligenceV1beta2DetectedLandmark = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema),
          v.description('Optional. The attributes of the object in the bounding box.'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2DetectedLandmarkSchema),
          v.description('Optional. The detected landmarks.'),
        ),
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema,
          v.description('Normalized Bounding box in a frame, where the object is located.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
          ),
        ),
      }),
    ),
    v.description(
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_TimestampedObject' }),
)

export type GoogleCloudVideointelligenceV1beta2TimestampedObject = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1beta2TrackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2DetectedAttributeSchema),
          v.description('Optional. Attributes in the track level.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Optional. The confidence score of the tracked object.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1beta2VideoSegmentSchema,
          v.description('Video segment of a track.'),
        ),
        timestampedObjects: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2TimestampedObjectSchema),
          v.description('The object with timestamp and attributes per frame in the track.'),
        ),
      }),
    ),
    v.description('A track of an object instance.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_Track' }),
)

export type GoogleCloudVideointelligenceV1beta2Track = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2TrackSchema
>

export const GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        thumbnail: v.pipe(v.string(), v.description("The thumbnail of a person's face.")),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2TrackSchema),
          v.description('The face tracks with attributes.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Face detection annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_FaceDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2EntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Textual description, e.g., `Fixed-gear bicycle`.'),
        ),
        entityId: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('Language code for `description` in BCP-47 format.'),
        ),
      }),
    ),
    v.description('Detected entity from video analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_Entity' }),
)

export type GoogleCloudVideointelligenceV1beta2Entity = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2EntitySchema
>

export const GoogleCloudVideointelligenceV1beta2LabelFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelFrame' }),
)

export type GoogleCloudVideointelligenceV1beta2LabelFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1beta2VideoSegmentSchema,
          v.description('Video segment where a label was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelSegment' }),
)

export type GoogleCloudVideointelligenceV1beta2LabelSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoryEntities: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2EntitySchema),
          v.description(
            'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
          ),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1beta2EntitySchema,
          v.description('Detected entity.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LabelFrameSchema),
          v.description('All video frames where a label was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LabelSegmentSchema),
          v.description('All video segments where a label was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Label annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_LabelAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2LabelAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entity: v.pipe(
          GoogleCloudVideointelligenceV1beta2EntitySchema,
          v.description(
            'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
          ),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
          v.description(
            'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
          ),
        ),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2TrackSchema),
          v.description(
            'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
          ),
        ),
      }),
    ),
    v.description('Annotation corresponding to one detected, tracked and recognized logo class.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_LogoRecognitionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1beta2NormalizedBoundingBoxSchema,
          v.description('The normalized bounding box location of this object track for the frame.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description('The timestamp of the frame in microseconds.'),
        ),
      }),
    ),
    v.description(
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingFrame' }),
)

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description("Object category's labeling confidence of this track."),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1beta2EntitySchema,
          v.description('Entity to specify the object category that this track is labeled as.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2ObjectTrackingFrameSchema),
          v.description(
            'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1beta2VideoSegmentSchema,
          v.description(
            'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
          ),
        ),
        trackId: v.pipe(
          v.string(),
          v.description(
            'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Annotations corresponding to one tracked object.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_ObjectTrackingAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2TrackSchema),
          v.description('The detected tracks of a person.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Person detection annotation per video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_PersonDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2WordInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        speakerTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
          ),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        word: v.pipe(
          v.string(),
          v.description('The word corresponding to this set of information.'),
        ),
      }),
    ),
    v.description(
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_WordInfo' }),
)

export type GoogleCloudVideointelligenceV1beta2WordInfo = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2WordInfoSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        transcript: v.pipe(
          v.string(),
          v.description('Transcript text representing the words that the user spoke.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2WordInfoSchema),
          v.description(
            'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Alternative hypotheses (a.k.a. n-best list).'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_SpeechRecognitionAlternative' }),
)

export type GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternative = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alternatives: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2SpeechRecognitionAlternativeSchema),
          v.description(
            'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A speech recognition result corresponding to a portion of the audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_SpeechTranscription' }),
)

export type GoogleCloudVideointelligenceV1beta2SpeechTranscription = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vertices: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2NormalizedVertexSchema),
          v.description('Normalized vertices of the bounding polygon.'),
        ),
      }),
    ),
    v.description(
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_NormalizedBoundingPoly' }),
)

export type GoogleCloudVideointelligenceV1beta2NormalizedBoundingPoly = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1beta2TextFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rotatedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1beta2NormalizedBoundingPolySchema,
          v.description('Bounding polygon of the detected text for this frame.'),
        ),
        timeOffset: v.pipe(v.string(), v.description('Timestamp of this frame.')),
      }),
    ),
    v.description(
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_TextFrame' }),
)

export type GoogleCloudVideointelligenceV1beta2TextFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2TextFrameSchema
>

export const GoogleCloudVideointelligenceV1beta2TextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
          ),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2TextFrameSchema),
          v.description('Information related to the frames where OCR detected text appears.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1beta2VideoSegmentSchema,
          v.description('Video segment where a text snippet was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for text detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_TextSegment' }),
)

export type GoogleCloudVideointelligenceV1beta2TextSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1beta2TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2TextSegmentSchema),
          v.description('All video segments where OCR detected text appears.'),
        ),
        text: v.pipe(v.string(), v.description('The detected text.')),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_TextAnnotation' }),
)

export type GoogleCloudVideointelligenceV1beta2TextAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
          ),
        ),
        explicitAnnotation: v.pipe(
          GoogleCloudVideointelligenceV1beta2ExplicitContentAnnotationSchema,
          v.description('Explicit content annotation.'),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2FaceAnnotationSchema),
          v.description('Deprecated. Please use `face_detection_annotations` instead.'),
        ),
        faceDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2FaceDetectionAnnotationSchema),
          v.description('Face detection annotations.'),
        ),
        frameLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema),
          v.description(
            'Label annotations on frame level. There is exactly one element for each unique label.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        logoRecognitionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LogoRecognitionAnnotationSchema),
          v.description('Annotations for list of logos detected, tracked and recognized in video.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2ObjectTrackingAnnotationSchema),
          v.description('Annotations for list of objects detected and tracked in video.'),
        ),
        personDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2PersonDetectionAnnotationSchema),
          v.description('Person detection annotations.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1beta2VideoSegmentSchema,
          v.description('Video segment on which the annotation is run.'),
        ),
        segmentLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema),
          v.description(
            'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
          ),
        ),
        segmentPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema),
          v.description(
            'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        shotAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2VideoSegmentSchema),
          v.description('Shot annotations. Each shot is represented as a video segment.'),
        ),
        shotLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema),
          v.description(
            'Topical label annotations on shot level. There is exactly one element for each unique label.',
          ),
        ),
        shotPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2LabelAnnotationSchema),
          v.description(
            'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        speechTranscriptions: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2SpeechTranscriptionSchema),
          v.description('Speech transcription.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2TextAnnotationSchema),
          v.description(
            'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
          ),
        ),
      }),
    ),
    v.description('Annotation results for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_VideoAnnotationResults' }),
)

export type GoogleCloudVideointelligenceV1beta2VideoAnnotationResults = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationResults: v.pipe(
          v.array(GoogleCloudVideointelligenceV1beta2VideoAnnotationResultsSchema),
          v.description('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1beta2_AnnotateVideoResponse' }),
)

export type GoogleCloudVideointelligenceV1beta2AnnotateVideoResponse = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1beta2AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
          ),
        ),
        startTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
          ),
        ),
      }),
    ),
    v.description('Video segment.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoSegment' }),
)

export type GoogleCloudVideointelligenceV1p1beta1VideoSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feature: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Specifies which feature is being tracked if the request contains more than one feature.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema,
          v.description(
            'Specifies which segment is being tracked if the request contains more than one segment.',
          ),
        ),
        startTime: v.pipe(v.string(), v.description('Time when the request was received.')),
        updateTime: v.pipe(v.string(), v.description('Time of the most recent update.')),
      }),
    ),
    v.description('Annotation progress for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationProgress' }),
)

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationProgress: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationProgressSchema),
          v.description('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoProgress' }),
)

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pornographyLikelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description('Likelihood of the pornography content..'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for explicit content.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentFrame' }),
)

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1ExplicitContentFrameSchema),
          v.description('All video frames where explicit content was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ExplicitContentAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Bottom Y coordinate.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Left X coordinate.'),
        ),
        right: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Right X coordinate.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Top Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingBox' }),
)

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBox = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBoxes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema),
          v.description(
            'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
          ),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceFrame' }),
)

export type GoogleCloudVideointelligenceV1p1beta1FaceFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema,
          v.description('Video segment where a face was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceSegment' }),
)

export type GoogleCloudVideointelligenceV1p1beta1FaceSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1FaceFrameSchema),
          v.description('All video frames where a face was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1FaceSegmentSchema),
          v.description('All video segments where a face was detected.'),
        ),
        thumbnail: v.pipe(
          v.string(),
          v.description('Thumbnail of a representative face view (in JPEG format).'),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detected attribute confidence. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
          ),
        ),
      }),
    ),
    v.description('A generic detected attribute represented by name in string format.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedAttribute' }),
)

export type GoogleCloudVideointelligenceV1p1beta1DetectedAttribute = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedVertex' }),
)

export type GoogleCloudVideointelligenceV1p1beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The confidence score of the detected landmark. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of this landmark, for example, left_hand, right_shoulder.'),
        ),
        point: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema,
          v.description(
            'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
          ),
        ),
      }),
    ),
    v.description(
      'A generic detected landmark represented by name in string format and a 2D location.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_DetectedLandmark' }),
)

export type GoogleCloudVideointelligenceV1p1beta1DetectedLandmark = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema),
          v.description('Optional. The attributes of the object in the bounding box.'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1DetectedLandmarkSchema),
          v.description('Optional. The detected landmarks.'),
        ),
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema,
          v.description('Normalized Bounding box in a frame, where the object is located.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
          ),
        ),
      }),
    ),
    v.description(
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TimestampedObject' }),
)

export type GoogleCloudVideointelligenceV1p1beta1TimestampedObject = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TrackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1DetectedAttributeSchema),
          v.description('Optional. Attributes in the track level.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Optional. The confidence score of the tracked object.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema,
          v.description('Video segment of a track.'),
        ),
        timestampedObjects: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1TimestampedObjectSchema),
          v.description('The object with timestamp and attributes per frame in the track.'),
        ),
      }),
    ),
    v.description('A track of an object instance.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_Track' }),
)

export type GoogleCloudVideointelligenceV1p1beta1Track = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        thumbnail: v.pipe(v.string(), v.description("The thumbnail of a person's face.")),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1TrackSchema),
          v.description('The face tracks with attributes.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Face detection annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_FaceDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1EntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Textual description, e.g., `Fixed-gear bicycle`.'),
        ),
        entityId: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('Language code for `description` in BCP-47 format.'),
        ),
      }),
    ),
    v.description('Detected entity from video analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_Entity' }),
)

export type GoogleCloudVideointelligenceV1p1beta1Entity = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelFrame' }),
)

export type GoogleCloudVideointelligenceV1p1beta1LabelFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema,
          v.description('Video segment where a label was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelSegment' }),
)

export type GoogleCloudVideointelligenceV1p1beta1LabelSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoryEntities: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1EntitySchema),
          v.description(
            'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
          ),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1EntitySchema,
          v.description('Detected entity.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LabelFrameSchema),
          v.description('All video frames where a label was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LabelSegmentSchema),
          v.description('All video segments where a label was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Label annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LabelAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1LabelAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1EntitySchema,
          v.description(
            'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
          ),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
          v.description(
            'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
          ),
        ),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1TrackSchema),
          v.description(
            'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
          ),
        ),
      }),
    ),
    v.description('Annotation corresponding to one detected, tracked and recognized logo class.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_LogoRecognitionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingBoxSchema,
          v.description('The normalized bounding box location of this object track for the frame.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description('The timestamp of the frame in microseconds.'),
        ),
      }),
    ),
    v.description(
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingFrame' }),
)

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description("Object category's labeling confidence of this track."),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1EntitySchema,
          v.description('Entity to specify the object category that this track is labeled as.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingFrameSchema),
          v.description(
            'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema,
          v.description(
            'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
          ),
        ),
        trackId: v.pipe(
          v.string(),
          v.description(
            'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Annotations corresponding to one tracked object.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_ObjectTrackingAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1TrackSchema),
          v.description('The detected tracks of a person.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Person detection annotation per video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_PersonDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1WordInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        speakerTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
          ),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        word: v.pipe(
          v.string(),
          v.description('The word corresponding to this set of information.'),
        ),
      }),
    ),
    v.description(
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_WordInfo' }),
)

export type GoogleCloudVideointelligenceV1p1beta1WordInfo = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        transcript: v.pipe(
          v.string(),
          v.description('Transcript text representing the words that the user spoke.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1WordInfoSchema),
          v.description(
            'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Alternative hypotheses (a.k.a. n-best list).'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechRecognitionAlternative' }),
)

export type GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternative = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alternatives: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1SpeechRecognitionAlternativeSchema),
          v.description(
            'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A speech recognition result corresponding to a portion of the audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_SpeechTranscription' }),
)

export type GoogleCloudVideointelligenceV1p1beta1SpeechTranscription = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vertices: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1NormalizedVertexSchema),
          v.description('Normalized vertices of the bounding polygon.'),
        ),
      }),
    ),
    v.description(
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_NormalizedBoundingPoly' }),
)

export type GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPoly = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rotatedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1NormalizedBoundingPolySchema,
          v.description('Bounding polygon of the detected text for this frame.'),
        ),
        timeOffset: v.pipe(v.string(), v.description('Timestamp of this frame.')),
      }),
    ),
    v.description(
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextFrame' }),
)

export type GoogleCloudVideointelligenceV1p1beta1TextFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
          ),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1TextFrameSchema),
          v.description('Information related to the frames where OCR detected text appears.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema,
          v.description('Video segment where a text snippet was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for text detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextSegment' }),
)

export type GoogleCloudVideointelligenceV1p1beta1TextSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1TextSegmentSchema),
          v.description('All video segments where OCR detected text appears.'),
        ),
        text: v.pipe(v.string(), v.description('The detected text.')),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_TextAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p1beta1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
          ),
        ),
        explicitAnnotation: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1ExplicitContentAnnotationSchema,
          v.description('Explicit content annotation.'),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1FaceAnnotationSchema),
          v.description('Deprecated. Please use `face_detection_annotations` instead.'),
        ),
        faceDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1FaceDetectionAnnotationSchema),
          v.description('Face detection annotations.'),
        ),
        frameLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema),
          v.description(
            'Label annotations on frame level. There is exactly one element for each unique label.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        logoRecognitionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LogoRecognitionAnnotationSchema),
          v.description('Annotations for list of logos detected, tracked and recognized in video.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1ObjectTrackingAnnotationSchema),
          v.description('Annotations for list of objects detected and tracked in video.'),
        ),
        personDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1PersonDetectionAnnotationSchema),
          v.description('Person detection annotations.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema,
          v.description('Video segment on which the annotation is run.'),
        ),
        segmentLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
          ),
        ),
        segmentPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        shotAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1VideoSegmentSchema),
          v.description('Shot annotations. Each shot is represented as a video segment.'),
        ),
        shotLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on shot level. There is exactly one element for each unique label.',
          ),
        ),
        shotPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        speechTranscriptions: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1SpeechTranscriptionSchema),
          v.description('Speech transcription.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1TextAnnotationSchema),
          v.description(
            'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
          ),
        ),
      }),
    ),
    v.description('Annotation results for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_VideoAnnotationResults' }),
)

export type GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResults = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationResults: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p1beta1VideoAnnotationResultsSchema),
          v.description('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p1beta1_AnnotateVideoResponse' }),
)

export type GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponse = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p1beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
          ),
        ),
        startTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
          ),
        ),
      }),
    ),
    v.description('Video segment.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoSegment' }),
)

export type GoogleCloudVideointelligenceV1p2beta1VideoSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feature: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Specifies which feature is being tracked if the request contains more than one feature.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema,
          v.description(
            'Specifies which segment is being tracked if the request contains more than one segment.',
          ),
        ),
        startTime: v.pipe(v.string(), v.description('Time when the request was received.')),
        updateTime: v.pipe(v.string(), v.description('Time of the most recent update.')),
      }),
    ),
    v.description('Annotation progress for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationProgress' }),
)

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationProgress: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationProgressSchema),
          v.description('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoProgress' }),
)

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pornographyLikelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description('Likelihood of the pornography content..'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for explicit content.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentFrame' }),
)

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1ExplicitContentFrameSchema),
          v.description('All video frames where explicit content was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ExplicitContentAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Bottom Y coordinate.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Left X coordinate.'),
        ),
        right: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Right X coordinate.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Top Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingBox' }),
)

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBox = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBoxes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema),
          v.description(
            'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
          ),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceFrame' }),
)

export type GoogleCloudVideointelligenceV1p2beta1FaceFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema,
          v.description('Video segment where a face was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceSegment' }),
)

export type GoogleCloudVideointelligenceV1p2beta1FaceSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1FaceFrameSchema),
          v.description('All video frames where a face was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1FaceSegmentSchema),
          v.description('All video segments where a face was detected.'),
        ),
        thumbnail: v.pipe(
          v.string(),
          v.description('Thumbnail of a representative face view (in JPEG format).'),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detected attribute confidence. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
          ),
        ),
      }),
    ),
    v.description('A generic detected attribute represented by name in string format.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedAttribute' }),
)

export type GoogleCloudVideointelligenceV1p2beta1DetectedAttribute = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedVertex' }),
)

export type GoogleCloudVideointelligenceV1p2beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The confidence score of the detected landmark. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of this landmark, for example, left_hand, right_shoulder.'),
        ),
        point: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema,
          v.description(
            'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
          ),
        ),
      }),
    ),
    v.description(
      'A generic detected landmark represented by name in string format and a 2D location.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_DetectedLandmark' }),
)

export type GoogleCloudVideointelligenceV1p2beta1DetectedLandmark = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema),
          v.description('Optional. The attributes of the object in the bounding box.'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1DetectedLandmarkSchema),
          v.description('Optional. The detected landmarks.'),
        ),
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema,
          v.description('Normalized Bounding box in a frame, where the object is located.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
          ),
        ),
      }),
    ),
    v.description(
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TimestampedObject' }),
)

export type GoogleCloudVideointelligenceV1p2beta1TimestampedObject = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TrackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1DetectedAttributeSchema),
          v.description('Optional. Attributes in the track level.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Optional. The confidence score of the tracked object.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema,
          v.description('Video segment of a track.'),
        ),
        timestampedObjects: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1TimestampedObjectSchema),
          v.description('The object with timestamp and attributes per frame in the track.'),
        ),
      }),
    ),
    v.description('A track of an object instance.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_Track' }),
)

export type GoogleCloudVideointelligenceV1p2beta1Track = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        thumbnail: v.pipe(v.string(), v.description("The thumbnail of a person's face.")),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1TrackSchema),
          v.description('The face tracks with attributes.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Face detection annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_FaceDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1EntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Textual description, e.g., `Fixed-gear bicycle`.'),
        ),
        entityId: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('Language code for `description` in BCP-47 format.'),
        ),
      }),
    ),
    v.description('Detected entity from video analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_Entity' }),
)

export type GoogleCloudVideointelligenceV1p2beta1Entity = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelFrame' }),
)

export type GoogleCloudVideointelligenceV1p2beta1LabelFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema,
          v.description('Video segment where a label was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelSegment' }),
)

export type GoogleCloudVideointelligenceV1p2beta1LabelSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoryEntities: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1EntitySchema),
          v.description(
            'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
          ),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1EntitySchema,
          v.description('Detected entity.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LabelFrameSchema),
          v.description('All video frames where a label was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LabelSegmentSchema),
          v.description('All video segments where a label was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Label annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LabelAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1LabelAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1EntitySchema,
          v.description(
            'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
          ),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
          v.description(
            'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
          ),
        ),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1TrackSchema),
          v.description(
            'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
          ),
        ),
      }),
    ),
    v.description('Annotation corresponding to one detected, tracked and recognized logo class.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_LogoRecognitionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingBoxSchema,
          v.description('The normalized bounding box location of this object track for the frame.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description('The timestamp of the frame in microseconds.'),
        ),
      }),
    ),
    v.description(
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingFrame' }),
)

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description("Object category's labeling confidence of this track."),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1EntitySchema,
          v.description('Entity to specify the object category that this track is labeled as.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingFrameSchema),
          v.description(
            'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema,
          v.description(
            'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
          ),
        ),
        trackId: v.pipe(
          v.string(),
          v.description(
            'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Annotations corresponding to one tracked object.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_ObjectTrackingAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1TrackSchema),
          v.description('The detected tracks of a person.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Person detection annotation per video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_PersonDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1WordInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        speakerTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
          ),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        word: v.pipe(
          v.string(),
          v.description('The word corresponding to this set of information.'),
        ),
      }),
    ),
    v.description(
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_WordInfo' }),
)

export type GoogleCloudVideointelligenceV1p2beta1WordInfo = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        transcript: v.pipe(
          v.string(),
          v.description('Transcript text representing the words that the user spoke.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1WordInfoSchema),
          v.description(
            'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Alternative hypotheses (a.k.a. n-best list).'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechRecognitionAlternative' }),
)

export type GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternative = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alternatives: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1SpeechRecognitionAlternativeSchema),
          v.description(
            'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A speech recognition result corresponding to a portion of the audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_SpeechTranscription' }),
)

export type GoogleCloudVideointelligenceV1p2beta1SpeechTranscription = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vertices: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1NormalizedVertexSchema),
          v.description('Normalized vertices of the bounding polygon.'),
        ),
      }),
    ),
    v.description(
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_NormalizedBoundingPoly' }),
)

export type GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPoly = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rotatedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1NormalizedBoundingPolySchema,
          v.description('Bounding polygon of the detected text for this frame.'),
        ),
        timeOffset: v.pipe(v.string(), v.description('Timestamp of this frame.')),
      }),
    ),
    v.description(
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextFrame' }),
)

export type GoogleCloudVideointelligenceV1p2beta1TextFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
          ),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1TextFrameSchema),
          v.description('Information related to the frames where OCR detected text appears.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema,
          v.description('Video segment where a text snippet was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for text detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextSegment' }),
)

export type GoogleCloudVideointelligenceV1p2beta1TextSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1TextSegmentSchema),
          v.description('All video segments where OCR detected text appears.'),
        ),
        text: v.pipe(v.string(), v.description('The detected text.')),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_TextAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p2beta1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
          ),
        ),
        explicitAnnotation: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1ExplicitContentAnnotationSchema,
          v.description('Explicit content annotation.'),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1FaceAnnotationSchema),
          v.description('Deprecated. Please use `face_detection_annotations` instead.'),
        ),
        faceDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1FaceDetectionAnnotationSchema),
          v.description('Face detection annotations.'),
        ),
        frameLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema),
          v.description(
            'Label annotations on frame level. There is exactly one element for each unique label.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        logoRecognitionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LogoRecognitionAnnotationSchema),
          v.description('Annotations for list of logos detected, tracked and recognized in video.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1ObjectTrackingAnnotationSchema),
          v.description('Annotations for list of objects detected and tracked in video.'),
        ),
        personDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1PersonDetectionAnnotationSchema),
          v.description('Person detection annotations.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema,
          v.description('Video segment on which the annotation is run.'),
        ),
        segmentLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
          ),
        ),
        segmentPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        shotAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1VideoSegmentSchema),
          v.description('Shot annotations. Each shot is represented as a video segment.'),
        ),
        shotLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on shot level. There is exactly one element for each unique label.',
          ),
        ),
        shotPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        speechTranscriptions: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1SpeechTranscriptionSchema),
          v.description('Speech transcription.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1TextAnnotationSchema),
          v.description(
            'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
          ),
        ),
      }),
    ),
    v.description('Annotation results for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_VideoAnnotationResults' }),
)

export type GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResults = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationResults: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p2beta1VideoAnnotationResultsSchema),
          v.description('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p2beta1_AnnotateVideoResponse' }),
)

export type GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponse = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p2beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the end of the segment (inclusive).',
          ),
        ),
        startTimeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the start of the segment (inclusive).',
          ),
        ),
      }),
    ),
    v.description('Video segment.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoSegment' }),
)

export type GoogleCloudVideointelligenceV1p3beta1VideoSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feature: v.pipe(
          v.picklist([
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
          v.description(
            'Specifies which feature is being tracked if the request contains more than one feature.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        progressPercent: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Approximate percentage processed thus far. Guaranteed to be 100 when fully processed.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
          v.description(
            'Specifies which segment is being tracked if the request contains more than one segment.',
          ),
        ),
        startTime: v.pipe(v.string(), v.description('Time when the request was received.')),
        updateTime: v.pipe(v.string(), v.description('Time of the most recent update.')),
      }),
    ),
    v.description('Annotation progress for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationProgress' }),
)

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationProgress: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationProgressSchema),
          v.description('Progress metadata for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation progress. Included in the `metadata` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoProgress' }),
)

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgress = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoProgressSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'Model to use for explicit content detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
          ),
        ),
      }),
    ),
    v.description('Config for EXPLICIT_CONTENT_DETECTION.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentDetectionConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        includeAttributes: v.pipe(
          v.boolean(),
          v.description(
            "Whether to enable face attributes detection, such as glasses, dark_glasses, mouth_open etc. Ignored if 'include_bounding_boxes' is set to false.",
          ),
        ),
        includeBoundingBoxes: v.pipe(
          v.boolean(),
          v.description('Whether bounding boxes are included in the face annotation output.'),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'Model to use for face detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
          ),
        ),
      }),
    ),
    v.description('Config for FACE_DETECTION.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frameConfidenceThreshold: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'The confidence threshold we perform filtering on the labels from frame-level detection. If not set, it is set to 0.4 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.',
          ),
        ),
        labelDetectionMode: v.pipe(
          v.picklist([
            'LABEL_DETECTION_MODE_UNSPECIFIED',
            'SHOT_MODE',
            'FRAME_MODE',
            'SHOT_AND_FRAME_MODE',
          ]),
          v.description(
            'What labels should be detected with LABEL_DETECTION, in addition to video-level labels or segment-level labels. If unspecified, defaults to `SHOT_MODE`.',
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'Model to use for label detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
          ),
        ),
        stationaryCamera: v.pipe(
          v.boolean(),
          v.description(
            'Whether the video has been shot from a stationary (i.e., non-moving) camera. When set to true, might improve detection accuracy for moving objects. Should be used with `SHOT_AND_FRAME_MODE` enabled.',
          ),
        ),
        videoConfidenceThreshold: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            "The confidence threshold we perform filtering on the labels from video-level and shot-level detections. If not set, it's set to 0.3 by default. The valid range for this threshold is [0.1, 0.9]. Any value set outside of this range will be clipped. Note: For best results, follow the default threshold. We will update the default threshold everytime when we release a new model.",
          ),
        ),
      }),
    ),
    v.description('Config for LABEL_DETECTION.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelDetectionConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'Model to use for object tracking. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
          ),
        ),
      }),
    ),
    v.description('Config for OBJECT_TRACKING.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        includeAttributes: v.pipe(
          v.boolean(),
          v.description(
            "Whether to enable person attributes detection, such as cloth color (black, blue, etc), type (coat, dress, etc), pattern (plain, floral, etc), hair, etc. Ignored if 'include_bounding_boxes' is set to false.",
          ),
        ),
        includeBoundingBoxes: v.pipe(
          v.boolean(),
          v.description(
            'Whether bounding boxes are included in the person detection annotation output.',
          ),
        ),
        includePoseLandmarks: v.pipe(
          v.boolean(),
          v.description(
            "Whether to enable pose landmarks detection. Ignored if 'include_bounding_boxes' is set to false.",
          ),
        ),
      }),
    ),
    v.description('Config for PERSON_DETECTION.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        model: v.pipe(
          v.string(),
          v.description(
            'Model to use for shot change detection. Supported values: "builtin/stable" (the default if unset), "builtin/latest", and "builtin/legacy".',
          ),
        ),
      }),
    ),
    v.description('Config for SHOT_CHANGE_DETECTION.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ShotChangeDetectionConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        phrases: v.pipe(
          v.array(v.string()),
          v.description(
            'Optional. A list of strings containing words and phrases "hints" so that the speech recognition is more likely to recognize them. This can be used to improve the accuracy for specific words and phrases, for example, if specific commands are typically spoken by the user. This can also be used to add additional words to the vocabulary of the recognizer. See [usage limits](https://cloud.google.com/speech/limits#content).',
          ),
        ),
      }),
    ),
    v.description(
      'Provides "hints" to the speech recognizer to favor specific words and phrases in the results.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechContext' }),
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechContext = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audioTracks: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Optional. For file formats, such as MXF or MKV, supporting multiple audio tracks, specify up to two tracks. Default: track 0.',
          ),
        ),
        diarizationSpeakerCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Optional. If set, specifies the estimated number of speakers in the conversation. If not set, defaults to '2'. Ignored unless enable_speaker_diarization is set to true.",
          ),
        ),
        enableAutomaticPunctuation: v.pipe(
          v.boolean(),
          v.description(
            "Optional. If 'true', adds punctuation to recognition result hypotheses. This feature is only available in select languages. Setting this for requests in other languages has no effect at all. The default 'false' value does not add punctuation to result hypotheses. NOTE: \"This is currently offered as an experimental service, complimentary to all users. In the future this may be exclusively available as a premium feature.\"",
          ),
        ),
        enableSpeakerDiarization: v.pipe(
          v.boolean(),
          v.description(
            "Optional. If 'true', enables speaker detection for each recognized word in the top alternative of the recognition result using a speaker_tag provided in the WordInfo. Note: When this is true, we send all the words from the beginning of the audio for the top alternative in every consecutive response. This is done in order to improve our speaker tags as our models learn to identify the speakers in the conversation over time.",
          ),
        ),
        enableWordConfidence: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If `true`, the top result includes a list of words and the confidence for those words. If `false`, no word-level confidence information is returned. The default is `false`.',
          ),
        ),
        filterProfanity: v.pipe(
          v.boolean(),
          v.description(
            'Optional. If set to `true`, the server will attempt to filter out profanities, replacing all but the initial character in each filtered word with asterisks, e.g. "f***". If set to `false` or omitted, profanities won\'t be filtered out.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Required. *Required* The language of the supplied audio as a [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag. Example: "en-US". See [Language Support](https://cloud.google.com/speech/docs/languages) for a list of the currently supported language codes.',
          ),
        ),
        maxAlternatives: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. Maximum number of recognition hypotheses to be returned. Specifically, the maximum number of `SpeechRecognitionAlternative` messages within each `SpeechTranscription`. The server may return fewer than `max_alternatives`. Valid values are `0`-`30`. A value of `0` or `1` will return a maximum of one. If omitted, will return a maximum of one.',
          ),
        ),
        speechContexts: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1SpeechContextSchema),
          v.description('Optional. A means to provide context to assist the speech recognition.'),
        ),
      }),
    ),
    v.description('Config for SPEECH_TRANSCRIPTION.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscriptionConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        languageHints: v.pipe(
          v.array(v.string()),
          v.description(
            'Language hint can be specified if the language to be detected is known a priori. It can increase the accuracy of the detection. Language hint must be language code in BCP-47 format. Automatic language detection is performed if no hint is provided.',
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'Model to use for text detection. Supported values: "builtin/stable" (the default if unset) and "builtin/latest".',
          ),
        ),
      }),
    ),
    v.description('Config for TEXT_DETECTION.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextDetectionConfig' }),
)

export type GoogleCloudVideointelligenceV1p3beta1TextDetectionConfig = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        explicitContentDetectionConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1ExplicitContentDetectionConfigSchema,
          v.description('Config for EXPLICIT_CONTENT_DETECTION.'),
        ),
        faceDetectionConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1FaceDetectionConfigSchema,
          v.description('Config for FACE_DETECTION.'),
        ),
        labelDetectionConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1LabelDetectionConfigSchema,
          v.description('Config for LABEL_DETECTION.'),
        ),
        objectTrackingConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1ObjectTrackingConfigSchema,
          v.description('Config for OBJECT_TRACKING.'),
        ),
        personDetectionConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1PersonDetectionConfigSchema,
          v.description('Config for PERSON_DETECTION.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
          v.description(
            'Video segments to annotate. The segments may overlap and are not required to be contiguous or span the whole video. If unspecified, each video is treated as a single segment.',
          ),
        ),
        shotChangeDetectionConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1ShotChangeDetectionConfigSchema,
          v.description('Config for SHOT_CHANGE_DETECTION.'),
        ),
        speechTranscriptionConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionConfigSchema,
          v.description('Config for SPEECH_TRANSCRIPTION.'),
        ),
        textDetectionConfig: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1TextDetectionConfigSchema,
          v.description('Config for TEXT_DETECTION.'),
        ),
      }),
    ),
    v.description('Video context and/or feature-specific parameters.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoContext' }),
)

export type GoogleCloudVideointelligenceV1p3beta1VideoContext = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoContextSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        features: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description('Required. Requested video annotation features.'),
        ),
        inputContent: v.pipe(
          v.string(),
          v.description(
            'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
          ),
        ),
        locationId: v.pipe(
          v.string(),
          v.description(
            'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
          ),
        ),
        outputUri: v.pipe(
          v.string(),
          v.description(
            'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
          ),
        ),
        videoContext: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoContextSchema,
          v.description('Additional video context and/or feature-specific parameters.'),
        ),
      }),
    ),
    v.description('Video annotation request.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoRequest' }),
)

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequest = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoRequestSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Textual description of additional information about the celebrity, if applicable.',
          ),
        ),
        displayName: v.pipe(v.string(), v.description('The celebrity name.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the celebrity. Have the format `video-intelligence/kg-mid` indicates a celebrity from preloaded gallery. kg-mid is the id in Google knowledge graph, which is unique for the celebrity.',
          ),
        ),
      }),
    ),
    v.description('Celebrity definition.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Celebrity' }),
)

export type GoogleCloudVideointelligenceV1p3beta1Celebrity = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        celebrity: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1CelebritySchema,
          v.description('The recognized celebrity.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Recognition confidence. Range [0, 1].'),
        ),
      }),
    ),
    v.description('The recognized celebrity with confidence score.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_RecognizedCelebrity' }),
)

export type GoogleCloudVideointelligenceV1p3beta1RecognizedCelebrity = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Detected attribute confidence. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the attribute, for example, glasses, dark_glasses, mouth_open. A full list of supported type names will be provided in the document.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'Text value of the detection result. For example, the value for "HairColor" can be "black", "blonde", etc.',
          ),
        ),
      }),
    ),
    v.description('A generic detected attribute represented by name in string format.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedAttribute' }),
)

export type GoogleCloudVideointelligenceV1p3beta1DetectedAttribute = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        x: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('X coordinate.'),
        ),
        y: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'A vertex represents a 2D point in the image. NOTE: the normalized vertex coordinates are relative to the original image and range from 0 to 1.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedVertex' }),
)

export type GoogleCloudVideointelligenceV1p3beta1NormalizedVertex = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema
>

export const GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The confidence score of the detected landmark. Range [0, 1].'),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of this landmark, for example, left_hand, right_shoulder.'),
        ),
        point: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema,
          v.description(
            'The 2D point of the detected landmark using the normalized image coordindate system. The normalized coordinates have the range from 0 to 1.',
          ),
        ),
      }),
    ),
    v.description(
      'A generic detected landmark represented by name in string format and a 2D location.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_DetectedLandmark' }),
)

export type GoogleCloudVideointelligenceV1p3beta1DetectedLandmark = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Bottom Y coordinate.'),
        ),
        left: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Left X coordinate.'),
        ),
        right: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Right X coordinate.'),
        ),
        top: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Top Y coordinate.'),
        ),
      }),
    ),
    v.description(
      'Normalized bounding box. The normalized vertex coordinates are relative to the original image. Range: [0, 1].',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingBox' }),
)

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBox = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema),
          v.description('Optional. The attributes of the object in the bounding box.'),
        ),
        landmarks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1DetectedLandmarkSchema),
          v.description('Optional. The detected landmarks.'),
        ),
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema,
          v.description('Normalized Bounding box in a frame, where the object is located.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this object.',
          ),
        ),
      }),
    ),
    v.description(
      'For tracking related features. An object at time_offset with attributes, and located with normalized_bounding_box.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TimestampedObject' }),
)

export type GoogleCloudVideointelligenceV1p3beta1TimestampedObject = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TrackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1DetectedAttributeSchema),
          v.description('Optional. Attributes in the track level.'),
        ),
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Optional. The confidence score of the tracked object.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
          v.description('Video segment of a track.'),
        ),
        timestampedObjects: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1TimestampedObjectSchema),
          v.description('The object with timestamp and attributes per frame in the track.'),
        ),
      }),
    ),
    v.description('A track of an object instance.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Track' }),
)

export type GoogleCloudVideointelligenceV1p3beta1Track = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1TrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        celebrities: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1RecognizedCelebritySchema),
          v.description('Top N match of the celebrities for the face in this track.'),
        ),
        faceTrack: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1TrackSchema,
          v.description("A track of a person's face."),
        ),
      }),
    ),
    v.description(
      'The annotation result of a celebrity face track. RecognizedCelebrity field could be empty if the face track does not have any matched celebrities.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityTrack' }),
)

export type GoogleCloudVideointelligenceV1p3beta1CelebrityTrack = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema
>

export const GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        celebrityTracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1CelebrityTrackSchema),
          v.description(
            'The tracks detected from the input video, including recognized celebrities and other detected faces in the video.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Celebrity recognition annotation per video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_CelebrityRecognitionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pornographyLikelihood: v.pipe(
          v.picklist([
            'LIKELIHOOD_UNSPECIFIED',
            'VERY_UNLIKELY',
            'UNLIKELY',
            'POSSIBLE',
            'LIKELY',
            'VERY_LIKELY',
          ]),
          v.description('Likelihood of the pornography content..'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for explicit content.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentFrame' }),
)

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1ExplicitContentFrameSchema),
          v.description('All video frames where explicit content was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Explicit content annotation (based on per-frame visual signals only). If no explicit content has been detected in a frame, no annotations are present for that frame.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ExplicitContentAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBoxes: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema),
          v.description(
            'Normalized Bounding boxes in a frame. There can be more than one boxes if the same face is detected in multiple locations within the current frame.',
          ),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceFrame' }),
)

export type GoogleCloudVideointelligenceV1p3beta1FaceFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
          v.description('Video segment where a face was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for face detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceSegment' }),
)

export type GoogleCloudVideointelligenceV1p3beta1FaceSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1FaceFrameSchema),
          v.description('All video frames where a face was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1FaceSegmentSchema),
          v.description('All video segments where a face was detected.'),
        ),
        thumbnail: v.pipe(
          v.string(),
          v.description('Thumbnail of a representative face view (in JPEG format).'),
        ),
      }),
    ),
    v.description('Deprecated. No effect.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1FaceAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        thumbnail: v.pipe(v.string(), v.description("The thumbnail of a person's face.")),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1TrackSchema),
          v.description('The face tracks with attributes.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Face detection annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_FaceDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1EntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Textual description, e.g., `Fixed-gear bicycle`.'),
        ),
        entityId: v.pipe(
          v.string(),
          v.description(
            'Opaque entity ID. Some IDs may be available in [Google Knowledge Graph Search API](https://developers.google.com/knowledge-graph/).',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description('Language code for `description` in BCP-47 format.'),
        ),
      }),
    ),
    v.description('Detected entity from video analysis.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_Entity' }),
)

export type GoogleCloudVideointelligenceV1p3beta1Entity = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1EntitySchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description(
            'Time-offset, relative to the beginning of the video, corresponding to the video frame for this location.',
          ),
        ),
      }),
    ),
    v.description('Video frame level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelFrame' }),
)

export type GoogleCloudVideointelligenceV1p3beta1LabelFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Confidence that the label is accurate. Range: [0, 1].'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
          v.description('Video segment where a label was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for label detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelSegment' }),
)

export type GoogleCloudVideointelligenceV1p3beta1LabelSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoryEntities: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1EntitySchema),
          v.description(
            'Common categories for the detected entity. For example, when the label is `Terrier`, the category is likely `dog`. And in some cases there might be more than one categories e.g., `Terrier` could also be a `pet`.',
          ),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1EntitySchema,
          v.description('Detected entity.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelFrameSchema),
          v.description('All video frames where a label was detected.'),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelSegmentSchema),
          v.description('All video segments where a label was detected.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Label annotation.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LabelAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1LabelAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1EntitySchema,
          v.description(
            'Entity category information to specify the logo class that all the logo tracks within this LogoRecognitionAnnotation are recognized as.',
          ),
        ),
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
          v.description(
            'All video segments where the recognized logo appears. There might be multiple instances of the same logo class appearing in one VideoSegment.',
          ),
        ),
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1TrackSchema),
          v.description(
            'All logo tracks where the recognized logo appears. Each track corresponds to one logo instance appearing in consecutive frames.',
          ),
        ),
      }),
    ),
    v.description('Annotation corresponding to one detected, tracked and recognized logo class.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_LogoRecognitionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingBoxSchema,
          v.description('The normalized bounding box location of this object track for the frame.'),
        ),
        timeOffset: v.pipe(
          v.string(),
          v.description('The timestamp of the frame in microseconds.'),
        ),
      }),
    ),
    v.description(
      'Video frame level annotations for object detection and tracking. This field stores per frame location, time offset, and confidence.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingFrame' }),
)

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description("Object category's labeling confidence of this track."),
        ),
        entity: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1EntitySchema,
          v.description('Entity to specify the object category that this track is labeled as.'),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingFrameSchema),
          v.description(
            'Information corresponding to all frames where this object track appears. Non-streaming batch mode: it may be one or multiple ObjectTrackingFrame messages in frames. Streaming mode: it can only be one ObjectTrackingFrame message in frames.',
          ),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
          v.description(
            'Non-streaming batch mode ONLY. Each object track corresponds to one video segment where it appears.',
          ),
        ),
        trackId: v.pipe(
          v.string(),
          v.description(
            'Streaming mode ONLY. In streaming mode, we do not know the end time of a tracked object before it is completed. Hence, there is no VideoSegment info returned. Instead, we provide a unique identifiable integer track_id so that the customers can correlate the results of the ongoing ObjectTrackAnnotation of the same track_id over time.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Annotations corresponding to one tracked object.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_ObjectTrackingAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tracks: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1TrackSchema),
          v.description('The detected tracks of a person.'),
        ),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description('Person detection annotation per video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_PersonDetectionAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1WordInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        endTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the end of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        speakerTag: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. A distinct integer value is assigned for every speaker within the audio. This field specifies which one of those speakers was detected to have spoken this word. Value ranges from 1 up to diarization_speaker_count, and is only set if speaker diarization is enabled.',
          ),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(
          v.string(),
          v.description(
            'Time offset relative to the beginning of the audio, and corresponding to the start of the spoken word. This field is only set if `enable_word_time_offsets=true` and only in the top hypothesis. This is an experimental feature and the accuracy of the time offset can vary.',
          ),
        ),
        word: v.pipe(
          v.string(),
          v.description('The word corresponding to this set of information.'),
        ),
      }),
    ),
    v.description(
      'Word-specific information for recognized words. Word information is only included in the response when certain request parameters are set, such as `enable_word_time_offsets`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_WordInfo' }),
)

export type GoogleCloudVideointelligenceV1p3beta1WordInfo = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1WordInfoSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The confidence estimate between 0.0 and 1.0. A higher number indicates an estimated greater likelihood that the recognized words are correct. This field is set only for the top alternative. This field is not guaranteed to be accurate and users should not rely on it to be always provided. The default of 0.0 is a sentinel value indicating `confidence` was not set.',
          ),
          v.metadata({ readOnly: true }),
        ),
        transcript: v.pipe(
          v.string(),
          v.description('Transcript text representing the words that the user spoke.'),
        ),
        words: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1WordInfoSchema),
          v.description(
            'Output only. A list of word-specific information for each recognized word. Note: When `enable_speaker_diarization` is set to true, you will see all the words from the beginning of the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Alternative hypotheses (a.k.a. n-best list).'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechRecognitionAlternative' }),
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternative = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema
>

export const GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alternatives: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1SpeechRecognitionAlternativeSchema),
          v.description(
            'May contain one or more recognition hypotheses (up to the maximum specified in `max_alternatives`). These alternatives are ordered in terms of accuracy, with the top (first) alternative being the most probable, as ranked by the recognizer.',
          ),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Output only. The [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language tag of the language in this result. This language code was detected to have the most likelihood of being spoken in the audio.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('A speech recognition result corresponding to a portion of the audio.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_SpeechTranscription' }),
)

export type GoogleCloudVideointelligenceV1p3beta1SpeechTranscription = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema
>

export const GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vertices: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1NormalizedVertexSchema),
          v.description('Normalized vertices of the bounding polygon.'),
        ),
      }),
    ),
    v.description(
      "Normalized bounding polygon for text (that might not be aligned with axis). Contains list of the corner points in clockwise order starting from top-left corner. For example, for a rectangular bounding box: When the text is horizontal it might look like: 0----1 | | 3----2 When it's clockwise rotated 180 degrees around the top-left corner it becomes: 2----3 | | 1----0 and the vertex order will still be (0, 1, 2, 3). Note that values can be less than 0, or greater than 1 due to trignometric calculations for location of the box.",
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_NormalizedBoundingPoly' }),
)

export type GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPoly = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextFrameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rotatedBoundingBox: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1NormalizedBoundingPolySchema,
          v.description('Bounding polygon of the detected text for this frame.'),
        ),
        timeOffset: v.pipe(v.string(), v.description('Timestamp of this frame.')),
      }),
    ),
    v.description(
      'Video frame level annotation results for text annotation (OCR). Contains information regarding timestamp and bounding box locations for the frames containing detected OCR text snippets.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextFrame' }),
)

export type GoogleCloudVideointelligenceV1p3beta1TextFrame = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1TextFrameSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        confidence: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Confidence for the track of detected text. It is calculated as the highest over all frames where OCR detected text appears.',
          ),
        ),
        frames: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1TextFrameSchema),
          v.description('Information related to the frames where OCR detected text appears.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
          v.description('Video segment where a text snippet was detected.'),
        ),
      }),
    ),
    v.description('Video segment level annotation results for text detection.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextSegment' }),
)

export type GoogleCloudVideointelligenceV1p3beta1TextSegment = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema
>

export const GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1TextSegmentSchema),
          v.description('All video segments where OCR detected text appears.'),
        ),
        text: v.pipe(v.string(), v.description('The detected text.')),
        version: v.pipe(v.string(), v.description('Feature version.')),
      }),
    ),
    v.description(
      'Annotations related to one detected OCR text snippet. This will contain the corresponding text, confidence value, and frame level information for each detection.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_TextAnnotation' }),
)

export type GoogleCloudVideointelligenceV1p3beta1TextAnnotation = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema
>

export const GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        celebrityRecognitionAnnotations: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1CelebrityRecognitionAnnotationSchema,
          v.description('Celebrity recognition annotations.'),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'If set, indicates an error. Note that for a single `AnnotateVideoRequest` some videos may succeed and some may fail.',
          ),
        ),
        explicitAnnotation: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema,
          v.description('Explicit content annotation.'),
        ),
        faceAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1FaceAnnotationSchema),
          v.description('Deprecated. Please use `face_detection_annotations` instead.'),
        ),
        faceDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1FaceDetectionAnnotationSchema),
          v.description('Face detection annotations.'),
        ),
        frameLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema),
          v.description(
            'Label annotations on frame level. There is exactly one element for each unique label.',
          ),
        ),
        inputUri: v.pipe(
          v.string(),
          v.description(
            'Video file location in [Cloud Storage](https://cloud.google.com/storage/).',
          ),
        ),
        logoRecognitionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LogoRecognitionAnnotationSchema),
          v.description('Annotations for list of logos detected, tracked and recognized in video.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema),
          v.description('Annotations for list of objects detected and tracked in video.'),
        ),
        personDetectionAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1PersonDetectionAnnotationSchema),
          v.description('Person detection annotations.'),
        ),
        segment: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema,
          v.description('Video segment on which the annotation is run.'),
        ),
        segmentLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on video level or user-specified segment level. There is exactly one element for each unique label.',
          ),
        ),
        segmentPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on video level or user-specified segment level. There is exactly one element for each unique label. Compared to the existing topical `segment_label_annotations`, this field presents more fine-grained, segment-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        shotAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
          v.description('Shot annotations. Each shot is represented as a video segment.'),
        ),
        shotLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema),
          v.description(
            'Topical label annotations on shot level. There is exactly one element for each unique label.',
          ),
        ),
        shotPresenceLabelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema),
          v.description(
            'Presence label annotations on shot level. There is exactly one element for each unique label. Compared to the existing topical `shot_label_annotations`, this field presents more fine-grained, shot-level labels detected in video content and is made available only when the client sets `LabelDetectionConfig.model` to "builtin/latest" in the request.',
          ),
        ),
        speechTranscriptions: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1SpeechTranscriptionSchema),
          v.description('Speech transcription.'),
        ),
        textAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1TextAnnotationSchema),
          v.description(
            'OCR text detection and tracking. Annotations for list of detected text snippets. Each will have list of frame information associated with it.',
          ),
        ),
      }),
    ),
    v.description('Annotation results for a single video.'),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_VideoAnnotationResults' }),
)

export type GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResults = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationResults: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1VideoAnnotationResultsSchema),
          v.description('Annotation results for all videos specified in `AnnotateVideoRequest`.'),
        ),
      }),
    ),
    v.description(
      'Video annotation response. Included in the `response` field of the `Operation` returned by the `GetOperation` call of the `google::longrunning::Operations` service.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_AnnotateVideoResponse' }),
)

export type GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponse = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1AnnotateVideoResponseSchema
>

export const GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        explicitAnnotation: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1ExplicitContentAnnotationSchema,
          v.description('Explicit content annotation results.'),
        ),
        frameTimestamp: v.pipe(
          v.string(),
          v.description('Timestamp of the processed frame in microseconds.'),
        ),
        labelAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1LabelAnnotationSchema),
          v.description('Label annotation results.'),
        ),
        objectAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1ObjectTrackingAnnotationSchema),
          v.description('Object tracking results.'),
        ),
        shotAnnotations: v.pipe(
          v.array(GoogleCloudVideointelligenceV1p3beta1VideoSegmentSchema),
          v.description('Shot annotation results. Each shot is represented as a video segment.'),
        ),
      }),
    ),
    v.description(
      'Streaming annotation results corresponding to a portion of the video that is currently being processed. Only ONE type of annotation will be specified in the response.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingVideoAnnotationResults' }),
)

export type GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResults = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema
>

export const GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotationResults: v.pipe(
          GoogleCloudVideointelligenceV1p3beta1StreamingVideoAnnotationResultsSchema,
          v.description('Streaming annotation results.'),
        ),
        annotationResultsUri: v.pipe(
          v.string(),
          v.description(
            "Google Cloud Storage URI that stores annotation results of one streaming session in JSON format. It is the annotation_result_storage_directory from the request followed by '/cloud_project_number-session_id'.",
          ),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description(
            'If set, returns a google.rpc.Status message that specifies the error for the operation.',
          ),
        ),
      }),
    ),
    v.description(
      '`StreamingAnnotateVideoResponse` is the only message returned to the client by `StreamingAnnotateVideo`. A series of zero or more `StreamingAnnotateVideoResponse` messages are streamed back to the client.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudVideointelligenceV1p3beta1_StreamingAnnotateVideoResponse' }),
)

export type GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponse = v.InferOutput<
  typeof GoogleCloudVideointelligenceV1p3beta1StreamingAnnotateVideoResponseSchema
>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'GoogleLongrunning_Operation' }),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
