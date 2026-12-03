import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BatchDeletePhotosRequestSchema = Schema.Struct({
  photoIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
    }),
  ),
}).annotate({ description: 'Request to delete multiple Photos.' })

export type BatchDeletePhotosRequest = Schema.Schema.Type<typeof BatchDeletePhotosRequestSchema>

export const StatusSchema = Schema.Struct({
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
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const BatchDeletePhotosResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description: 'The status for the operation to delete a single Photo in the batch request.',
    }),
  ),
}).annotate({ description: 'Response to batch delete of one or more Photos.' })

export type BatchDeletePhotosResponse = Schema.Schema.Type<typeof BatchDeletePhotosResponseSchema>

export const PhotoIdSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier for a photo.' }),
  ),
}).annotate({ description: 'Identifier for a Photo.' })

export type PhotoId = Schema.Schema.Type<typeof PhotoIdSchema>

export const ConnectionSchema = Schema.Struct({
  target: Schema.optionalKey(
    PhotoIdSchema.annotate({
      description:
        'Required. The destination of the connection from the containing photo to another photo.',
    }),
  ),
}).annotate({ description: 'A connection is the link from a source photo to a destination photo.' })

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const PlaceSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The language_code that the name is localized with. This should be the language_code specified in the request, but may be a fallback.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the place, localized to the language_code.',
      readOnly: true,
    }),
  ),
  placeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Place identifier, as described in https://developers.google.com/places/place-id.',
    }),
  ),
}).annotate({ description: 'Place metadata for an entity.' })

export type Place = Schema.Schema.Type<typeof PlaceSchema>

export const LatLngSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
    }),
  ),
}).annotate({
  description:
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
})

export type LatLng = Schema.Schema.Type<typeof LatLngSchema>

export const LevelSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. A name assigned to this Level, restricted to 3 characters. Consider how the elevator buttons would be labeled for this level if there was an elevator.',
    }),
  ),
  number: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional. Floor number, used for ordering. 0 indicates the ground level, 1 indicates the first level above ground level, -1 indicates the first level under ground level. Non-integer values are OK.',
    }),
  ),
}).annotate({
  description: 'Level information containing level number and its corresponding name.',
})

export type Level = Schema.Schema.Type<typeof LevelSchema>

export const PoseSchema = Schema.Struct({
  accuracyMeters: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The estimated horizontal accuracy of this pose in meters with 68% confidence (one standard deviation). For example, on Android, this value is available from this method: https://developer.android.com/reference/android/location/Location#getAccuracy(). Other platforms have different methods of obtaining similar accuracy estimations.',
    }),
  ),
  altitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Altitude of the pose in meters above WGS84 ellipsoid. NaN indicates an unmeasured quantity.',
    }),
  ),
  gpsRecordTimestampUnixEpoch: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of the GPS record since UTC epoch.' }),
  ),
  heading: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The following pose parameters pertain to the center of the photo. They match https://developers.google.com/streetview/spherical-metadata. Compass heading, measured at the center of the photo in degrees clockwise from North. Value must be >=0 and <360. NaN indicates an unmeasured quantity.',
    }),
  ),
  latLngPair: Schema.optionalKey(
    LatLngSchema.annotate({
      description:
        'Latitude and longitude pair of the pose, as explained here: https://cloud.google.com/datastore/docs/reference/rest/Shared.Types/LatLng When creating a Photo, if the latitude and longitude pair are not provided, the geolocation from the exif header is used. A latitude and longitude pair not provided in the photo or exif header causes the photo process to fail.',
    }),
  ),
  level: Schema.optionalKey(
    LevelSchema.annotate({
      description: 'Level (the floor in a building) used to configure vertical navigation.',
    }),
  ),
  pitch: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Pitch, measured at the center of the photo in degrees. Value must be >=-90 and <= 90. A value of -90 means looking directly down, and a value of 90 means looking directly up. NaN indicates an unmeasured quantity.',
    }),
  ),
  roll: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Roll, measured in degrees. Value must be >= 0 and <360. A value of 0 means level with the horizon. NaN indicates an unmeasured quantity.',
    }),
  ),
}).annotate({ description: 'Raw pose measurement for an entity.' })

export type Pose = Schema.Schema.Type<typeof PoseSchema>

export const UploadRefSchema = Schema.Struct({
  uploadUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An upload reference should be unique for each user. It follows the form: "https://streetviewpublish.googleapis.com/media/user/{account_id}/photo/{upload_reference}"',
    }),
  ),
}).annotate({ description: 'Upload reference for media files.' })

export type UploadRef = Schema.Schema.Type<typeof UploadRefSchema>

export const PhotoSchema = Schema.Struct({
  captureTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
    }),
  ),
  connections: Schema.optionalKey(
    Schema.Array(ConnectionSchema).annotate({
      description:
        'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
    }),
  ),
  downloadUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
      readOnly: true,
    }),
  ),
  mapsPublishStatus: Schema.optionalKey(
    Schema.Literals(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN']).annotate({
      description:
        'Output only. Status in Google Maps, whether this photo was published or rejected.',
      readOnly: true,
    }),
  ),
  photoId: Schema.optionalKey(
    PhotoIdSchema.annotate({
      description:
        'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
      readOnly: true,
    }),
  ),
  places: Schema.optionalKey(
    Schema.Array(PlaceSchema).annotate({
      description: 'Optional. Places where this photo belongs.',
    }),
  ),
  pose: Schema.optionalKey(PoseSchema.annotate({ description: 'Optional. Pose of the photo.' })),
  shareLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The share link for the photo.',
      readOnly: true,
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The thumbnail URL for showing a preview of the given photo.',
      readOnly: true,
    }),
  ),
  transferStatus: Schema.optionalKey(
    Schema.Literals([
      'TRANSFER_STATUS_UNKNOWN',
      'NEVER_TRANSFERRED',
      'PENDING',
      'COMPLETED',
      'REJECTED',
      'EXPIRED',
      'CANCELLED',
      'RECEIVED_VIA_TRANSFER',
    ]).annotate({
      description: 'Output only. Status of rights transfer on this photo.',
      readOnly: true,
    }),
  ),
  uploadReference: Schema.optionalKey(
    UploadRefSchema.annotate({
      description:
        'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
    }),
  ),
  uploadTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the image was uploaded.',
      readOnly: true,
    }),
  ),
  viewCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. View count of the photo.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Photo is used to store 360 photos along with photo metadata.' })

export type Photo = Schema.Schema.Type<typeof PhotoSchema>

export const PhotoResponseSchema = Schema.Struct({
  photo: Schema.optionalKey(
    PhotoSchema.annotate({ description: 'The Photo resource, if the request was successful.' }),
  ),
  status: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'The status for the operation to get or update a single photo in the batch request.',
    }),
  ),
}).annotate({
  description:
    'Response payload for a single Photo in batch operations including BatchGetPhotos and BatchUpdatePhotos.',
})

export type PhotoResponse = Schema.Schema.Type<typeof PhotoResponseSchema>

export const BatchGetPhotosResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(PhotoResponseSchema).annotate({
      description:
        'List of results for each individual Photo requested, in the same order as the requests in BatchGetPhotos.',
    }),
  ),
}).annotate({ description: 'Response to batch get of Photos.' })

export type BatchGetPhotosResponse = Schema.Schema.Type<typeof BatchGetPhotosResponseSchema>

export const UpdatePhotoRequestSchema = Schema.Struct({
  photo: Schema.optionalKey(
    PhotoSchema.annotate({ description: 'Required. Photo object containing the new metadata.' }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Mask that identifies fields on the photo metadata to update. If not present, the old Photo metadata is entirely replaced with the new Photo metadata in this request. The update fails if invalid fields are specified. Multiple fields can be specified in a comma-delimited list. The following fields are valid: * `pose.heading` * `pose.lat_lng_pair` * `pose.pitch` * `pose.roll` * `pose.level` * `pose.altitude` * `connections` * `places` > Note: When updateMask contains repeated fields, the entire set of repeated values get replaced with the new contents. For example, if updateMask contains `connections` and `UpdatePhotoRequest.photo.connections` is empty, all connections are removed.',
    }),
  ),
}).annotate({
  description:
    'Request to update the metadata of a Photo. Updating the pixels of a photo is not supported.',
})

export type UpdatePhotoRequest = Schema.Schema.Type<typeof UpdatePhotoRequestSchema>

export const BatchUpdatePhotosRequestSchema = Schema.Struct({
  updatePhotoRequests: Schema.optionalKey(
    Schema.Array(UpdatePhotoRequestSchema).annotate({
      description: 'Required. List of UpdatePhotoRequests.',
    }),
  ),
}).annotate({
  description:
    'Request to update the metadata of photos. Updating the pixels of photos is not supported.',
})

export type BatchUpdatePhotosRequest = Schema.Schema.Type<typeof BatchUpdatePhotosRequestSchema>

export const BatchUpdatePhotosResponseSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(PhotoResponseSchema).annotate({
      description:
        'List of results for each individual Photo updated, in the same order as the request.',
    }),
  ),
}).annotate({ description: 'Response to batch update of metadata of one or more Photos.' })

export type BatchUpdatePhotosResponse = Schema.Schema.Type<typeof BatchUpdatePhotosResponseSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GpsDataGapFailureDetailsSchema = Schema.Struct({
  gapDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The duration of the gap in GPS data that was found.' }),
  ),
  gapStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Relative time (from the start of the video stream) when the gap started.',
    }),
  ),
}).annotate({
  description:
    'Details related to ProcessingFailureReason#GPS_DATA_GAP. If there are multiple GPS data gaps, only the one with the largest duration is reported here.',
})

export type GpsDataGapFailureDetails = Schema.Schema.Type<typeof GpsDataGapFailureDetailsSchema>

export const Measurement3dSchema = Schema.Struct({
  captureTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of the IMU measurement.' }),
  ),
  x: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The sensor measurement in the x axis.' }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The sensor measurement in the y axis.' }),
  ),
  z: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The sensor measurement in the z axis.' }),
  ),
}).annotate({ description: 'A Generic 3d measurement sample.' })

export type Measurement3d = Schema.Schema.Type<typeof Measurement3dSchema>

export const ImuSchema = Schema.Struct({
  accelMpsps: Schema.optionalKey(
    Schema.Array(Measurement3dSchema).annotate({
      description:
        'The accelerometer measurements in meters/sec^2 with increasing timestamps from devices.',
    }),
  ),
  gyroRps: Schema.optionalKey(
    Schema.Array(Measurement3dSchema).annotate({
      description:
        'The gyroscope measurements in radians/sec with increasing timestamps from devices.',
    }),
  ),
  magUt: Schema.optionalKey(
    Schema.Array(Measurement3dSchema).annotate({
      description:
        'The magnetometer measurements of the magnetic field in microtesla (uT) with increasing timestamps from devices.',
    }),
  ),
}).annotate({ description: 'IMU data from the device sensors.' })

export type Imu = Schema.Schema.Type<typeof ImuSchema>

export const ImuDataGapFailureDetailsSchema = Schema.Struct({
  gapDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The duration of the gap in IMU data that was found.' }),
  ),
  gapStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Relative time (from the start of the video stream) when the gap started.',
    }),
  ),
}).annotate({
  description:
    'Details related to ProcessingFailureReason#IMU_DATA_GAP. If there are multiple IMU data gaps, only the one with the largest duration is reported here.',
})

export type ImuDataGapFailureDetails = Schema.Schema.Type<typeof ImuDataGapFailureDetailsSchema>

export const InsufficientGpsFailureDetailsSchema = Schema.Struct({
  gpsPointsFound: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of GPS points that were found in the video.',
    }),
  ),
}).annotate({ description: 'Details related to ProcessingFailureReason#INSUFFICIENT_GPS.' })

export type InsufficientGpsFailureDetails = Schema.Schema.Type<
  typeof InsufficientGpsFailureDetailsSchema
>

export const LatLngBoundsSchema = Schema.Struct({
  northeast: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'The northeast corner of these bounds.' }),
  ),
  southwest: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'The southwest corner of these bounds.' }),
  ),
}).annotate({ description: 'A rectangle in geographical coordinates.' })

export type LatLngBounds = Schema.Schema.Type<typeof LatLngBoundsSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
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
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListPhotoSequencesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  photoSequences: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description:
        'List of photo sequences via Operation interface. The maximum number of items returned is based on the pageSize field in the request. Each item in the list can have three possible states, * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` contains a PhotoSequence message, In each sequence, only Id is populated.',
    }),
  ),
}).annotate({ description: 'Response to list all photo sequences that belong to a user.' })

export type ListPhotoSequencesResponse = Schema.Schema.Type<typeof ListPhotoSequencesResponseSchema>

export const ListPhotosResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  photos: Schema.optionalKey(
    Schema.Array(PhotoSchema).annotate({
      description:
        'List of photos. The pageSize field in the request determines the number of items returned.',
    }),
  ),
}).annotate({ description: 'Response to list all photos that belong to a user.' })

export type ListPhotosResponse = Schema.Schema.Type<typeof ListPhotosResponseSchema>

export const NoOverlapGpsFailureDetailsSchema = Schema.Struct({
  gpsEndTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of last recorded GPS point.' }),
  ),
  gpsStartTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of first recorded GPS point.' }),
  ),
  videoEndTime: Schema.optionalKey(Schema.String.annotate({ description: 'End time of video.' })),
  videoStartTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start time of video.' }),
  ),
}).annotate({
  description: 'Details related to PhotoSequenceProcessingFailureReason#NO_OVERLAP_GPS.',
})

export type NoOverlapGpsFailureDetails = Schema.Schema.Type<typeof NoOverlapGpsFailureDetailsSchema>

export const NotOutdoorsFailureDetailsSchema = Schema.Struct({
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Relative time (from the start of the video stream) when an indoor frame was found.',
    }),
  ),
}).annotate({
  description:
    'Details related to ProcessingFailureReason#NOT_OUTDOORS. If there are multiple indoor frames found, the first frame is recorded here.',
})

export type NotOutdoorsFailureDetails = Schema.Schema.Type<typeof NotOutdoorsFailureDetailsSchema>

export const ProcessingFailureDetailsSchema = Schema.Struct({
  gpsDataGapDetails: Schema.optionalKey(
    GpsDataGapFailureDetailsSchema.annotate({ description: 'See GpsDataGapFailureDetails.' }),
  ),
  imuDataGapDetails: Schema.optionalKey(
    ImuDataGapFailureDetailsSchema.annotate({ description: 'See ImuDataGapFailureDetails.' }),
  ),
  insufficientGpsDetails: Schema.optionalKey(
    InsufficientGpsFailureDetailsSchema.annotate({
      description: 'See InsufficientGpsFailureDetails.',
    }),
  ),
  noOverlapGpsDetails: Schema.optionalKey(
    NoOverlapGpsFailureDetailsSchema.annotate({ description: 'See NoOverlapGpsFailureDetails.' }),
  ),
  notOutdoorsDetails: Schema.optionalKey(
    NotOutdoorsFailureDetailsSchema.annotate({ description: 'See NotOutdoorsFailureDetails.' }),
  ),
}).annotate({
  description:
    'Additional details to accompany the ProcessingFailureReason enum. This message is always expected to be used in conjunction with ProcessingFailureReason, and the oneof value set in this message should match the FailureReason.',
})

export type ProcessingFailureDetails = Schema.Schema.Type<typeof ProcessingFailureDetailsSchema>

export const PhotoSequenceSchema = Schema.Struct({
  captureTimeOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
    }),
  ),
  distanceMeters: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Output only. The computed distance of the photo sequence in meters.',
      readOnly: true,
    }),
  ),
  failureDetails: Schema.optionalKey(
    ProcessingFailureDetailsSchema.annotate({
      description:
        'Output only. If this sequence has `failure_reason` set, this may contain additional details about the failure.',
      readOnly: true,
    }),
  ),
  failureReason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
      readOnly: true,
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
      readOnly: true,
    }),
  ),
  gpsSource: Schema.optionalKey(
    Schema.Literals(['PHOTO_SEQUENCE', 'CAMERA_MOTION_METADATA_TRACK']).annotate({
      description:
        'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
      readOnly: true,
    }),
  ),
  imu: Schema.optionalKey(
    ImuSchema.annotate({
      description:
        'Input only. Three axis IMU data for the collection. If this data is too large to put in the request, then it should be put in the CAMM track for the video. This data always takes precedence over the equivalent CAMM data, if it exists.',
    }),
  ),
  photos: Schema.optionalKey(
    Schema.Array(PhotoSchema).annotate({
      description: 'Output only. Photos with increasing timestamps.',
      readOnly: true,
    }),
  ),
  processingState: Schema.optionalKey(
    Schema.Literals([
      'PROCESSING_STATE_UNSPECIFIED',
      'PENDING',
      'PROCESSING',
      'PROCESSED',
      'FAILED',
    ]).annotate({
      description: 'Output only. The processing state of this sequence.',
      readOnly: true,
    }),
  ),
  rawGpsTimeline: Schema.optionalKey(
    Schema.Array(PoseSchema).annotate({
      description:
        "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
    }),
  ),
  sequenceBounds: Schema.optionalKey(
    LatLngBoundsSchema.annotate({
      description:
        'Output only. A rectangular box that encapsulates every image in this photo sequence.',
      readOnly: true,
    }),
  ),
  uploadReference: Schema.optionalKey(
    UploadRefSchema.annotate({
      description:
        'Input only. Required when creating photo sequence. The resource name where the bytes of the photo sequence (in the form of video) are uploaded.',
    }),
  ),
  uploadTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this photo sequence was created in uSV Store service.',
      readOnly: true,
    }),
  ),
  viewCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The total number of views that all the published images in this PhotoSequence have received.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A sequence of 360 photos along with metadata.' })

export type PhotoSequence = Schema.Schema.Type<typeof PhotoSequenceSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const postV1PhotoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PhotoSchema),
  response: Schema.toStandardSchemaV1(PhotoSchema),
})

export const putV1PhotoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PhotoSchema),
  response: Schema.toStandardSchemaV1(PhotoSchema),
})

export const getV1PhotoPhotoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ photoId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(PhotoSchema),
})

export const deleteV1PhotoPhotoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ photoId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1PhotoStartUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmptySchema),
  response: Schema.toStandardSchemaV1(UploadRefSchema),
})

export const postV1PhotoSequenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      inputType: Schema.optionalKey(Schema.Literals(['INPUT_TYPE_UNSPECIFIED', 'VIDEO', 'XDM'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(PhotoSequenceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sequenceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sequenceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1PhotoSequenceStartUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmptySchema),
  response: Schema.toStandardSchemaV1(UploadRefSchema),
})

export const getV1PhotoSequencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPhotoSequencesResponseSchema),
})

export const getV1PhotosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPhotosResponseSchema),
})

export const postV1PhotosBatchDeleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchDeletePhotosRequestSchema),
  response: Schema.toStandardSchemaV1(BatchDeletePhotosResponseSchema),
})

export const getV1PhotosBatchGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      photoIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      view: Schema.optionalKey(Schema.Literals(['BASIC', 'INCLUDE_DOWNLOAD_URL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchGetPhotosResponseSchema),
})

export const postV1PhotosBatchUpdateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchUpdatePhotosRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdatePhotosResponseSchema),
})
