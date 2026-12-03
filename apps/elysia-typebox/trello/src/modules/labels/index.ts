import { Elysia, t } from 'elysia'
import { LabelsModel } from './model'

export const labels = new Elysia()
  .get('/labels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsIdParams,
    query: LabelsModel.getLabelsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a Label',
      description: 'Get information about a single Label.',
      operationId: 'get-labels-id',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/labels/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.putLabelsIdParams,
    query: LabelsModel.putLabelsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a Label',
      description: 'Update a label by ID.',
      operationId: 'put-labels-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.deleteLabelsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Label',
      description: 'Delete a label by ID.',
      operationId: 'delete-labels-id',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/labels/:id/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.putLabelsIdFieldParams,
    query: LabelsModel.putLabelsIdFieldQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a field on a label',
      description: 'Update a field on a label.',
      operationId: 'put-labels-id-field',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .post('/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: LabelsModel.postLabelsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a Label',
      description: 'Create a new Label on a Board.',
      operationId: 'post-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
