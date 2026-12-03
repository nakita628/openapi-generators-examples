import { Elysia } from 'elysia'
import { ExudeResponseBeanSchema } from '../../components/schemas'
import { ExudeModel } from './model'

export const exude = new Elysia()
  .model({ ExudeResponseBean: ExudeResponseBeanSchema })
  .post('/exude/:type/data', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExudeModel.filterStoppingsParams,
    body: ExudeModel.filterStoppingsBody,
    response: { 200: 'ExudeResponseBean' },
    detail: {
      tags: ['exude'],
      summary: 'Filter the stopping words from the provided input data or links',
      operationId: 'filterStoppings',
    },
  })
  .post('/exude/:type/file', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExudeModel.filterFileDataStoppingsParams,
    body: ExudeModel.filterFileDataStoppingsBody,
    response: { 200: 'ExudeResponseBean' },
    detail: {
      tags: ['exude'],
      summary: 'Filter the stopping words from the provided input file',
      operationId: 'filterFileDataStoppings',
    },
  })
