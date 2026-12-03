import { Elysia } from 'elysia'
import { MagneticFieldModel } from './model'

export const magneticField = new Elysia().get('/magnetic_field', ({ query }) => { throw new Error('Not implemented') }, {
  query: MagneticFieldModel.appApiWmmEndpointsWMMMagneticFieldQuery,
  response: { 200: MagneticFieldModel.appApiWmmEndpointsWMMMagneticFieldResponse200 },
  detail: {
    tags: [],
    summary:
      'Calculate magnetic declination, inclination, total field intensity, and grid variation\n',
    description: 'at specified conditions.\n',
    operationId: 'app.api_wmm.endpoints.WMM.magnetic_field',
  },
})
