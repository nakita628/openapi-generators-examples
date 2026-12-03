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

export const BatchDeletePhotosRequestSchema = Type.Object(
  {
    photoIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
      }),
    ),
  },
  { ref: 'BatchDeletePhotosRequest', description: 'Request to delete multiple Photos.' },
)

export type BatchDeletePhotosRequest = Static<typeof BatchDeletePhotosRequestSchema>

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const BatchDeletePhotosResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Array(StatusSchema, {
        description: 'The status for the operation to delete a single Photo in the batch request.',
      }),
    ),
  },
  {
    ref: 'BatchDeletePhotosResponse',
    description: 'Response to batch delete of one or more Photos.',
  },
)

export type BatchDeletePhotosResponse = Static<typeof BatchDeletePhotosResponseSchema>

export const PhotoIdSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'A unique identifier for a photo.' })) },
  { ref: 'PhotoId', description: 'Identifier for a Photo.' },
)

export type PhotoId = Static<typeof PhotoIdSchema>

export const ConnectionSchema = Type.Object(
  { target: Type.Optional(PhotoIdSchema) },
  {
    ref: 'Connection',
    description: 'A connection is the link from a source photo to a destination photo.',
  },
)

export type Connection = Static<typeof ConnectionSchema>

export const PlaceSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'Output only. The language_code that the name is localized with. This should be the language_code specified in the request, but may be a fallback.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The name of the place, localized to the language_code.',
        readOnly: true,
      }),
    ),
    placeId: Type.Optional(
      Type.String({
        description:
          'Place identifier, as described in https://developers.google.com/places/place-id.',
      }),
    ),
  },
  { ref: 'Place', description: 'Place metadata for an entity.' },
)

export type Place = Static<typeof PlaceSchema>

export const LatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'LatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type LatLng = Static<typeof LatLngSchema>

export const LevelSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. A name assigned to this Level, restricted to 3 characters. Consider how the elevator buttons would be labeled for this level if there was an elevator.',
      }),
    ),
    number: Type.Optional(
      Type.Number({
        description:
          'Optional. Floor number, used for ordering. 0 indicates the ground level, 1 indicates the first level above ground level, -1 indicates the first level under ground level. Non-integer values are OK.',
      }),
    ),
  },
  {
    ref: 'Level',
    description: 'Level information containing level number and its corresponding name.',
  },
)

export type Level = Static<typeof LevelSchema>

export const PoseSchema = Type.Object(
  {
    accuracyMeters: Type.Optional(
      Type.Number({
        description:
          'The estimated horizontal accuracy of this pose in meters with 68% confidence (one standard deviation). For example, on Android, this value is available from this method: https://developer.android.com/reference/android/location/Location#getAccuracy(). Other platforms have different methods of obtaining similar accuracy estimations.',
      }),
    ),
    altitude: Type.Optional(
      Type.Number({
        description:
          'Altitude of the pose in meters above WGS84 ellipsoid. NaN indicates an unmeasured quantity.',
      }),
    ),
    gpsRecordTimestampUnixEpoch: Type.Optional(
      Type.String({ description: 'Time of the GPS record since UTC epoch.' }),
    ),
    heading: Type.Optional(
      Type.Number({
        description:
          'The following pose parameters pertain to the center of the photo. They match https://developers.google.com/streetview/spherical-metadata. Compass heading, measured at the center of the photo in degrees clockwise from North. Value must be >=0 and <360. NaN indicates an unmeasured quantity.',
      }),
    ),
    latLngPair: Type.Optional(LatLngSchema),
    level: Type.Optional(LevelSchema),
    pitch: Type.Optional(
      Type.Number({
        description:
          'Pitch, measured at the center of the photo in degrees. Value must be >=-90 and <= 90. A value of -90 means looking directly down, and a value of 90 means looking directly up. NaN indicates an unmeasured quantity.',
      }),
    ),
    roll: Type.Optional(
      Type.Number({
        description:
          'Roll, measured in degrees. Value must be >= 0 and <360. A value of 0 means level with the horizon. NaN indicates an unmeasured quantity.',
      }),
    ),
  },
  { ref: 'Pose', description: 'Raw pose measurement for an entity.' },
)

export type Pose = Static<typeof PoseSchema>

export const UploadRefSchema = Type.Object(
  {
    uploadUrl: Type.Optional(
      Type.String({
        description:
          'An upload reference should be unique for each user. It follows the form: "https://streetviewpublish.googleapis.com/media/user/{account_id}/photo/{upload_reference}"',
      }),
    ),
  },
  { ref: 'UploadRef', description: 'Upload reference for media files.' },
)

export type UploadRef = Static<typeof UploadRefSchema>

export const PhotoSchema = Type.Object(
  {
    captureTime: Type.Optional(
      Type.String({
        description:
          'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
      }),
    ),
    connections: Type.Optional(
      Type.Array(ConnectionSchema, {
        description:
          'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
      }),
    ),
    downloadUrl: Type.Optional(
      Type.String({
        description:
          'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
        readOnly: true,
      }),
    ),
    mapsPublishStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED_MAPS_PUBLISH_STATUS'),
          Type.Literal('PUBLISHED'),
          Type.Literal('REJECTED_UNKNOWN'),
        ],
        {
          description:
            'Output only. Status in Google Maps, whether this photo was published or rejected.',
          readOnly: true,
        },
      ),
    ),
    photoId: Type.Optional(PhotoIdSchema),
    places: Type.Optional(
      Type.Array(PlaceSchema, { description: 'Optional. Places where this photo belongs.' }),
    ),
    pose: Type.Optional(PoseSchema),
    shareLink: Type.Optional(
      Type.String({ description: 'Output only. The share link for the photo.', readOnly: true }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({
        description: 'Output only. The thumbnail URL for showing a preview of the given photo.',
        readOnly: true,
      }),
    ),
    transferStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSFER_STATUS_UNKNOWN'),
          Type.Literal('NEVER_TRANSFERRED'),
          Type.Literal('PENDING'),
          Type.Literal('COMPLETED'),
          Type.Literal('REJECTED'),
          Type.Literal('EXPIRED'),
          Type.Literal('CANCELLED'),
          Type.Literal('RECEIVED_VIA_TRANSFER'),
        ],
        { description: 'Output only. Status of rights transfer on this photo.', readOnly: true },
      ),
    ),
    uploadReference: Type.Optional(UploadRefSchema),
    uploadTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the image was uploaded.',
        readOnly: true,
      }),
    ),
    viewCount: Type.Optional(
      Type.String({ description: 'Output only. View count of the photo.', readOnly: true }),
    ),
  },
  { ref: 'Photo', description: 'Photo is used to store 360 photos along with photo metadata.' },
)

export type Photo = Static<typeof PhotoSchema>

export const PhotoResponseSchema = Type.Object(
  { photo: Type.Optional(PhotoSchema), status: Type.Optional(StatusSchema) },
  {
    ref: 'PhotoResponse',
    description:
      'Response payload for a single Photo in batch operations including BatchGetPhotos and BatchUpdatePhotos.',
  },
)

export type PhotoResponse = Static<typeof PhotoResponseSchema>

export const BatchGetPhotosResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(PhotoResponseSchema, {
        description:
          'List of results for each individual Photo requested, in the same order as the requests in BatchGetPhotos.',
      }),
    ),
  },
  { ref: 'BatchGetPhotosResponse', description: 'Response to batch get of Photos.' },
)

export type BatchGetPhotosResponse = Static<typeof BatchGetPhotosResponseSchema>

export const UpdatePhotoRequestSchema = Type.Object(
  {
    photo: Type.Optional(PhotoSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. Mask that identifies fields on the photo metadata to update. If not present, the old Photo metadata is entirely replaced with the new Photo metadata in this request. The update fails if invalid fields are specified. Multiple fields can be specified in a comma-delimited list. The following fields are valid: * `pose.heading` * `pose.lat_lng_pair` * `pose.pitch` * `pose.roll` * `pose.level` * `pose.altitude` * `connections` * `places` > Note: When updateMask contains repeated fields, the entire set of repeated values get replaced with the new contents. For example, if updateMask contains `connections` and `UpdatePhotoRequest.photo.connections` is empty, all connections are removed.',
      }),
    ),
  },
  {
    ref: 'UpdatePhotoRequest',
    description:
      'Request to update the metadata of a Photo. Updating the pixels of a photo is not supported.',
  },
)

export type UpdatePhotoRequest = Static<typeof UpdatePhotoRequestSchema>

export const BatchUpdatePhotosRequestSchema = Type.Object(
  {
    updatePhotoRequests: Type.Optional(
      Type.Array(UpdatePhotoRequestSchema, {
        description: 'Required. List of UpdatePhotoRequests.',
      }),
    ),
  },
  {
    ref: 'BatchUpdatePhotosRequest',
    description:
      'Request to update the metadata of photos. Updating the pixels of photos is not supported.',
  },
)

export type BatchUpdatePhotosRequest = Static<typeof BatchUpdatePhotosRequestSchema>

export const BatchUpdatePhotosResponseSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Array(PhotoResponseSchema, {
        description:
          'List of results for each individual Photo updated, in the same order as the request.',
      }),
    ),
  },
  {
    ref: 'BatchUpdatePhotosResponse',
    description: 'Response to batch update of metadata of one or more Photos.',
  },
)

export type BatchUpdatePhotosResponse = Static<typeof BatchUpdatePhotosResponseSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GpsDataGapFailureDetailsSchema = Type.Object(
  {
    gapDuration: Type.Optional(
      Type.String({ description: 'The duration of the gap in GPS data that was found.' }),
    ),
    gapStartTime: Type.Optional(
      Type.String({
        description: 'Relative time (from the start of the video stream) when the gap started.',
      }),
    ),
  },
  {
    ref: 'GpsDataGapFailureDetails',
    description:
      'Details related to ProcessingFailureReason#GPS_DATA_GAP. If there are multiple GPS data gaps, only the one with the largest duration is reported here.',
  },
)

export type GpsDataGapFailureDetails = Static<typeof GpsDataGapFailureDetailsSchema>

export const Measurement3dSchema = Type.Object(
  {
    captureTime: Type.Optional(
      Type.String({ description: 'The timestamp of the IMU measurement.' }),
    ),
    x: Type.Optional(Type.Number({ description: 'The sensor measurement in the x axis.' })),
    y: Type.Optional(Type.Number({ description: 'The sensor measurement in the y axis.' })),
    z: Type.Optional(Type.Number({ description: 'The sensor measurement in the z axis.' })),
  },
  { ref: 'Measurement3d', description: 'A Generic 3d measurement sample.' },
)

export type Measurement3d = Static<typeof Measurement3dSchema>

export const ImuSchema = Type.Object(
  {
    accelMpsps: Type.Optional(
      Type.Array(Measurement3dSchema, {
        description:
          'The accelerometer measurements in meters/sec^2 with increasing timestamps from devices.',
      }),
    ),
    gyroRps: Type.Optional(
      Type.Array(Measurement3dSchema, {
        description:
          'The gyroscope measurements in radians/sec with increasing timestamps from devices.',
      }),
    ),
    magUt: Type.Optional(
      Type.Array(Measurement3dSchema, {
        description:
          'The magnetometer measurements of the magnetic field in microtesla (uT) with increasing timestamps from devices.',
      }),
    ),
  },
  { ref: 'Imu', description: 'IMU data from the device sensors.' },
)

export type Imu = Static<typeof ImuSchema>

export const ImuDataGapFailureDetailsSchema = Type.Object(
  {
    gapDuration: Type.Optional(
      Type.String({ description: 'The duration of the gap in IMU data that was found.' }),
    ),
    gapStartTime: Type.Optional(
      Type.String({
        description: 'Relative time (from the start of the video stream) when the gap started.',
      }),
    ),
  },
  {
    ref: 'ImuDataGapFailureDetails',
    description:
      'Details related to ProcessingFailureReason#IMU_DATA_GAP. If there are multiple IMU data gaps, only the one with the largest duration is reported here.',
  },
)

export type ImuDataGapFailureDetails = Static<typeof ImuDataGapFailureDetailsSchema>

export const InsufficientGpsFailureDetailsSchema = Type.Object(
  {
    gpsPointsFound: Type.Optional(
      Type.Integer({ description: 'The number of GPS points that were found in the video.' }),
    ),
  },
  {
    ref: 'InsufficientGpsFailureDetails',
    description: 'Details related to ProcessingFailureReason#INSUFFICIENT_GPS.',
  },
)

export type InsufficientGpsFailureDetails = Static<typeof InsufficientGpsFailureDetailsSchema>

export const LatLngBoundsSchema = Type.Object(
  { northeast: Type.Optional(LatLngSchema), southwest: Type.Optional(LatLngSchema) },
  { ref: 'LatLngBounds', description: 'A rectangle in geographical coordinates.' },
)

export type LatLngBounds = Static<typeof LatLngBoundsSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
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
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListPhotoSequencesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    photoSequences: Type.Optional(
      Type.Array(OperationSchema, {
        description:
          'List of photo sequences via Operation interface. The maximum number of items returned is based on the pageSize field in the request. Each item in the list can have three possible states, * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` contains a PhotoSequence message, In each sequence, only Id is populated.',
      }),
    ),
  },
  {
    ref: 'ListPhotoSequencesResponse',
    description: 'Response to list all photo sequences that belong to a user.',
  },
)

export type ListPhotoSequencesResponse = Static<typeof ListPhotoSequencesResponseSchema>

export const ListPhotosResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    photos: Type.Optional(
      Type.Array(PhotoSchema, {
        description:
          'List of photos. The pageSize field in the request determines the number of items returned.',
      }),
    ),
  },
  { ref: 'ListPhotosResponse', description: 'Response to list all photos that belong to a user.' },
)

export type ListPhotosResponse = Static<typeof ListPhotosResponseSchema>

export const NoOverlapGpsFailureDetailsSchema = Type.Object(
  {
    gpsEndTime: Type.Optional(Type.String({ description: 'Time of last recorded GPS point.' })),
    gpsStartTime: Type.Optional(Type.String({ description: 'Time of first recorded GPS point.' })),
    videoEndTime: Type.Optional(Type.String({ description: 'End time of video.' })),
    videoStartTime: Type.Optional(Type.String({ description: 'Start time of video.' })),
  },
  {
    ref: 'NoOverlapGpsFailureDetails',
    description: 'Details related to PhotoSequenceProcessingFailureReason#NO_OVERLAP_GPS.',
  },
)

export type NoOverlapGpsFailureDetails = Static<typeof NoOverlapGpsFailureDetailsSchema>

export const NotOutdoorsFailureDetailsSchema = Type.Object(
  {
    startTime: Type.Optional(
      Type.String({
        description:
          'Relative time (from the start of the video stream) when an indoor frame was found.',
      }),
    ),
  },
  {
    ref: 'NotOutdoorsFailureDetails',
    description:
      'Details related to ProcessingFailureReason#NOT_OUTDOORS. If there are multiple indoor frames found, the first frame is recorded here.',
  },
)

export type NotOutdoorsFailureDetails = Static<typeof NotOutdoorsFailureDetailsSchema>

export const ProcessingFailureDetailsSchema = Type.Object(
  {
    gpsDataGapDetails: Type.Optional(GpsDataGapFailureDetailsSchema),
    imuDataGapDetails: Type.Optional(ImuDataGapFailureDetailsSchema),
    insufficientGpsDetails: Type.Optional(InsufficientGpsFailureDetailsSchema),
    noOverlapGpsDetails: Type.Optional(NoOverlapGpsFailureDetailsSchema),
    notOutdoorsDetails: Type.Optional(NotOutdoorsFailureDetailsSchema),
  },
  {
    ref: 'ProcessingFailureDetails',
    description:
      'Additional details to accompany the ProcessingFailureReason enum. This message is always expected to be used in conjunction with ProcessingFailureReason, and the oneof value set in this message should match the FailureReason.',
  },
)

export type ProcessingFailureDetails = Static<typeof ProcessingFailureDetailsSchema>

export const PhotoSequenceSchema = Type.Object(
  {
    captureTimeOverride: Type.Optional(
      Type.String({
        description:
          'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
      }),
    ),
    distanceMeters: Type.Optional(
      Type.Number({
        description: 'Output only. The computed distance of the photo sequence in meters.',
        readOnly: true,
      }),
    ),
    failureDetails: Type.Optional(ProcessingFailureDetailsSchema),
    failureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESSING_FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('LOW_RESOLUTION'),
          Type.Literal('DUPLICATE'),
          Type.Literal('INSUFFICIENT_GPS'),
          Type.Literal('NO_OVERLAP_GPS'),
          Type.Literal('INVALID_GPS'),
          Type.Literal('FAILED_TO_REFINE_POSITIONS'),
          Type.Literal('TAKEDOWN'),
          Type.Literal('CORRUPT_VIDEO'),
          Type.Literal('INTERNAL'),
          Type.Literal('INVALID_VIDEO_FORMAT'),
          Type.Literal('INVALID_VIDEO_DIMENSIONS'),
          Type.Literal('INVALID_CAPTURE_TIME'),
          Type.Literal('GPS_DATA_GAP'),
          Type.Literal('JUMPY_GPS'),
          Type.Literal('INVALID_IMU'),
          Type.Literal('INSUFFICIENT_IMU'),
          Type.Literal('INSUFFICIENT_OVERLAP_TIME_SERIES'),
          Type.Literal('IMU_DATA_GAP'),
          Type.Literal('UNSUPPORTED_CAMERA'),
          Type.Literal('NOT_OUTDOORS'),
          Type.Literal('INSUFFICIENT_VIDEO_FRAMES'),
          Type.Literal('INSUFFICIENT_MOVEMENT'),
        ],
        {
          description:
            'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
          readOnly: true,
        },
      ),
    ),
    filename: Type.Optional(
      Type.String({
        description:
          'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
        readOnly: true,
      }),
    ),
    gpsSource: Type.Optional(
      Type.Union([Type.Literal('PHOTO_SEQUENCE'), Type.Literal('CAMERA_MOTION_METADATA_TRACK')], {
        description:
          'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
        readOnly: true,
      }),
    ),
    imu: Type.Optional(ImuSchema),
    photos: Type.Optional(
      Type.Array(PhotoSchema, {
        description: 'Output only. Photos with increasing timestamps.',
        readOnly: true,
      }),
    ),
    processingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROCESSING_STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('PROCESSING'),
          Type.Literal('PROCESSED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The processing state of this sequence.', readOnly: true },
      ),
    ),
    rawGpsTimeline: Type.Optional(
      Type.Array(PoseSchema, {
        description:
          "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
      }),
    ),
    sequenceBounds: Type.Optional(LatLngBoundsSchema),
    uploadReference: Type.Optional(UploadRefSchema),
    uploadTime: Type.Optional(
      Type.String({
        description: 'Output only. The time this photo sequence was created in uSV Store service.',
        readOnly: true,
      }),
    ),
    viewCount: Type.Optional(
      Type.String({
        description:
          'Output only. The total number of views that all the published images in this PhotoSequence have received.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'PhotoSequence', description: 'A sequence of 360 photos along with metadata.' },
)

export type PhotoSequence = Static<typeof PhotoSequenceSchema>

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
        'https://www.googleapis.com/auth/streetviewpublish':
          'Publish and manage your 360 photos on Google Street View',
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
        'https://www.googleapis.com/auth/streetviewpublish':
          'Publish and manage your 360 photos on Google Street View',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
