import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BatchDeletePhotosRequestSchema = z
  .object({
    photoIds: z
      .array(z.string())
      .meta({
        description:
          'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to delete multiple Photos.' })

export type BatchDeletePhotosRequest = z.infer<typeof BatchDeletePhotosRequestSchema>

export const StatusSchema = z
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

export type Status = z.infer<typeof StatusSchema>

export const BatchDeletePhotosResponseSchema = z
  .object({
    status: z
      .array(StatusSchema)
      .meta({
        description: 'The status for the operation to delete a single Photo in the batch request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to batch delete of one or more Photos.' })

export type BatchDeletePhotosResponse = z.infer<typeof BatchDeletePhotosResponseSchema>

export const PhotoIdSchema = z
  .object({
    id: z.string().meta({ description: 'A unique identifier for a photo.' }).exactOptional(),
  })
  .meta({ description: 'Identifier for a Photo.' })

export type PhotoId = z.infer<typeof PhotoIdSchema>

export const ConnectionSchema = z
  .object({
    target: PhotoIdSchema.meta({
      description:
        'Required. The destination of the connection from the containing photo to another photo.',
    }).exactOptional(),
  })
  .meta({ description: 'A connection is the link from a source photo to a destination photo.' })

export type Connection = z.infer<typeof ConnectionSchema>

export const PlaceSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'Output only. The language_code that the name is localized with. This should be the language_code specified in the request, but may be a fallback.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The name of the place, localized to the language_code.',
        readOnly: true,
      })
      .exactOptional(),
    placeId: z
      .string()
      .meta({
        description:
          'Place identifier, as described in https://developers.google.com/places/place-id.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Place metadata for an entity.' })

export type Place = z.infer<typeof PlaceSchema>

export const LatLngSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  })

export type LatLng = z.infer<typeof LatLngSchema>

export const LevelSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. A name assigned to this Level, restricted to 3 characters. Consider how the elevator buttons would be labeled for this level if there was an elevator.',
      })
      .exactOptional(),
    number: z
      .number()
      .meta({
        description:
          'Optional. Floor number, used for ordering. 0 indicates the ground level, 1 indicates the first level above ground level, -1 indicates the first level under ground level. Non-integer values are OK.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Level information containing level number and its corresponding name.' })

export type Level = z.infer<typeof LevelSchema>

export const PoseSchema = z
  .object({
    accuracyMeters: z
      .float32()
      .meta({
        description:
          'The estimated horizontal accuracy of this pose in meters with 68% confidence (one standard deviation). For example, on Android, this value is available from this method: https://developer.android.com/reference/android/location/Location#getAccuracy(). Other platforms have different methods of obtaining similar accuracy estimations.',
      })
      .exactOptional(),
    altitude: z
      .number()
      .meta({
        description:
          'Altitude of the pose in meters above WGS84 ellipsoid. NaN indicates an unmeasured quantity.',
      })
      .exactOptional(),
    gpsRecordTimestampUnixEpoch: z
      .string()
      .meta({ description: 'Time of the GPS record since UTC epoch.' })
      .exactOptional(),
    heading: z
      .number()
      .meta({
        description:
          'The following pose parameters pertain to the center of the photo. They match https://developers.google.com/streetview/spherical-metadata. Compass heading, measured at the center of the photo in degrees clockwise from North. Value must be >=0 and <360. NaN indicates an unmeasured quantity.',
      })
      .exactOptional(),
    latLngPair: LatLngSchema.meta({
      description:
        'Latitude and longitude pair of the pose, as explained here: https://cloud.google.com/datastore/docs/reference/rest/Shared.Types/LatLng When creating a Photo, if the latitude and longitude pair are not provided, the geolocation from the exif header is used. A latitude and longitude pair not provided in the photo or exif header causes the photo process to fail.',
    }).exactOptional(),
    level: LevelSchema.meta({
      description: 'Level (the floor in a building) used to configure vertical navigation.',
    }).exactOptional(),
    pitch: z
      .number()
      .meta({
        description:
          'Pitch, measured at the center of the photo in degrees. Value must be >=-90 and <= 90. A value of -90 means looking directly down, and a value of 90 means looking directly up. NaN indicates an unmeasured quantity.',
      })
      .exactOptional(),
    roll: z
      .number()
      .meta({
        description:
          'Roll, measured in degrees. Value must be >= 0 and <360. A value of 0 means level with the horizon. NaN indicates an unmeasured quantity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Raw pose measurement for an entity.' })

export type Pose = z.infer<typeof PoseSchema>

export const UploadRefSchema = z
  .object({
    uploadUrl: z
      .string()
      .meta({
        description:
          'An upload reference should be unique for each user. It follows the form: "https://streetviewpublish.googleapis.com/media/user/{account_id}/photo/{upload_reference}"',
      })
      .exactOptional(),
  })
  .meta({ description: 'Upload reference for media files.' })

export type UploadRef = z.infer<typeof UploadRefSchema>

export const PhotoSchema = z
  .object({
    captureTime: z
      .string()
      .meta({
        description:
          'Optional. Absolute time when the photo was captured. When the photo has no exif timestamp, this is used to set a timestamp in the photo metadata.',
      })
      .exactOptional(),
    connections: z
      .array(ConnectionSchema)
      .meta({
        description:
          'Optional. Connections to other photos. A connection represents the link from this photo to another photo.',
      })
      .exactOptional(),
    downloadUrl: z
      .string()
      .meta({
        description:
          'Output only. The download URL for the photo bytes. This field is set only when GetPhotoRequest.view is set to PhotoView.INCLUDE_DOWNLOAD_URL.',
        readOnly: true,
      })
      .exactOptional(),
    mapsPublishStatus: z
      .enum(['UNSPECIFIED_MAPS_PUBLISH_STATUS', 'PUBLISHED', 'REJECTED_UNKNOWN'])
      .meta({
        description:
          'Output only. Status in Google Maps, whether this photo was published or rejected.',
        readOnly: true,
      })
      .exactOptional(),
    photoId: PhotoIdSchema.meta({
      description:
        'Required. Output only. Required when updating a photo. Output only when creating a photo. Identifier for the photo, which is unique among all photos in Google.',
      readOnly: true,
    }).exactOptional(),
    places: z
      .array(PlaceSchema)
      .meta({ description: 'Optional. Places where this photo belongs.' })
      .exactOptional(),
    pose: PoseSchema.meta({ description: 'Optional. Pose of the photo.' }).exactOptional(),
    shareLink: z
      .string()
      .meta({ description: 'Output only. The share link for the photo.', readOnly: true })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({
        description: 'Output only. The thumbnail URL for showing a preview of the given photo.',
        readOnly: true,
      })
      .exactOptional(),
    transferStatus: z
      .enum([
        'TRANSFER_STATUS_UNKNOWN',
        'NEVER_TRANSFERRED',
        'PENDING',
        'COMPLETED',
        'REJECTED',
        'EXPIRED',
        'CANCELLED',
        'RECEIVED_VIA_TRANSFER',
      ])
      .meta({
        description: 'Output only. Status of rights transfer on this photo.',
        readOnly: true,
      })
      .exactOptional(),
    uploadReference: UploadRefSchema.meta({
      description:
        'Input only. Required when creating a photo. Input only. The resource URL where the photo bytes are uploaded to.',
    }).exactOptional(),
    uploadTime: z
      .string()
      .meta({ description: 'Output only. Time when the image was uploaded.', readOnly: true })
      .exactOptional(),
    viewCount: z
      .string()
      .meta({ description: 'Output only. View count of the photo.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Photo is used to store 360 photos along with photo metadata.' })

export type Photo = z.infer<typeof PhotoSchema>

export const PhotoResponseSchema = z
  .object({
    photo: PhotoSchema.meta({
      description: 'The Photo resource, if the request was successful.',
    }).exactOptional(),
    status: StatusSchema.meta({
      description:
        'The status for the operation to get or update a single photo in the batch request.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response payload for a single Photo in batch operations including BatchGetPhotos and BatchUpdatePhotos.',
  })

export type PhotoResponse = z.infer<typeof PhotoResponseSchema>

export const BatchGetPhotosResponseSchema = z
  .object({
    results: z
      .array(PhotoResponseSchema)
      .meta({
        description:
          'List of results for each individual Photo requested, in the same order as the requests in BatchGetPhotos.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to batch get of Photos.' })

export type BatchGetPhotosResponse = z.infer<typeof BatchGetPhotosResponseSchema>

export const UpdatePhotoRequestSchema = z
  .object({
    photo: PhotoSchema.meta({
      description: 'Required. Photo object containing the new metadata.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. Mask that identifies fields on the photo metadata to update. If not present, the old Photo metadata is entirely replaced with the new Photo metadata in this request. The update fails if invalid fields are specified. Multiple fields can be specified in a comma-delimited list. The following fields are valid: * `pose.heading` * `pose.lat_lng_pair` * `pose.pitch` * `pose.roll` * `pose.level` * `pose.altitude` * `connections` * `places` > Note: When updateMask contains repeated fields, the entire set of repeated values get replaced with the new contents. For example, if updateMask contains `connections` and `UpdatePhotoRequest.photo.connections` is empty, all connections are removed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to update the metadata of a Photo. Updating the pixels of a photo is not supported.',
  })

export type UpdatePhotoRequest = z.infer<typeof UpdatePhotoRequestSchema>

export const BatchUpdatePhotosRequestSchema = z
  .object({
    updatePhotoRequests: z
      .array(UpdatePhotoRequestSchema)
      .meta({ description: 'Required. List of UpdatePhotoRequests.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to update the metadata of photos. Updating the pixels of photos is not supported.',
  })

export type BatchUpdatePhotosRequest = z.infer<typeof BatchUpdatePhotosRequestSchema>

export const BatchUpdatePhotosResponseSchema = z
  .object({
    results: z
      .array(PhotoResponseSchema)
      .meta({
        description:
          'List of results for each individual Photo updated, in the same order as the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to batch update of metadata of one or more Photos.' })

export type BatchUpdatePhotosResponse = z.infer<typeof BatchUpdatePhotosResponseSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GpsDataGapFailureDetailsSchema = z
  .object({
    gapDuration: z
      .string()
      .meta({ description: 'The duration of the gap in GPS data that was found.' })
      .exactOptional(),
    gapStartTime: z
      .string()
      .meta({
        description: 'Relative time (from the start of the video stream) when the gap started.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details related to ProcessingFailureReason#GPS_DATA_GAP. If there are multiple GPS data gaps, only the one with the largest duration is reported here.',
  })

export type GpsDataGapFailureDetails = z.infer<typeof GpsDataGapFailureDetailsSchema>

export const Measurement3dSchema = z
  .object({
    captureTime: z
      .string()
      .meta({ description: 'The timestamp of the IMU measurement.' })
      .exactOptional(),
    x: z.float32().meta({ description: 'The sensor measurement in the x axis.' }).exactOptional(),
    y: z.float32().meta({ description: 'The sensor measurement in the y axis.' }).exactOptional(),
    z: z.float32().meta({ description: 'The sensor measurement in the z axis.' }).exactOptional(),
  })
  .meta({ description: 'A Generic 3d measurement sample.' })

export type Measurement3d = z.infer<typeof Measurement3dSchema>

export const ImuSchema = z
  .object({
    accelMpsps: z
      .array(Measurement3dSchema)
      .meta({
        description:
          'The accelerometer measurements in meters/sec^2 with increasing timestamps from devices.',
      })
      .exactOptional(),
    gyroRps: z
      .array(Measurement3dSchema)
      .meta({
        description:
          'The gyroscope measurements in radians/sec with increasing timestamps from devices.',
      })
      .exactOptional(),
    magUt: z
      .array(Measurement3dSchema)
      .meta({
        description:
          'The magnetometer measurements of the magnetic field in microtesla (uT) with increasing timestamps from devices.',
      })
      .exactOptional(),
  })
  .meta({ description: 'IMU data from the device sensors.' })

export type Imu = z.infer<typeof ImuSchema>

export const ImuDataGapFailureDetailsSchema = z
  .object({
    gapDuration: z
      .string()
      .meta({ description: 'The duration of the gap in IMU data that was found.' })
      .exactOptional(),
    gapStartTime: z
      .string()
      .meta({
        description: 'Relative time (from the start of the video stream) when the gap started.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details related to ProcessingFailureReason#IMU_DATA_GAP. If there are multiple IMU data gaps, only the one with the largest duration is reported here.',
  })

export type ImuDataGapFailureDetails = z.infer<typeof ImuDataGapFailureDetailsSchema>

export const InsufficientGpsFailureDetailsSchema = z
  .object({
    gpsPointsFound: z
      .int32()
      .meta({ description: 'The number of GPS points that were found in the video.' })
      .exactOptional(),
  })
  .meta({ description: 'Details related to ProcessingFailureReason#INSUFFICIENT_GPS.' })

export type InsufficientGpsFailureDetails = z.infer<typeof InsufficientGpsFailureDetailsSchema>

export const LatLngBoundsSchema = z
  .object({
    northeast: LatLngSchema.meta({
      description: 'The northeast corner of these bounds.',
    }).exactOptional(),
    southwest: LatLngSchema.meta({
      description: 'The southwest corner of these bounds.',
    }).exactOptional(),
  })
  .meta({ description: 'A rectangle in geographical coordinates.' })

export type LatLngBounds = z.infer<typeof LatLngBoundsSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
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

export type Operation = z.infer<typeof OperationSchema>

export const ListPhotoSequencesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    photoSequences: z
      .array(OperationSchema)
      .meta({
        description:
          'List of photo sequences via Operation interface. The maximum number of items returned is based on the pageSize field in the request. Each item in the list can have three possible states, * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` contains a PhotoSequence message, In each sequence, only Id is populated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to list all photo sequences that belong to a user.' })

export type ListPhotoSequencesResponse = z.infer<typeof ListPhotoSequencesResponseSchema>

export const ListPhotosResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    photos: z
      .array(PhotoSchema)
      .meta({
        description:
          'List of photos. The pageSize field in the request determines the number of items returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to list all photos that belong to a user.' })

export type ListPhotosResponse = z.infer<typeof ListPhotosResponseSchema>

export const NoOverlapGpsFailureDetailsSchema = z
  .object({
    gpsEndTime: z
      .string()
      .meta({ description: 'Time of last recorded GPS point.' })
      .exactOptional(),
    gpsStartTime: z
      .string()
      .meta({ description: 'Time of first recorded GPS point.' })
      .exactOptional(),
    videoEndTime: z.string().meta({ description: 'End time of video.' }).exactOptional(),
    videoStartTime: z.string().meta({ description: 'Start time of video.' }).exactOptional(),
  })
  .meta({ description: 'Details related to PhotoSequenceProcessingFailureReason#NO_OVERLAP_GPS.' })

export type NoOverlapGpsFailureDetails = z.infer<typeof NoOverlapGpsFailureDetailsSchema>

export const NotOutdoorsFailureDetailsSchema = z
  .object({
    startTime: z
      .string()
      .meta({
        description:
          'Relative time (from the start of the video stream) when an indoor frame was found.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details related to ProcessingFailureReason#NOT_OUTDOORS. If there are multiple indoor frames found, the first frame is recorded here.',
  })

export type NotOutdoorsFailureDetails = z.infer<typeof NotOutdoorsFailureDetailsSchema>

export const ProcessingFailureDetailsSchema = z
  .object({
    gpsDataGapDetails: GpsDataGapFailureDetailsSchema.meta({
      description: 'See GpsDataGapFailureDetails.',
    }).exactOptional(),
    imuDataGapDetails: ImuDataGapFailureDetailsSchema.meta({
      description: 'See ImuDataGapFailureDetails.',
    }).exactOptional(),
    insufficientGpsDetails: InsufficientGpsFailureDetailsSchema.meta({
      description: 'See InsufficientGpsFailureDetails.',
    }).exactOptional(),
    noOverlapGpsDetails: NoOverlapGpsFailureDetailsSchema.meta({
      description: 'See NoOverlapGpsFailureDetails.',
    }).exactOptional(),
    notOutdoorsDetails: NotOutdoorsFailureDetailsSchema.meta({
      description: 'See NotOutdoorsFailureDetails.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Additional details to accompany the ProcessingFailureReason enum. This message is always expected to be used in conjunction with ProcessingFailureReason, and the oneof value set in this message should match the FailureReason.',
  })

export type ProcessingFailureDetails = z.infer<typeof ProcessingFailureDetailsSchema>

export const PhotoSequenceSchema = z
  .object({
    captureTimeOverride: z
      .string()
      .meta({
        description:
          'Optional. Absolute time when the photo sequence starts to be captured. If the photo sequence is a video, this is the start time of the video. If this field is populated in input, it overrides the capture time in the video or XDM file.',
      })
      .exactOptional(),
    distanceMeters: z
      .number()
      .meta({
        description: 'Output only. The computed distance of the photo sequence in meters.',
        readOnly: true,
      })
      .exactOptional(),
    failureDetails: ProcessingFailureDetailsSchema.meta({
      description:
        'Output only. If this sequence has `failure_reason` set, this may contain additional details about the failure.',
      readOnly: true,
    }).exactOptional(),
    failureReason: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. If this sequence has processing_state = FAILED, this will contain the reason why it failed. If the processing_state is any other value, this field will be unset.',
        readOnly: true,
      })
      .exactOptional(),
    filename: z
      .string()
      .meta({
        description:
          'Output only. The filename of the upload. Does not include the directory path. Only available if the sequence was uploaded on a platform that provides the filename.',
        readOnly: true,
      })
      .exactOptional(),
    gpsSource: z
      .enum(['PHOTO_SEQUENCE', 'CAMERA_MOTION_METADATA_TRACK'])
      .meta({
        description:
          'Input only. If both raw_gps_timeline and the Camera Motion Metadata Track (CAMM) contain GPS measurements, indicate which takes precedence.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Output only. Unique identifier for the photo sequence. This also acts as a long running operation ID if uploading is performed asynchronously.',
        readOnly: true,
      })
      .exactOptional(),
    imu: ImuSchema.meta({
      description:
        'Input only. Three axis IMU data for the collection. If this data is too large to put in the request, then it should be put in the CAMM track for the video. This data always takes precedence over the equivalent CAMM data, if it exists.',
    }).exactOptional(),
    photos: z
      .array(PhotoSchema)
      .meta({ description: 'Output only. Photos with increasing timestamps.', readOnly: true })
      .exactOptional(),
    processingState: z
      .enum(['PROCESSING_STATE_UNSPECIFIED', 'PENDING', 'PROCESSING', 'PROCESSED', 'FAILED'])
      .meta({ description: 'Output only. The processing state of this sequence.', readOnly: true })
      .exactOptional(),
    rawGpsTimeline: z
      .array(PoseSchema)
      .meta({
        description:
          "Input only. Raw GPS measurements with increasing timestamps from the device that aren't time synced with each photo. These raw measurements will be used to infer the pose of each frame. Required in input when InputType is VIDEO and raw GPS measurements are not in Camera Motion Metadata Track (CAMM). User can indicate which takes precedence using gps_source if raw GPS measurements are provided in both raw_gps_timeline and Camera Motion Metadata Track (CAMM).",
      })
      .exactOptional(),
    sequenceBounds: LatLngBoundsSchema.meta({
      description:
        'Output only. A rectangular box that encapsulates every image in this photo sequence.',
      readOnly: true,
    }).exactOptional(),
    uploadReference: UploadRefSchema.meta({
      description:
        'Input only. Required when creating photo sequence. The resource name where the bytes of the photo sequence (in the form of video) are uploaded.',
    }).exactOptional(),
    uploadTime: z
      .string()
      .meta({
        description: 'Output only. The time this photo sequence was created in uSV Store service.',
        readOnly: true,
      })
      .exactOptional(),
    viewCount: z
      .string()
      .meta({
        description:
          'Output only. The total number of views that all the published images in this PhotoSequence have received.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A sequence of 360 photos along with metadata.' })

export type PhotoSequence = z.infer<typeof PhotoSequenceSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PhotoSchema,
  response: PhotoSchema,
})

export const putV1PhotoIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: PhotoSchema,
  response: PhotoSchema,
})

export const getV1PhotoPhotoIdHandler = defineHandler({
  param: z.object({ photoId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
  }),
  response: PhotoSchema,
})

export const deleteV1PhotoPhotoIdHandler = defineHandler({
  param: z.object({ photoId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1PhotoStartUploadHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EmptySchema,
  response: UploadRefSchema,
})

export const postV1PhotoSequenceHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    inputType: z.enum(['INPUT_TYPE_UNSPECIFIED', 'VIDEO', 'XDM']).exactOptional(),
  }),
  json: PhotoSequenceSchema,
  response: OperationSchema,
})

export const getV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: z.object({ sequenceId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteV1PhotoSequenceSequenceIdHandler = defineHandler({
  param: z.object({ sequenceId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1PhotoSequenceStartUploadHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EmptySchema,
  response: UploadRefSchema,
})

export const getV1PhotoSequencesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPhotoSequencesResponseSchema,
})

export const getV1PhotosHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
  }),
  response: ListPhotosResponseSchema,
})

export const postV1PhotosBatchDeleteHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchDeletePhotosRequestSchema,
  response: BatchDeletePhotosResponseSchema,
})

export const getV1PhotosBatchGetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    photoIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    view: z.enum(['BASIC', 'INCLUDE_DOWNLOAD_URL']).exactOptional(),
  }),
  response: BatchGetPhotosResponseSchema,
})

export const postV1PhotosBatchUpdateHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchUpdatePhotosRequestSchema,
  response: BatchUpdatePhotosResponseSchema,
})
