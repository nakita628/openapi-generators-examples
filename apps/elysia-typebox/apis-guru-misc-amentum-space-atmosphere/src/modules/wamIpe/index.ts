import { Elysia } from 'elysia'
import { WamIpeModel } from './model'

export const wamIpe = new Elysia().get('/wam-ipe', ({ query }) => { throw new Error('Not implemented') }, {
  query: WamIpeModel.appApiWfsEndpointsWFSGetValuesQuery,
  response: { 200: WamIpeModel.appApiWfsEndpointsWFSGetValuesResponse200 },
  detail: {
    tags: ['wam-ipe'],
    summary: 'Forecast winds, ion and molecular densities, and temperatures in the atmosphere\n',
    description:
      'at a given position and time on 42-48 hour forecast horizon (10 minute resolution). NOTE: latitudes outside the interval (-90,90) are clipped to the endpoints; longitudes outside (0,360) are wrapped.   \n',
    operationId: 'app.api_wfs.endpoints.WFS.get_values',
  },
})
