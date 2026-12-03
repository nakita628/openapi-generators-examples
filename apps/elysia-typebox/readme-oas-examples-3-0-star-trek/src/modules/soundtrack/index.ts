import { Elysia } from 'elysia'
import {
  CompanyBaseSchema,
  ErrorSchema,
  GenderSchema,
  ReferenceSchema,
  ReferenceTypeSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
  SoundtrackBaseSchema,
  SoundtrackBaseResponseSchema,
  SoundtrackFullSchema,
  SoundtrackFullResponseSchema,
  StaffBaseSchema,
} from '../../components/schemas'
import { SoundtrackModel } from './model'

export const soundtrack = new Elysia()
  .model({
    CompanyBase: CompanyBaseSchema,
    Error: ErrorSchema,
    Gender: GenderSchema,
    Reference: ReferenceSchema,
    ReferenceType: ReferenceTypeSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
    SoundtrackBase: SoundtrackBaseSchema,
    SoundtrackBaseResponse: SoundtrackBaseResponseSchema,
    SoundtrackFull: SoundtrackFullSchema,
    SoundtrackFullResponse: SoundtrackFullResponseSchema,
    StaffBase: StaffBaseSchema,
  })
  .get('/soundtrack', ({ query }) => { throw new Error('Not implemented') }, {
    query: SoundtrackModel.getSoundtrackQuery,
    response: { 200: 'SoundtrackFullResponse', default: 'Error' },
    detail: {
      tags: ['Soundtrack'],
      description: 'Retrival of a single soundtrack',
      operationId: 'getSoundtrack',
    },
  })
  .get('/soundtrack/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SoundtrackModel.getSoundtrackSearchQuery,
    response: { 200: 'SoundtrackBaseResponse', default: 'Error' },
    detail: {
      tags: ['Soundtrack'],
      description: 'Pagination over soundtracks',
      operationId: 'getSoundtrackSearch',
    },
  })
  .post('/soundtrack/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SoundtrackModel.postSoundtrackSearchQuery,
    body: SoundtrackModel.postSoundtrackSearchBody,
    response: { 200: 'SoundtrackBaseResponse' },
    detail: {
      tags: ['Soundtrack'],
      description: 'Searching soundtracks',
      operationId: 'postSoundtrackSearch',
    },
  })
