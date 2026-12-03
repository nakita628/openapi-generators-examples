import { Elysia, t } from 'elysia'
import { OccupantsModel } from './model'

export const occupants = new Elysia()
  .get('/occupants/addresses.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OccupantsModel.getOccupantsAddressesByOutputFormatParams,
    query: OccupantsModel.getOccupantsAddressesByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['occupants'],
      summary: 'Geocode an address and identify site occupants',
      description:
        'Represents the set of occupants whose addresses best match a given query address. Every occupant has an associated site which has a standardized address and a coordinate location on the Earth.',
      operationId: 'getOccupantsAddresses.ByOutputFormat',
    },
  })
  .get('/occupants/near.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OccupantsModel.getOccupantsNearByOutputFormatParams,
    query: OccupantsModel.getOccupantsNearByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['occupants'],
      summary: 'Find occupants of sites near to a geographic point',
      description: 'Represents occupants near a given point in order of closest to farthest',
      operationId: 'getOccupantsNear.ByOutputFormat',
    },
  })
  .get('/occupants/nearest.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OccupantsModel.getOccupantsNearestByOutputFormatParams,
    query: OccupantsModel.getOccupantsNearestByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['occupants'],
      summary: 'Find occupants of the site nearest to a geographic point',
      description: 'Represents the closest occupant to a given point',
      operationId: 'getOccupantsNearest.ByOutputFormat',
    },
  })
  .get('/occupants/within.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OccupantsModel.getOccupantsWithinByOutputFormatParams,
    query: OccupantsModel.getOccupantsWithinByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['occupants'],
      summary: 'Find occupants of sites in a geographic area',
      description: 'Represents all occupants within a given area',
      operationId: 'getOccupantsWithin.ByOutputFormat',
    },
  })
