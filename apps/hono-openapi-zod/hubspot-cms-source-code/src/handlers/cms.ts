import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ActionResponseSchema,
  AssetFileMetadataSchema,
  FileExtractRequestSchema,
  TaskLocatorSchema,
  ErrorResponse,
} from '../components'

export const cmsHandler = new Hono()
  .post(
    '/cms/source-code/2026-09/extract/async',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Extract a zip file',
      description:
        'Extract a zip file in the developer file system. Extraction status can be checked with the `/extract/async/tasks/taskId/status` endpoint below.',
      operationId: 'post-/cms/source-code/2026-09/extract/async_doAsync',
      responses: {
        '202': {
          description: 'accepted',
          content: { 'application/json': { schema: resolver(TaskLocatorSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.source_code.write'] },
      ],
    }),
    validator('json', FileExtractRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/extract/async/tasks/:taskId/status',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Get extraction status',
      description:
        'Get the status of an extraction by the `taskId` returned from the initial `extract/async` request.',
      operationId:
        'get-/cms/source-code/2026-09/extract/async/tasks/{taskId}/status_getAsyncStatus',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(ActionResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.source_code.write'] },
      ],
    }),
    validator(
      'param',
      z.object({
        taskId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/content/:path',
    describeRoute({
      tags: ['Basic'],
      summary: 'Download a file',
      description:
        'Downloads the byte contents of the file at the specified path in the specified environment.',
      operationId: 'get-/cms/source-code/2026-09/{environment}/content/{path}_download',
      responses: { default: ErrorResponse },
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cms/source-code/2026-09/:environment/content/:path',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create or update a file',
      description:
        'Upserts a file at the specified path in the specified environment. Accepts multipart/form-data content type.',
      operationId: 'put-/cms/source-code/2026-09/{environment}/content/{path}_createOrUpdate',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(AssetFileMetadataSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cms.source_code.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'form',
      z
        .object({
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/content/:path',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Create a file',
      description:
        'Creates a file at the specified path in the specified environment. Accepts multipart/form-data content type. Throws an error if a file already exists at the specified path.',
      operationId: 'post-/cms/source-code/2026-09/{environment}/content/{path}_create',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(AssetFileMetadataSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      deprecated: true,
      security: [
        { oauth2: ['cms.source_code.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'form',
      z
        .object({
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cms/source-code/2026-09/:environment/content/:path',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a file',
      description: 'Deletes the file at the specified path in the specified environment.',
      operationId: 'delete-/cms/source-code/2026-09/{environment}/content/{path}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['cms.source_code.write'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cms/source-code/2026-09/:environment/metadata/:path',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get the metadata for a file',
      description:
        'Gets the metadata object for the file at the specified path in the specified environment.',
      operationId: 'get-/cms/source-code/2026-09/{environment}/metadata/{path}_get',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(AssetFileMetadataSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    }),
    validator(
      'param',
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'query',
      z.object({
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/source-code/2026-09/:environment/validate/:path',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Validate the contents of a file',
      description:
        'Validates the file contents passed to the endpoint given a specified path and environment. Accepts multipart/form-data content type.',
      operationId: 'post-/cms/source-code/2026-09/{environment}/validate/{path}_doValidate',
      responses: { default: ErrorResponse },
      security: [
        { oauth2: ['cms.source_code.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
        { oauth2: ['cms.source_code.write'] },
      ],
    }),
    validator(
      'param',
      z.object({
        environment: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'form',
      z
        .object({
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
