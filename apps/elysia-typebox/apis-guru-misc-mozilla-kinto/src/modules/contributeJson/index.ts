import { Elysia } from 'elysia'
import { ContributeJsonModel } from './model'

export const contributeJson = new Elysia().get('/contribute.json', () => { throw new Error('Not implemented') }, {
  response: { 200: ContributeJsonModel.contributeResponse200 },
  detail: { tags: ['Utilities'], operationId: 'contribute' },
})
