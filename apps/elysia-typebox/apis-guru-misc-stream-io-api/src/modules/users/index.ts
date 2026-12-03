import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ActionSchema,
  AttachmentSchema,
  DeactivateUserRequestSchema,
  DeactivateUserResponseSchema,
  DeactivateUsersRequestSchema,
  DeactivateUsersResponseSchema,
  DeleteUserResponseSchema,
  DeleteUsersRequestSchema,
  DeleteUsersResponseSchema,
  ExportUserResponseSchema,
  FieldSchema,
  ImageDataSchema,
  ImagesSchema,
  MessageSchema,
  PushNotificationSettingsSchema,
  PushNotificationSettingsRequestSchema,
  QueryUsersRequestSchema,
  ReactionSchema,
  ReactivateUserRequestSchema,
  ReactivateUserResponseSchema,
  ReactivateUsersRequestSchema,
  ReactivateUsersResponseSchema,
  ResponseSchema,
  RestoreUsersRequestSchema,
  SendUserCustomEventRequestSchema,
  SortParamSchema,
  UpdateUserPartialRequestSchema,
  UpdateUsersRequestSchema,
  UpdateUsersResponseSchema,
  UserCustomEventRequestSchema,
  UserObjectSchema,
  UserObjectRequestSchema,
  UserResponseSchema,
  UsersResponseSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    APIError: APIErrorSchema,
    Action: ActionSchema,
    Attachment: AttachmentSchema,
    DeactivateUserRequest: DeactivateUserRequestSchema,
    DeactivateUserResponse: DeactivateUserResponseSchema,
    DeactivateUsersRequest: DeactivateUsersRequestSchema,
    DeactivateUsersResponse: DeactivateUsersResponseSchema,
    DeleteUserResponse: DeleteUserResponseSchema,
    DeleteUsersRequest: DeleteUsersRequestSchema,
    DeleteUsersResponse: DeleteUsersResponseSchema,
    ExportUserResponse: ExportUserResponseSchema,
    Field: FieldSchema,
    ImageData: ImageDataSchema,
    Images: ImagesSchema,
    Message: MessageSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    PushNotificationSettingsRequest: PushNotificationSettingsRequestSchema,
    QueryUsersRequest: QueryUsersRequestSchema,
    Reaction: ReactionSchema,
    ReactivateUserRequest: ReactivateUserRequestSchema,
    ReactivateUserResponse: ReactivateUserResponseSchema,
    ReactivateUsersRequest: ReactivateUsersRequestSchema,
    ReactivateUsersResponse: ReactivateUsersResponseSchema,
    Response: ResponseSchema,
    RestoreUsersRequest: RestoreUsersRequestSchema,
    SendUserCustomEventRequest: SendUserCustomEventRequestSchema,
    SortParam: SortParamSchema,
    UpdateUserPartialRequest: UpdateUserPartialRequestSchema,
    UpdateUsersRequest: UpdateUsersRequestSchema,
    UpdateUsersResponse: UpdateUsersResponseSchema,
    UserCustomEventRequest: UserCustomEventRequestSchema,
    UserObject: UserObjectSchema,
    UserObjectRequest: UserObjectRequestSchema,
    UserResponse: UserResponseSchema,
    UsersResponse: UsersResponseSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.QueryUsersQuery,
    response: { 200: 'UsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Query users',
      description: 'Find and filter users',
      operationId: 'QueryUsers',
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUsersRequest',
    response: { 201: 'UpdateUsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Upsert users',
      description: 'Update or create users in bulk',
      operationId: 'UpdateUsers',
    },
  })
  .patch('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserPartialRequest',
    response: { 200: 'UpdateUsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Partially update user',
      description: 'Updates certain fields of the user',
      operationId: 'UpdateUsersPartial',
    },
  })
  .post('/users/deactivate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeactivateUsersRequest',
    response: { 201: 'DeactivateUsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Deactivate users',
      description: 'Deactivate users in batches',
      operationId: 'DeactivateUsers',
    },
  })
  .post('/users/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteUsersRequest',
    response: { 201: 'DeleteUsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Delete Users',
      description: 'Deletes users and optionally all their belongings asynchronously.',
      operationId: 'DeleteUsers',
    },
  })
  .post('/users/reactivate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReactivateUsersRequest',
    response: { 201: 'ReactivateUsersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Reactivate users',
      description: 'Reactivate users in batches',
      operationId: 'ReactivateUsers',
    },
  })
  .post('/users/restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RestoreUsersRequest',
    response: { 201: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Restore users',
      description: 'Restore soft deleted users',
      operationId: 'RestoreUsers',
    },
  })
  .delete('/users/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserParams,
    query: UsersModel.DeleteUserQuery,
    response: { 200: 'DeleteUserResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Delete user',
      description:
        "Deletes user and optionally all their belongings. The Endpoint is deprecated, please use 'Delete Users' endpoint instead",
      operationId: 'DeleteUser',
    },
  })
  .post('/users/:user_id/deactivate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeactivateUserParams,
    body: 'DeactivateUserRequest',
    response: { 201: 'DeactivateUserResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Deactivate user',
      description: 'Deactivates user with possibility to activate it back',
      operationId: 'DeactivateUser',
    },
  })
  .post('/users/:user_id/event', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.SendUserCustomEventParams,
    body: 'SendUserCustomEventRequest',
    response: { 201: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Events'],
      summary: 'Send user event',
      description: 'Sends a custom event to a user',
      operationId: 'SendUserCustomEvent',
    },
  })
  .get('/users/:user_id/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idExportParams,
    response: { 200: 'ExportUserResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Export user',
      description:
        "Exports the user's profile, reactions and messages. Raises an error if a user has more than 10k messages or reactions",
      operationId: 'getUsersByUser_idExport',
    },
  })
  .post('/users/:user_id/reactivate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.ReactivateUserParams,
    body: 'ReactivateUserRequest',
    response: { 201: 'ReactivateUserResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users', 'GDPR', 'Moderation'],
      summary: 'Reactivate user',
      description: "Activates user who's been deactivated previously",
      operationId: 'ReactivateUser',
    },
  })
