import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

export const enrichmentHandler = new Hono()
  .post(
    '/enrichment/annotatedGenes',
    sValidator('json', Schema.toStandardSchemaV1(EnrichmentGeneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/data',
    sValidator('json', Schema.toStandardSchemaV1(EnrichmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
