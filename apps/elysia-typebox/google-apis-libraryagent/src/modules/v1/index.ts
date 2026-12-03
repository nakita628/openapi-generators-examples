import { Elysia } from 'elysia'
import {
  GoogleExampleLibraryagentV1BookSchema,
  GoogleExampleLibraryagentV1ListBooksResponseSchema,
  GoogleExampleLibraryagentV1ListShelvesResponseSchema,
  GoogleExampleLibraryagentV1ShelfSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleExampleLibraryagentV1Book: GoogleExampleLibraryagentV1BookSchema,
    GoogleExampleLibraryagentV1ListBooksResponse:
      GoogleExampleLibraryagentV1ListBooksResponseSchema,
    GoogleExampleLibraryagentV1ListShelvesResponse:
      GoogleExampleLibraryagentV1ListShelvesResponseSchema,
    GoogleExampleLibraryagentV1Shelf: GoogleExampleLibraryagentV1ShelfSchema,
  })
  .get('/v1/shelves', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.libraryagentShelvesListQuery,
    response: { 200: 'GoogleExampleLibraryagentV1ListShelvesResponse' },
    detail: {
      tags: ['shelves'],
      description:
        'Lists shelves. The order is unspecified but deterministic. Newly created shelves will not necessarily be added to the end of this list.',
      operationId: 'libraryagent.shelves.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraryagentShelvesBooksGetParams,
    query: V1Model.libraryagentShelvesBooksGetQuery,
    response: { 200: 'GoogleExampleLibraryagentV1Book' },
    detail: {
      tags: ['shelves'],
      description: 'Gets a book. Returns NOT_FOUND if the book does not exist.',
      operationId: 'libraryagent.shelves.books.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/books', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.libraryagentShelvesBooksListParams,
    query: V1Model.libraryagentShelvesBooksListQuery,
    response: { 200: 'GoogleExampleLibraryagentV1ListBooksResponse' },
    detail: {
      tags: ['shelves'],
      description:
        'Lists books in a shelf. The order is unspecified but deterministic. Newly created books will not necessarily be added to the end of this list. Returns NOT_FOUND if the shelf does not exist.',
      operationId: 'libraryagent.shelves.books.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
