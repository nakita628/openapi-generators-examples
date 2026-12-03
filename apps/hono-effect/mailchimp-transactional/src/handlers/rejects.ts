import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  RejectsAddRequestSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListSmsRequestSchema,
} from '../components'

export const rejectsHandler = new Hono()
  .post(
    '/rejects/add',
    sValidator('json', Schema.toStandardSchemaV1(RejectsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/add-sms',
    sValidator('json', Schema.toStandardSchemaV1(RejectsAddSmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/list',
    sValidator('json', Schema.toStandardSchemaV1(RejectsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/list-sms',
    sValidator('json', Schema.toStandardSchemaV1(RejectsListSmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/delete',
    sValidator('json', Schema.toStandardSchemaV1(RejectsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rejects/delete-sms',
    sValidator('json', Schema.toStandardSchemaV1(RejectsDeleteSmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
