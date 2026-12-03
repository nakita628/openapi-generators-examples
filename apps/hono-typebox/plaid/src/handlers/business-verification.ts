import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationGetRequestSchema,
} from '../components'

export const businessVerificationHandler = new Hono()
  .post(
    '/business_verification/get',
    tbValidator('json', BusinessVerificationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_verification/create',
    tbValidator('json', BusinessVerificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
