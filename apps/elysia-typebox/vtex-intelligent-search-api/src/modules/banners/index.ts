import { Elysia } from 'elysia'
import { BannersSchema } from '../../components/schemas'
import { BannersModel } from './model'

export const banners = new Elysia()
  .model({ Banners: BannersSchema })
  .get('/banners/:facets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BannersModel.getBannersByFacetsParams,
    query: BannersModel.getBannersByFacetsQuery,
    response: { 200: 'Banners' },
    detail: {
      tags: ['Product List Page'],
      summary: 'Get list of banners registered for query',
      description:
        'Lists the banners registered for a given query. Check the [configuring banners documentation](https://help.vtex.com/en/tracks/vtex-intelligent-search--19wrbB7nEQcmwzDPl1l4Cb/4ViKEivLJtJsvpaW0aqIQ5) for a full explanation of the banner feature.',
      operationId: 'getBannersByFacets',
    },
  })
