import { Hono } from 'hono'
import {
  getTermsOfServiceUserStatusesHandler,
  postTermsOfServiceUserStatusesHandler,
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdHandler,
} from '../routes'

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    getTermsOfServiceUserStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/terms_of_service_user_statuses',
    postTermsOfServiceUserStatusesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    putTermsOfServiceUserStatusesTermsOfServiceUserStatusIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
