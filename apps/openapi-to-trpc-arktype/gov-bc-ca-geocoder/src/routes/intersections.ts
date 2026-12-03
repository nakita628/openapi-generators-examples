import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const intersectionsRouter = t.router({
  getIntersectionsNearOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        point: 'string',
        'maxDistance?': 'number.integer',
        outputSRS: '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'maxResults?': 'number.integer',
        'minDegree?': 'number.integer',
        'maxDegree?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsNearestOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        point: 'string',
        'maxDistance?': 'number.integer',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'minDegree?': 'number.integer',
        'maxDegree?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsWithinOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        bbox: 'string',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'maxResults?': 'number.integer',
        'minDegree?': 'number.integer',
        'maxDegree?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntersectionsIntersectionIDOutputFormat: t.procedure
    .input(
      type({
        intersectionID: 'string',
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
