import { Hono } from 'hono'
import {
  postPartnerCustomerCreateHandler,
  postPartnerCustomerGetHandler,
  postPartnerCustomerEnableHandler,
  postPartnerCustomerRemoveHandler,
  postPartnerCustomerOauthInstitutionsGetHandler,
} from '../routes'

export const partnerHandler = new Hono()
  .post(
    '/partner/customer/create',
    postPartnerCustomerCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/partner/customer/get',
    postPartnerCustomerGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/partner/customer/enable',
    postPartnerCustomerEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/partner/customer/remove',
    postPartnerCustomerRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/partner/customer/oauth_institutions/get',
    postPartnerCustomerOauthInstitutionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
