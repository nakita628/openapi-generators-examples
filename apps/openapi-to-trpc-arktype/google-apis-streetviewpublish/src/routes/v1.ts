import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchDeletePhotosResponseSchema,
  BatchGetPhotosResponseSchema,
  BatchUpdatePhotosResponseSchema,
  ConnectionSchema,
  EmptySchema,
  ImuSchema,
  LatLngBoundsSchema,
  ListPhotoSequencesResponseSchema,
  ListPhotosResponseSchema,
  OperationSchema,
  PhotoIdSchema,
  PhotoSchema,
  PlaceSchema,
  PoseSchema,
  ProcessingFailureDetailsSchema,
  UpdatePhotoRequestSchema,
  UploadRefSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Photo: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        ).describe(
          'Output only. Status in Google Maps, whether this photo was published or rejected.',
        ),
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
      }),
    )
    .output(PhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PhotoId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        id: 'string',
        'updateMask?': 'string',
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
        ).describe(
          'Output only. Status in Google Maps, whether this photo was published or rejected.',
        ),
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
      }),
    )
    .output(PhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoPhotoId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        photoId: 'string',
        'languageCode?': 'string',
        'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
      }),
    )
    .output(PhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoPhotoId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        photoId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoStartUpload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(UploadRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequence: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'inputType?': "'INPUT_TYPE_UNSPECIFIED' | 'VIDEO' | 'XDM'",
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
        'photos?': type(PhotoSchema)
          .array()
          .describe('Output only. Photos with increasing timestamps.'),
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
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequenceSequenceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        sequenceId: 'string',
        'filter?': 'string',
        'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PhotoSequenceSequenceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        sequenceId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotoSequenceStartUpload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(UploadRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotoSequences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListPhotoSequencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Photos: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'filter?': 'string',
        'languageCode?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
      }),
    )
    .output(ListPhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchDelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'photoIds?': type('string[]').describe(
          'Required. IDs of the Photos. HTTP GET requests require the following syntax for the URL query parameter: `photoIds=&photoIds=&...`.',
        ),
      }),
    )
    .output(BatchDeletePhotosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PhotosBatchGet: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'languageCode?': 'string',
        'photoIds?': 'string[]',
        'view?': "'BASIC' | 'INCLUDE_DOWNLOAD_URL'",
      }),
    )
    .output(BatchGetPhotosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PhotosBatchUpdate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'updatePhotoRequests?': type(UpdatePhotoRequestSchema)
          .array()
          .describe('Required. List of UpdatePhotoRequests.'),
      }),
    )
    .output(BatchUpdatePhotosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
