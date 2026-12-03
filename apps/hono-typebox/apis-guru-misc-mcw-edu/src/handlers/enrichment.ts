import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

export const enrichmentHandler = new Hono()
  .post('/enrichment/annotatedGenes', tbValidator('json', EnrichmentGeneRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/enrichment/data', tbValidator('json', EnrichmentRequestSchema), (c) => { throw new Error('Not implemented') })
