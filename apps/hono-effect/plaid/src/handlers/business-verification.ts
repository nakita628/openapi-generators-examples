import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationGetRequestSchema,
} from '../components'

export const businessVerificationHandler = new Hono()
  .post(
    '/business_verification/get',
    sValidator('json', Schema.toStandardSchemaV1(BusinessVerificationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_verification/create',
    sValidator('json', Schema.toStandardSchemaV1(BusinessVerificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
