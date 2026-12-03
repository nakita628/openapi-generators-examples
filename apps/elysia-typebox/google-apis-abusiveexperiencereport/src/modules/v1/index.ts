import { Elysia } from 'elysia'
import { SiteSummaryResponseSchema, ViolatingSitesResponseSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    SiteSummaryResponse: SiteSummaryResponseSchema,
    ViolatingSitesResponse: ViolatingSitesResponseSchema,
  })
  .get('/v1/violatingSites', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.abusiveexperiencereportViolatingSitesListQuery,
    response: { 200: 'ViolatingSitesResponse' },
    detail: {
      tags: ['violatingSites'],
      description: 'Lists sites that are failing in the Abusive Experience Report.',
      operationId: 'abusiveexperiencereport.violatingSites.list',
    },
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.abusiveexperiencereportSitesGetParams,
    query: V1Model.abusiveexperiencereportSitesGetQuery,
    response: { 200: 'SiteSummaryResponse' },
    detail: {
      tags: ['sites'],
      description: "Gets a site's Abusive Experience Report summary.",
      operationId: 'abusiveexperiencereport.sites.get',
    },
  })
