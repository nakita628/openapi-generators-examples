import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationGetRequestSchema,
} from '../components'

export const businessVerificationHandler = new Hono()
  .post(
    '/business_verification/get',
    sValidator('json', BusinessVerificationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_verification/create',
    sValidator('json', BusinessVerificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
