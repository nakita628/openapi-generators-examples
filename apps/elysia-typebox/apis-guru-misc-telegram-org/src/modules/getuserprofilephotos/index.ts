import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PhotoSizeSchema,
  ResponseParametersSchema,
  UserProfilePhotosSchema,
} from '../../components/schemas'
import { GetuserprofilephotosModel } from './model'

export const getuserprofilephotos = new Elysia()
  .model({
    Error: ErrorSchema,
    PhotoSize: PhotoSizeSchema,
    ResponseParameters: ResponseParametersSchema,
    UserProfilePhotos: UserProfilePhotosSchema,
  })
  .post('/getUserProfilePhotos', ({ body }) => { throw new Error('Not implemented') }, {
    body: GetuserprofilephotosModel.postGetUserProfilePhotosBody,
    response: {
      200: GetuserprofilephotosModel.postGetUserProfilePhotosResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api/#userprofilephotos) object.',
      operationId: 'postGetUserProfilePhotos',
    },
  })
