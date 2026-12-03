import { Elysia, t } from 'elysia'
import { TrafficModel } from './model'

export const traffic = new Elysia()
  .get('/traffic/counts/:segment_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TrafficModel.VehicleTrafficCountsforRoadSegmentParams,
    headers: TrafficModel.VehicleTrafficCountsforRoadSegmentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Traffic Count API'],
      summary: 'Vehicle Traffic Counts for Road Segment',
      description: 'Time of day, day of week, and side of street vehicle traffic counts.',
      operationId: 'VehicleTrafficCountsforRoadSegment',
    },
  })
  .get('/traffic/roads/nearest/:latitude/:longitude', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TrafficModel.FetchNearestRoadSegmentsParams,
    query: TrafficModel.FetchNearestRoadSegmentsQuery,
    headers: TrafficModel.FetchNearestRoadSegmentsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Traffic Count API'],
      summary: 'Fetch Nearest Road Segments',
      description: 'For given latitude and longitude, find `n` nearest road segments',
      operationId: 'FetchNearestRoadSegments',
    },
  })
