import { Elysia, t } from 'elysia'
import {
  ChannelTypesSchema,
  ContactAddressInfoSchema,
  DeviceSchema,
  DeviceTypeSchema,
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  StringItemsWrapperSchema,
  UpdatePasswordInfoSchema,
  UserDutyInfoSchema,
  UserImageSchema,
  UserInfoSchema,
  UserProfileSchema,
  UserSetupProgressSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ChannelTypes: ChannelTypesSchema,
    ContactAddressInfo: ContactAddressInfoSchema,
    Device: DeviceSchema,
    DeviceType: DeviceTypeSchema,
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    StringItemsWrapper: StringItemsWrapperSchema,
    UpdatePasswordInfo: UpdatePasswordInfoSchema,
    UserDutyInfo: UserDutyInfoSchema,
    UserImage: UserImageSchema,
    UserInfo: UserInfoSchema,
    UserProfile: UserProfileSchema,
    UserSetupProgress: UserSetupProgressSchema,
  })
  .get('/users', () => { throw new Error('Not implemented') }, {
    response: {
      200: UsersModel.getUsersResponse200,
      400: 'ErrorResponseContent',
      403: t.Void(),
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get all Users',
      description:
        'Returns a list of user objects with details such as their email address and duty information. Only users who\r\nare part of your team will be returned.',
      operationId: 'getUsers',
    },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserIdParams,
    response: {
      200: 'UserInfo',
      400: 'ErrorResponseContent',
      403: t.Void(),
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get User by Id',
      description:
        'Returns a user object with details such as his email address and duty information.',
      operationId: 'getUsersByUserId',
    },
  })
  .put('/users/:userId/changePassword', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersByUserIdChangePasswordParams,
    body: 'UpdatePasswordInfo',
    response: {
      200: t.Void(),
      400: 'ErrorResponseContent',
      401: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Updates the password of a user',
      operationId: 'putUsersByUserIdChangePassword',
    },
  })
  .post('/users/:userId/checkPermissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserIdCheckPermissionsParams,
    query: UsersModel.postUsersByUserIdCheckPermissionsQuery,
    body: 'StringItemsWrapper',
    response: {
      200: 'UserImage',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Checks if a user has the provided permission.',
      operationId: 'postUsersByUserIdCheckPermissions',
    },
  })
  .get('/users/:userId/dutyStatus', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserIdDutyStatusParams,
    response: {
      200: 'UserDutyInfo',
      400: 'ErrorResponseContent',
      403: t.Void(),
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get duty status by user Id',
      description: 'Returns a object with duty information.',
      operationId: 'getUsersByUserIdDutyStatus',
    },
  })
  .get('/users/:userId/image', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserIdImageParams,
    query: UsersModel.getUsersByUserIdImageQuery,
    response: {
      200: 'UserImage',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
    },
    detail: { tags: ['Users'], operationId: 'getUsersByUserIdImage' },
  })
  .post('/users/:userId/image', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserIdImageParams,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Uploaded a profile image for a specified user.',
      operationId: 'postUsersByUserIdImage',
    },
  })
  .put('/users/:userId/profile', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersByUserIdProfileParams,
    body: 'UserProfile',
    response: {
      200: 'UserInfo',
      400: 'ErrorResponseContent',
      401: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Updates user profile of an user',
      operationId: 'putUsersByUserIdProfile',
    },
  })
  .post('/users/:userId/punchIn', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserIdPunchInParams,
    response: {
      200: 'UserDutyInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Punch User in',
      description: 'The specified user will be punched in to duty.',
      operationId: 'postUsersByUserIdPunchIn',
    },
  })
  .post('/users/:userId/punchInAsManager', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserIdPunchInAsManagerParams,
    response: {
      200: 'UserDutyInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Punch User in as Manager',
      description: 'The specified user will be punched in to duty as a manager.',
      operationId: 'postUsersByUserIdPunchInAsManager',
    },
  })
  .post('/users/:userId/punchOut', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByUserIdPunchOutParams,
    response: {
      200: 'UserDutyInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      409: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Punch User out',
      description: 'The specified user will be punched out from duty.',
      operationId: 'postUsersByUserIdPunchOut',
    },
  })
  .get('/users/:userId/setupProgress', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUserIdSetupProgressParams,
    response: {
      200: 'UserSetupProgress',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Users'],
      summary: 'Gets setup progress of a specific user.',
      operationId: 'getUsersByUserIdSetupProgress',
    },
  })
