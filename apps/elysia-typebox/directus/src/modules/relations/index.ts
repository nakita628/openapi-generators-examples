import { Elysia, t } from 'elysia'
import { ErrorSchema, RelationsSchema } from '../../components/schemas'
import { RelationsModel } from './model'

export const relations = new Elysia()
  .model({ Error: ErrorSchema, Relations: RelationsSchema })
  .get('/relations', () => { throw new Error('Not implemented') }, {
    response: {
      200: RelationsModel.getRelationsResponse200,
      401: RelationsModel.getRelationsResponse401,
      404: RelationsModel.getRelationsResponse404,
    },
    detail: {
      tags: ['Relations'],
      summary: 'List Relations',
      description: 'List the relations.',
      operationId: 'getRelations',
    },
  })
  .post('/relations', ({ body }) => { throw new Error('Not implemented') }, {
    body: RelationsModel.createRelationBody,
    response: {
      200: RelationsModel.createRelationResponse200,
      401: RelationsModel.createRelationResponse401,
      404: RelationsModel.createRelationResponse404,
    },
    detail: {
      tags: ['Relations'],
      summary: 'Create a Relation',
      description: 'Create a new relation.',
      operationId: 'createRelation',
    },
  })
  .get('/relations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RelationsModel.getRelationParams,
    response: {
      200: RelationsModel.getRelationResponse200,
      401: RelationsModel.getRelationResponse401,
      404: RelationsModel.getRelationResponse404,
    },
    detail: {
      tags: ['Relations'],
      summary: 'Retrieve a Relation',
      description: 'Retrieve a single relation by unique identifier.',
      operationId: 'getRelation',
    },
  })
  .delete('/relations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RelationsModel.deleteRelationParams,
    response: {
      200: t.Void(),
      401: RelationsModel.deleteRelationResponse401,
      404: RelationsModel.deleteRelationResponse404,
    },
    detail: {
      tags: ['Relations'],
      summary: 'Delete a Relation',
      description: 'Delete an existing relation.',
      operationId: 'deleteRelation',
    },
  })
  .patch('/relations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RelationsModel.updateRelationParams,
    body: RelationsModel.updateRelationBody,
    response: {
      200: RelationsModel.updateRelationResponse200,
      401: RelationsModel.updateRelationResponse401,
      404: RelationsModel.updateRelationResponse404,
    },
    detail: {
      tags: ['Relations'],
      summary: 'Update a Relation',
      description: 'Update an existing relation',
      operationId: 'updateRelation',
    },
  })
