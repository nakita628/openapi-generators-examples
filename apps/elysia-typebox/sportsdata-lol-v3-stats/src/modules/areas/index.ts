import { Elysia } from 'elysia'
import { AreaSchema } from '../../components/schemas'
import { AreasModel } from './model'

export const areas = new Elysia()
  .model({ Area: AreaSchema })
  .get('/:format/Areas', ({ params }) => { throw new Error('Not implemented') }, {
    params: AreasModel.AreasCountriesParams,
    response: { 200: AreasModel.AreasCountriesResponse200 },
    detail: {
      tags: [],
      summary: 'Areas (Countries)',
      description: 'Areas (Countries)',
      operationId: 'AreasCountries',
    },
  })
