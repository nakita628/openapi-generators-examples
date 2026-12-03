import { Hono } from 'hono'
import {
  getTrackingFieldsHandler,
  postTrackingFieldsHandler,
  getTrackingFieldsFieldIdHandler,
  deleteTrackingFieldsFieldIdHandler,
  patchTrackingFieldsFieldIdHandler,
} from '../routes'

export const trackingFieldsHandler = new Hono()
  .get(
    '/tracking_fields',
    getTrackingFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tracking_fields',
    postTrackingFieldsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracking_fields/:fieldId',
    getTrackingFieldsFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tracking_fields/:fieldId',
    deleteTrackingFieldsFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tracking_fields/:fieldId',
    patchTrackingFieldsFieldIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
