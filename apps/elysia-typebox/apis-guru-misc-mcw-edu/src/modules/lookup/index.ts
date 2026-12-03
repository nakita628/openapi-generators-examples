import { Elysia, t } from 'elysia'
import { RGDIDListRequestSchema } from '../../components/schemas'
import { LookupModel } from './model'

export const lookup = new Elysia()
  .model({ RGDIDListRequest: RGDIDListRequestSchema })
  .get('/lookup/geneTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Returns a list of gene types avialable in RGD',
      operationId: 'getGeneTypesUsingGET',
    },
  })
  .post('/lookup/id/map/EnsemblGene', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to Ensembl Gene IDs',
      operationId: 'getEnsemblGeneMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/EnsemblGene/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getEnsemblGeneMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an Ensembl Gene  ID',
      operationId: 'getEnsemblGeneMappingUsingGET',
    },
  })
  .post('/lookup/id/map/EnsemblProtein', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to Ensembl Protein IDs',
      operationId: 'getEnsemblProteinMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/EnsemblProtein/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getEnsemblProteinMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an Ensembl Protein ID',
      operationId: 'getEnsemblProteinMappingUsingGET',
    },
  })
  .post('/lookup/id/map/EnsemblTranscript', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to Ensembl Transcript IDs',
      operationId: 'getEnsemblTranscriptMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/EnsemblTranscript/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getEnsemblTranscriptMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an Ensembl Transcript ID',
      operationId: 'getEnsemblTranscriptMappingUsingGET',
    },
  })
  .post('/lookup/id/map/GTEx', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to GTEx IDs',
      operationId: 'getGTEXMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/GTEx/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getGTEXMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an GTEx ID',
      operationId: 'getGTEXMappingUsingGET',
    },
  })
  .post('/lookup/id/map/GenBankNucleotide', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to GenBank Nucleotide IDs',
      operationId: 'getGenBankNucleotideMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/GenBankNucleotide/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getGenBankNucleotideMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to a GenBank Nucleotide ID',
      operationId: 'getGenBankNucleotideMappingUsingGET',
    },
  })
  .post('/lookup/id/map/GenBankProtein', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to GenBank Protein IDs',
      operationId: 'getGenBankProteinMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/GenBankProtein/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getGenBankProteinMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to a GenBank Protein ID',
      operationId: 'getGenBankProteinMappingUsingGET',
    },
  })
  .post('/lookup/id/map/HGNC', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to HGNC IDs',
      operationId: 'getHGNCMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/HGNC/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getHGNCMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an HGNC ID',
      operationId: 'getHGNCMappingUsingGET',
    },
  })
  .post('/lookup/id/map/MGI', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to MGI IDs',
      operationId: 'getMGIMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/MGI/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getMGIMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an MGI ID',
      operationId: 'getMGIMappingUsingGET',
    },
  })
  .post('/lookup/id/map/NCBIGene', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to NCBI Gene IDs',
      operationId: 'getNCBIGeneMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/NCBIGene/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getNCBIGeneMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an NCBI Gene ID',
      operationId: 'getNCBIGeneMappingUsingGET',
    },
  })
  .post('/lookup/id/map/UniProt', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RGDIDListRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to UniProt IDs',
      operationId: 'getUniProtMappingUsingPOST',
    },
  })
  .get('/lookup/id/map/UniProt/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getUniProtMappingUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to a UniProt ID',
      operationId: 'getUniProtMappingUsingGET',
    },
  })
  .get('/lookup/maps/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getMapsUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Return a list assembly maps for a species',
      operationId: 'getMapsUsingGET',
    },
  })
  .get('/lookup/speciesTypeKeys', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Return a Map of species type keys available in RGD',
      operationId: 'getSpeciesTypesUsingGET',
    },
  })
  .get('/lookup/standardUnit/:accId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.getMapsUsingGET_1Params,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Lookup'],
      summary: 'Return a standardUnit for an ontology if it exists',
      operationId: 'getMapsUsingGET_1',
    },
  })
