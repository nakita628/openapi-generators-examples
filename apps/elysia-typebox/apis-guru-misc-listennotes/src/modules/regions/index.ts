import { Elysia, t } from 'elysia'
import { GetRegionsResponseSchema } from '../../components/schemas'
import { RegionsModel } from './model'

export const regions = new Elysia()
  .model({ GetRegionsResponse: GetRegionsResponseSchema })
  .get('/regions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RegionsModel.getRegionsHeaders,
    response: { 200: 'GetRegionsResponse', 401: t.Void(), 429: t.Void(), '5XX': t.Void() },
    detail: {
      tags: ['Directory API'],
      summary: 'Fetch a list of supported countries/regions for best podcasts',
      description:
        'It returns a dictionary of country codes (e.g., us, gb...) & country names (United States, United Kingdom...). The country code is used in the query parameter **region** of `GET /best_podcasts`.\n',
      operationId: 'getRegions',
    },
  })
