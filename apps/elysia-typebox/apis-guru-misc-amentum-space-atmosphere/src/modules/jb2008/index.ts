import { Elysia } from 'elysia'
import { Jb2008Model } from './model'

export const jb2008 = new Elysia().get('/jb2008', ({ query }) => { throw new Error('Not implemented') }, {
  query: Jb2008Model.appApiEndpointsJB2008SampleAtmosphereQuery,
  response: { 200: Jb2008Model.appApiEndpointsJB2008SampleAtmosphereResponse200 },
  detail: {
    tags: ['jb2008'],
    summary: 'Compute atmospheric density and temperatures\n',
    description: 'under given conditions.\n',
    operationId: 'app.api.endpoints.JB2008.sample_atmosphere',
  },
})
