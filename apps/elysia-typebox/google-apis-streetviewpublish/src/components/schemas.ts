import { t } from 'elysia'

export const BatchDeletePhotosRequestSchema = t.Object(
  {
    photoIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
      }),
    ),
  },
  { description: 'Request to delete multiple Photos.' },
)

export const StatusSchema = t.Object(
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

export const BatchDeletePhotosResponseSchema = t.Object(
  {
    status: t.Optional(
      t.Array(StatusSchema, {
        description: 'The status for the operation to delete a single Photo in the batch request.',
      }),
    ),
  },
  { description: 'Response to batch delete of one or more Photos.' },
)

export const PhotoIdSchema = t.Object(
  { id: t.Optional(t.String({ description: 'A unique identifier for a photo.' })) },
  { description: 'Identifier for a Photo.' },
)

export const ConnectionSchema = t.Object(
  { target: t.Optional(PhotoIdSchema) },
  { description: 'A connection is the link from a source photo to a destination photo.' },
)

export const PlaceSchema = t.Object(
  {
    languageCode: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The language_code that the name is localized with. This should be the language_code specified in the request, but may be a fallback.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The name of the place, localized to the language_code.',
        readOnly: true,
      }),
    ),
    placeId: t.Optional(
      t.String({
        description:
          'Place identifier, as described in https://developers.google.com/places/place-id.',
      }),
    ),
  },
  { description: 'Place metadata for an entity.' },
)

export const LatLngSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export const LevelSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. A name assigned to this Level, restricted to 3 characters. Consider how the elevator buttons would be labeled for this level if there was an elevator.',
      }),
    ),
    number: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Optional. Floor number, used for ordering. 0 indicates the ground level, 1 indicates the first level above ground level, -1 indicates the first level under ground level. Non-integer values are OK.',
      }),
    ),
  },
  { description: 'Level information containing level number and its corresponding name.' },
)

export const PoseSchema = t.Object(
  {
    accuracyMeters: t.Optional(
      t.Number({
        format: 'float',
        description:
          'The estimated horizontal accuracy of this pose in meters with 68% confidence (one standard deviation). For example, on Android, this value is available from this method: https://developer.android.com/reference/android/location/Location#getAccuracy(). Other platforms have different methods of obtaining similar accuracy estimations.',
      }),
    ),
    altitude: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Altitude of the pose in meters above WGS84 ellipsoid. NaN indicates an unmeasured quantity.',
      }),
    ),
    gpsRecordTimestampUnixEpoch: t.Optional(
      t.String({ description: 'Time of the GPS record since UTC epoch.' }),
    ),
    heading: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The following pose parameters pertain to the center of the photo. They match https://developers.google.com/streetview/spherical-metadata. Compass heading, measured at the center of the photo in degrees clockwise from North. Value must be >=0 and <360. NaN indicates an unmeasured quantity.',
      }),
    ),
    latLngPair: t.Optional(LatLngSchema),
    level: t.Optional(LevelSchema),
    pitch: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Pitch, measured at the center of the photo in degrees. Value must be >=-90 and <= 90. A value of -90 means looking directly down, and a value of 90 means looking directly up. NaN indicates an unmeasured quantity.',
      }),
    ),
    roll: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Roll, measured in degrees. Value must be >= 0 and <360. A value of 0 means level with the horizon. NaN indicates an unmeasured quantity.',
      }),
    ),
  },
  { description: 'Raw pose measurement for an entity.' },
)

export const UploadRefSchema = t.Object(
  {
    uploadUrl: t.Optional(
      t.String({
        description:
          'An upload reference should be unique for each user. It follows the form: "https://streetviewpublish.googleapis.com/media/user/{account_id}/photo/{upload_reference}"',
      }),
    ),
  },
  { description: 'Upload reference for media files.' },
)

export const PhotoSchema = t.Object(
  {
    captureTime: t.Optional(
      t.String({
        description:
          'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
      }),
    ),
    connections: t.Optional(
      t.Array(ConnectionSchema, {
        description:
          'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
      }),
    ),
    downloadUrl: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
        readOnly: true,
      }),
    ),
    mapsPublishStatus: t.ReadonlyOptional(
      t.UnionEnum(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN'], {
        description:
          'Output only. Status in Google Maps, whether this photo was published or rejected.',
        readOnly: true,
        default: undefined,
      }),
    ),
    photoId: t.ReadonlyOptional(PhotoIdSchema),
    places: t.Optional(
      t.Array(PlaceSchema, { description: 'Optional. Places where this photo belongs.' }),
    ),
    pose: t.Optional(PoseSchema),
    shareLink: t.ReadonlyOptional(
      t.String({ description: 'Output only. The share link for the photo.', readOnly: true }),
    ),
    thumbnailUrl: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The thumbnail URL for showing a preview of the given photo.',
        readOnly: true,
      }),
    ),
    transferStatus: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'TRANSFER_STATUS_UNKNOWN',
          'NEVER_TRANSFERRED',
          'PENDING',
          'COMPLETED',
          'REJECTED',
          'EXPIRED',
          'CANCELLED',
          'RECEIVED_VIA_TRANSFER',
        ],
        {
          description: 'Output only. Status of rights transfer on this photo.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    uploadReference: t.Optional(UploadRefSchema),
    uploadTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the image was uploaded.', readOnly: true }),
    ),
    viewCount: t.ReadonlyOptional(
      t.String({ description: 'Output only. View count of the photo.', readOnly: true }),
    ),
  },
  { description: 'Photo is used to store 360 photos along with photo metadata.' },
)

export const PhotoResponseSchema = t.Object(
  { photo: t.Optional(PhotoSchema), status: t.Optional(StatusSchema) },
  {
    description:
      'Response payload for a single Photo in batch operations including BatchGetPhotos and BatchUpdatePhotos.',
  },
)

export const BatchGetPhotosResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Array(PhotoResponseSchema, {
        description:
          'List of results for each individual Photo requested, in the same order as the requests in BatchGetPhotos.',
      }),
    ),
  },
  { description: 'Response to batch get of Photos.' },
)

export const UpdatePhotoRequestSchema = t.Object(
  {
    photo: t.Optional(PhotoSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. Mask that identifies fields on the photo metadata to update. If not present, the old Photo metadata is entirely replaced with the new Photo metadata in this request. The update fails if invalid fields are specified. Multiple fields can be specified in a comma-delimited list. The following fields are valid: * `pose.heading` * `pose.lat_lng_pair` * `pose.pitch` * `pose.roll` * `pose.level` * `pose.altitude` * `connections` * `places` > Note: When updateMask contains repeated fields, the entire set of repeated values get replaced with the new contents. For example, if updateMask contains `connections` and `UpdatePhotoRequest.photo.connections` is empty, all connections are removed.',
      }),
    ),
  },
  {
    description:
      'Request to update the metadata of a Photo. Updating the pixels of a photo is not supported.',
  },
)

export const BatchUpdatePhotosRequestSchema = t.Object(
  {
    updatePhotoRequests: t.Optional(
      t.Array(UpdatePhotoRequestSchema, { description: 'Required. List of UpdatePhotoRequests.' }),
    ),
  },
  {
    description:
      'Request to update the metadata of photos. Updating the pixels of photos is not supported.',
  },
)

export const BatchUpdatePhotosResponseSchema = t.Object(
  {
    results: t.Optional(
      t.Array(PhotoResponseSchema, {
        description:
          'List of results for each individual Photo updated, in the same order as the request.',
      }),
    ),
  },
  { description: 'Response to batch update of metadata of one or more Photos.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GpsDataGapFailureDetailsSchema = t.Object(
  {
    gapDuration: t.Optional(
      t.String({ description: 'The duration of the gap in GPS data that was found.' }),
    ),
    gapStartTime: t.Optional(
      t.String({
        description: 'Relative time (from the start of the video stream) when the gap started.',
      }),
    ),
  },
  {
    description:
      'Details related to ProcessingFailureReason#GPS_DATA_GAP. If there are multiple GPS data gaps, only the one with the largest duration is reported here.',
  },
)

export const Measurement3dSchema = t.Object(
  {
    captureTime: t.Optional(t.String({ description: 'The timestamp of the IMU measurement.' })),
    x: t.Optional(
      t.Number({ format: 'float', description: 'The sensor measurement in the x axis.' }),
    ),
    y: t.Optional(
      t.Number({ format: 'float', description: 'The sensor measurement in the y axis.' }),
    ),
    z: t.Optional(
      t.Number({ format: 'float', description: 'The sensor measurement in the z axis.' }),
    ),
  },
  { description: 'A Generic 3d measurement sample.' },
)

export const ImuSchema = t.Object(
  {
    accelMpsps: t.Optional(
      t.Array(Measurement3dSchema, {
        description:
          'The accelerometer measurements in meters/sec^2 with increasing timestamps from devices.',
      }),
    ),
    gyroRps: t.Optional(
      t.Array(Measurement3dSchema, {
        description:
          'The gyroscope measurements in radians/sec with increasing timestamps from devices.',
      }),
    ),
    magUt: t.Optional(
      t.Array(Measurement3dSchema, {
        description:
          'The magnetometer measurements of the magnetic field in microtesla (uT) with increasing timestamps from devices.',
      }),
    ),
  },
  { description: 'IMU data from the device sensors.' },
)

export const ImuDataGapFailureDetailsSchema = t.Object(
  {
    gapDuration: t.Optional(
      t.String({ description: 'The duration of the gap in IMU data that was found.' }),
    ),
    gapStartTime: t.Optional(
      t.String({
        description: 'Relative time (from the start of the video stream) when the gap started.',
      }),
    ),
  },
  {
    description:
      'Details related to ProcessingFailureReason#IMU_DATA_GAP. If there are multiple IMU data gaps, only the one with the largest duration is reported here.',
  },
)

export const InsufficientGpsFailureDetailsSchema = t.Object(
  {
    gpsPointsFound: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of GPS points that were found in the video.',
      }),
    ),
  },
  { description: 'Details related to ProcessingFailureReason#INSUFFICIENT_GPS.' },
)

export const LatLngBoundsSchema = t.Object(
  { northeast: t.Optional(LatLngSchema), southwest: t.Optional(LatLngSchema) },
  { description: 'A rectangle in geographical coordinates.' },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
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

export const ListPhotoSequencesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    photoSequences: t.Optional(
      t.Array(OperationSchema, {
        description:
          'List of photo sequences via Operation interface. The maximum number of items returned is based on the pageSize field in the request. Each item in the list can have three possible states, * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` contains a PhotoSequence message, In each sequence, only Id is populated.',
      }),
    ),
  },
  { description: 'Response to list all photo sequences that belong to a user.' },
)

export const ListPhotosResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    photos: t.Optional(
      t.Array(PhotoSchema, {
        description:
          'List of photos. The pageSize field in the request determines the number of items returned.',
      }),
    ),
  },
  { description: 'Response to list all photos that belong to a user.' },
)

export const NoOverlapGpsFailureDetailsSchema = t.Object(
  {
    gpsEndTime: t.Optional(t.String({ description: 'Time of last recorded GPS point.' })),
    gpsStartTime: t.Optional(t.String({ description: 'Time of first recorded GPS point.' })),
    videoEndTime: t.Optional(t.String({ description: 'End time of video.' })),
    videoStartTime: t.Optional(t.String({ description: 'Start time of video.' })),
  },
  { description: 'Details related to PhotoSequenceProcessingFailureReason#NO_OVERLAP_GPS.' },
)

export const NotOutdoorsFailureDetailsSchema = t.Object(
  {
    startTime: t.Optional(
      t.String({
        description:
          'Relative time (from the start of the video stream) when an indoor frame was found.',
      }),
    ),
  },
  {
    description:
      'Details related to ProcessingFailureReason#NOT_OUTDOORS. If there are multiple indoor frames found, the first frame is recorded here.',
  },
)

export const ProcessingFailureDetailsSchema = t.Object(
  {
    gpsDataGapDetails: t.Optional(GpsDataGapFailureDetailsSchema),
    imuDataGapDetails: t.Optional(ImuDataGapFailureDetailsSchema),
    insufficientGpsDetails: t.Optional(InsufficientGpsFailureDetailsSchema),
    noOverlapGpsDetails: t.Optional(NoOverlapGpsFailureDetailsSchema),
    notOutdoorsDetails: t.Optional(NotOutdoorsFailureDetailsSchema),
  },
  {
    description:
      'Additional details to accompany the ProcessingFailureReason enum. This message is always expected to be used in conjunction with ProcessingFailureReason, and the oneof value set in this message should match the FailureReason.',
  },
)

export const PhotoSequenceSchema = t.Object(
  {
    captureTimeOverride: t.Optional(
      t.String({
        description:
          'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
      }),
    ),
    distanceMeters: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Output only. The computed distance of the photo sequence in meters.',
        readOnly: true,
      }),
    ),
    failureDetails: t.ReadonlyOptional(ProcessingFailureDetailsSchema),
    failureReason: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'PROCESSING_FAILURE_REASON_UNSPECIFIED',
          'LOW_RESOLUTION',
          'DUPLICATE',
          'INSUFFICIENT_GPS',
          'NO_OVERLAP_GPS',
          'INVALID_GPS',
          'FAILED_TO_REFINE_POSITIONS',
          'TAKEDOWN',
          'CORRUPT_VIDEO',
          'INTERNAL',
          'INVALID_VIDEO_FORMAT',
          'INVALID_VIDEO_DIMENSIONS',
          'INVALID_CAPTURE_TIME',
          'GPS_DATA_GAP',
          'JUMPY_GPS',
          'INVALID_IMU',
          'INSUFFICIENT_IMU',
          'INSUFFICIENT_OVERLAP_TIME_SERIES',
          'IMU_DATA_GAP',
          'UNSUPPORTED_CAMERA',
          'NOT_OUTDOORS',
          'INSUFFICIENT_VIDEO_FRAMES',
          'INSUFFICIENT_MOVEMENT',
        ],
        {
          description:
            'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    filename: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
        readOnly: true,
      }),
    ),
    gpsSource: t.Optional(
      t.UnionEnum(['PHOTO_SEQUENCE', 'CAMERA_MOTION_METADATA_TRACK'], {
        description:
          'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
        default: undefined,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
        readOnly: true,
      }),
    ),
    imu: t.Optional(ImuSchema),
    photos: t.ReadonlyOptional(
      t.Array(PhotoSchema, {
        description: 'Output only. Photos with increasing timestamps.',
        readOnly: true,
      }),
    ),
    processingState: t.ReadonlyOptional(
      t.UnionEnum(
        ['PROCESSING_STATE_UNSPECIFIED', 'PENDING', 'PROCESSING', 'PROCESSED', 'FAILED'],
        {
          description: 'Output only. The processing state of this sequence.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    rawGpsTimeline: t.Optional(
      t.Array(PoseSchema, {
        description:
          "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
      }),
    ),
    sequenceBounds: t.ReadonlyOptional(LatLngBoundsSchema),
    uploadReference: t.Optional(UploadRefSchema),
    uploadTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time this photo sequence was created in uSV Store service.',
        readOnly: true,
      }),
    ),
    viewCount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The total number of views that all the published images in this PhotoSequence have received.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A sequence of 360 photos along with metadata.' },
)
