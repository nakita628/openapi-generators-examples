import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(AppSchema)) } },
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
          content: { 'application/json': { schema: resolver(z.array(FileListSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        manageable_only: z.stringbool().default(false).exactOptional(),
        search: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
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
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        usage: UsageEnumSchema.default('media').exactOptional(),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(z.array(UsedBySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', z.object({ name: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(AppSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        filter_has_attributes: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(VersionHistorySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        build: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        version: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
