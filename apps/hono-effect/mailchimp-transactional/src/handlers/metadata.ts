import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataUpdateRequestSchema,
} from '../components'

export const metadataHandler = new Hono()
  .post(
    '/metadata/list',
    sValidator('json', Schema.toStandardSchemaV1(MetadataListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/add',
    sValidator('json', Schema.toStandardSchemaV1(MetadataAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/update',
    sValidator('json', Schema.toStandardSchemaV1(MetadataUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/delete',
    sValidator('json', Schema.toStandardSchemaV1(MetadataDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
