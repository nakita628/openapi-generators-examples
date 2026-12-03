import { Elysia } from 'elysia'
import {
  FrameworkSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../../components/schemas'
import { FrameworksModel } from './model'

export const frameworks = new Elysia()
  .model({
    Framework: FrameworkSchema,
    Id: IdSchema,
    PaginationCount: PaginationCountSchema,
    PaginationLength: PaginationLengthSchema,
    PaginationPage: PaginationPageSchema,
    PaginationPageTotal: PaginationPageTotalSchema,
  })
  .get('/frameworks', ({ query }) => { throw new Error('Not implemented') }, {
    query: FrameworksModel.getFrameworksQuery,
    response: {
      200: FrameworksModel.getFrameworksResponse200,
      401: FrameworksModel.getFrameworksResponse401,
    },
    detail: { tags: ['Frameworks'], summary: 'List frameworks', operationId: 'getFrameworks' },
  })
  .get('/frameworks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FrameworksModel.getFrameworksByIdParams,
    response: {
      200: 'Framework',
      401: FrameworksModel.getFrameworksByIdResponse401,
      404: FrameworksModel.getFrameworksByIdResponse404,
    },
    detail: {
      tags: ['Frameworks'],
      summary: 'Retrieve framework',
      operationId: 'getFrameworksById',
    },
  })
