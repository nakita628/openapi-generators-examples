import { Elysia } from 'elysia'
import {
  CreateAudienceOptionsSchema,
  CreateAudienceResponseSuccessSchema,
  GetAudienceResponseSuccessSchema,
  ListAudiencesResponseSuccessSchema,
  RemoveAudienceResponseSuccessSchema,
} from '../../components/schemas'
import { AudiencesModel } from './model'

export const audiences = new Elysia()
  .model({
    CreateAudienceOptions: CreateAudienceOptionsSchema,
    CreateAudienceResponseSuccess: CreateAudienceResponseSuccessSchema,
    GetAudienceResponseSuccess: GetAudienceResponseSuccessSchema,
    ListAudiencesResponseSuccess: ListAudiencesResponseSuccessSchema,
    RemoveAudienceResponseSuccess: RemoveAudienceResponseSuccessSchema,
  })
  .get('/audiences', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListAudiencesResponseSuccess' },
    detail: {
      tags: ['Audiences'],
      summary: 'Retrieve a list of audiences',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      operationId: 'audiences/list',
    },
  })
  .post('/audiences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAudienceOptions',
    response: { 201: 'CreateAudienceResponseSuccess' },
    detail: {
      tags: ['Audiences'],
      summary: 'Create a list of contacts',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      operationId: 'audiences/create',
    },
  })
  .get('/audiences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudiencesModel.audiencesGetParams,
    response: { 200: 'GetAudienceResponseSuccess' },
    detail: {
      tags: ['Audiences'],
      summary: 'Retrieve a single audience',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      operationId: 'audiences/get',
    },
  })
  .delete('/audiences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AudiencesModel.audiencesRemoveParams,
    response: { 200: 'RemoveAudienceResponseSuccess' },
    detail: {
      tags: ['Audiences'],
      summary: 'Remove an existing audience',
      description:
        'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
      operationId: 'audiences/remove',
    },
  })
