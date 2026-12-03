import { Elysia } from 'elysia'
import {
  AvatarSchema,
  AvatarCreateSchema,
  AvatarReadSchema,
  ErrorSchema,
  ImageSchema,
} from '../../components/schemas'
import { AvatarModel } from './model'

export const avatar = new Elysia()
  .model({
    Avatar: AvatarSchema,
    AvatarCreate: AvatarCreateSchema,
    AvatarRead: AvatarReadSchema,
    Error: ErrorSchema,
    Image: ImageSchema,
  })
  .post('/avatar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AvatarModel.CREATE_AvatarHeaders,
    body: 'Avatar',
    response: { 200: 'AvatarCreate', 400: AvatarModel.CREATE_AvatarResponse400 },
    detail: {
      tags: ['avatar'],
      description:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
      operationId: 'CREATE_Avatar',
    },
  })
  .get('/avatar/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AvatarModel.READ_AvatarParams,
    headers: AvatarModel.READ_AvatarHeaders,
    response: { 200: 'AvatarRead', 400: AvatarModel.READ_AvatarResponse400 },
    detail: {
      tags: ['avatar'],
      description:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
      operationId: 'READ_Avatar',
    },
  })
