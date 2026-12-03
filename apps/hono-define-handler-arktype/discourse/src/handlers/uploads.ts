import { Hono } from 'hono'
import {
  postUploadsGeneratePresignedPutJsonHandler,
  postUploadsCompleteExternalUploadJsonHandler,
  postUploadsCreateMultipartJsonHandler,
  postUploadsBatchPresignMultipartPartsJsonHandler,
  postUploadsAbortMultipartJsonHandler,
  postUploadsCompleteMultipartJsonHandler,
} from '../routes'

export const uploadsHandler = new Hono()
  .post(
    '/uploads/generate-presigned-put.json',
    postUploadsGeneratePresignedPutJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/complete-external-upload.json',
    postUploadsCompleteExternalUploadJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/create-multipart.json',
    postUploadsCreateMultipartJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/batch-presign-multipart-parts.json',
    postUploadsBatchPresignMultipartPartsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/abort-multipart.json',
    postUploadsAbortMultipartJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/complete-multipart.json',
    postUploadsCompleteMultipartJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
