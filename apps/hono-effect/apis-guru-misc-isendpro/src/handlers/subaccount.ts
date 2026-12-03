import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SubaccountAddRequestSchema, SubaccountRequestSchema } from '../components'

export const subaccountHandler = new Hono()
  .put(
    '/subaccount',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccount',
    sValidator('json', Schema.toStandardSchemaV1(SubaccountAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
