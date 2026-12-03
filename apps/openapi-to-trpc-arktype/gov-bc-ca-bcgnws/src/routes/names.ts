import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNamesChanges: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        fromDate: 'number.integer',
        toDate: 'number.integer',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsRecent: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        days: 'number.integer',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesDecisionsYear: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        year: 'number.integer',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesInside: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        bbox: 'string',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNear: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        featurePoint: 'string',
        distance: 'string',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNotOfficialSearch: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        name: 'string',
        'exactSpelling?': '0 | 1',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'relevance' | 'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesOfficialSearch: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        name: 'string',
        'exactSpelling?': '0 | 1',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'relevance' | 'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesSearch: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
        name: 'string',
        'exactSpelling?': '0 | 1',
        'featureClass?': 'string',
        'featureCategory?': 'string',
        'featureType?': 'string',
        'sortBy?': "'relevance' | 'name' | 'featureType' | 'decisionDate'",
        'outputSRS?': '4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
        'embed?': '0 | 1',
        'outputStyle?': "'summary' | 'detail'",
        'itemsPerPage?': 'number.integer',
        'startIndex?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesNameIdOutputFormat: t.procedure
    .input(
      type({ nameId: 'number.integer', outputFormat: "'json' | 'xml' | 'kml' | 'csv' | 'html'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
