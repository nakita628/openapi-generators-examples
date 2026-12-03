import { Elysia, t } from 'elysia'
import { AnnotatedGeneRequestSchema, OrthologRequestSchema } from '../../components/schemas'
import { GenesModel } from './model'

export const genes = new Elysia()
  .model({
    AnnotatedGeneRequest: AnnotatedGeneRequestSchema,
    OrthologRequest: OrthologRequestSchema,
  })
  .get('/genes/affyId/:affyId/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGenesByAffyIdUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes for an affymetrix ID',
      operationId: 'getGenesByAffyIdUsingGET',
    },
  })
  .get('/genes/alias/:aliasSymbol/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGenesByAliasSymbolUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes for an alias and species',
      operationId: 'getGenesByAliasSymbolUsingGET',
    },
  })
  .get('/genes/allele/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGeneAllelesUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of gene alleles',
      operationId: 'getGeneAllelesUsingGET',
    },
  })
  .post('/genes/annotation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnnotatedGeneRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes annotated to an ontology term',
      operationId: 'getAnnotatedGenesUsingPOST',
    },
  })
  .get('/genes/annotation/:accId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getAllAnnotatedGenesUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes annotated to an ontology term',
      operationId: 'getAllAnnotatedGenesUsingGET',
    },
  })
  .get('/genes/annotation/:accId/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGenesAnnotatedUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes annotated to an ontology term',
      operationId: 'getGenesAnnotatedUsingGET',
    },
  })
  .get('/genes/keyword/:keyword/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGenesByKeywordUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes by keyword and species type key',
      operationId: 'getGenesByKeywordUsingGET',
    },
  })
  .get('/genes/map/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGeneByMapKeyUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of all genes with position information for an assembly',
      operationId: 'getGeneByMapKeyUsingGET',
    },
  })
  .get('/genes/mapped/:chr/:start/:stop/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getMappedGenesByPositionUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes position and map key',
      operationId: 'getMappedGenesByPositionUsingGET',
    },
  })
  .post('/genes/orthologs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrthologRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of gene orthologs',
      operationId: 'getOrthologsByListUsingPOST',
    },
  })
  .get('/genes/orthologs/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGeneOrthologsUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of gene orthologs',
      operationId: 'getGeneOrthologsUsingGET',
    },
  })
  .get('/genes/region/:chr/:start/:stop/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGenesInRegionUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes in region',
      operationId: 'getGenesInRegionUsingGET',
    },
  })
  .get('/genes/species/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGenesBySpeciesUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of all genes for a species in RGD',
      operationId: 'getGenesBySpeciesUsingGET',
    },
  })
  .get('/genes/:symbol/:speciesTypeKey/:stop/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGenesByPositionUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Return a list of genes position and map key',
      operationId: 'getGenesByPositionUsingGET',
    },
  })
  .get('/genes/:symbol', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGeneByRgdIdUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Get a gene record by RGD ID',
      operationId: 'getGeneByRgdIdUsingGET',
    },
  })
  .get('/genes/:symbol/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenesModel.getGeneBySymbolUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Gene'],
      summary: 'Get a gene record by symbol and species type key',
      operationId: 'getGeneBySymbolUsingGET',
    },
  })
