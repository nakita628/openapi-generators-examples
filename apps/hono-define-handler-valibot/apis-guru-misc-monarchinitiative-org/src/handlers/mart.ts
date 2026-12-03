import { Hono } from 'hono'
import {
  getMartCaseObjectCategoryTaxonHandler,
  getMartDiseaseObjectCategoryTaxonHandler,
  getMartGeneObjectCategoryTaxonHandler,
  getMartOrthologTaxon1Taxon2Handler,
  getMartParalogTaxon1Taxon2Handler,
} from '../routes'

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    getMartCaseObjectCategoryTaxonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mart/disease/:object_category/:taxon',
    getMartDiseaseObjectCategoryTaxonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mart/gene/:object_category/:taxon',
    getMartGeneObjectCategoryTaxonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    getMartOrthologTaxon1Taxon2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    getMartParalogTaxon1Taxon2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
