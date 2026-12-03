import { Elysia } from 'elysia'
import { CityListSchema, OrganizationSchema } from '../../components/schemas'
import { CitiesModel } from './model'

export const cities = new Elysia()
  .model({ CityList: CityListSchema, Organization: OrganizationSchema })
  .get('/cities/drillers', () => { throw new Error('Not implemented') }, {
    response: { 200: CitiesModel.cities_drillers_listResponse200 },
    detail: {
      tags: ['cities'],
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
      operationId: 'cities_drillers_list',
    },
  })
  .get('/cities/installers', () => { throw new Error('Not implemented') }, {
    response: { 200: CitiesModel.cities_installers_listResponse200 },
    detail: {
      tags: ['cities'],
      description:
        'returns a list of cities with a qualified, registered operator (driller or installer)',
      operationId: 'cities_installers_list',
    },
  })
