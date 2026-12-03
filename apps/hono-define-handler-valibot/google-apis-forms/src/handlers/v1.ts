import { Hono } from 'hono'
import {
  postV1FormsHandler,
  getV1FormsFormIdHandler,
  getV1FormsFormIdResponsesHandler,
  getV1FormsFormIdResponsesResponseIdHandler,
  getV1FormsFormIdWatchesHandler,
  postV1FormsFormIdWatchesHandler,
  deleteV1FormsFormIdWatchesWatchIdHandler,
  postV1FormsFormIdWatchesWatchIdRenewHandler,
  postV1FormsFormIdBatchUpdateHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/forms',
    postV1FormsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/forms/:formId',
    getV1FormsFormIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/forms/:formId/responses',
    getV1FormsFormIdResponsesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/forms/:formId/responses/:responseId',
    getV1FormsFormIdResponsesResponseIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/forms/:formId/watches',
    getV1FormsFormIdWatchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forms/:formId/watches',
    postV1FormsFormIdWatchesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/forms/:formId/watches/:watchId',
    deleteV1FormsFormIdWatchesWatchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forms/:formId/watches/:watchId:renew',
    postV1FormsFormIdWatchesWatchIdRenewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forms/:formId:batchUpdate',
    postV1FormsFormIdBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
