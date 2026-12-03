import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia().get('/', () => { throw new Error('Not implemented') }, {
  response: { 200: RootModel.GetTheStatusOfTheAPIServiceResponse200, 404: t.Void() },
  detail: {
    tags: [],
    summary: 'Status',
    description: 'It "status" == true then API is up, else the API is down',
    operationId: 'Get the status of the API service',
  },
})
