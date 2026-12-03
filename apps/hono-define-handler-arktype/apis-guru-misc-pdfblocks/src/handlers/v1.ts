import { Hono } from 'hono'
import {
  postV1AddPasswordHandler,
  postV1AddRestrictionsHandler,
  postV1AddWatermarkImageHandler,
  postV1AddWatermarkTextHandler,
  postV1ExtractPagesHandler,
  postV1MergeDocumentsHandler,
  postV1RemovePagesHandler,
  postV1RemovePasswordHandler,
  postV1RemoveRestrictionsHandler,
  postV1RemoveSignaturesHandler,
  postV1ReversePagesHandler,
  postV1RotatePagesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/add_password',
    postV1AddPasswordHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/add_restrictions',
    postV1AddRestrictionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/add_watermark/image',
    postV1AddWatermarkImageHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/add_watermark/text',
    postV1AddWatermarkTextHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/extract_pages',
    postV1ExtractPagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/merge_documents',
    postV1MergeDocumentsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/remove_pages',
    postV1RemovePagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/remove_password',
    postV1RemovePasswordHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/remove_restrictions',
    postV1RemoveRestrictionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/remove_signatures',
    postV1RemoveSignaturesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reverse_pages',
    postV1ReversePagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rotate_pages',
    postV1RotatePagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
