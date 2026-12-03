import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(PartnerCustomerCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/get',
    sValidator('json', Schema.toStandardSchemaV1(PartnerCustomerGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/enable',
    sValidator('json', Schema.toStandardSchemaV1(PartnerCustomerEnableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/remove',
    sValidator('json', Schema.toStandardSchemaV1(PartnerCustomerRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/oauth_institutions/get',
    sValidator('json', Schema.toStandardSchemaV1(PartnerCustomerOAuthInstitutionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
