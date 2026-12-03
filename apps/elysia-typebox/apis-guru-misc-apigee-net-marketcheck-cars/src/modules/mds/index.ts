import { Elysia } from 'elysia'
import { ErrorSchema, MdsSchema } from '../../components/schemas'
import { MdsModel } from './model'

export const mds = new Elysia()
  .model({ Error: ErrorSchema, Mds: MdsSchema })
  .get('/mds/car', ({ query }) => { throw new Error('Not implemented') }, {
    query: MdsModel.getMDSQuery,
    response: { 200: 'Mds', default: 'Error' },
    detail: {
      tags: ['Cars Market API'],
      summary: 'Market Days Supply',
      description:
        'Get the basic information on specifications for a car identified by a valid VIN',
      operationId: 'getMDS',
    },
  })
