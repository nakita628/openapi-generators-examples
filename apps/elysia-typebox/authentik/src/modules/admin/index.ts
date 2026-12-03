import { Elysia, t } from 'elysia'
import {
  AppSchema,
  FileListSchema,
  GenericErrorSchema,
  PatchedSettingsRequestSchema,
  SettingsSchema,
  SettingsRequestSchema,
  SystemInfoSchema,
  ThemedUrlsSchema,
  UpdateVersionInfoSchema,
  UpdateVersionReasonSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
  VersionSchema,
  VersionHistorySchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    App: AppSchema,
    FileList: FileListSchema,
    GenericError: GenericErrorSchema,
    PatchedSettingsRequest: PatchedSettingsRequestSchema,
    Settings: SettingsSchema,
    SettingsRequest: SettingsRequestSchema,
    SystemInfo: SystemInfoSchema,
    ThemedUrls: ThemedUrlsSchema,
    UpdateVersionInfo: UpdateVersionInfoSchema,
    UpdateVersionReason: UpdateVersionReasonSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
    Version: VersionSchema,
    VersionHistory: VersionHistorySchema,
  })
  .get('/admin/apps', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.admin_apps_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['admin'],
      description: 'Read-only view list all installed apps',
      operationId: 'admin_apps_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/file', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.admin_file_listQuery,
    response: {
      200: AdminModel.admin_file_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['admin'],
      description: 'List files from storage backend.',
      operationId: 'admin_file_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/admin/file', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.admin_file_createBody,
    response: { 200: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Upload file to storage backend.',
      operationId: 'admin_file_create',
      security: [{ authentik: [] }],
    },
  })
  .delete('/admin/file', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.admin_file_destroyQuery,
    response: { 200: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Delete file from storage backend.',
      operationId: 'admin_file_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/file/used_by', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.admin_file_used_by_listQuery,
    response: {
      200: AdminModel.admin_file_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['admin'],
      operationId: 'admin_file_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/models', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.admin_models_listQuery,
    response: {
      200: AdminModel.admin_models_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['admin'],
      description: 'Read-only view list all installed models',
      operationId: 'admin_models_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Settings', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Settings view',
      operationId: 'admin_settings_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/admin/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SettingsRequest',
    response: { 200: 'Settings', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Settings view',
      operationId: 'admin_settings_update',
      security: [{ authentik: [] }],
    },
  })
  .patch('/admin/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PatchedSettingsRequest',
    response: { 200: 'Settings', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Settings view',
      operationId: 'admin_settings_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/system', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfo', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Get system information.',
      operationId: 'admin_system_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .post('/admin/system', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfo', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Get system information.',
      operationId: 'admin_system_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Version', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'Get running and latest version.',
      operationId: 'admin_version_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/version/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.admin_version_history_listQuery,
    response: {
      200: AdminModel.admin_version_history_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['admin'],
      description: 'VersionHistory Viewset',
      operationId: 'admin_version_history_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/admin/version/history/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.admin_version_history_retrieveParams,
    response: { 200: 'VersionHistory', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['admin'],
      description: 'VersionHistory Viewset',
      operationId: 'admin_version_history_retrieve',
      security: [{ authentik: [] }],
    },
  })
