import { Hono } from 'hono'
import {
  postSignatureRequestBulkCreateEmbeddedWithTemplateHandler,
  postSignatureRequestBulkSendWithTemplateHandler,
  postSignatureRequestCancelSignatureRequestIdHandler,
  postSignatureRequestCreateEmbeddedHandler,
  postSignatureRequestCreateEmbeddedWithTemplateHandler,
  putSignatureRequestEditSignatureRequestIdHandler,
  putSignatureRequestEditEmbeddedSignatureRequestIdHandler,
  putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdHandler,
  putSignatureRequestEditWithTemplateSignatureRequestIdHandler,
  getSignatureRequestFilesSignatureRequestIdHandler,
  getSignatureRequestFilesAsDataUriSignatureRequestIdHandler,
  getSignatureRequestFilesAsFileUrlSignatureRequestIdHandler,
  getSignatureRequestSignatureRequestIdHandler,
  getSignatureRequestListHandler,
  postSignatureRequestReleaseHoldSignatureRequestIdHandler,
  postSignatureRequestRemindSignatureRequestIdHandler,
  postSignatureRequestRemoveSignatureRequestIdHandler,
  postSignatureRequestSendHandler,
  postSignatureRequestSendWithTemplateHandler,
  postSignatureRequestUpdateSignatureRequestIdHandler,
} from '../routes'

export const signatureRequestHandler = new Hono()
  .post(
    '/signature_request/bulk_create_embedded_with_template',
    postSignatureRequestBulkCreateEmbeddedWithTemplateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/bulk_send_with_template',
    postSignatureRequestBulkSendWithTemplateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/cancel/:signature_request_id',
    postSignatureRequestCancelSignatureRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/create_embedded',
    postSignatureRequestCreateEmbeddedHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/create_embedded_with_template',
    postSignatureRequestCreateEmbeddedWithTemplateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/signature_request/edit/:signature_request_id',
    putSignatureRequestEditSignatureRequestIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/signature_request/edit_embedded/:signature_request_id',
    putSignatureRequestEditEmbeddedSignatureRequestIdHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/signature_request/edit_embedded_with_template/:signature_request_id',
    putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/signature_request/edit_with_template/:signature_request_id',
    putSignatureRequestEditWithTemplateSignatureRequestIdHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/signature_request/files/:signature_request_id',
    getSignatureRequestFilesSignatureRequestIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signature_request/files_as_data_uri/:signature_request_id',
    getSignatureRequestFilesAsDataUriSignatureRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signature_request/files_as_file_url/:signature_request_id',
    getSignatureRequestFilesAsFileUrlSignatureRequestIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signature_request/:signature_request_id',
    getSignatureRequestSignatureRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/signature_request/list',
    getSignatureRequestListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/release_hold/:signature_request_id',
    postSignatureRequestReleaseHoldSignatureRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/remind/:signature_request_id',
    postSignatureRequestRemindSignatureRequestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/remove/:signature_request_id',
    postSignatureRequestRemoveSignatureRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/send',
    postSignatureRequestSendHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/send_with_template',
    postSignatureRequestSendWithTemplateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/signature_request/update/:signature_request_id',
    postSignatureRequestUpdateSignatureRequestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
