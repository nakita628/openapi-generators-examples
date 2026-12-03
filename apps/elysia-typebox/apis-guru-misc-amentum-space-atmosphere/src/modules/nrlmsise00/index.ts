import { Elysia } from 'elysia'
import { Nrlmsise00Model } from './model'

export const nrlmsise00 = new Elysia().get('/nrlmsise00', ({ query }) => { throw new Error('Not implemented') }, {
  query: Nrlmsise00Model.appApiEndpointsNRLMSISE00SampleAtmosphereQuery,
  response: { 200: Nrlmsise00Model.appApiEndpointsNRLMSISE00SampleAtmosphereResponse200 },
  detail: {
    tags: ['nrlmsise00'],
    summary: 'Compute atmospheric composition, density, and temperatures\n',
    description: 'at specified conditions.\n',
    operationId: 'app.api.endpoints.NRLMSISE00.sample_atmosphere',
  },
})
