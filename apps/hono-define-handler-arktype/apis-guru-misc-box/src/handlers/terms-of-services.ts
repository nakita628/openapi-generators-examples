import { Hono } from 'hono'
import {
  getTermsOfServicesHandler,
  postTermsOfServicesHandler,
  getTermsOfServicesTermsOfServiceIdHandler,
  putTermsOfServicesTermsOfServiceIdHandler,
} from '../routes'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    getTermsOfServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/terms_of_services',
    postTermsOfServicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    getTermsOfServicesTermsOfServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    putTermsOfServicesTermsOfServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
