import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia()
  .get('/:country', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.TanzaniaRegionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tanzania regions'],
      summary: 'Returns all regions present in Tanzania',
      description: 'Fetches all regions present in Tanzania and then return a response as json',
      operationId: 'Tanzania-regions',
    },
  })
  .get('/:country/:region', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.DistrictsInARegionParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Districts in region'],
      summary: 'Returns all districts in region',
      description: 'Returns a post code and all districts in a specified region',
      operationId: 'Districts-in-a-region',
    },
  })
  .get('/:country/:region/:district', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.WardsInADistrictParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Wards in a district'],
      summary: 'Returns all wards in a district',
      description: 'Returns all wards in a  specified district and district postcode',
      operationId: 'Wards-in-a-district',
    },
  })
  .get('/:country/:region/:district/:ward', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.streetsInAWardParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Streets in a ward'],
      summary: 'Returns all streets in a ward',
      description: 'Returns all streets in a specified ward and ward postcode',
      operationId: 'streets-in-a-ward',
    },
  })
  .get('/:country/:region/:district/:ward/:street', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.neighborhoodInAStreetParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['neighborhood in a street'],
      summary: 'Returns all neighborhood in a street',
      description: 'Returns all neighborhood in a specified street',
      operationId: 'neighborhood-in-a-street-',
    },
  })
