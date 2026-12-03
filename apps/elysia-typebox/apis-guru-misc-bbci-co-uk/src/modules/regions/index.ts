import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { RegionsModel } from './model'

export const regions = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: RegionsModel.Get_Regions_Query,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Regions'],
      summary: 'List all regions',
      description: 'Get the list of all the regions TV & iPlayer.',
      operationId: 'Get_Regions_',
    },
  })
