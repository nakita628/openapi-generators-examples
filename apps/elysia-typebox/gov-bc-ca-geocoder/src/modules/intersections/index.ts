import { Elysia, t } from 'elysia'
import { IntersectionsModel } from './model'

export const intersections = new Elysia()
  .get('/intersections/near.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntersectionsModel.getIntersectionsNearByOutputFormatParams,
    query: IntersectionsModel.getIntersectionsNearByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['intersections'],
      summary: 'Find intersections near to a geographic point',
      description: 'Represents intersections near a given point',
      operationId: 'getIntersectionsNear.ByOutputFormat',
    },
  })
  .get('/intersections/nearest.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntersectionsModel.getIntersectionsNearestByOutputFormatParams,
    query: IntersectionsModel.getIntersectionsNearestByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['intersections'],
      summary: 'Find nearest intersection to a geographic point',
      description: 'Represents the closest intersection to a given point',
      operationId: 'getIntersectionsNearest.ByOutputFormat',
    },
  })
  .get('/intersections/within.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntersectionsModel.getIntersectionsWithinByOutputFormatParams,
    query: IntersectionsModel.getIntersectionsWithinByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['intersections'],
      summary: 'Find intersections in a geographic area',
      description: 'Represents all intersections within a given area',
      operationId: 'getIntersectionsWithin.ByOutputFormat',
    },
  })
