import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BatchDeletePhotosRequestSchema = type({
  'photoIds?': type('string[]').describe(
    'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
  ),
}).describe('Request to delete multiple Photos.')

export type BatchDeletePhotosRequest = typeof BatchDeletePhotosRequestSchema.infer

export const StatusSchema = type({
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
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const BatchDeletePhotosResponseSchema = type({
  'status?': type(StatusSchema)
    .array()
    .describe('The status for the operation to delete a single Photo in the batch request.'),
}).describe('Response to batch delete of one or more Photos.')

export type BatchDeletePhotosResponse = typeof BatchDeletePhotosResponseSchema.infer

export const PhotoIdSchema = type({
  'id?': type('string').describe('A unique identifier for a photo.'),
}).describe('Identifier for a Photo.')

export type PhotoId = typeof PhotoIdSchema.infer

export const ConnectionSchema = type({
  'target?': PhotoIdSchema.describe(
    'Required. The destination of the connection from the containing photo to another photo.',
  ),
}).describe('A connection is the link from a source photo to a destination photo.')

export type Connection = typeof ConnectionSchema.infer

export const PlaceSchema = type({
  'languageCode?': type('string').describe(
    'Output only. The language_code that the name is localized with. This should be the language_code specified in the request, but may be a fallback.',
  ),
  'name?': type('string').describe(
    'Output only. The name of the place, localized to the language_code.',
  ),
  'placeId?': type('string').describe(
    'Place identifier, as described in https://developers.google.com/places/place-id.',
  ),
}).describe('Place metadata for an entity.')

export type Place = typeof PlaceSchema.infer

export const LatLngSchema = type({
  'latitude?': type('number').describe(
    'The latitude in degrees. It must be in the range [-90.0, +90.0].',
  ),
  'longitude?': type('number').describe(
    'The longitude in degrees. It must be in the range [-180.0, +180.0].',
  ),
}).describe(
  'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
)

export type LatLng = typeof LatLngSchema.infer

export const LevelSchema = type({
  'name?': type('string').describe(
    'Required. A name assigned to this Level, restricted to 3 characters. Consider how the elevator buttons would be labeled for this level if there was an elevator.',
  ),
  'number?': type('number').describe(
    'Optional. Floor number, used for ordering. 0 indicates the ground level, 1 indicates the first level above ground level, -1 indicates the first level under ground level. Non-integer values are OK.',
  ),
}).describe('Level information containing level number and its corresponding name.')

export type Level = typeof LevelSchema.infer

export const PoseSchema = type({
  'accuracyMeters?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The estimated horizontal accuracy of this pose in meters with 68% confidence (one standard deviation). For example, on Android, this value is available from this method: https://developer.android.com/reference/android/location/Location#getAccuracy(). Other platforms have different methods of obtaining similar accuracy estimations.',
    ),
  'altitude?': type('number').describe(
    'Altitude of the pose in meters above WGS84 ellipsoid. NaN indicates an unmeasured quantity.',
  ),
  'gpsRecordTimestampUnixEpoch?': type('string').describe(
    'Time of the GPS record since UTC epoch.',
  ),
  'heading?': type('number').describe(
    'The following pose parameters pertain to the center of the photo. They match https://developers.google.com/streetview/spherical-metadata. Compass heading, measured at the center of the photo in degrees clockwise from North. Value must be >=0 and <360. NaN indicates an unmeasured quantity.',
  ),
  'latLngPair?': LatLngSchema.describe(
    'Latitude and longitude pair of the pose, as explained here: https://cloud.google.com/datastore/docs/reference/rest/Shared.Types/LatLng When creating a Photo, if the latitude and longitude pair are not provided, the geolocation from the exif header is used. A latitude and longitude pair not provided in the photo or exif header causes the photo process to fail.',
  ),
  'level?': LevelSchema.describe(
    'Level (the floor in a building) used to configure vertical navigation.',
  ),
  'pitch?': type('number').describe(
    'Pitch, measured at the center of the photo in degrees. Value must be >=-90 and <= 90. A value of -90 means looking directly down, and a value of 90 means looking directly up. NaN indicates an unmeasured quantity.',
  ),
  'roll?': type('number').describe(
    'Roll, measured in degrees. Value must be >= 0 and <360. A value of 0 means level with the horizon. NaN indicates an unmeasured quantity.',
  ),
}).describe('Raw pose measurement for an entity.')

export type Pose = typeof PoseSchema.infer

export const UploadRefSchema = type({
  'uploadUrl?': type('string').describe(
    'An upload reference should be unique for each user. It follows the form: "https://streetviewpublish.googleapis.com/media/user/{account_id}/photo/{upload_reference}"',
  ),
}).describe('Upload reference for media files.')

export type UploadRef = typeof UploadRefSchema.infer

export const PhotoSchema = type({
  'captureTime?': type('string').describe(
    'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
  ),
  'connections?': type(ConnectionSchema)
    .array()
    .describe(
      'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
    ),
  'downloadUrl?': type('string').describe(
    'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
  ),
  'mapsPublishStatus?': type(
    "'UNSPECIFIED_MAPS_PUBLISH_STATUS' | 'PUBLISHED' | 'REJECTED_UNKNOWN'",
  ).describe('Output only. Status in Google Maps, whether this photo was published or rejected.'),
  'photoId?': PhotoIdSchema.describe(
    'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
  ),
  'places?': type(PlaceSchema).array().describe('Optional. Places where this photo belongs.'),
  'pose?': PoseSchema.describe('Optional. Pose of the photo.'),
  'shareLink?': type('string').describe('Output only. The share link for the photo.'),
  'thumbnailUrl?': type('string').describe(
    'Output only. The thumbnail URL for showing a preview of the given photo.',
  ),
  'transferStatus?': type(
    "'TRANSFER_STATUS_UNKNOWN' | 'NEVER_TRANSFERRED' | 'PENDING' | 'COMPLETED' | 'REJECTED' | 'EXPIRED' | 'CANCELLED' | 'RECEIVED_VIA_TRANSFER'",
  ).describe('Output only. Status of rights transfer on this photo.'),
  'uploadReference?': UploadRefSchema.describe(
    'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
  ),
  'uploadTime?': type('string').describe('Output only. Time when the image was uploaded.'),
  'viewCount?': type('string').describe('Output only. View count of the photo.'),
}).describe('Photo is used to store 360 photos along with photo metadata.')

export type Photo = typeof PhotoSchema.infer

export const PhotoResponseSchema = type({
  'photo?': PhotoSchema.describe('The Photo resource, if the request was successful.'),
  'status?': StatusSchema.describe(
    'The status for the operation to get or update a single photo in the batch request.',
  ),
}).describe(
  'Response payload for a single Photo in batch operations including BatchGetPhotos and BatchUpdatePhotos.',
)

export type PhotoResponse = typeof PhotoResponseSchema.infer

export const BatchGetPhotosResponseSchema = type({
  'results?': type(PhotoResponseSchema)
    .array()
    .describe(
      'List of results for each individual Photo requested, in the same order as the requests in BatchGetPhotos.',
    ),
}).describe('Response to batch get of Photos.')

export type BatchGetPhotosResponse = typeof BatchGetPhotosResponseSchema.infer

export const UpdatePhotoRequestSchema = type({
  'photo?': PhotoSchema.describe('Required. Photo object containing the new metadata.'),
  'updateMask?': type('string').describe(
    'Required. Mask that identifies fields on the photo metadata to update. If not present, the old Photo metadata is entirely replaced with the new Photo metadata in this request. The update fails if invalid fields are specified. Multiple fields can be specified in a comma-delimited list. The following fields are valid: * `pose.heading` * `pose.lat_lng_pair` * `pose.pitch` * `pose.roll` * `pose.level` * `pose.altitude` * `connections` * `places` > Note: When updateMask contains repeated fields, the entire set of repeated values get replaced with the new contents. For example, if updateMask contains `connections` and `UpdatePhotoRequest.photo.connections` is empty, all connections are removed.',
  ),
}).describe(
  'Request to update the metadata of a Photo. Updating the pixels of a photo is not supported.',
)

export type UpdatePhotoRequest = typeof UpdatePhotoRequestSchema.infer

export const BatchUpdatePhotosRequestSchema = type({
  'updatePhotoRequests?': type(UpdatePhotoRequestSchema)
    .array()
    .describe('Required. List of UpdatePhotoRequests.'),
}).describe(
  'Request to update the metadata of photos. Updating the pixels of photos is not supported.',
)

export type BatchUpdatePhotosRequest = typeof BatchUpdatePhotosRequestSchema.infer

export const BatchUpdatePhotosResponseSchema = type({
  'results?': type(PhotoResponseSchema)
    .array()
    .describe(
      'List of results for each individual Photo updated, in the same order as the request.',
    ),
}).describe('Response to batch update of metadata of one or more Photos.')

export type BatchUpdatePhotosResponse = typeof BatchUpdatePhotosResponseSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GpsDataGapFailureDetailsSchema = type({
  'gapDuration?': type('string').describe('The duration of the gap in GPS data that was found.'),
  'gapStartTime?': type('string').describe(
    'Relative time (from the start of the video stream) when the gap started.',
  ),
}).describe(
  'Details related to ProcessingFailureReason#GPS_DATA_GAP. If there are multiple GPS data gaps, only the one with the largest duration is reported here.',
)

export type GpsDataGapFailureDetails = typeof GpsDataGapFailureDetailsSchema.infer

export const Measurement3dSchema = type({
  'captureTime?': type('string').describe('The timestamp of the IMU measurement.'),
  'x?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The sensor measurement in the x axis.'),
  'y?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The sensor measurement in the y axis.'),
  'z?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The sensor measurement in the z axis.'),
}).describe('A Generic 3d measurement sample.')

export type Measurement3d = typeof Measurement3dSchema.infer

export const ImuSchema = type({
  'accelMpsps?': type(Measurement3dSchema)
    .array()
    .describe(
      'The accelerometer measurements in meters/sec^2 with increasing timestamps from devices.',
    ),
  'gyroRps?': type(Measurement3dSchema)
    .array()
    .describe('The gyroscope measurements in radians/sec with increasing timestamps from devices.'),
  'magUt?': type(Measurement3dSchema)
    .array()
    .describe(
      'The magnetometer measurements of the magnetic field in microtesla (uT) with increasing timestamps from devices.',
    ),
}).describe('IMU data from the device sensors.')

export type Imu = typeof ImuSchema.infer

export const ImuDataGapFailureDetailsSchema = type({
  'gapDuration?': type('string').describe('The duration of the gap in IMU data that was found.'),
  'gapStartTime?': type('string').describe(
    'Relative time (from the start of the video stream) when the gap started.',
  ),
}).describe(
  'Details related to ProcessingFailureReason#IMU_DATA_GAP. If there are multiple IMU data gaps, only the one with the largest duration is reported here.',
)

export type ImuDataGapFailureDetails = typeof ImuDataGapFailureDetailsSchema.infer

export const InsufficientGpsFailureDetailsSchema = type({
  'gpsPointsFound?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of GPS points that were found in the video.',
  ),
}).describe('Details related to ProcessingFailureReason#INSUFFICIENT_GPS.')

export type InsufficientGpsFailureDetails = typeof InsufficientGpsFailureDetailsSchema.infer

export const LatLngBoundsSchema = type({
  'northeast?': LatLngSchema.describe('The northeast corner of these bounds.'),
  'southwest?': LatLngSchema.describe('The southwest corner of these bounds.'),
}).describe('A rectangle in geographical coordinates.')

export type LatLngBounds = typeof LatLngBoundsSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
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
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListPhotoSequencesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'photoSequences?': type(OperationSchema)
    .array()
    .describe(
      'List of photo sequences via Operation interface. The maximum number of items returned is based on the pageSize field in the request. Each item in the list can have three possible states, * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` contains a PhotoSequence message, In each sequence, only Id is populated.',
    ),
}).describe('Response to list all photo sequences that belong to a user.')

export type ListPhotoSequencesResponse = typeof ListPhotoSequencesResponseSchema.infer

export const ListPhotosResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'photos?': type(PhotoSchema)
    .array()
    .describe(
      'List of photos. The pageSize field in the request determines the number of items returned.',
    ),
}).describe('Response to list all photos that belong to a user.')

export type ListPhotosResponse = typeof ListPhotosResponseSchema.infer

export const NoOverlapGpsFailureDetailsSchema = type({
  'gpsEndTime?': type('string').describe('Time of last recorded GPS point.'),
  'gpsStartTime?': type('string').describe('Time of first recorded GPS point.'),
  'videoEndTime?': type('string').describe('End time of video.'),
  'videoStartTime?': type('string').describe('Start time of video.'),
}).describe('Details related to PhotoSequenceProcessingFailureReason#NO_OVERLAP_GPS.')

export type NoOverlapGpsFailureDetails = typeof NoOverlapGpsFailureDetailsSchema.infer

export const NotOutdoorsFailureDetailsSchema = type({
  'startTime?': type('string').describe(
    'Relative time (from the start of the video stream) when an indoor frame was found.',
  ),
}).describe(
  'Details related to ProcessingFailureReason#NOT_OUTDOORS. If there are multiple indoor frames found, the first frame is recorded here.',
)

export type NotOutdoorsFailureDetails = typeof NotOutdoorsFailureDetailsSchema.infer

export const ProcessingFailureDetailsSchema = type({
  'gpsDataGapDetails?': GpsDataGapFailureDetailsSchema.describe('See GpsDataGapFailureDetails.'),
  'imuDataGapDetails?': ImuDataGapFailureDetailsSchema.describe('See ImuDataGapFailureDetails.'),
  'insufficientGpsDetails?': InsufficientGpsFailureDetailsSchema.describe(
    'See InsufficientGpsFailureDetails.',
  ),
  'noOverlapGpsDetails?': NoOverlapGpsFailureDetailsSchema.describe(
    'See NoOverlapGpsFailureDetails.',
  ),
  'notOutdoorsDetails?': NotOutdoorsFailureDetailsSchema.describe('See NotOutdoorsFailureDetails.'),
}).describe(
  'Additional details to accompany the ProcessingFailureReason enum. This message is always expected to be used in conjunction with ProcessingFailureReason, and the oneof value set in this message should match the FailureReason.',
)

export type ProcessingFailureDetails = typeof ProcessingFailureDetailsSchema.infer

export const PhotoSequenceSchema = type({
  'captureTimeOverride?': type('string').describe(
    'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
  ),
  'distanceMeters?': type('number').describe(
    'Output only. The computed distance of the photo sequence in meters.',
  ),
  'failureDetails?': ProcessingFailureDetailsSchema.describe(
    'Output only. If this sequence has `failure_reason` set, this may contain additional details about the failure.',
  ),
  'failureReason?': type
    .enumerated(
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
    )
    .describe(
      'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
    ),
  'filename?': type('string').describe(
    'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
  ),
  'gpsSource?': type("'PHOTO_SEQUENCE' | 'CAMERA_MOTION_METADATA_TRACK'").describe(
    'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
  ),
  'id?': type('string').describe(
    'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
  ),
  'imu?': ImuSchema.describe(
    'Input only. Three axis IMU data for the collection. If this data is too large to put in the request, then it should be put in the CAMM track for the video. This data always takes precedence over the equivalent CAMM data, if it exists.',
  ),
  'photos?': type(PhotoSchema).array().describe('Output only. Photos with increasing timestamps.'),
  'processingState?': type(
    "'PROCESSING_STATE_UNSPECIFIED' | 'PENDING' | 'PROCESSING' | 'PROCESSED' | 'FAILED'",
  ).describe('Output only. The processing state of this sequence.'),
  'rawGpsTimeline?': type(PoseSchema)
    .array()
    .describe(
      "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
    ),
  'sequenceBounds?': LatLngBoundsSchema.describe(
    'Output only. A rectangular box that encapsulates every image in this photo sequence.',
  ),
  'uploadReference?': UploadRefSchema.describe(
    'Input only. Required when creating photo sequence. The resource name where the bytes of the photo sequence (in the form of video) are uploaded.',
  ),
  'uploadTime?': type('string').describe(
    'Output only. The time this photo sequence was created in uSV Store service.',
  ),
  'viewCount?': type('string').describe(
    'Output only. The total number of views that all the published images in this PhotoSequence have received.',
  ),
}).describe('A sequence of 360 photos along with metadata.')

export type PhotoSequence = typeof PhotoSequenceSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PhotoSchema['~standard'] },
  response: { '~standard': PhotoSchema['~standard'] },
})

export const putV1PhotoIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': PhotoSchema['~standard'] },
  response: { '~standard': PhotoSchema['~standard'] },
})

export const getV1PhotoPhotoIdHandler = defineHandler({
  param: { '~standard': type({ photoId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
    })['~standard'],
  },
  response: { '~standard': PhotoSchema['~standard'] },
})

export const deleteV1PhotoPhotoIdHandler = defineHandler({
  param: { '~standard': type({ photoId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1PhotoStartUploadHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': UploadRefSchema['~standard'] },
})

export const postV1PhotoSequenceHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'inputType?': "'INPUT_TYPE_UNSPECIFIED' | 'VIDEO' | 'XDM'",
    })['~standard'],
  },
  json: { '~standard': PhotoSequenceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: { '~standard': type({ sequenceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: { '~standard': type({ sequenceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1PhotoSequenceStartUploadHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EmptySchema['~standard'] },
  response: { '~standard': UploadRefSchema['~standard'] },
})

export const getV1PhotoSequencesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPhotoSequencesResponseSchema['~standard'] },
})

export const getV1PhotosHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
    })['~standard'],
  },
  response: { '~standard': ListPhotosResponseSchema['~standard'] },
})

export const postV1PhotosBatchDeleteHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchDeletePhotosRequestSchema['~standard'] },
  response: { '~standard': BatchDeletePhotosResponseSchema['~standard'] },
})

export const getV1PhotosBatchGetHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'photoIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
    })['~standard'],
  },
  response: { '~standard': BatchGetPhotosResponseSchema['~standard'] },
})

export const postV1PhotosBatchUpdateHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchUpdatePhotosRequestSchema['~standard'] },
  response: { '~standard': BatchUpdatePhotosResponseSchema['~standard'] },
})
