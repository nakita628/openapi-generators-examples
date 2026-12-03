import { Elysia, t } from 'elysia'
import { SitesModel } from './model'

export const sites = new Elysia()
  .get('/sites/near.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSitesNearByOutputFormatParams,
    query: SitesModel.getSitesNearByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Find sites near to a geographic point',
      description: 'Represents sites near a given point in the order of closest to farthest',
      operationId: 'getSitesNear.ByOutputFormat',
    },
  })
  .get('/sites/nearest.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSitesNearestByOutputFormatParams,
    query: SitesModel.getSitesNearestByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Find the site nearest to a geographic point',
      description: 'Represents the site nearest a given point',
      operationId: 'getSitesNearest.ByOutputFormat',
    },
  })
  .get('/sites/within.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSitesWithinByOutputFormatParams,
    query: SitesModel.getSitesWithinByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Find sites in a geographic area',
      description: 'Represents sites within a given area',
      operationId: 'getSitesWithin.ByOutputFormat',
    },
  })
  .get('/sites/:siteID/subsites.:outputFormat', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SitesModel.getSitesBySiteIDSubsitesByOutputFormatParams,
    query: SitesModel.getSitesBySiteIDSubsitesByOutputFormatQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['sites'],
      summary: 'Represents all subsites of a given site',
      description: 'Represents all subsites of a given site',
      operationId: 'getSitesBySiteIDSubsites.ByOutputFormat',
    },
  })
