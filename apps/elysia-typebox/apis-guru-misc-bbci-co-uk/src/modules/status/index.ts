import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Metadata'],
      summary: 'Get status',
      description:
        'Get the current iPlayer business layer status. This tells the caller the status of the iPlayer data, but not necessarily the overall status of the website. In the future it might include the status of the dependent data services within the BBC.',
      operationId: 'Get_Status_',
    },
  })
