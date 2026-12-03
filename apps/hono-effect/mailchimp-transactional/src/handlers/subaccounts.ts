import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsListRequestSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsUpdateRequestSchema,
} from '../components'

export const subaccountsHandler = new Hono()
  .post(
    '/subaccounts/list',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/add',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/info',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountsInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/update',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/delete',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/pause',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountsPauseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccounts/resume',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountsResumeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
