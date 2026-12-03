import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeltaCommitSchema, DeltaGetCommitsSchema } from '../components'

export const deltaHandler = new Hono()
  .get(
    '/delta/preview/commits',
    sValidator('json', Schema.toStandardSchemaV1(DeltaGetCommitsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delta/preview/commits',
    sValidator('json', Schema.toStandardSchemaV1(DeltaCommitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
