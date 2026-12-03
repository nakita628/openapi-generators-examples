import { Hono } from 'hono'
import { postEnrichmentAnnotatedGenesHandler, postEnrichmentDataHandler } from '../routes'

export const enrichmentHandler = new Hono()
  .post(
    '/enrichment/annotatedGenes',
    postEnrichmentAnnotatedGenesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/enrichment/data',
    postEnrichmentDataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
