import { Elysia } from 'elysia'
import {
  ChatPermissionsSchema,
  ErrorSchema,
  ResponseParametersSchema,
} from '../../components/schemas'
import { SetchatpermissionsModel } from './model'

export const setchatpermissions = new Elysia()
  .model({
    ChatPermissions: ChatPermissionsSchema,
    Error: ErrorSchema,
    ResponseParameters: ResponseParametersSchema,
  })
  .post('/setChatPermissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: SetchatpermissionsModel.postSetChatPermissionsBody,
    response: { 200: SetchatpermissionsModel.postSetChatPermissionsResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to set default chat permissions for all members. The bot must be an administrator in the group or a supergroup for this to work and must have the *can\\_restrict\\_members* admin rights. Returns *True* on success.',
      operationId: 'postSetChatPermissions',
    },
  })
