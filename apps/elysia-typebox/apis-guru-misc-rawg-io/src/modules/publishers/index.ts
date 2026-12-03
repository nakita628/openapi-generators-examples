import { Elysia } from 'elysia'
import { PublisherSchema, PublisherSingleSchema } from '../../components/schemas'
import { PublishersModel } from './model'

export const publishers = new Elysia()
  .model({ Publisher: PublisherSchema, PublisherSingle: PublisherSingleSchema })
  .get('/publishers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublishersModel.publishers_listQuery,
    response: { 200: PublishersModel.publishers_listResponse200 },
    detail: {
      tags: ['publishers'],
      summary: 'Get a list of video game publishers.',
      operationId: 'publishers_list',
    },
  })
  .get('/publishers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublishersModel.publishers_readParams,
    response: { 200: 'PublisherSingle' },
    detail: {
      tags: ['publishers'],
      summary: 'Get details of the publisher.',
      operationId: 'publishers_read',
    },
  })
