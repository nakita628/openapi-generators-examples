import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
} from '../components'

export const exportsHandler = new Hono()
  .post(
    '/exports/info',
    sValidator('json', Schema.toStandardSchemaV1(ExportsInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/list',
    sValidator('json', Schema.toStandardSchemaV1(ExportsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/rejects',
    sValidator('json', Schema.toStandardSchemaV1(ExportsRejectsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/whitelist',
    sValidator('json', Schema.toStandardSchemaV1(ExportsWhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/allowlist',
    sValidator('json', Schema.toStandardSchemaV1(ExportsAllowlistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/activity',
    sValidator('json', Schema.toStandardSchemaV1(ExportsActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
