import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

export const enrichmentHandler = new Hono()
  .post('/enrichment/annotatedGenes', sValidator('json', EnrichmentGeneRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/enrichment/data', sValidator('json', EnrichmentRequestSchema), (c) => { throw new Error('Not implemented') })
