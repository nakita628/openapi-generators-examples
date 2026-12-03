import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ImageImportContentResponseSchema,
  ImageImportOperationSchema,
  ImageImportsSchema,
  ImagePackageManifestSchema,
  ImportContentDigestListSchema,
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

export const importsHandler = new Hono()
  .get(
    '/imports/images',
    describeRoute({
      operationId: 'list_operations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageImportsSchema)) },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Lists in-progress imports',
      tags: ['Imports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images',
    describeRoute({
      operationId: 'create_operation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportOperationSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Begin the import of an image analyzed by Syft into the system',
      tags: ['Imports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id',
    describeRoute({
      operationId: 'get_operation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportOperationSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Get detail on a single import',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/images/:operation_id',
    describeRoute({
      operationId: 'invalidate_operation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportOperationSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Invalidate operation ID so it can be garbage collected',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/dockerfile',
    describeRoute({
      operationId: 'list_import_dockerfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportContentDigestListSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'List uploaded dockerfiles',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/dockerfile',
    describeRoute({
      operationId: 'import_image_dockerfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportContentResponseSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Begin the import of an image analyzed by Syft into the system',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/image_config',
    describeRoute({
      operationId: 'list_import_image_configs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportContentDigestListSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'List uploaded image configs',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/image_config',
    describeRoute({
      operationId: 'import_image_config',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportContentResponseSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Import a docker or OCI image config to associate with the image',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/manifest',
    describeRoute({
      operationId: 'list_import_image_manifests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportContentDigestListSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'List uploaded image manifests',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/manifest',
    describeRoute({
      operationId: 'import_image_manifest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportContentResponseSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Import a docker or OCI distribution manifest to associate with the image',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/packages',
    describeRoute({
      operationId: 'list_import_packages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportContentDigestListSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'List uploaded package manifests',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/packages',
    describeRoute({
      operationId: 'import_image_packages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportContentResponseSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Begin the import of an image analyzed by Syft into the system',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ImagePackageManifestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/imports/images/:operation_id/parent_manifest',
    describeRoute({
      operationId: 'list_import_parent_manifests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportContentDigestListSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'List uploaded parent manifests (manifest lists for a tag)',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/images/:operation_id/parent_manifest',
    describeRoute({
      operationId: 'import_image_parent_manifest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImageImportContentResponseSchema)),
            },
          },
          description: 'success',
        },
        '500': { description: 'Internal Error' },
      },
      summary: 'Import a docker or OCI distribution manifest list to associate with the image',
      tags: ['Imports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ operation_id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
