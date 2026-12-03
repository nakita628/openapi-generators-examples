import { Hono } from 'hono'
import {
  postV1p1beta1FilesAnnotateHandler,
  postV1p1beta1FilesAsyncBatchAnnotateHandler,
  postV1p1beta1ImagesAnnotateHandler,
  postV1p1beta1ImagesAsyncBatchAnnotateHandler,
  postV1p1beta1ParentFilesAnnotateHandler,
  postV1p1beta1ParentFilesAsyncBatchAnnotateHandler,
  postV1p1beta1ParentImagesAnnotateHandler,
  postV1p1beta1ParentImagesAsyncBatchAnnotateHandler,
} from '../routes'

export const v1p1beta1Handler = new Hono()
  .post(
    '/v1p1beta1/files:annotate',
    postV1p1beta1FilesAnnotateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p1beta1/files:asyncBatchAnnotate',
    postV1p1beta1FilesAsyncBatchAnnotateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p1beta1/images:annotate',
    postV1p1beta1ImagesAnnotateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p1beta1/images:asyncBatchAnnotate',
    postV1p1beta1ImagesAsyncBatchAnnotateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p1beta1/:parent/files:annotate',
    postV1p1beta1ParentFilesAnnotateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p1beta1/:parent/files:asyncBatchAnnotate',
    postV1p1beta1ParentFilesAsyncBatchAnnotateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p1beta1/:parent/images:annotate',
    postV1p1beta1ParentImagesAnnotateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p1beta1/:parent/images:asyncBatchAnnotate',
    postV1p1beta1ParentImagesAsyncBatchAnnotateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
