import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  PartnerCustomerCreateRequestSchema,
  PartnerCustomerGetRequestSchema,
  PartnerCustomerEnableRequestSchema,
  PartnerCustomerRemoveRequestSchema,
  PartnerCustomerOAuthInstitutionsGetRequestSchema,
} from '../components'

export const partnerHandler = new Hono()
  .post(
    '/partner/customer/create',
    sValidator('json', PartnerCustomerCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/partner/customer/get', sValidator('json', PartnerCustomerGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/partner/customer/enable',
    sValidator('json', PartnerCustomerEnableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/remove',
    sValidator('json', PartnerCustomerRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/oauth_institutions/get',
    sValidator('json', PartnerCustomerOAuthInstitutionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
