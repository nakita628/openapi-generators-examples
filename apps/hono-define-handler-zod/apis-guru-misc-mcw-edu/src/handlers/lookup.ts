import { Hono } from 'hono'
import {
  getLookupGeneTypesHandler,
  postLookupIdMapEnsemblGeneHandler,
  getLookupIdMapEnsemblGeneRgdIdHandler,
  postLookupIdMapEnsemblProteinHandler,
  getLookupIdMapEnsemblProteinRgdIdHandler,
  postLookupIdMapEnsemblTranscriptHandler,
  getLookupIdMapEnsemblTranscriptRgdIdHandler,
  postLookupIdMapGTExHandler,
  getLookupIdMapGTExRgdIdHandler,
  postLookupIdMapGenBankNucleotideHandler,
  getLookupIdMapGenBankNucleotideRgdIdHandler,
  postLookupIdMapGenBankProteinHandler,
  getLookupIdMapGenBankProteinRgdIdHandler,
  postLookupIdMapHGNCHandler,
  getLookupIdMapHGNCRgdIdHandler,
  postLookupIdMapMGIHandler,
  getLookupIdMapMGIRgdIdHandler,
  postLookupIdMapNCBIGeneHandler,
  getLookupIdMapNCBIGeneRgdIdHandler,
  postLookupIdMapUniProtHandler,
  getLookupIdMapUniProtRgdIdHandler,
  getLookupMapsSpeciesTypeKeyHandler,
  getLookupSpeciesTypeKeysHandler,
  getLookupStandardUnitAccIdHandler,
} from '../routes'

export const lookupHandler = new Hono()
  .get(
    '/lookup/geneTypes',
    getLookupGeneTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/EnsemblGene',
    postLookupIdMapEnsemblGeneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/EnsemblGene/:rgdId',
    getLookupIdMapEnsemblGeneRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/EnsemblProtein',
    postLookupIdMapEnsemblProteinHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/EnsemblProtein/:rgdId',
    getLookupIdMapEnsemblProteinRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/EnsemblTranscript',
    postLookupIdMapEnsemblTranscriptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/EnsemblTranscript/:rgdId',
    getLookupIdMapEnsemblTranscriptRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/GTEx',
    postLookupIdMapGTExHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/GTEx/:rgdId',
    getLookupIdMapGTExRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/GenBankNucleotide',
    postLookupIdMapGenBankNucleotideHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/GenBankNucleotide/:rgdId',
    getLookupIdMapGenBankNucleotideRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/GenBankProtein',
    postLookupIdMapGenBankProteinHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/GenBankProtein/:rgdId',
    getLookupIdMapGenBankProteinRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/HGNC',
    postLookupIdMapHGNCHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/HGNC/:rgdId',
    getLookupIdMapHGNCRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/MGI',
    postLookupIdMapMGIHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/MGI/:rgdId',
    getLookupIdMapMGIRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/NCBIGene',
    postLookupIdMapNCBIGeneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/NCBIGene/:rgdId',
    getLookupIdMapNCBIGeneRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lookup/id/map/UniProt',
    postLookupIdMapUniProtHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/id/map/UniProt/:rgdId',
    getLookupIdMapUniProtRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/maps/:speciesTypeKey',
    getLookupMapsSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/speciesTypeKeys',
    getLookupSpeciesTypeKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lookup/standardUnit/:accId',
    getLookupStandardUnitAccIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
