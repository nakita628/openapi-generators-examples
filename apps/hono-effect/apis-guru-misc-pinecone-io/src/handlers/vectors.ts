import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  DeleteRequestSchema,
  FetchRequestSchema,
  UpdateRequestSchema,
  UpsertRequestSchema,
} from '../components'

export const vectorsHandler = new Hono()
  .post(
    '/vectors/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vectors/fetch',
    sValidator('json', Schema.toStandardSchemaV1(FetchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vectors/update',
    sValidator('json', Schema.toStandardSchemaV1(UpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vectors/upsert',
    sValidator('json', Schema.toStandardSchemaV1(UpsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
