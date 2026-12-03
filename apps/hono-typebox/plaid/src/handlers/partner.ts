import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', PartnerCustomerCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/partner/customer/get', tbValidator('json', PartnerCustomerGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/partner/customer/enable',
    tbValidator('json', PartnerCustomerEnableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/remove',
    tbValidator('json', PartnerCustomerRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/oauth_institutions/get',
    tbValidator('json', PartnerCustomerOAuthInstitutionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
