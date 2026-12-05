import { Elysia } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', ({ query }) => { throw new Error('Not implemented') }, {
  query: RootModel.getLandingPageQuery,
  response: { 200: RootModel.getLandingPageResponse200 },
  detail: {
    tags: ['Capabilities'],
    summary: 'landing page of this API',
    description:
      'The landing page provides links to the API definition, the Conformance statements and the metadata about the feature data in this dataset.',
    operationId: 'getLandingPage',
  },
})
