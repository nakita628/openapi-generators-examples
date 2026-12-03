import { Elysia } from 'elysia'
import { SystemObjectSchema } from '../../components/schemas'
import { TraveltimesModel } from './model'

export const traveltimes = new Elysia()
  .model({ SystemObject: SystemObjectSchema })
  .get(
    '/TravelTimes/compareOverlay/:z/mapcenter/:mapCenterLat/:mapCenterLon/pinlocation/:pinLat/:pinLon/dimensions/:width/:height',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: TraveltimesModel.TravelTime_GetCompareOverlayParams,
      query: TraveltimesModel.TravelTime_GetCompareOverlayQuery,
      response: { 200: 'SystemObject' },
      detail: {
        tags: ['TravelTime'],
        summary: 'Gets the TravelTime overlay.',
        operationId: 'TravelTime_GetCompareOverlay',
      },
    },
  )
  .get(
    '/TravelTimes/overlay/:z/mapcenter/:mapCenterLat/:mapCenterLon/pinlocation/:pinLat/:pinLon/dimensions/:width/:height',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: TraveltimesModel.TravelTime_GetOverlayParams,
      query: TraveltimesModel.TravelTime_GetOverlayQuery,
      response: { 200: 'SystemObject' },
      detail: {
        tags: ['TravelTime'],
        summary: 'Gets the TravelTime overlay.',
        operationId: 'TravelTime_GetOverlay',
      },
    },
  )
