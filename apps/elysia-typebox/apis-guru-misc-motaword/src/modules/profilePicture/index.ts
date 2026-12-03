import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  ProfilePictureUploadSchema,
} from '../../components/schemas'
import { ProfilePictureModel } from './model'

export const profilePicture = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    ProfilePictureUpload: ProfilePictureUploadSchema,
  })
  .post('/profile-picture', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProfilePictureUpload',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Upload profile picture',
      description:
        'Upload a profile picture on your account. This is used where your profile is mentioned throughout the platform. Your picture is not used publicly.',
      operationId: 'uploadProfilePicture',
    },
  })
  .post('/:userId/profile-picture', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProfilePictureModel.uploadUserProfilePictureParams,
    body: 'ProfilePictureUpload',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'uploadUserProfilePicture',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
