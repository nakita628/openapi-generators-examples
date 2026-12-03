import { Hono } from 'hono'
import {
  getV1beta1AlertsHandler,
  getV1beta1AlertsAlertIdHandler,
  deleteV1beta1AlertsAlertIdHandler,
  getV1beta1AlertsAlertIdFeedbackHandler,
  postV1beta1AlertsAlertIdFeedbackHandler,
  getV1beta1AlertsAlertIdMetadataHandler,
  postV1beta1AlertsAlertIdUndeleteHandler,
  postV1beta1AlertsBatchDeleteHandler,
  postV1beta1AlertsBatchUndeleteHandler,
  getV1beta1SettingsHandler,
  patchV1beta1SettingsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/alerts',
    getV1beta1AlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/alerts/:alertId',
    getV1beta1AlertsAlertIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/alerts/:alertId',
    deleteV1beta1AlertsAlertIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/alerts/:alertId/feedback',
    getV1beta1AlertsAlertIdFeedbackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/alerts/:alertId/feedback',
    postV1beta1AlertsAlertIdFeedbackHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/alerts/:alertId/metadata',
    getV1beta1AlertsAlertIdMetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/alerts/:alertId:undelete',
    postV1beta1AlertsAlertIdUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/alerts:batchDelete',
    postV1beta1AlertsBatchDeleteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/alerts:batchUndelete',
    postV1beta1AlertsBatchUndeleteHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/settings',
    getV1beta1SettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/settings',
    patchV1beta1SettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
