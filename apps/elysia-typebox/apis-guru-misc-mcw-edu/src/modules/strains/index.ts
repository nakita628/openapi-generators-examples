import { Elysia, t } from 'elysia'
import { StrainsModel } from './model'

export const strains = new Elysia()
  .get('/strains/all', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rat Strain'],
      summary: 'Return all active strains in RGD',
      operationId: 'getAllStrainsUsingGET',
    },
  })
  .get('/strains/:rgdId/:start/:stop/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: StrainsModel.getStrainsByPositionUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rat Strain'],
      summary: 'Return all active strains by position',
      operationId: 'getStrainsByPositionUsingGET',
    },
  })
  .get('/strains/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StrainsModel.getStrainByRgdIdUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Rat Strain'],
      summary: 'Return a strain by RGD ID',
      operationId: 'getStrainByRgdIdUsingGET',
    },
  })
