import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AllowlistsAddRequestSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsListRequestSchema,
} from '../components'

export const allowlistsHandler = new Hono()
  .post(
    '/allowlists/add',
    sValidator('json', Schema.toStandardSchemaV1(AllowlistsAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allowlists/list',
    sValidator('json', Schema.toStandardSchemaV1(AllowlistsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allowlists/delete',
    sValidator('json', Schema.toStandardSchemaV1(AllowlistsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
