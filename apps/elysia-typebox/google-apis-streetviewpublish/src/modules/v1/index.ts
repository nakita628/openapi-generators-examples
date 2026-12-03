import { Elysia } from 'elysia'
import {
  BatchDeletePhotosRequestSchema,
  BatchDeletePhotosResponseSchema,
  BatchGetPhotosResponseSchema,
  BatchUpdatePhotosRequestSchema,
  BatchUpdatePhotosResponseSchema,
  ConnectionSchema,
  EmptySchema,
  GpsDataGapFailureDetailsSchema,
  ImuSchema,
  ImuDataGapFailureDetailsSchema,
  InsufficientGpsFailureDetailsSchema,
  LatLngSchema,
  LatLngBoundsSchema,
  LevelSchema,
  ListPhotoSequencesResponseSchema,
  ListPhotosResponseSchema,
  Measurement3dSchema,
  NoOverlapGpsFailureDetailsSchema,
  NotOutdoorsFailureDetailsSchema,
  OperationSchema,
  PhotoSchema,
  PhotoIdSchema,
  PhotoResponseSchema,
  PhotoSequenceSchema,
  PlaceSchema,
  PoseSchema,
  ProcessingFailureDetailsSchema,
  StatusSchema,
  UpdatePhotoRequestSchema,
  UploadRefSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    BatchDeletePhotosRequest: BatchDeletePhotosRequestSchema,
    BatchDeletePhotosResponse: BatchDeletePhotosResponseSchema,
    BatchGetPhotosResponse: BatchGetPhotosResponseSchema,
    BatchUpdatePhotosRequest: BatchUpdatePhotosRequestSchema,
    BatchUpdatePhotosResponse: BatchUpdatePhotosResponseSchema,
    Connection: ConnectionSchema,
    Empty: EmptySchema,
    GpsDataGapFailureDetails: GpsDataGapFailureDetailsSchema,
    Imu: ImuSchema,
    ImuDataGapFailureDetails: ImuDataGapFailureDetailsSchema,
    InsufficientGpsFailureDetails: InsufficientGpsFailureDetailsSchema,
    LatLng: LatLngSchema,
    LatLngBounds: LatLngBoundsSchema,
    Level: LevelSchema,
    ListPhotoSequencesResponse: ListPhotoSequencesResponseSchema,
    ListPhotosResponse: ListPhotosResponseSchema,
    Measurement3d: Measurement3dSchema,
    NoOverlapGpsFailureDetails: NoOverlapGpsFailureDetailsSchema,
    NotOutdoorsFailureDetails: NotOutdoorsFailureDetailsSchema,
    Operation: OperationSchema,
    Photo: PhotoSchema,
    PhotoId: PhotoIdSchema,
    PhotoResponse: PhotoResponseSchema,
    PhotoSequence: PhotoSequenceSchema,
    Place: PlaceSchema,
    Pose: PoseSchema,
    ProcessingFailureDetails: ProcessingFailureDetailsSchema,
    Status: StatusSchema,
    UpdatePhotoRequest: UpdatePhotoRequestSchema,
    UploadRef: UploadRefSchema,
  })
  .post('/v1/photo', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotoCreateQuery,
    body: 'Photo',
    response: { 200: 'Photo' },
    detail: {
      tags: ['photo'],
      description:
        'After the client finishes uploading the photo with the returned UploadRef, CreatePhoto publishes the uploaded Photo to Street View on Google Maps. Currently, the only way to set heading, pitch, and roll in CreatePhoto is through the [Photo Sphere XMP metadata](https://developers.google.com/streetview/spherical-metadata) in the photo bytes. CreatePhoto ignores the `pose.heading`, `pose.pitch`, `pose.roll`, `pose.altitude`, and `pose.level` fields in Pose. This method returns the following error codes: * google.rpc.Code.INVALID_ARGUMENT if the request is malformed or if the uploaded photo is not a 360 photo. * google.rpc.Code.NOT_FOUND if the upload reference does not exist. * google.rpc.Code.RESOURCE_EXHAUSTED if the account has reached the storage limit.',
      operationId: 'streetviewpublish.photo.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .put('/v1/photo/:photoId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.streetviewpublishPhotoUpdateParams,
    query: V1Model.streetviewpublishPhotoUpdateQuery,
    body: 'Photo',
    response: { 200: 'Photo' },
    detail: {
      tags: ['photo'],
      description:
        'Updates the metadata of a Photo, such as pose, place association, connections, etc. Changing the pixels of a photo is not supported. Only the fields specified in the updateMask field are used. If `updateMask` is not present, the update applies to all fields. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested photo. * google.rpc.Code.INVALID_ARGUMENT if the request is malformed. * google.rpc.Code.NOT_FOUND if the requested photo does not exist. * google.rpc.Code.UNAVAILABLE if the requested Photo is still being indexed.',
      operationId: 'streetviewpublish.photo.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .get('/v1/photo/:photoId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.streetviewpublishPhotoGetParams,
    query: V1Model.streetviewpublishPhotoGetQuery,
    response: { 200: 'Photo' },
    detail: {
      tags: ['photo'],
      description:
        'Gets the metadata of the specified Photo. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested Photo. * google.rpc.Code.NOT_FOUND if the requested Photo does not exist. * google.rpc.Code.UNAVAILABLE if the requested Photo is still being indexed.',
      operationId: 'streetviewpublish.photo.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .delete('/v1/photo/:photoId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.streetviewpublishPhotoDeleteParams,
    query: V1Model.streetviewpublishPhotoDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['photo'],
      description:
        'Deletes a Photo and its metadata. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested photo. * google.rpc.Code.NOT_FOUND if the photo ID does not exist.',
      operationId: 'streetviewpublish.photo.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .post('/v1/photo:startUpload', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotoStartUploadQuery,
    body: 'Empty',
    response: { 200: 'UploadRef' },
    detail: {
      tags: ['photo'],
      description:
        'Creates an upload session to start uploading photo bytes. The method uses the upload URL of the returned UploadRef to upload the bytes for the Photo. In addition to the photo requirements shown in https://support.google.com/maps/answer/7012050?ref_topic=6275604, the photo must meet the following requirements: * Photo Sphere XMP metadata must be included in the photo metadata. See https://developers.google.com/streetview/spherical-metadata for the required fields. * The pixel size of the photo must meet the size requirements listed in https://support.google.com/maps/answer/7012050?ref_topic=6275604, and the photo must be a full 360 horizontally. After the upload completes, the method uses UploadRef with CreatePhoto to create the Photo object entry.',
      operationId: 'streetviewpublish.photo.startUpload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .post('/v1/photoSequence', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotoSequenceCreateQuery,
    body: 'PhotoSequence',
    response: { 200: 'Operation' },
    detail: {
      tags: ['photoSequence'],
      description:
        'After the client finishes uploading the PhotoSequence with the returned UploadRef, CreatePhotoSequence extracts a sequence of 360 photos from a video or Extensible Device Metadata (XDM, http://www.xdm.org/) to be published to Street View on Google Maps. `CreatePhotoSequence` returns an Operation, with the PhotoSequence Id set in the `Operation.name` field. This method returns the following error codes: * google.rpc.Code.INVALID_ARGUMENT if the request is malformed. * google.rpc.Code.NOT_FOUND if the upload reference does not exist.',
      operationId: 'streetviewpublish.photoSequence.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .get('/v1/photoSequence/:sequenceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.streetviewpublishPhotoSequenceGetParams,
    query: V1Model.streetviewpublishPhotoSequenceGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['photoSequence'],
      description:
        'Gets the metadata of the specified PhotoSequence via the Operation interface. This method returns the following three types of responses: * `Operation.done` = false, if the processing of PhotoSequence is not finished yet. * `Operation.done` = true and `Operation.error` is populated, if there was an error in processing. * `Operation.done` = true and `Operation.response` is poulated, which contains a PhotoSequence message. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested PhotoSequence. * google.rpc.Code.NOT_FOUND if the requested PhotoSequence does not exist.',
      operationId: 'streetviewpublish.photoSequence.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .delete('/v1/photoSequence/:sequenceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.streetviewpublishPhotoSequenceDeleteParams,
    query: V1Model.streetviewpublishPhotoSequenceDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['photoSequence'],
      description:
        'Deletes a PhotoSequence and its metadata. This method returns the following error codes: * google.rpc.Code.PERMISSION_DENIED if the requesting user did not create the requested photo sequence. * google.rpc.Code.NOT_FOUND if the photo sequence ID does not exist. * google.rpc.Code.FAILED_PRECONDITION if the photo sequence ID is not yet finished processing.',
      operationId: 'streetviewpublish.photoSequence.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .post('/v1/photoSequence:startUpload', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotoSequenceStartUploadQuery,
    body: 'Empty',
    response: { 200: 'UploadRef' },
    detail: {
      tags: ['photoSequence'],
      description:
        'Creates an upload session to start uploading photo sequence data. The upload URL of the returned UploadRef is used to upload the data for the `photoSequence`. After the upload is complete, the UploadRef is used with CreatePhotoSequence to create the PhotoSequence object entry.',
      operationId: 'streetviewpublish.photoSequence.startUpload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .get('/v1/photoSequences', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotoSequencesListQuery,
    response: { 200: 'ListPhotoSequencesResponse' },
    detail: {
      tags: ['photoSequences'],
      description:
        'Lists all the PhotoSequences that belong to the user, in descending CreatePhotoSequence timestamp order.',
      operationId: 'streetviewpublish.photoSequences.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .get('/v1/photos', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotosListQuery,
    response: { 200: 'ListPhotosResponse' },
    detail: {
      tags: ['photos'],
      description:
        'Lists all the Photos that belong to the user. > Note: Recently created photos that are still being indexed are not returned in the response.',
      operationId: 'streetviewpublish.photos.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .post('/v1/photos:batchDelete', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotosBatchDeleteQuery,
    body: 'BatchDeletePhotosRequest',
    response: { 200: 'BatchDeletePhotosResponse' },
    detail: {
      tags: ['photos'],
      description:
        'Deletes a list of Photos and their metadata. Note that if BatchDeletePhotos fails, either critical fields are missing or there is an authentication error. Even if BatchDeletePhotos succeeds, individual photos in the batch may have failures. These failures are specified in each PhotoResponse.status in BatchDeletePhotosResponse.results. See DeletePhoto for specific failures that can occur per photo.',
      operationId: 'streetviewpublish.photos.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .get('/v1/photos:batchGet', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotosBatchGetQuery,
    response: { 200: 'BatchGetPhotosResponse' },
    detail: {
      tags: ['photos'],
      description:
        'Gets the metadata of the specified Photo batch. Note that if BatchGetPhotos fails, either critical fields are missing or there is an authentication error. Even if BatchGetPhotos succeeds, individual photos in the batch may have failures. These failures are specified in each PhotoResponse.status in BatchGetPhotosResponse.results. See GetPhoto for specific failures that can occur per photo.',
      operationId: 'streetviewpublish.photos.batchGet',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
  .post('/v1/photos:batchUpdate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.streetviewpublishPhotosBatchUpdateQuery,
    body: 'BatchUpdatePhotosRequest',
    response: { 200: 'BatchUpdatePhotosResponse' },
    detail: {
      tags: ['photos'],
      description:
        'Updates the metadata of Photos, such as pose, place association, connections, etc. Changing the pixels of photos is not supported. Note that if BatchUpdatePhotos fails, either critical fields are missing or there is an authentication error. Even if BatchUpdatePhotos succeeds, individual photos in the batch may have failures. These failures are specified in each PhotoResponse.status in BatchUpdatePhotosResponse.results. See UpdatePhoto for specific failures that can occur per photo. Only the fields specified in updateMask field are used. If `updateMask` is not present, the update applies to all fields. The number of UpdatePhotoRequest messages in a BatchUpdatePhotosRequest must not exceed 20. > Note: To update Pose.altitude, Pose.latLngPair has to be filled as well. Otherwise, the request will fail.',
      operationId: 'streetviewpublish.photos.batchUpdate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/streetviewpublish'],
          Oauth2c: ['https://www.googleapis.com/auth/streetviewpublish'],
        },
      ],
    },
  })
