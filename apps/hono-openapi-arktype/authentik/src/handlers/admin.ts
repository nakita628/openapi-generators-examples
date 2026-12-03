import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AppSchema,
  FileListSchema,
  FileUploadRequestSchema,
  PatchedSettingsRequestSchema,
  SettingsSchema,
  SettingsRequestSchema,
  SystemInfoSchema,
  UsageEnumSchema,
  UsedBySchema,
  VersionSchema,
  VersionHistorySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/apps/',
    describeRoute({
      operationId: 'admin_apps_list',
      description: 'Read-only view list all installed apps',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AppSchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/file/',
    describeRoute({
      operationId: 'admin_file_list',
      description: 'List files from storage backend.',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(FileListSchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'manageable_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'usage?': UsageEnumSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/file/',
    describeRoute({
      operationId: 'admin_file_create',
      description: 'Upload file to storage backend.',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('form', FileUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/file/',
    describeRoute({
      operationId: 'admin_file_destroy',
      description: 'Delete file from storage backend.',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', type({ 'name?': 'string', 'usage?': UsageEnumSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/file/used_by/',
    describeRoute({
      operationId: 'admin_file_used_by_list',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/models/',
    describeRoute({
      operationId: 'admin_models_list',
      description: 'Read-only view list all installed models',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AppSchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'filter_has_attributes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/settings/',
    describeRoute({
      operationId: 'admin_settings_retrieve',
      description: 'Settings view',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/settings/',
    describeRoute({
      operationId: 'admin_settings_update',
      description: 'Settings view',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', SettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/settings/',
    describeRoute({
      operationId: 'admin_settings_partial_update',
      description: 'Settings view',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PatchedSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/system/',
    describeRoute({
      operationId: 'admin_system_retrieve',
      description: 'Get system information.',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SystemInfoSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/system/',
    describeRoute({
      operationId: 'admin_system_create',
      description: 'Get system information.',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SystemInfoSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/',
    describeRoute({
      operationId: 'admin_version_retrieve',
      description: 'Get running and latest version.',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VersionSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/history/',
    describeRoute({
      operationId: 'admin_version_history_list',
      description: 'VersionHistory Viewset',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(VersionHistorySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'build?': 'string',
        'ordering?': 'string',
        'search?': 'string',
        'version?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/history/:id/',
    describeRoute({
      operationId: 'admin_version_history_retrieve',
      description: 'VersionHistory Viewset',
      tags: ['admin'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VersionHistorySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
