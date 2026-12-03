import { Elysia, t } from 'elysia'
import { PhenotypeModel } from './model'

export const phenotype = new Elysia()
  .get('/phenotype/phenominer/chart/:speciesTypeKey/:termString/:termString', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhenotypeModel.getChartInfoUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quantitative Phenotype'],
      summary:
        'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla).  Reference RGD ID for a study works like a filter.',
      operationId: 'getChartInfoUsingGET',
    },
  })
  .get('/phenotype/phenominer/chart/:speciesTypeKey/:termString', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhenotypeModel.getChartInfoUsingGET_1Params,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Quantitative Phenotype'],
      summary:
        'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla)',
      operationId: 'getChartInfoUsingGET_1',
    },
  })
