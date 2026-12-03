import { Elysia } from 'elysia'
import {
  DeviceQuitRequestSchema,
  OnlineStatusResponseSchema,
  SuccessResponseSchema,
  SystemUidsRequestSchema,
  UpdatePluginNoRequestSchema,
  UpdateTokenRequestSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    DeviceQuitRequest: DeviceQuitRequestSchema,
    OnlineStatusResponse: OnlineStatusResponseSchema,
    SuccessResponse: SuccessResponseSchema,
    SystemUidsRequest: SystemUidsRequestSchema,
    UpdatePluginNoRequest: UpdatePluginNoRequestSchema,
    UpdateTokenRequest: UpdateTokenRequestSchema,
  })
  .post('/user/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateTokenRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['User'],
      summary: 'Update User Token',
      description: 'Update authentication token for a user',
      operationId: 'postUserToken',
    },
  })
  .post('/user/device_quit', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceQuitRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['User'],
      summary: 'Force Device Quit',
      description: 'Force a user device to quit/disconnect',
      operationId: 'postUserDevice_quit',
    },
  })
  .post('/user/onlinestatus', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.postUserOnlinestatusBody,
    response: { 200: UserModel.postUserOnlinestatusResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Get User Online Status',
      description: 'Get online status for multiple users',
      operationId: 'postUserOnlinestatus',
    },
  })
  .get('/user/systemuids', () => { throw new Error('Not implemented') }, {
    response: { 200: UserModel.getUserSystemuidsResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Get System UIDs',
      description: 'Get list of system user IDs',
      operationId: 'getUserSystemuids',
    },
  })
  .post('/user/systemuids_add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SystemUidsRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['User'],
      summary: 'Add System UIDs',
      description: 'Add users to system UID list',
      operationId: 'postUserSystemuids_add',
    },
  })
  .post('/user/systemuids_remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SystemUidsRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['User'],
      summary: 'Remove System UIDs',
      description: 'Remove users from system UID list',
      operationId: 'postUserSystemuids_remove',
    },
  })
  .post('/user/systemuids_add_to_cache', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SystemUidsRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['User'],
      summary: 'Add System UIDs to Cache',
      description: 'Add system UIDs to cache only (internal use)',
      operationId: 'postUserSystemuids_add_to_cache',
    },
  })
  .post('/user/systemuids_remove_from_cache', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SystemUidsRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['User'],
      summary: 'Remove System UIDs from Cache',
      description: 'Remove system UIDs from cache only (internal use)',
      operationId: 'postUserSystemuids_remove_from_cache',
    },
  })
  .post('/user/update_plugin_no', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdatePluginNoRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['User'],
      summary: 'Update Plugin Number',
      description: 'Update plugin number for a user',
      operationId: 'postUserUpdate_plugin_no',
    },
  })
