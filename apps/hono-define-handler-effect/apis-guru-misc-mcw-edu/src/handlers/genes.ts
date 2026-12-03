import { Hono } from 'hono'
import {
  getGenesAffyIdAffyIdSpeciesTypeKeyHandler,
  getGenesAliasAliasSymbolSpeciesTypeKeyHandler,
  getGenesAlleleRgdIdHandler,
  postGenesAnnotationHandler,
  getGenesAnnotationAccIdHandler,
  getGenesAnnotationAccIdSpeciesTypeKeyHandler,
  getGenesKeywordKeywordSpeciesTypeKeyHandler,
  getGenesMapMapKeyHandler,
  getGenesMappedChrStartStopMapKeyHandler,
  postGenesOrthologsHandler,
  getGenesOrthologsRgdIdHandler,
  getGenesRegionChrStartStopMapKeyHandler,
  getGenesSpeciesSpeciesTypeKeyHandler,
  getGenesChrStartStopMapKeyHandler,
  getGenesRgdIdHandler,
  getGenesSymbolSpeciesTypeKeyHandler,
} from '../routes'

export const genesHandler = new Hono()
  .get(
    '/genes/affyId/:affyId/:speciesTypeKey',
    getGenesAffyIdAffyIdSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/alias/:aliasSymbol/:speciesTypeKey',
    getGenesAliasAliasSymbolSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/allele/:rgdId',
    getGenesAlleleRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/genes/annotation',
    postGenesAnnotationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/annotation/:accId',
    getGenesAnnotationAccIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/annotation/:accId/:speciesTypeKey',
    getGenesAnnotationAccIdSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/keyword/:keyword/:speciesTypeKey',
    getGenesKeywordKeywordSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/map/:mapKey',
    getGenesMapMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/mapped/:chr/:start/:stop/:mapKey',
    getGenesMappedChrStartStopMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/genes/orthologs',
    postGenesOrthologsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/orthologs/:rgdId',
    getGenesOrthologsRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/region/:chr/:start/:stop/:mapKey',
    getGenesRegionChrStartStopMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/species/:speciesTypeKey',
    getGenesSpeciesSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/:chr/:start/:stop/:mapKey',
    getGenesChrStartStopMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/:rgdId',
    getGenesRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genes/:symbol/:speciesTypeKey',
    getGenesSymbolSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
