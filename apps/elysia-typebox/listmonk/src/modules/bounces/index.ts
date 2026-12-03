import { Elysia } from 'elysia'
import { BounceSchema } from '../../components/schemas'
import { BouncesModel } from './model'

export const bounces = new Elysia()
  .model({ Bounce: BounceSchema })
  .get('/bounces', ({ query }) => { throw new Error('Not implemented') }, {
    query: BouncesModel.getBouncesQuery,
    response: { 200: BouncesModel.getBouncesResponse200 },
    detail: {
      tags: ['Bounces'],
      description: 'handles retrieval of bounce records.',
      operationId: 'getBounces',
    },
  })
  .delete('/bounces', ({ query }) => { throw new Error('Not implemented') }, {
    query: BouncesModel.deleteBouncesQuery,
    response: { 200: BouncesModel.deleteBouncesResponse200 },
    detail: {
      tags: ['Bounces'],
      description: 'handles deletion of bounce records.',
      operationId: 'deleteBounces',
    },
  })
  .get('/bounces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BouncesModel.getBounceByIdParams,
    response: { 200: BouncesModel.getBounceByIdResponse200 },
    detail: {
      tags: ['Bounces'],
      description: 'handles retrieval of bounce record by id',
      operationId: 'getBounceById',
    },
  })
  .delete('/bounces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BouncesModel.deleteBounceByIdParams,
    response: { 200: BouncesModel.deleteBounceByIdResponse200 },
    detail: {
      tags: ['Bounces'],
      description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
      operationId: 'deleteBounceById',
    },
  })
