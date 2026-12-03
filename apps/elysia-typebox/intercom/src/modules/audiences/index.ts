import { Elysia, t } from 'elysia'
import {
  AudienceSchema,
  AudienceListSchema,
  CreateAudienceRequestSchema,
  ErrorSchema,
  PredicateSchema,
  UpdateAudienceRequestSchema,
} from '../../components/schemas'
import { AudiencesModel } from './model'

export const audiences = new Elysia()
  .model({
    Audience: AudienceSchema,
    AudienceList: AudienceListSchema,
    CreateAudienceRequest: CreateAudienceRequestSchema,
    Error: ErrorSchema,
    Predicate: PredicateSchema,
    UpdateAudienceRequest: UpdateAudienceRequestSchema,
  })
  .get('/audiences', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AudiencesModel.listAudiencesQuery,
    headers: AudiencesModel.listAudiencesHeaders,
    response: { 200: 'AudienceList', 401: 'Error' },
    detail: {
      tags: ['Audiences'],
      summary: 'List all audiences',
      description:
        'You can fetch a list of all audiences for the workspace.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
      operationId: 'listAudiences',
    },
  })
  .post('/audiences', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AudiencesModel.createAudienceHeaders,
    body: 'CreateAudienceRequest',
    response: { 201: 'Audience', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Audiences'],
      summary: 'Create an audience',
      description:
        'You can create a new audience by making a POST request to `https://api.intercom.io/audiences`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      operationId: 'createAudience',
    },
  })
  .get('/audiences/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AudiencesModel.retrieveAudienceParams,
    headers: AudiencesModel.retrieveAudienceHeaders,
    response: { 200: 'Audience', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Audiences'],
      summary: 'Retrieve an audience',
      description:
        'You can fetch the details of a single audience by making a GET request to `https://api.intercom.io/audiences/{id}`.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
      operationId: 'retrieveAudience',
    },
  })
  .put('/audiences/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AudiencesModel.updateAudienceParams,
    headers: AudiencesModel.updateAudienceHeaders,
    body: 'UpdateAudienceRequest',
    response: { 200: 'Audience', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Audiences'],
      summary: 'Update an audience',
      description:
        'You can update the details of a single audience by making a PUT request to `https://api.intercom.io/audiences/{id}`.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      operationId: 'updateAudience',
    },
  })
  .delete('/audiences/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AudiencesModel.deleteAudienceParams,
    headers: AudiencesModel.deleteAudienceHeaders,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Audiences'],
      summary: 'Delete an audience',
      description:
        'You can delete a single audience by making a DELETE request to `https://api.intercom.io/audiences/{id}`.\n\nAn audience that is still used by other objects, such as a workflow, cannot be deleted.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      operationId: 'deleteAudience',
    },
  })
