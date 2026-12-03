import { Hono } from 'hono'
import {
  getImportsImagesHandler,
  postImportsImagesHandler,
  getImportsImagesOperationIdHandler,
  deleteImportsImagesOperationIdHandler,
  getImportsImagesOperationIdDockerfileHandler,
  postImportsImagesOperationIdDockerfileHandler,
  getImportsImagesOperationIdImageConfigHandler,
  postImportsImagesOperationIdImageConfigHandler,
  getImportsImagesOperationIdManifestHandler,
  postImportsImagesOperationIdManifestHandler,
  getImportsImagesOperationIdPackagesHandler,
  postImportsImagesOperationIdPackagesHandler,
  getImportsImagesOperationIdParentManifestHandler,
  postImportsImagesOperationIdParentManifestHandler,
} from '../routes'

export const importsHandler = new Hono()
  .get(
    '/imports/images',
    getImportsImagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/images',
    postImportsImagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/imports/images/:operation_id',
    getImportsImagesOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/imports/images/:operation_id',
    deleteImportsImagesOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/imports/images/:operation_id/dockerfile',
    getImportsImagesOperationIdDockerfileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/images/:operation_id/dockerfile',
    postImportsImagesOperationIdDockerfileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/imports/images/:operation_id/image_config',
    getImportsImagesOperationIdImageConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/images/:operation_id/image_config',
    postImportsImagesOperationIdImageConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/imports/images/:operation_id/manifest',
    getImportsImagesOperationIdManifestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/images/:operation_id/manifest',
    postImportsImagesOperationIdManifestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/imports/images/:operation_id/packages',
    getImportsImagesOperationIdPackagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/images/:operation_id/packages',
    postImportsImagesOperationIdPackagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/imports/images/:operation_id/parent_manifest',
    getImportsImagesOperationIdParentManifestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/imports/images/:operation_id/parent_manifest',
    postImportsImagesOperationIdParentManifestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
