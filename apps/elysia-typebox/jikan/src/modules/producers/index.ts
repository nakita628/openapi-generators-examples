import { Elysia, t } from 'elysia'
import {
  CommonImagesSchema,
  ExternalLinksSchema,
  PaginationSchema,
  ProducerSchema,
  ProducerFullSchema,
  ProducersSchema,
  TitleSchema,
} from '../../components/schemas'
import { ProducersModel } from './model'

export const producers = new Elysia()
  .model({
    CommonImages: CommonImagesSchema,
    ExternalLinks: ExternalLinksSchema,
    Pagination: PaginationSchema,
    Producer: ProducerSchema,
    ProducerFull: ProducerFullSchema,
    Producers: ProducersSchema,
    Title: TitleSchema,
  })
  .get('/producers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProducersModel.getProducerByIdParams,
    response: { 200: ProducersModel.getProducerByIdResponse200, 400: t.Void() },
    detail: { tags: ['producers'], operationId: 'getProducerById' },
  })
  .get('/producers/:id/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProducersModel.getProducerFullByIdParams,
    response: { 200: ProducersModel.getProducerFullByIdResponse200, 400: t.Void() },
    detail: { tags: ['producers'], operationId: 'getProducerFullById' },
  })
  .get('/producers/:id/external', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProducersModel.getProducerExternalParams,
    response: { 200: 'ExternalLinks', 400: t.Void() },
    detail: { tags: ['producers'], operationId: 'getProducerExternal' },
  })
  .get('/producers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProducersModel.getProducersQuery,
    response: { 200: 'Producers', 400: t.Void() },
    detail: { tags: ['producers'], operationId: 'getProducers' },
  })
