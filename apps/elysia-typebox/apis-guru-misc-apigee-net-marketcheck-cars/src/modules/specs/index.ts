import { Elysia } from 'elysia'
import { ErrorSchema, SpecsAutoCompleteResponseSchema } from '../../components/schemas'
import { SpecsModel } from './model'

export const specs = new Elysia()
  .model({ Error: ErrorSchema, SpecsAutoCompleteResponse: SpecsAutoCompleteResponseSchema })
  .get('/specs/car/auto-complete', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpecsModel.getSpecsCarAutoCompleteQuery,
    response: { 200: 'SpecsAutoCompleteResponse', default: 'Error' },
    detail: {
      tags: ['VIN Decoder API'],
      summary: 'API for auto-completion of inputs based on taxonomy',
      description:
        'Auto-complete the inputs of your end users, not from active set but from taxonomy (decoder database)',
      operationId: 'getSpecsCarAutoComplete',
    },
  })
  .get('/specs/car/terms', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpecsModel.getTaxonomyTermsQuery,
    response: { 200: 'SpecsAutoCompleteResponse', default: 'Error' },
    detail: {
      tags: ['VIN Decoder API'],
      summary: 'API for getting terms from taxonomy',
      description: 'Facets on taxonomy',
      operationId: 'getTaxonomyTerms',
    },
  })
