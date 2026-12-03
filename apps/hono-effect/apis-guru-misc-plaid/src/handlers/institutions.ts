import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetRequestSchema,
  InstitutionsSearchRequestSchema,
} from '../components'

export const institutionsHandler = new Hono()
  .post(
    '/institutions/get',
    sValidator('json', Schema.toStandardSchemaV1(InstitutionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/institutions/get_by_id',
    sValidator('json', Schema.toStandardSchemaV1(InstitutionsGetByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/institutions/search',
    sValidator('json', Schema.toStandardSchemaV1(InstitutionsSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
