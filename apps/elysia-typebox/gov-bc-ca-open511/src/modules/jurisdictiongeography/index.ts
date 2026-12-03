import { Elysia, t } from 'elysia'
import { JurisdictiongeographyModel } from './model'

export const jurisdictiongeography = new Elysia().get('/jurisdictiongeography', ({ query }) => { throw new Error('Not implemented') }, {
  query: JurisdictiongeographyModel.getJurisdictiongeographyQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['resources'],
    summary: 'Provides the geographical boundaries for all the jurisdictions.',
    operationId: 'getJurisdictiongeography',
  },
})
