import { Hono } from 'hono'
import {
  getAgrAffectedGenomicModelsTaxonIdHandler,
  getAgrAllelesTaxonIdHandler,
  getAgrExpressionTaxonIdHandler,
  getAgrPhenotypesTaxonIdHandler,
  getAgrVariantsTaxonIdHandler,
  getAgrTaxonIdHandler,
} from '../routes'

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    getAgrAffectedGenomicModelsTaxonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agr/alleles/:taxonId',
    getAgrAllelesTaxonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agr/expression/:taxonId',
    getAgrExpressionTaxonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agr/phenotypes/:taxonId',
    getAgrPhenotypesTaxonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agr/variants/:taxonId',
    getAgrVariantsTaxonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agr/:taxonId',
    getAgrTaxonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
