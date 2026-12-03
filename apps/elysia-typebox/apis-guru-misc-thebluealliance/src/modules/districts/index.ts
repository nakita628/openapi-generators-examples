import { Elysia, t } from 'elysia'
import { DistrictListSchema } from '../../components/schemas'
import { DistrictsModel } from './model'

export const districts = new Elysia()
  .model({ DistrictList: DistrictListSchema })
  .get('/districts/:year', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictsModel.getDistrictsByYearParams,
    headers: DistrictsModel.getDistrictsByYearHeaders,
    response: { 200: DistrictsModel.getDistrictsByYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['district'],
      description:
        'Gets a list of districts and their corresponding district key, for the given year.',
      operationId: 'getDistrictsByYear',
      security: [{ apiKey: [] }],
    },
  })
