import { Elysia, t } from 'elysia'
import { AgrModel } from './model'

export const agr = new Elysia()
  .get('/agr/affectedGenomicModels/:taxonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgrModel.getAffectedGenomicModelsUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AGR'],
      summary:
        'Get affected genomic models (rat strains with gene alleles) submitted by RGD to AGR by taxonId',
      operationId: 'getAffectedGenomicModelsUsingGET',
    },
  })
  .get('/agr/alleles/:taxonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgrModel.getAllelesForTaxonUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AGR'],
      summary: 'Get gene allele records submitted by RGD to AGR by taxonId',
      operationId: 'getAllelesForTaxonUsingGET',
    },
  })
  .get('/agr/expression/:taxonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgrModel.getExpressionForTaxonUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AGR'],
      summary: 'Get expression annotations submitted by RGD to AGR by taxonId',
      operationId: 'getExpressionForTaxonUsingGET',
    },
  })
  .get('/agr/phenotypes/:taxonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgrModel.getPhenotypesForTaxonUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AGR'],
      summary: 'Get phenotype annotations submitted by RGD to AGR by taxonId',
      operationId: 'getPhenotypesForTaxonUsingGET',
    },
  })
  .get('/agr/variants/:taxonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgrModel.getVariantsForTaxonUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AGR'],
      summary: 'Get basic variant records submitted by RGD to AGR by taxonId',
      operationId: 'getVariantsForTaxonUsingGET',
    },
  })
  .get('/agr/:taxonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgrModel.getGenesForLatestAssemblyUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AGR'],
      summary: 'Get gene records submitted by RGD to AGR by taxonId',
      operationId: 'getGenesForLatestAssemblyUsingGET',
    },
  })
