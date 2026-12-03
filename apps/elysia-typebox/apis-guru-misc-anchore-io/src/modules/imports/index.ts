import { Elysia, t } from 'elysia'
import {
  ImageImportContentResponseSchema,
  ImageImportOperationSchema,
  ImageImportsSchema,
  ImagePackageManifestSchema,
  ImportContentDigestListSchema,
  ImportDescriptorSchema,
  ImportDistributionSchema,
  ImportPackageSchema,
  ImportPackageLocationSchema,
  ImportPackageRelationshipSchema,
  ImportSchemaSchema,
  ImportSourceSchema,
} from '../../components/schemas'
import { ImportsModel } from './model'

export const imports = new Elysia()
  .model({
    ImageImportContentResponse: ImageImportContentResponseSchema,
    ImageImportOperation: ImageImportOperationSchema,
    ImageImports: ImageImportsSchema,
    ImagePackageManifest: ImagePackageManifestSchema,
    ImportContentDigestList: ImportContentDigestListSchema,
    ImportDescriptor: ImportDescriptorSchema,
    ImportDistribution: ImportDistributionSchema,
    ImportPackage: ImportPackageSchema,
    ImportPackageLocation: ImportPackageLocationSchema,
    ImportPackageRelationship: ImportPackageRelationshipSchema,
    ImportSchema: ImportSchemaSchema,
    ImportSource: ImportSourceSchema,
  })
  .get('/imports/images', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ImageImports', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Lists in-progress imports',
      operationId: 'list_operations',
    },
  })
  .post('/imports/images', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ImageImportOperation', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Begin the import of an image analyzed by Syft into the system',
      operationId: 'create_operation',
    },
  })
  .get('/imports/images/:operation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.get_operationParams,
    response: { 200: 'ImageImportOperation', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Get detail on a single import',
      operationId: 'get_operation',
    },
  })
  .delete('/imports/images/:operation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.invalidate_operationParams,
    response: { 200: 'ImageImportOperation', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Invalidate operation ID so it can be garbage collected',
      operationId: 'invalidate_operation',
    },
  })
  .get('/imports/images/:operation_id/dockerfile', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.list_import_dockerfilesParams,
    response: { 200: 'ImportContentDigestList', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'List uploaded dockerfiles',
      operationId: 'list_import_dockerfiles',
    },
  })
  .post('/imports/images/:operation_id/dockerfile', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.import_image_dockerfileParams,
    response: { 200: 'ImageImportContentResponse', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Begin the import of an image analyzed by Syft into the system',
      operationId: 'import_image_dockerfile',
    },
  })
  .get('/imports/images/:operation_id/image_config', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.list_import_image_configsParams,
    response: { 200: 'ImportContentDigestList', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'List uploaded image configs',
      operationId: 'list_import_image_configs',
    },
  })
  .post('/imports/images/:operation_id/image_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.import_image_configParams,
    body: ImportsModel.import_image_configBody,
    response: { 200: 'ImageImportContentResponse', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Import a docker or OCI image config to associate with the image',
      operationId: 'import_image_config',
    },
  })
  .get('/imports/images/:operation_id/manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.list_import_image_manifestsParams,
    response: { 200: 'ImportContentDigestList', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'List uploaded image manifests',
      operationId: 'list_import_image_manifests',
    },
  })
  .post('/imports/images/:operation_id/manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.import_image_manifestParams,
    response: { 200: 'ImageImportContentResponse', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Import a docker or OCI distribution manifest to associate with the image',
      operationId: 'import_image_manifest',
    },
  })
  .get('/imports/images/:operation_id/packages', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.list_import_packagesParams,
    response: { 200: 'ImportContentDigestList', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'List uploaded package manifests',
      operationId: 'list_import_packages',
    },
  })
  .post('/imports/images/:operation_id/packages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.import_image_packagesParams,
    body: 'ImagePackageManifest',
    response: { 200: 'ImageImportContentResponse', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Begin the import of an image analyzed by Syft into the system',
      operationId: 'import_image_packages',
    },
  })
  .get('/imports/images/:operation_id/parent_manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.list_import_parent_manifestsParams,
    response: { 200: 'ImportContentDigestList', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'List uploaded parent manifests (manifest lists for a tag)',
      operationId: 'list_import_parent_manifests',
    },
  })
  .post('/imports/images/:operation_id/parent_manifest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.import_image_parent_manifestParams,
    response: { 200: 'ImageImportContentResponse', 500: t.Void() },
    detail: {
      tags: ['Imports'],
      summary: 'Import a docker or OCI distribution manifest list to associate with the image',
      operationId: 'import_image_parent_manifest',
    },
  })
