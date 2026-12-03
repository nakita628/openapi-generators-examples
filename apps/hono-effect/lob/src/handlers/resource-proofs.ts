import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ResPrfIdSchema,
  ResourceProofUpdatableSchema,
  ResourceProofEditableSchema,
} from '../components'

export const resourceProofsHandler = new Hono()
  .get(
    '/resource_proofs/:res_prf_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ res_prf_id: ResPrfIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resource_proofs/:res_prf_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ res_prf_id: ResPrfIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(ResourceProofUpdatableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/resource_proofs',
    sValidator('json', Schema.toStandardSchemaV1(ResourceProofEditableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
