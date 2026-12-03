import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionResponseSchema,
  AssetFileMetadataSchema,
  FileExtractRequestSchema,
  TaskLocatorSchema,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskLocatorSchema)),
              example: null,
            },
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
    validator('json', toStandardSchemaV1(FileExtractRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ActionResponseSchema)),
              example: null,
            },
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
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          environment: Type.String({ examples: [null] }),
          path: Type.String({ pattern: '.+', examples: [null] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetFileMetadataSchema)),
              example: null,
            },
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
      toStandardSchemaV1(
        Type.Object({
          environment: Type.String({ examples: [null] }),
          path: Type.String({ pattern: '.+', examples: [null] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          { file: Type.Optional(Type.String({ examples: [null] })) },
          { examples: [null] },
        ),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetFileMetadataSchema)),
              example: null,
            },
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
      toStandardSchemaV1(
        Type.Object({
          environment: Type.String({ examples: [null] }),
          path: Type.String({ pattern: '.+', examples: [null] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          { file: Type.Optional(Type.String({ examples: [null] })) },
          { examples: [null] },
        ),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          environment: Type.String({ examples: [null] }),
          path: Type.String({ pattern: '.+', examples: [null] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetFileMetadataSchema)),
              example: null,
            },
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
      toStandardSchemaV1(
        Type.Object({
          environment: Type.String({ examples: [null] }),
          path: Type.String({ pattern: '.+', examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ properties: Type.Optional(Type.String({ examples: [null] })) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          environment: Type.String({ pattern: '.+', examples: [null] }),
          path: Type.String({ pattern: '.+', examples: [null] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          { file: Type.Optional(Type.String({ examples: [null] })) },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
