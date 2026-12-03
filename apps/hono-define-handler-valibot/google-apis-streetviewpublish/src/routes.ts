import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BatchDeletePhotosRequestSchema = v.pipe(
  v.partial(
    v.object({
      photoIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
        ),
      ),
    }),
  ),
  v.description('Request to delete multiple Photos.'),
)

export type BatchDeletePhotosRequest = v.InferOutput<typeof BatchDeletePhotosRequestSchema>

export const StatusSchema = v.pipe(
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
)

export type Status = v.InferOutput<typeof StatusSchema>

export const BatchDeletePhotosResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.array(StatusSchema),
        v.description(
          'The status for the operation to delete a single Photo in the batch request.',
        ),
      ),
    }),
  ),
  v.description('Response to batch delete of one or more Photos.'),
)

export type BatchDeletePhotosResponse = v.InferOutput<typeof BatchDeletePhotosResponseSchema>

export const PhotoIdSchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.string(), v.description('A unique identifier for a photo.')) }),
  ),
  v.description('Identifier for a Photo.'),
)

export type PhotoId = v.InferOutput<typeof PhotoIdSchema>

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      target: v.pipe(
        PhotoIdSchema,
        v.description(
          'Required. The destination of the connection from the containing photo to another photo.',
        ),
      ),
    }),
  ),
  v.description('A connection is the link from a source photo to a destination photo.'),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const PlaceSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Output only. The language_code that the name is localized with. This should be the language_code specified in the request, but may be a fallback.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the place, localized to the language_code.'),
        v.metadata({ readOnly: true }),
      ),
      placeId: v.pipe(
        v.string(),
        v.description(
          'Place identifier, as described in https://developers.google.com/places/place-id.',
        ),
      ),
    }),
  ),
  v.description('Place metadata for an entity.'),
)

export type Place = v.InferOutput<typeof PlaceSchema>

export const LatLngSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(
        v.number(),
        v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
      ),
    }),
  ),
  v.description(
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  ),
)

export type LatLng = v.InferOutput<typeof LatLngSchema>

export const LevelSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. A name assigned to this Level, restricted to 3 characters. Consider how the elevator buttons would be labeled for this level if there was an elevator.',
        ),
      ),
      number: v.pipe(
        v.number(),
        v.description(
          'Optional. Floor number, used for ordering. 0 indicates the ground level, 1 indicates the first level above ground level, -1 indicates the first level under ground level. Non-integer values are OK.',
        ),
      ),
    }),
  ),
  v.description('Level information containing level number and its corresponding name.'),
)

export type Level = v.InferOutput<typeof LevelSchema>

export const PoseSchema = v.pipe(
  v.partial(
    v.object({
      accuracyMeters: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The estimated horizontal accuracy of this pose in meters with 68% confidence (one standard deviation). For example, on Android, this value is available from this method: https://developer.android.com/reference/android/location/Location#getAccuracy(). Other platforms have different methods of obtaining similar accuracy estimations.',
        ),
      ),
      altitude: v.pipe(
        v.number(),
        v.description(
          'Altitude of the pose in meters above WGS84 ellipsoid. NaN indicates an unmeasured quantity.',
        ),
      ),
      gpsRecordTimestampUnixEpoch: v.pipe(
        v.string(),
        v.description('Time of the GPS record since UTC epoch.'),
      ),
      heading: v.pipe(
        v.number(),
        v.description(
          'The following pose parameters pertain to the center of the photo. They match https://developers.google.com/streetview/spherical-metadata. Compass heading, measured at the center of the photo in degrees clockwise from North. Value must be >=0 and <360. NaN indicates an unmeasured quantity.',
        ),
      ),
      latLngPair: v.pipe(
        LatLngSchema,
        v.description(
          'Latitude and longitude pair of the pose, as explained here: https://cloud.google.com/datastore/docs/reference/rest/Shared.Types/LatLng When creating a Photo, if the latitude and longitude pair are not provided, the geolocation from the exif header is used. A latitude and longitude pair not provided in the photo or exif header causes the photo process to fail.',
        ),
      ),
      level: v.pipe(
        LevelSchema,
        v.description('Level (the floor in a building) used to configure vertical navigation.'),
      ),
      pitch: v.pipe(
        v.number(),
        v.description(
          'Pitch, measured at the center of the photo in degrees. Value must be >=-90 and <= 90. A value of -90 means looking directly down, and a value of 90 means looking directly up. NaN indicates an unmeasured quantity.',
        ),
      ),
      roll: v.pipe(
        v.number(),
        v.description(
          'Roll, measured in degrees. Value must be >= 0 and <360. A value of 0 means level with the horizon. NaN indicates an unmeasured quantity.',
        ),
      ),
    }),
  ),
  v.description('Raw pose measurement for an entity.'),
)

export type Pose = v.InferOutput<typeof PoseSchema>

export const UploadRefSchema = v.pipe(
  v.partial(
    v.object({
      uploadUrl: v.pipe(
        v.string(),
        v.description(
          'An upload reference should be unique for each user. It follows the form: "https://streetviewpublish.googleapis.com/media/user/{account_id}/photo/{upload_reference}"',
        ),
      ),
    }),
  ),
  v.description('Upload reference for media files.'),
)

export type UploadRef = v.InferOutput<typeof UploadRefSchema>

export const PhotoSchema = v.pipe(
  v.partial(
    v.object({
      captureTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
        ),
      ),
      connections: v.pipe(
        v.array(ConnectionSchema),
        v.description(
          'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
        ),
      ),
      downloadUrl: v.pipe(
        v.string(),
        v.description(
          'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
        ),
        v.metadata({ readOnly: true }),
      ),
      mapsPublishStatus: v.pipe(
        v.picklist(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN']),
        v.description(
          'Output only. Status in Google Maps, whether this photo was published or rejected.',
        ),
        v.metadata({ readOnly: true }),
      ),
      photoId: v.pipe(
        PhotoIdSchema,
        v.description(
          'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
        ),
        v.metadata({ readOnly: true }),
      ),
      places: v.pipe(
        v.array(PlaceSchema),
        v.description('Optional. Places where this photo belongs.'),
      ),
      pose: v.pipe(PoseSchema, v.description('Optional. Pose of the photo.')),
      shareLink: v.pipe(
        v.string(),
        v.description('Output only. The share link for the photo.'),
        v.metadata({ readOnly: true }),
      ),
      thumbnailUrl: v.pipe(
        v.string(),
        v.description('Output only. The thumbnail URL for showing a preview of the given photo.'),
        v.metadata({ readOnly: true }),
      ),
      transferStatus: v.pipe(
        v.picklist([
          'TRANSFER_STATUS_UNKNOWN',
          'NEVER_TRANSFERRED',
          'PENDING',
          'COMPLETED',
          'REJECTED',
          'EXPIRED',
          'CANCELLED',
          'RECEIVED_VIA_TRANSFER',
        ]),
        v.description('Output only. Status of rights transfer on this photo.'),
        v.metadata({ readOnly: true }),
      ),
      uploadReference: v.pipe(
        UploadRefSchema,
        v.description(
          'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
        ),
      ),
      uploadTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the image was uploaded.'),
        v.metadata({ readOnly: true }),
      ),
      viewCount: v.pipe(
        v.string(),
        v.description('Output only. View count of the photo.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Photo is used to store 360 photos along with photo metadata.'),
)

export type Photo = v.InferOutput<typeof PhotoSchema>

export const PhotoResponseSchema = v.pipe(
  v.partial(
    v.object({
      photo: v.pipe(
        PhotoSchema,
        v.description('The Photo resource, if the request was successful.'),
      ),
      status: v.pipe(
        StatusSchema,
        v.description(
          'The status for the operation to get or update a single photo in the batch request.',
        ),
      ),
    }),
  ),
  v.description(
    'Response payload for a single Photo in batch operations including BatchGetPhotos and BatchUpdatePhotos.',
  ),
)

export type PhotoResponse = v.InferOutput<typeof PhotoResponseSchema>

export const BatchGetPhotosResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(PhotoResponseSchema),
        v.description(
          'List of results for each individual Photo requested, in the same order as the requests in BatchGetPhotos.',
        ),
      ),
    }),
  ),
  v.description('Response to batch get of Photos.'),
)

export type BatchGetPhotosResponse = v.InferOutput<typeof BatchGetPhotosResponseSchema>

export const UpdatePhotoRequestSchema = v.pipe(
  v.partial(
    v.object({
      photo: v.pipe(
        PhotoSchema,
        v.description('Required. Photo object containing the new metadata.'),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. Mask that identifies fields on the photo metadata to update. If not present, the old Photo metadata is entirely replaced with the new Photo metadata in this request. The update fails if invalid fields are specified. Multiple fields can be specified in a comma-delimited list. The following fields are valid: * `pose.heading` * `pose.lat_lng_pair` * `pose.pitch` * `pose.roll` * `pose.level` * `pose.altitude` * `connections` * `places` > Note: When updateMask contains repeated fields, the entire set of repeated values get replaced with the new contents. For example, if updateMask contains `connections` and `UpdatePhotoRequest.photo.connections` is empty, all connections are removed.',
        ),
      ),
    }),
  ),
  v.description(
    'Request to update the metadata of a Photo. Updating the pixels of a photo is not supported.',
  ),
)

export type UpdatePhotoRequest = v.InferOutput<typeof UpdatePhotoRequestSchema>

export const BatchUpdatePhotosRequestSchema = v.pipe(
  v.partial(
    v.object({
      updatePhotoRequests: v.pipe(
        v.array(UpdatePhotoRequestSchema),
        v.description('Required. List of UpdatePhotoRequests.'),
      ),
    }),
  ),
  v.description(
    'Request to update the metadata of photos. Updating the pixels of photos is not supported.',
  ),
)

export type BatchUpdatePhotosRequest = v.InferOutput<typeof BatchUpdatePhotosRequestSchema>

export const BatchUpdatePhotosResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.array(PhotoResponseSchema),
        v.description(
          'List of results for each individual Photo updated, in the same order as the request.',
        ),
      ),
    }),
  ),
  v.description('Response to batch update of metadata of one or more Photos.'),
)

export type BatchUpdatePhotosResponse = v.InferOutput<typeof BatchUpdatePhotosResponseSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GpsDataGapFailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      gapDuration: v.pipe(
        v.string(),
        v.description('The duration of the gap in GPS data that was found.'),
      ),
      gapStartTime: v.pipe(
        v.string(),
        v.description('Relative time (from the start of the video stream) when the gap started.'),
      ),
    }),
  ),
  v.description(
    'Details related to ProcessingFailureReason#GPS_DATA_GAP. If there are multiple GPS data gaps, only the one with the largest duration is reported here.',
  ),
)

export type GpsDataGapFailureDetails = v.InferOutput<typeof GpsDataGapFailureDetailsSchema>

export const Measurement3dSchema = v.pipe(
  v.partial(
    v.object({
      captureTime: v.pipe(v.string(), v.description('The timestamp of the IMU measurement.')),
      x: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The sensor measurement in the x axis.'),
      ),
      y: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The sensor measurement in the y axis.'),
      ),
      z: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The sensor measurement in the z axis.'),
      ),
    }),
  ),
  v.description('A Generic 3d measurement sample.'),
)

export type Measurement3d = v.InferOutput<typeof Measurement3dSchema>

export const ImuSchema = v.pipe(
  v.partial(
    v.object({
      accelMpsps: v.pipe(
        v.array(Measurement3dSchema),
        v.description(
          'The accelerometer measurements in meters/sec^2 with increasing timestamps from devices.',
        ),
      ),
      gyroRps: v.pipe(
        v.array(Measurement3dSchema),
        v.description(
          'The gyroscope measurements in radians/sec with increasing timestamps from devices.',
        ),
      ),
      magUt: v.pipe(
        v.array(Measurement3dSchema),
        v.description(
          'The magnetometer measurements of the magnetic field in microtesla (uT) with increasing timestamps from devices.',
        ),
      ),
    }),
  ),
  v.description('IMU data from the device sensors.'),
)

export type Imu = v.InferOutput<typeof ImuSchema>

export const ImuDataGapFailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      gapDuration: v.pipe(
        v.string(),
        v.description('The duration of the gap in IMU data that was found.'),
      ),
      gapStartTime: v.pipe(
        v.string(),
        v.description('Relative time (from the start of the video stream) when the gap started.'),
      ),
    }),
  ),
  v.description(
    'Details related to ProcessingFailureReason#IMU_DATA_GAP. If there are multiple IMU data gaps, only the one with the largest duration is reported here.',
  ),
)

export type ImuDataGapFailureDetails = v.InferOutput<typeof ImuDataGapFailureDetailsSchema>

export const InsufficientGpsFailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      gpsPointsFound: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of GPS points that were found in the video.'),
      ),
    }),
  ),
  v.description('Details related to ProcessingFailureReason#INSUFFICIENT_GPS.'),
)

export type InsufficientGpsFailureDetails = v.InferOutput<
  typeof InsufficientGpsFailureDetailsSchema
>

export const LatLngBoundsSchema = v.pipe(
  v.partial(
    v.object({
      northeast: v.pipe(LatLngSchema, v.description('The northeast corner of these bounds.')),
      southwest: v.pipe(LatLngSchema, v.description('The southwest corner of these bounds.')),
    }),
  ),
  v.description('A rectangle in geographical coordinates.'),
)

export type LatLngBounds = v.InferOutput<typeof LatLngBoundsSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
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
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListPhotoSequencesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      photoSequences: v.pipe(
        v.array(OperationSchema),
        v.description(
          'List of photo sequences via Operation interface. The maximum number of items returned is based on the pageSize field in the request. Each item in the list can have three possible states, * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` contains a PhotoSequence message, In each sequence, only Id is populated.',
        ),
      ),
    }),
  ),
  v.description('Response to list all photo sequences that belong to a user.'),
)

export type ListPhotoSequencesResponse = v.InferOutput<typeof ListPhotoSequencesResponseSchema>

export const ListPhotosResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      photos: v.pipe(
        v.array(PhotoSchema),
        v.description(
          'List of photos. The pageSize field in the request determines the number of items returned.',
        ),
      ),
    }),
  ),
  v.description('Response to list all photos that belong to a user.'),
)

export type ListPhotosResponse = v.InferOutput<typeof ListPhotosResponseSchema>

export const NoOverlapGpsFailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      gpsEndTime: v.pipe(v.string(), v.description('Time of last recorded GPS point.')),
      gpsStartTime: v.pipe(v.string(), v.description('Time of first recorded GPS point.')),
      videoEndTime: v.pipe(v.string(), v.description('End time of video.')),
      videoStartTime: v.pipe(v.string(), v.description('Start time of video.')),
    }),
  ),
  v.description('Details related to PhotoSequenceProcessingFailureReason#NO_OVERLAP_GPS.'),
)

export type NoOverlapGpsFailureDetails = v.InferOutput<typeof NoOverlapGpsFailureDetailsSchema>

export const NotOutdoorsFailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      startTime: v.pipe(
        v.string(),
        v.description(
          'Relative time (from the start of the video stream) when an indoor frame was found.',
        ),
      ),
    }),
  ),
  v.description(
    'Details related to ProcessingFailureReason#NOT_OUTDOORS. If there are multiple indoor frames found, the first frame is recorded here.',
  ),
)

export type NotOutdoorsFailureDetails = v.InferOutput<typeof NotOutdoorsFailureDetailsSchema>

export const ProcessingFailureDetailsSchema = v.pipe(
  v.partial(
    v.object({
      gpsDataGapDetails: v.pipe(
        GpsDataGapFailureDetailsSchema,
        v.description('See GpsDataGapFailureDetails.'),
      ),
      imuDataGapDetails: v.pipe(
        ImuDataGapFailureDetailsSchema,
        v.description('See ImuDataGapFailureDetails.'),
      ),
      insufficientGpsDetails: v.pipe(
        InsufficientGpsFailureDetailsSchema,
        v.description('See InsufficientGpsFailureDetails.'),
      ),
      noOverlapGpsDetails: v.pipe(
        NoOverlapGpsFailureDetailsSchema,
        v.description('See NoOverlapGpsFailureDetails.'),
      ),
      notOutdoorsDetails: v.pipe(
        NotOutdoorsFailureDetailsSchema,
        v.description('See NotOutdoorsFailureDetails.'),
      ),
    }),
  ),
  v.description(
    'Additional details to accompany the ProcessingFailureReason enum. This message is always expected to be used in conjunction with ProcessingFailureReason, and the oneof value set in this message should match the FailureReason.',
  ),
)

export type ProcessingFailureDetails = v.InferOutput<typeof ProcessingFailureDetailsSchema>

export const PhotoSequenceSchema = v.pipe(
  v.partial(
    v.object({
      captureTimeOverride: v.pipe(
        v.string(),
        v.description(
          'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
        ),
      ),
      distanceMeters: v.pipe(
        v.number(),
        v.description('Output only. The computed distance of the photo sequence in meters.'),
        v.metadata({ readOnly: true }),
      ),
      failureDetails: v.pipe(
        ProcessingFailureDetailsSchema,
        v.description(
          'Output only. If this sequence has `failure_reason` set, this may contain additional details about the failure.',
        ),
        v.metadata({ readOnly: true }),
      ),
      failureReason: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
        ),
        v.metadata({ readOnly: true }),
      ),
      filename: v.pipe(
        v.string(),
        v.description(
          'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
        ),
        v.metadata({ readOnly: true }),
      ),
      gpsSource: v.pipe(
        v.picklist(['PHOTO_SEQUENCE', 'CAMERA_MOTION_METADATA_TRACK']),
        v.description(
          'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
        ),
        v.metadata({ readOnly: true }),
      ),
      imu: v.pipe(
        ImuSchema,
        v.description(
          'Input only. Three axis IMU data for the collection. If this data is too large to put in the request, then it should be put in the CAMM track for the video. This data always takes precedence over the equivalent CAMM data, if it exists.',
        ),
      ),
      photos: v.pipe(
        v.array(PhotoSchema),
        v.description('Output only. Photos with increasing timestamps.'),
        v.metadata({ readOnly: true }),
      ),
      processingState: v.pipe(
        v.picklist([
          'PROCESSING_STATE_UNSPECIFIED',
          'PENDING',
          'PROCESSING',
          'PROCESSED',
          'FAILED',
        ]),
        v.description('Output only. The processing state of this sequence.'),
        v.metadata({ readOnly: true }),
      ),
      rawGpsTimeline: v.pipe(
        v.array(PoseSchema),
        v.description(
          "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
        ),
      ),
      sequenceBounds: v.pipe(
        LatLngBoundsSchema,
        v.description(
          'Output only. A rectangular box that encapsulates every image in this photo sequence.',
        ),
        v.metadata({ readOnly: true }),
      ),
      uploadReference: v.pipe(
        UploadRefSchema,
        v.description(
          'Input only. Required when creating photo sequence. The resource name where the bytes of the photo sequence (in the form of video) are uploaded.',
        ),
      ),
      uploadTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time this photo sequence was created in uSV Store service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      viewCount: v.pipe(
        v.string(),
        v.description(
          'Output only. The total number of views that all the published images in this PhotoSequence have received.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A sequence of 360 photos along with metadata.'),
)

export type PhotoSequence = v.InferOutput<typeof PhotoSequenceSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PhotoSchema,
  response: PhotoSchema,
})

export const putV1PhotoIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: PhotoSchema,
  response: PhotoSchema,
})

export const getV1PhotoPhotoIdHandler = defineHandler({
  param: v.object({ photoId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
      view: v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL']),
    }),
  ),
  response: PhotoSchema,
})

export const deleteV1PhotoPhotoIdHandler = defineHandler({
  param: v.object({ photoId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1PhotoStartUploadHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EmptySchema,
  response: UploadRefSchema,
})

export const postV1PhotoSequenceHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      inputType: v.picklist(['INPUT_TYPE_UNSPECIFIED', 'VIDEO', 'XDM']),
    }),
  ),
  json: PhotoSequenceSchema,
  response: OperationSchema,
})

export const getV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: v.object({ sequenceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      view: v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL']),
    }),
  ),
  response: OperationSchema,
})

export const deleteV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: v.object({ sequenceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV1PhotoSequenceStartUploadHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EmptySchema,
  response: UploadRefSchema,
})

export const getV1PhotoSequencesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListPhotoSequencesResponseSchema,
})

export const getV1PhotosHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL']),
    }),
  ),
  response: ListPhotosResponseSchema,
})

export const postV1PhotosBatchDeleteHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchDeletePhotosRequestSchema,
  response: BatchDeletePhotosResponseSchema,
})

export const getV1PhotosBatchGetHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
      photoIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      view: v.picklist(['BASIC', 'INCLUDE_DOWNLOAD_URL']),
    }),
  ),
  response: BatchGetPhotosResponseSchema,
})

export const postV1PhotosBatchUpdateHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchUpdatePhotosRequestSchema,
  response: BatchUpdatePhotosResponseSchema,
})
