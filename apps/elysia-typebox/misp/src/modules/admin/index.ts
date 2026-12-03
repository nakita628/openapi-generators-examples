import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  DashboardAccessUserSettingSchema,
  DashboardUserSettingSchema,
  DateIntervalRestSearchFilterSchema,
  DateRestSearchFilterSchema,
  DefaultRestSearchParametersUserSettingSchema,
  EventIndexHideColumnsUserSettingSchema,
  ExtendedUserSchema,
  HomepageUserSettingSchema,
  LimitSearchFilterSchema,
  LogSchema,
  LogActionTypeSchema,
  LogChangeSchema,
  LogDescriptionSchema,
  LogIdSchema,
  LogTitleSchema,
  ModelIdSchema,
  ModelNameSchema,
  NotFoundApiErrorSchema,
  OrganisationSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationTypeSchema,
  PageSearchFilterSchema,
  PublishAlertFilterUserSettingSchema,
  RoleSchema,
  RoleIdSchema,
  RoleNameSchema,
  ServerIdSchema,
  TagNumericalValueOverrideUserSettingSchema,
  TimestampSchema,
  UnauthorizedApiErrorSchema,
  UserSchema,
  UserIdSchema,
  UserListSchema,
  UserListItemSchema,
  UserNoIdSchema,
  ViewUserSettingsSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    DashboardAccessUserSetting: DashboardAccessUserSettingSchema,
    DashboardUserSetting: DashboardUserSettingSchema,
    DateIntervalRestSearchFilter: DateIntervalRestSearchFilterSchema,
    DateRestSearchFilter: DateRestSearchFilterSchema,
    DefaultRestSearchParametersUserSetting: DefaultRestSearchParametersUserSettingSchema,
    EventIndexHideColumnsUserSetting: EventIndexHideColumnsUserSettingSchema,
    ExtendedUser: ExtendedUserSchema,
    HomepageUserSetting: HomepageUserSettingSchema,
    LimitSearchFilter: LimitSearchFilterSchema,
    Log: LogSchema,
    LogActionType: LogActionTypeSchema,
    LogChange: LogChangeSchema,
    LogDescription: LogDescriptionSchema,
    LogId: LogIdSchema,
    LogTitle: LogTitleSchema,
    ModelId: ModelIdSchema,
    ModelName: ModelNameSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    Organisation: OrganisationSchema,
    OrganisationId: OrganisationIdSchema,
    OrganisationName: OrganisationNameSchema,
    OrganisationNoId: OrganisationNoIdSchema,
    OrganisationType: OrganisationTypeSchema,
    PageSearchFilter: PageSearchFilterSchema,
    PublishAlertFilterUserSetting: PublishAlertFilterUserSettingSchema,
    Role: RoleSchema,
    RoleId: RoleIdSchema,
    RoleName: RoleNameSchema,
    ServerId: ServerIdSchema,
    TagNumericalValueOverrideUserSetting: TagNumericalValueOverrideUserSettingSchema,
    Timestamp: TimestampSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    User: UserSchema,
    UserId: UserIdSchema,
    UserList: UserListSchema,
    UserListItem: UserListItemSchema,
    UserNoId: UserNoIdSchema,
    ViewUserSettings: ViewUserSettingsSchema,
  })
  .post('/admin/users/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserNoId',
    response: {
      200: 'User',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Users'], summary: 'Add user', operationId: 'addUser' },
  })
  .put('/admin/users/edit/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.editUserParams,
    body: 'User',
    response: {
      200: 'User',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Users'], summary: 'Edit user', operationId: 'editUser' },
  })
  .delete('/admin/users/delete/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteUserParams,
    response: {
      200: AdminModel.deleteUserResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Users'], summary: 'Delete user', operationId: 'deleteUser' },
  })
  .get('/admin/users', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'UserList',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Users'], summary: 'Get users', operationId: 'getUsers' },
  })
  .get('/admin/users/view/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getUserByIdParams,
    response: {
      200: 'ExtendedUser',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Users'], summary: 'Get user by ID', operationId: 'getUserById' },
  })
  .post('/admin/organisations/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganisationNoId',
    response: {
      200: 'Organisation',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Organisations'],
      summary: 'Add organisation',
      operationId: 'addOrganisation',
    },
  })
  .put('/admin/organisations/edit/:organisationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.editOrganisationParams,
    body: AdminModel.editOrganisationBody,
    response: {
      200: 'Organisation',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Organisations'],
      summary: 'Edit organisation',
      operationId: 'editOrganisation',
    },
  })
  .delete('/admin/organisations/delete/:organisationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteOrganisationParams,
    response: {
      200: AdminModel.deleteOrganisationResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Organisations'],
      summary: 'Delete organisation',
      operationId: 'deleteOrganisation',
    },
  })
  .post('/admin/logs', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.getLogsBody,
    response: {
      200: AdminModel.getLogsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Logs'], summary: 'Get instance logs', operationId: 'getLogs' },
  })
