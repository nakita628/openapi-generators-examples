import { Elysia } from 'elysia'
import {
  PlatformSummarySchema,
  SiteSummaryResponseSchema,
  ViolatingSitesResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    PlatformSummary: PlatformSummarySchema,
    SiteSummaryResponse: SiteSummaryResponseSchema,
    ViolatingSitesResponse: ViolatingSitesResponseSchema,
  })
  .get('/v1/violatingSites', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.adexperiencereportViolatingSitesListQuery,
    response: { 200: 'ViolatingSitesResponse' },
    detail: {
      tags: ['violatingSites'],
      description:
        'Lists sites that are failing in the Ad Experience Report on at least one platform.',
      operationId: 'adexperiencereport.violatingSites.list',
    },
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.adexperiencereportSitesGetParams,
    query: V1Model.adexperiencereportSitesGetQuery,
    response: { 200: 'SiteSummaryResponse' },
    detail: {
      tags: ['sites'],
      description: "Gets a site's Ad Experience Report summary.",
      operationId: 'adexperiencereport.sites.get',
    },
  })
